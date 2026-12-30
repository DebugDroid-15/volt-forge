import { CircuitEvaluation, GateType, LogicNode, LogicWire } from "@/types/simulations";

export function getGatePortCounts(type: GateType): { inputs: number; outputs: number } {
  switch (type) {
    case "INPUT":
      return { inputs: 0, outputs: 1 };
    case "OUTPUT":
      return { inputs: 1, outputs: 0 };
    case "NOT":
    case "D_FF":
      return { inputs: 1, outputs: 1 };
    case "HALF_ADDER":
      return { inputs: 2, outputs: 2 }; // [Sum, Carry]
    case "MUX2":
      return { inputs: 3, outputs: 1 }; // [A, B, Sel]
    default:
      return { inputs: 2, outputs: 1 };
  }
}

export function computeGateOutputs(
  type: GateType,
  inputs: boolean[],
  storedState = false
): boolean[] {
  const a = Boolean(inputs[0]);
  const b = Boolean(inputs[1]);
  const c = Boolean(inputs[2]);

  switch (type) {
    case "INPUT":
      return [storedState];
    case "OUTPUT":
      return [a];
    case "NOT":
      return [!a];
    case "AND":
      return [a && b];
    case "OR":
      return [a || b];
    case "NAND":
      return [!(a && b)];
    case "NOR":
      return [!(a || b)];
    case "XOR":
      return [a !== b];
    case "HALF_ADDER":
      return [a !== b, a && b]; // [Sum, Carry]
    case "MUX2":
      return [c ? b : a];
    case "D_FF":
      return [storedState];
    default:
      return [false];
  }
}

export function evaluateCircuit(
  nodes: LogicNode[],
  wires: LogicWire[]
): CircuitEvaluation {
  const nodeOutputs: Record<string, boolean[]> = {};
  for (const node of nodes) {
    nodeOutputs[node.id] = computeGateOutputs(node.type, node.inputs, node.state);
  }

  const maxIterations = Math.max(4, nodes.length + 2);
  let steps = 0;
  let changed = true;

  while (changed && steps < maxIterations) {
    changed = false;
    steps++;

    for (const node of nodes) {
      if (node.type === "INPUT") continue;
      const { inputs: inputCount } = getGatePortCounts(node.type);
      const resolvedInputs = Array.from({ length: inputCount }, (_, portIdx) => {
        const wire = wires.find(
          (w) => w.toNodeId === node.id && w.toPort === portIdx
        );
        if (!wire) return false;
        const srcOutputs = nodeOutputs[wire.fromNodeId];
        return Boolean(srcOutputs?.[wire.fromPort]);
      });

      const nextOut = computeGateOutputs(node.type, resolvedInputs, node.state);
      const prevOut = nodeOutputs[node.id] || [];
      if (
        nextOut.length !== prevOut.length ||
        nextOut.some((v, idx) => v !== prevOut[idx])
      ) {
        nodeOutputs[node.id] = nextOut;
        changed = true;
      }
    }
  }

  return {
    nodeOutputs,
    propagationSteps: steps,
    hasCycleWarning: changed,
  };
}

/**
 * Generates a full truth table for all INPUT nodes vs all OUTPUT nodes.
 */
export function generateTruthTable(nodes: LogicNode[], wires: LogicWire[]) {
  const inputNodes = nodes.filter((n) => n.type === "INPUT");
  const outputNodes = nodes.filter((n) => n.type === "OUTPUT");

  if (inputNodes.length === 0 || outputNodes.length === 0 || inputNodes.length > 4) {
    return { headers: [] as string[], rows: [] as boolean[][] };
  }

  const totalRows = 1 << inputNodes.length;
  const rows: boolean[][] = [];

  for (let mask = 0; mask < totalRows; mask++) {
    const clonedNodes = nodes.map((n) => {
      const idx = inputNodes.findIndex((inp) => inp.id === n.id);
      if (idx === -1) return { ...n };
      const bit = Boolean((mask >> (inputNodes.length - 1 - idx)) & 1);
      return { ...n, state: bit };
    });

    const evalResult = evaluateCircuit(clonedNodes, wires);
    const inputVals = inputNodes.map((_, idx) =>
      Boolean((mask >> (inputNodes.length - 1 - idx)) & 1)
    );
    const outputVals = outputNodes.map(
      (out) => Boolean(evalResult.nodeOutputs[out.id]?.[0])
    );
    rows.push([...inputVals, ...outputVals]);
  }

  const headers = [
    ...inputNodes.map((n) => n.label),
    ...outputNodes.map((n) => n.label),
  ];

  return { headers, rows };
}

export function getPresetCircuit(
  preset: "half-adder" | "xor-gate" | "mux-2to1"
): { nodes: LogicNode[]; wires: LogicWire[] } {
  if (preset === "half-adder") {
    return {
      nodes: [
        { id: "in-a", type: "INPUT", label: "A", x: 70, y: 90, inputs: [], outputs: [false], state: true },
        { id: "in-b", type: "INPUT", label: "B", x: 70, y: 210, inputs: [], outputs: [false], state: true },
        { id: "xor-1", type: "XOR", label: "XOR (Sum)", x: 260, y: 90, inputs: [false, false], outputs: [false] },
        { id: "and-1", type: "AND", label: "AND (Carry)", x: 260, y: 210, inputs: [false, false], outputs: [false] },
        { id: "out-s", type: "OUTPUT", label: "SUM", x: 470, y: 90, inputs: [false], outputs: [false] },
        { id: "out-c", type: "OUTPUT", label: "CARRY", x: 470, y: 210, inputs: [false], outputs: [false] },
      ],
      wires: [
        { id: "w1", fromNodeId: "in-a", fromPort: 0, toNodeId: "xor-1", toPort: 0 },
        { id: "w2", fromNodeId: "in-b", fromPort: 0, toNodeId: "xor-1", toPort: 1 },
        { id: "w3", fromNodeId: "in-a", fromPort: 0, toNodeId: "and-1", toPort: 0 },
        { id: "w4", fromNodeId: "in-b", fromPort: 0, toNodeId: "and-1", toPort: 1 },
        { id: "w5", fromNodeId: "xor-1", fromPort: 0, toNodeId: "out-s", toPort: 0 },
        { id: "w6", fromNodeId: "and-1", fromPort: 0, toNodeId: "out-c", toPort: 0 },
      ],
    };
  }

  if (preset === "mux-2to1") {
    return {
      nodes: [
        { id: "in-a", type: "INPUT", label: "D0", x: 70, y: 70, inputs: [], outputs: [false], state: true },
        { id: "in-b", type: "INPUT", label: "D1", x: 70, y: 160, inputs: [], outputs: [false], state: false },
        { id: "in-s", type: "INPUT", label: "SEL", x: 70, y: 250, inputs: [], outputs: [false], state: false },
        { id: "mux-1", type: "MUX2", label: "2:1 MUX", x: 270, y: 150, inputs: [false, false, false], outputs: [false] },
        { id: "out-y", type: "OUTPUT", label: "Y", x: 470, y: 150, inputs: [false], outputs: [false] },
      ],
      wires: [
        { id: "w1", fromNodeId: "in-a", fromPort: 0, toNodeId: "mux-1", toPort: 0 },
        { id: "w2", fromNodeId: "in-b", fromPort: 0, toNodeId: "mux-1", toPort: 1 },
        { id: "w3", fromNodeId: "in-s", fromPort: 0, toNodeId: "mux-1", toPort: 2 },
        { id: "w4", fromNodeId: "mux-1", fromPort: 0, toNodeId: "out-y", toPort: 0 },
      ],
    };
  }

  // default xor-gate built from NAND/OR/AND or direct
  return {
    nodes: [
      { id: "in-a", type: "INPUT", label: "A", x: 70, y: 90, inputs: [], outputs: [false], state: true },
      { id: "in-b", type: "INPUT", label: "B", x: 70, y: 210, inputs: [], outputs: [false], state: false },
      { id: "g-1", type: "NAND", label: "NAND", x: 250, y: 150, inputs: [false, false], outputs: [false] },
      { id: "out-y", type: "OUTPUT", label: "OUT", x: 450, y: 150, inputs: [false], outputs: [false] },
    ],
    wires: [
      { id: "w1", fromNodeId: "in-a", fromPort: 0, toNodeId: "g-1", toPort: 0 },
      { id: "w2", fromNodeId: "in-b", fromPort: 0, toNodeId: "g-1", toPort: 1 },
      { id: "w3", fromNodeId: "g-1", fromPort: 0, toNodeId: "out-y", toPort: 0 },
    ],
  };
}
