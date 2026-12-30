import { FabParams, FabStepType, WaferState } from "@/types/simulations";

const COLS = 16;

function fullMask(): boolean[] {
  return Array.from({ length: COLS }, () => true);
}

function buildMaskPattern(
  pattern: FabParams["maskPattern"],
  offsetCols: number
): boolean[] {
  const base = Array.from({ length: COLS }, (_, i) => {
    switch (pattern) {
      case "gate-center":
        return i >= 6 && i <= 9; // center gate region
      case "source-drain":
        return (i >= 1 && i <= 4) || (i >= 11 && i <= 14);
      case "contact-vias":
        return i === 2 || i === 3 || i === 7 || i === 8 || i === 12 || i === 13;
      case "full-open":
      default:
        return true;
    }
  });

  if (offsetCols === 0) return base;
  return Array.from({ length: COLS }, (_, i) => {
    const src = i - offsetCols;
    if (src < 0 || src >= COLS) return false;
    return base[src];
  });
}

export function createInitialWafer(substrate: "p-type" | "n-type" = "p-type"): WaferState {
  return {
    substrate,
    cleaned: false,
    layers: [
      {
        id: "sub-0",
        material: "p-silicon",
        label: substrate === "p-type" ? "P-Type Silicon Wafer (100)" : "N-Type Silicon Wafer (100)",
        thicknessNm: 500,
        patternMask: fullMask(),
        dopingConcentration: 1e15,
        dopantType: substrate === "p-type" ? "p" : "n",
      },
    ],
    stepHistory: [],
    yieldScore: 100,
    oxideThicknessNm: 0,
    junctionDepthNm: 0,
    sheetResistanceOhmSq: 0,
    hasGateStack: false,
    hasSourceDrainDoping: false,
    hasMetallization: false,
  };
}

/**
 * Educational Deal-Grove-inspired thermal oxidation estimate.
 * Returns oxide thickness in nm (clamped for visual clarity).
 */
export function computeOxideGrowthNm(temperatureC: number, durationMin: number): number {
  const tempFactor = Math.exp((temperatureC - 800) / 140);
  const raw = 4.2 * Math.sqrt(Math.max(1, durationMin)) * tempFactor;
  return Math.round(Math.min(220, Math.max(4, raw)) * 10) / 10;
}

/**
 * Educational ion-implantation junction depth & sheet resistance model.
 */
export function computeImplantMetrics(energyKev: number, temperatureC: number) {
  const junctionDepthNm = Math.round((12 + energyKev * 1.45 + (temperatureC - 700) * 0.12) * 10) / 10;
  const sheetResistanceOhmSq = Math.round(Math.max(18, 420 - energyKev * 1.8 - (temperatureC - 700) * 0.25));
  return { junctionDepthNm, sheetResistanceOhmSq };
}

export function applyFabStep(
  state: WaferState,
  step: FabStepType,
  params: FabParams
): { nextState: WaferState; logMessage: string } {
  const layers = state.layers.map((l) => ({ ...l, patternMask: [...l.patternMask] }));
  let cleaned = state.cleaned;
  let yieldScore = state.yieldScore;
  let oxideThicknessNm = state.oxideThicknessNm;
  let junctionDepthNm = state.junctionDepthNm;
  let sheetResistanceOhmSq = state.sheetResistanceOhmSq;
  let logMessage = "";

  const uid = `${step}-${state.stepHistory.length + 1}`;

  switch (step) {
    case "wafer-clean": {
      cleaned = true;
      yieldScore = Math.min(100, yieldScore + 5);
      logMessage = "RCA standard clean completed: organic & native oxide contaminants removed.";
      break;
    }

    case "thermal-oxidation": {
      if (!cleaned) {
        yieldScore = Math.max(40, yieldScore - 18);
      }
      const grownNm = computeOxideGrowthNm(params.temperatureC, params.durationMin);
      oxideThicknessNm = Math.round((oxideThicknessNm + grownNm) * 10) / 10;
      layers.push({
        id: uid,
        material: "sio2",
        label: `Thermal SiO2 (${grownNm} nm @ ${params.temperatureC}C)`,
        thicknessNm: grownNm,
        patternMask: fullMask(),
      });
      logMessage = cleaned
        ? `Grew ${grownNm} nm thermal SiO2 at ${params.temperatureC}C for ${params.durationMin} min.`
        : `Grew ${grownNm} nm SiO2 on uncleaned wafer (yield penalty -18%).`;
      break;
    }

    case "deposit-poly": {
      layers.push({
        id: uid,
        material: "polysilicon",
        label: "LPCVD Polysilicon Gate Film (120 nm)",
        thicknessNm: 120,
        patternMask: fullMask(),
      });
      logMessage = "Deposited 120 nm LPCVD Polysilicon layer.";
      break;
    }

    case "deposit-nitride": {
      layers.push({
        id: uid,
        material: "si3n4",
        label: "PECVD Si3N4 Passivation (80 nm)",
        thicknessNm: 80,
        patternMask: fullMask(),
      });
      logMessage = "Deposited 80 nm Silicon Nitride (Si3N4) dielectric.";
      break;
    }

    case "coat-photoresist": {
      const existingPr = layers.findIndex((l) => l.material === "photoresist");
      if (existingPr !== -1) layers.splice(existingPr, 1);
      layers.push({
        id: uid,
        material: "photoresist",
        label: "Positive Photoresist (PR)",
        thicknessNm: 90,
        patternMask: fullMask(),
      });
      logMessage = "Spin-coated 90 nm positive photoresist & soft-baked.";
      break;
    }

    case "photolithography": {
      const prIndex = layers.findLastIndex((l) => l.material === "photoresist");
      if (prIndex === -1) {
        yieldScore = Math.max(30, yieldScore - 10);
        logMessage = "Photolithography skipped: no photoresist layer present!";
      } else {
        const mask = buildMaskPattern(params.maskPattern, params.maskAlignmentOffsetCols);
        // Positive PR: exposed areas (where mask is true) dissolve away, leaving inverse PR
        layers[prIndex] = {
          ...layers[prIndex],
          label: `Patterned PR (${params.maskPattern})`,
          patternMask: mask.map((exposed) => !exposed),
        };
        if (Math.abs(params.maskAlignmentOffsetCols) > 1) {
          yieldScore = Math.max(35, yieldScore - 12);
          logMessage = `UV exposure (${params.maskPattern}) with ${params.maskAlignmentOffsetCols} col misalignment (yield -12%).`;
        } else {
          logMessage = `UV lithography exposed '${params.maskPattern}' mask (alignment offset ${params.maskAlignmentOffsetCols}).`;
        }
      }
      break;
    }

    case "etch": {
      const prIndex = layers.findLastIndex((l) => l.material === "photoresist");
      const targetIndex =
        prIndex > 0 ? prIndex - 1 : layers.length > 1 ? layers.length - 1 : -1;

      if (targetIndex <= 0) {
        logMessage = "Etch had no upper thin-film layer to pattern.";
      } else {
        const prMask = prIndex !== -1 ? layers[prIndex].patternMask : fullMask();
        const target = layers[targetIndex];
        // Etch removes material where PR is absent (prMask[col] === false)
        const nextMask = target.patternMask.map((present, col) => {
          if (!present) return false;
          if (prIndex === -1) return false; // unmasked blanket etch
          return prMask[col];
        });

        // Isotropic etch slightly undercuts edges
        if (params.etchMode === "isotropic") {
          for (let c = 1; c < COLS - 1; c++) {
            if (!nextMask[c - 1] || !nextMask[c + 1]) {
              // keep mild undercut effect only on boundary
              if (nextMask[c] && (!nextMask[c - 1] && !nextMask[c + 1])) {
                nextMask[c] = false;
              }
            }
          }
        }

        if (nextMask.every((v) => !v)) {
          layers.splice(targetIndex, 1);
          logMessage = `Blanket ${params.etchMode} etch stripped ${target.label}.`;
        } else {
          layers[targetIndex] = {
            ...target,
            label: `${target.label} [Etched]`,
            patternMask: nextMask,
          };
          logMessage = `${params.etchMode === "anisotropic" ? "Anisotropic RIE" : "Isotropic Wet"} etch transferred pattern into ${target.material}.`;
        }

        // Strip PR after etch if present
        const currentPrIdx = layers.findLastIndex((l) => l.material === "photoresist");
        if (currentPrIdx !== -1) {
          layers.splice(currentPrIdx, 1);
        }
      }
      break;
    }

    case "doping": {
      const metrics = computeImplantMetrics(params.implantEnergyKev, params.temperatureC);
      junctionDepthNm = metrics.junctionDepthNm;
      sheetResistanceOhmSq = metrics.sheetResistanceOhmSq;
      const topBlocking = layers
        .slice(1)
        .reduce<boolean[]>((acc, l) => acc.map((blocked, c) => blocked || l.patternMask[c]), Array(COLS).fill(false));
      const dopedMask = topBlocking.map((blocked) => !blocked);
      const dopantMat = params.dopantType === "n" ? "n-well" : "p-well";
      layers.splice(1, 0, {
        id: uid,
        material: dopantMat,
        label: `${params.dopantType.toUpperCase()}+ Implant (${params.implantEnergyKev} keV, Xj=${junctionDepthNm}nm)`,
        thicknessNm: Math.min(110, Math.round(junctionDepthNm * 0.6)),
        patternMask: dopedMask,
        dopantType: params.dopantType,
        dopingConcentration: 1e19,
      });
      logMessage = `Implanted ${params.dopantType.toUpperCase()}+ dopants @ ${params.implantEnergyKev} keV; Xj=${junctionDepthNm} nm, Rs=${sheetResistanceOhmSq} ohm/sq.`;
      break;
    }

    case "metallization": {
      const viaMask = buildMaskPattern("contact-vias", params.maskAlignmentOffsetCols);
      layers.push({
        id: uid,
        material: "metal-al",
        label: "Al/Cu Metallization Interconnect",
        thicknessNm: 95,
        patternMask: viaMask,
      });
      logMessage = "Sputtered Al/Cu metallization & formed contact interconnects.";
      break;
    }
  }

  const hasGateStack =
    layers.some((l) => l.material === "sio2") &&
    layers.some((l) => l.material === "polysilicon");
  const hasSourceDrainDoping = layers.some(
    (l) => l.material === "n-well" || l.material === "p-well"
  );
  const hasMetallization = layers.some((l) => l.material === "metal-al");

  return {
    nextState: {
      ...state,
      cleaned,
      layers,
      stepHistory: [...state.stepHistory, step],
      yieldScore,
      oxideThicknessNm,
      junctionDepthNm,
      sheetResistanceOhmSq,
      hasGateStack,
      hasSourceDrainDoping,
      hasMetallization,
    },
    logMessage,
  };
}
