export interface VlsiStageMetrics {
  moduleName: string;
  inputs: string[];
  outputs: string[];
  wires: string[];
  gateCount: number;
  flipFlopCount: number;
  cellAreaUm2: number;
  wireLengthUm: number;
  criticalPathNs: number;
  maxClockMhz: number;
  dynamicPowerMw: number;
  utilizationPct: number;
  rtlNodes: { id: string; label: string; kind: "input" | "logic" | "ff" | "output" }[];
  floorplanBlocks: { id: string; label: string; x: number; y: number; w: number; h: number; color: string }[];
  warnings: string[];
}

export const VERILOG_PRESETS: Record<string, { title: string; code: string }> = {
  alu_4bit: {
    title: "4-Bit Pipelined ALU",
    code: `module alu_4bit (
  input clk,
  input [3:0] a,
  input [3:0] b,
  input [1:0] op,
  output reg [3:0] y
);
  wire [3:0] sum_w = a + b;
  wire [3:0] and_w = a & b;
  wire [3:0] xor_w = a ^ b;

  always @(posedge clk) begin
    if (op == 2'b00) y <= sum_w;
    else if (op == 2'b01) y <= and_w;
    else y <= xor_w;
  end
endmodule`,
  },
  counter_8bit: {
    title: "8-Bit Synchronous Counter",
    code: `module counter_8bit (
  input clk,
  input rst,
  input en,
  output reg [7:0] count
);
  always @(posedge clk) begin
    if (rst) count <= 8'b0;
    else if (en) count <= count + 1;
  end
endmodule`,
  },
  mux_priority: {
    title: "Combinational Priority Arbiter",
    code: `module priority_arbiter (
  input [3:0] req,
  output [1:0] grant,
  output valid
);
  assign valid = req[0] | req[1] | req[2] | req[3];
  assign grant[1] = req[3] | req[2];
  assign grant[0] = req[3] | (~req[2] & req[1]);
endmodule`,
  },
};

export function synthesizeVerilog(
  code: string,
  targetClockMhz: number,
  utilizationTargetPct: number,
  techNodeNm: 180 | 65 | 28 | 7
): VlsiStageMetrics {
  const warnings: string[] = [];
  const moduleMatch = code.match(/module\s+([a-zA-Z_][a-zA-Z0-9_]*)/);
  const moduleName = moduleMatch?.[1] ?? "unnamed_design";
  if (!moduleMatch) warnings.push("Missing 'module <name>' declaration.");
  if (!/endmodule/.test(code)) warnings.push("Missing 'endmodule' keyword.");

  const inputs = Array.from(code.matchAll(/input\s+(?:reg\s+|wire\s+)?(?:\[\d+:\d+\]\s+)?([a-zA-Z_][a-zA-Z0-9_]*)/g)).map(
    (m) => m[1]
  );
  const outputs = Array.from(code.matchAll(/output\s+(?:reg\s+|wire\s+)?(?:\[\d+:\d+\]\s+)?([a-zA-Z_][a-zA-Z0-9_]*)/g)).map(
    (m) => m[1]
  );
  const wires = Array.from(code.matchAll(/wire\s+(?:\[\d+:\d+\]\s+)?([a-zA-Z_][a-zA-Z0-9_]*)/g)).map(
    (m) => m[1]
  );

  // Count educational logic operators & registers
  const opMatches = code.match(/[&|^~+]|==|!=|<=|\?/g) ?? [];
  const alwaysBlocks = (code.match(/always\s*@/g) ?? []).length;
  const bitWidthHint = (code.match(/\[(\d+):0\]/g) ?? []).reduce((acc, m) => {
    const n = Number(m.match(/\[(\d+):0\]/)?.[1] ?? 0) + 1;
    return Math.max(acc, n);
  }, 1);

  const flipFlopCount = alwaysBlocks * Math.max(1, bitWidthHint);
  const gateCount = Math.max(4, opMatches.length * 4 + wires.length * 3 + flipFlopCount * 2);

  const nodeScale = techNodeNm / 65; // normalized around 65nm educational baseline
  const cellAreaUm2 = Math.round((gateCount * 1.8 + flipFlopCount * 6.5) * nodeScale * nodeScale * 10) / 10;
  const utilizationPct = Math.min(95, Math.max(35, utilizationTargetPct));
  const wireLengthUm = Math.round(Math.sqrt(cellAreaUm2) * (1.8 + (utilizationPct / 100) * 1.4) * 10) / 10;

  const logicDepth = Math.max(2, Math.ceil(Math.log2(gateCount + 1)) + Math.ceil(opMatches.length / 3));
  const gateDelayNs = 0.045 * nodeScale;
  const wireDelayNs = wireLengthUm * 0.0018;
  const criticalPathNs = Math.round((logicDepth * gateDelayNs + wireDelayNs) * 100) / 100;
  const maxClockMhz = Math.round((1000 / Math.max(0.2, criticalPathNs)) * 10) / 10;

  if (targetClockMhz > maxClockMhz) {
    warnings.push(
      `Timing violation: target ${targetClockMhz} MHz exceeds Fmax ${maxClockMhz} MHz (slack ${(1000 / targetClockMhz - criticalPathNs).toFixed(2)} ns).`
    );
  }

  const dynamicPowerMw =
    Math.round((gateCount * 0.012 * (targetClockMhz / 100) * nodeScale + flipFlopCount * 0.04) * 100) / 100;

  const rtlNodes: VlsiStageMetrics["rtlNodes"] = [
    ...inputs.slice(0, 4).map((inp, i) => ({ id: `in-${i}`, label: inp, kind: "input" as const })),
    { id: "comb-0", label: `Comb Logic (${gateCount} G)`, kind: "logic" as const },
    ...(flipFlopCount > 0 ? [{ id: "ff-0", label: `Registers (${flipFlopCount} FF)`, kind: "ff" as const }] : []),
    ...outputs.slice(0, 3).map((out, i) => ({ id: `out-${i}`, label: out, kind: "output" as const })),
  ];

  const floorplanBlocks: VlsiStageMetrics["floorplanBlocks"] = [
    { id: "io-ring", label: "I/O Pad Ring", x: 5, y: 5, w: 90, h: 16, color: "#0284c7" },
    { id: "comb", label: "Std Cell Logic", x: 8, y: 26, w: 50, h: 46, color: "#06b6d4" },
    { id: "regs", label: flipFlopCount > 0 ? "FF Bank" : "Routing Channel", x: 62, y: 26, w: 30, h: 46, color: "#8b5cf6" },
    { id: "clk", label: "Clock Tree / Power Grid", x: 8, y: 76, w: 84, h: 16, color: "#10b981" },
  ];

  return {
    moduleName,
    inputs,
    outputs,
    wires,
    gateCount,
    flipFlopCount,
    cellAreaUm2,
    wireLengthUm,
    criticalPathNs,
    maxClockMhz,
    dynamicPowerMw,
    utilizationPct,
    rtlNodes,
    floorplanBlocks,
    warnings,
  };
}
