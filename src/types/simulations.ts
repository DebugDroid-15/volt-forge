export type WaferMaterial =
  | "p-silicon"
  | "sio2"
  | "si3n4"
  | "polysilicon"
  | "photoresist"
  | "n-well"
  | "p-well"
  | "metal-al";

export interface WaferLayer {
  id: string;
  material: WaferMaterial;
  label: string;
  thicknessNm: number;
  patternMask: boolean[]; // 16-column lithographic profile across the wafer
  dopingConcentration?: number; // cm^-3 (educational)
  dopantType?: "n" | "p";
}

export type FabStepType =
  | "wafer-clean"
  | "thermal-oxidation"
  | "deposit-poly"
  | "deposit-nitride"
  | "coat-photoresist"
  | "photolithography"
  | "etch"
  | "doping"
  | "metallization";

export interface FabParams {
  temperatureC: number;
  durationMin: number;
  maskPattern: "gate-center" | "source-drain" | "contact-vias" | "full-open";
  maskAlignmentOffsetCols: number; // -3 to +3
  etchMode: "anisotropic" | "isotropic";
  dopantType: "n" | "p";
  implantEnergyKev: number;
}

export interface WaferState {
  substrate: "p-type" | "n-type";
  cleaned: boolean;
  layers: WaferLayer[];
  stepHistory: string[];
  yieldScore: number; // 0-100
  oxideThicknessNm: number;
  junctionDepthNm: number;
  sheetResistanceOhmSq: number;
  hasGateStack: boolean;
  hasSourceDrainDoping: boolean;
  hasMetallization: boolean;
}

export type MosfetType = "NMOS" | "PMOS";
export type OperatingRegion = "CUTOFF" | "LINEAR" | "SATURATION";

export interface MosfetParams {
  type: MosfetType;
  vgs: number; // -3 to +5 V
  vds: number; // 0 to +5 V
  vthBase: number; // 0.4 to 1.2 V (magnitude)
  oxideThicknessNm: number; // 2 to 20 nm
  widthUm: number; // 1 to 20 um
  lengthUm: number; // 0.18 to 2.0 um
  temperatureK: number; // 250 to 400 K
}

export interface MosfetResult {
  region: OperatingRegion;
  vthEffective: number;
  vov: number; // overdrive voltage
  idMa: number; // drain current in mA
  gmMs: number; // transconductance in mS
  channelStrength: number; // 0 to 1
  pinchOffFactor: number; // 0 to 1
  depletionWidthNm: number;
}

export type GateType =
  | "INPUT"
  | "OUTPUT"
  | "AND"
  | "OR"
  | "NOT"
  | "NAND"
  | "NOR"
  | "XOR"
  | "MUX2"
  | "HALF_ADDER"
  | "D_FF";

export interface LogicNode {
  id: string;
  type: GateType;
  label: string;
  x: number;
  y: number;
  inputs: boolean[];
  outputs: boolean[];
  state?: boolean; // for INPUT toggle or D_FF stored bit
}

export interface LogicWire {
  id: string;
  fromNodeId: string;
  fromPort: number;
  toNodeId: string;
  toPort: number;
}

export interface CircuitEvaluation {
  nodeOutputs: Record<string, boolean[]>;
  propagationSteps: number;
  hasCycleWarning: boolean;
}
