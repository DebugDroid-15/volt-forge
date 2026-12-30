import { describe, expect, it } from "vitest";
import { applyFabStep, createInitialWafer } from "./siliconFoundry";
import { evaluateMosfet, generateDiodeCurve } from "./devicePhysics";
import { evaluateCircuit, generateTruthTable, getPresetCircuit } from "./digitalLogic";
import { synthesizeVerilog, VERILOG_PRESETS } from "./vlsiStudio";
import { analyzeAnalogCircuit } from "./analogCircuit";
import { analyzeSignals } from "./signalsSystems";
import { computeMemoryMetrics, createMemoryArray } from "./memoryArchitecture";
import { evaluateChipArchitecture } from "./chipArchitect";
import { MATERIAL_LIBRARY } from "@/components/3d/MaterialLibrary";
import { QUALITY_PROFILES } from "@/components/3d/GraphicsConfig";
import { LAB_LIGHTING_PROFILES } from "@/components/3d/LabLightingProfiles";
import { LABS } from "@/data/labs";
import { MISSIONS } from "@/data/missions";
import { analyzeRfMicrowave } from "./rfMicrowave";
import { analyzeAntenna } from "./antennaEngineering";
import { analyzeDigitalComm } from "./digitalComm";
import { analyzeElectromagnetics } from "./electromagnetics";
import { analyzePowerConverter } from "./powerElectronics";
import { analyzeControlSystem } from "./controlSystems";
import { analyzeMems } from "./memsEngineering";
import { analyzePhotonics } from "./photonicsOpto";
import { analyzePcbPackaging } from "./pcbPackaging";
import { analyzeDsp } from "./dspLab";
import { analyzeQuantum } from "./quantumElectronics";
import { analyzeIcTesting } from "./icTesting";

describe("VOLT FORGE Deterministic Simulation Engines", () => {
  it("Silicon Foundry builds gate stack, dopes, and metallizes deterministically", () => {
    let wafer = createInitialWafer("p-type");
    const params = {
      temperatureC: 1000,
      durationMin: 30,
      maskPattern: "gate-center" as const,
      maskAlignmentOffsetCols: 0,
      etchMode: "anisotropic" as const,
      dopantType: "n" as const,
      implantEnergyKev: 60,
    };

    wafer = applyFabStep(wafer, "wafer-clean", params).nextState;
    wafer = applyFabStep(wafer, "thermal-oxidation", params).nextState;
    wafer = applyFabStep(wafer, "deposit-poly", params).nextState;
    wafer = applyFabStep(wafer, "coat-photoresist", params).nextState;
    wafer = applyFabStep(wafer, "photolithography", params).nextState;
    wafer = applyFabStep(wafer, "etch", params).nextState;
    wafer = applyFabStep(wafer, "doping", params).nextState;
    wafer = applyFabStep(wafer, "metallization", params).nextState;

    expect(wafer.cleaned).toBe(true);
    expect(wafer.oxideThicknessNm).toBeGreaterThan(25);
    expect(wafer.hasGateStack).toBe(true);
    expect(wafer.hasSourceDrainDoping).toBe(true);
    expect(wafer.hasMetallization).toBe(true);
    expect(wafer.yieldScore).toBe(100);
  });

  it("MOSFET Physics transitions correctly across Cutoff, Linear, and Saturation", () => {
    const base = {
      type: "NMOS" as const,
      vthBase: 0.7,
      oxideThicknessNm: 8,
      widthUm: 10,
      lengthUm: 0.5,
      temperatureK: 300,
    };

    const cutoff = evaluateMosfet({ ...base, vgs: 0.2, vds: 2.0 });
    const linear = evaluateMosfet({ ...base, vgs: 3.0, vds: 0.5 });
    const sat = evaluateMosfet({ ...base, vgs: 3.0, vds: 3.5 });

    expect(cutoff.region).toBe("CUTOFF");
    expect(linear.region).toBe("LINEAR");
    expect(sat.region).toBe("SATURATION");
    expect(sat.idMa).toBeGreaterThan(linear.idMa);
    expect(generateDiodeCurve(1.2, 300, 50).length).toBeGreaterThan(20);
  });

  it("Digital Logic evaluates Half Adder 1 + 1 = SUM 0, CARRY 1", () => {
    const { nodes, wires } = getPresetCircuit("half-adder");
    const evalRes = evaluateCircuit(nodes, wires);
    expect(evalRes.nodeOutputs["out-s"][0]).toBe(false);
    expect(evalRes.nodeOutputs["out-c"][0]).toBe(true);

    const tt = generateTruthTable(nodes, wires);
    expect(tt.rows.length).toBe(4);
  });

  it("VLSI Studio synthesizes Verilog and reports gate/FF counts", () => {
    const res = synthesizeVerilog(VERILOG_PRESETS.alu_4bit.code, 250, 70, 28);
    expect(res.moduleName).toBe("alu_4bit");
    expect(res.gateCount).toBeGreaterThan(10);
    expect(res.flipFlopCount).toBeGreaterThan(0);
    expect(res.maxClockMhz).toBeGreaterThan(0);
  });

  it("Analog Circuit computes RLC resonance & Bode sweep", () => {
    const res = analyzeAnalogCircuit({
      topology: "RLC_SERIES",
      resistanceOhm: 100,
      capacitanceUf: 1,
      inductanceMh: 10,
      amplitudeV: 5,
      frequencyHz: 1591.5,
      feedbackResistorOhm: 1000,
    });
    expect(res.resonantFreqHz).toBeCloseTo(1591.5, 0);
    expect(res.gainAtFreqDb).toBeGreaterThan(-0.5);
    expect(res.bode.length).toBeGreaterThan(5);
  });

  it("Signals & Systems detects Nyquist aliasing", () => {
    const aliased = analyzeSignals({
      mode: "SAMPLING",
      waveform: "SINE",
      signalFreqHz: 20,
      samplingFreqHz: 25,
      carrierFreqHz: 50,
      modulationIndex: 0.8,
      noiseLevel: 0,
      filterWindow: 3,
    });
    expect(aliased.isAliasing).toBe(true);
    expect(aliased.nyquistFreqHz).toBe(40);
  });

  it("Memory & Chip Architect compute deterministic PPA metrics", () => {
    const cells = createMemoryArray(4, 4);
    const sram = computeMemoryMetrics("SRAM_6T", 1.2, cells);
    const dram = computeMemoryMetrics("DRAM_1T1C", 1.2, cells);
    expect(sram.accessLatencyNs).toBeLessThan(dram.accessLatencyNs);
    expect(dram.refreshRequired).toBe(true);

    const chip = evaluateChipArchitecture(
      [
        { id: "1", type: "CPU_CORE", label: "Core", x: 0, y: 0 },
        { id: "2", type: "L2_CACHE", label: "L2", x: 1, y: 0 },
        { id: "3", type: "MEM_CTRL", label: "DDR", x: 2, y: 0 },
        { id: "4", type: "PLL_CLK", label: "PLL", x: 3, y: 0 },
      ],
      2.0,
      7
    );
    expect(chip.architectureScore).toBeGreaterThanOrEqual(85);
  });

  it("3D MaterialLibrary covers all semiconductor materials needed by 3D scenes", () => {
    expect(MATERIAL_LIBRARY.silicon.metalness).toBeGreaterThan(0.5);
    expect(MATERIAL_LIBRARY.sio2.transparent).toBe(true);
    expect(MATERIAL_LIBRARY.copper.color).toBeDefined();
    expect(MATERIAL_LIBRARY.aluminium.color).toBeDefined();
    expect(MATERIAL_LIBRARY.gold.color).toBeDefined();
    expect(MATERIAL_LIBRARY.polysilicon.color).toBeDefined();
    expect(MATERIAL_LIBRARY.photoresist.color).toBeDefined();
  });

  it("Graphics presets and Lab lighting profiles cover all 20 labs and 3 quality tiers", () => {
    expect(QUALITY_PROFILES.LOW.enableVolumetrics).toBe(false);
    expect(QUALITY_PROFILES.MEDIUM.enableReflections).toBe(true);
    expect(QUALITY_PROFILES.HIGH.enablePostProcessing).toBe(true);
    expect(LABS.length).toBe(20);

    for (const lab of LABS) {
      expect(LAB_LIGHTING_PROFILES[lab.id]).toBeDefined();
      expect(LAB_LIGHTING_PROFILES[lab.id].bg).toMatch(/^#/);
    }

    // Verify every new lab (LAB-09 to LAB-20) has at least 3 missions
    for (const lab of LABS.slice(8)) {
      const count = MISSIONS.filter((m) => m.labId === lab.id).length;
      expect(count).toBeGreaterThanOrEqual(3);
    }
  });

  it("LAB-09 to LAB-20 deterministic simulation engines produce valid engineering outputs", () => {
    expect(analyzeRfMicrowave({ z0Ohm: 50, loadResistanceOhm: 50, loadReactanceOhm: 0, frequencyGhz: 2.4, quarterWaveMatch: false }).vswr).toBeCloseTo(1, 1);
    expect(analyzeAntenna({ type: "YAGI_UDA", frequencyGhz: 2.4, lengthLambda: 0.5, yagiDirectors: 4, polarization: "LINEAR_V" }).gainDbi).toBeGreaterThan(9);
    expect(analyzeDigitalComm({ scheme: "QPSK", ebN0Db: 10, symbolRateKbps: 100 }).theoreticalBer).toBeLessThan(0.005);
    expect(analyzeElectromagnetics({ mode: "FARADAY", chargeNc: 5, coilTurns: 100, magneticFieldMt: 80, frequencyGhz: 2.0 }).inducedEmfPeakV).toBeGreaterThan(2);
    expect(analyzePowerConverter({ topology: "BUCK", vinV: 24, dutyCycle: 0.5, switchingFreqKhz: 100, inductanceUh: 150, loadResistanceOhm: 12 }).voutV).toBeCloseTo(12, 0);
    expect(analyzeControlSystem({ kp: 2.0, ki: 1.0, kd: 1.2, plantDamping: 0.6, setpoint: 1.0 }).phaseMarginDeg).toBeGreaterThan(45);
    expect(analyzeMems({ mode: "CANTILEVER", beamLengthUm: 100, beamThicknessUm: 3, gapUm: 2.5, biasVoltageV: 10, accelerationG: 5 }).resonantFreqKhz).toBeGreaterThan(40);
    expect(analyzePhotonics({ device: "LED", bandgapEv: 2.6, driveCurrentMa: 25, coreIndexN1: 1.55, claddingIndexN2: 1.42 }).wavelengthNm).toBeLessThan(500);
    expect(analyzePcbPackaging({ layers: 6, traceWidthMm: 0.3, dielectricHeightMm: 0.18, er: 4.3, thermalVias: 8, packagePowerW: 2.5 }).junctionTempC).toBeLessThanOrEqual(75);
    expect(analyzeDsp({ filterType: "FIR_HAMMING", tapCount: 11, cutoffNorm: 0.25, quantBits: 10, signalFreqNorm: 0.1 }).sqnrDb).toBeGreaterThan(60);
    expect(analyzeQuantum({ wellWidthNm: 3.0, barrierHeightEv: 1.5, barrierWidthNm: 1.0, electronEnergyEv: 1.0 }).groundStateE1Ev).toBeGreaterThan(0.15);
    expect(analyzeIcTesting({ defectDensityPerCm2: 0.1, dieAreaCm2: 1.0, currentDensityMaCm2: 0.6, operatingTempK: 340, burnInExecuted: true }).yieldPct).toBeGreaterThan(80);
  });
});
