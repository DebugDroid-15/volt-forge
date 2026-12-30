export interface ControlParams {
  kp: number; // 0.2 to 8.0
  ki: number; // 0 to 4.0
  kd: number; // 0 to 3.0
  plantDamping: number; // 0.2 to 1.5
  setpoint: number; // 1.0
}

export interface ControlAnalysis {
  overshootPct: number;
  settlingTimeSec: number;
  steadyStateError: number;
  phaseMarginDeg: number;
  stepResponse: { tSec: number; output: number; setpoint: number }[];
}

export function analyzeControlSystem(params: ControlParams): ControlAnalysis {
  const { kp, ki, kd, plantDamping, setpoint } = params;
  const dt = 0.02;
  const steps = 150; // 3.0 seconds

  let y = 0;
  let yDot = 0;
  let integral = 0;
  let prevErr = setpoint;
  let maxY = 0;

  const stepResponse: ControlAnalysis["stepResponse"] = [];

  for (let i = 0; i <= steps; i++) {
    const tSec = Math.round(i * dt * 100) / 100;
    const err = setpoint - y;
    integral = Math.max(-5, Math.min(5, integral + err * dt));
    const deriv = (err - prevErr) / dt;
    prevErr = err;

    const u = kp * err + ki * integral + kd * deriv;
    // 2nd-order plant: y'' + 2*zeta*wn*y' + wn^2*y = wn^2*u (wn = 3.0 rad/s)
    const wn = 3.0;
    const yDdot = wn * wn * u - 2 * plantDamping * wn * yDot - wn * wn * y;
    yDot += yDdot * dt;
    y += yDot * dt;

    if (y > maxY) maxY = y;
    if (i % 3 === 0) {
      stepResponse.push({
        tSec,
        output: Math.round(y * 1000) / 1000,
        setpoint,
      });
    }
  }

  const overshootPct = Math.max(0, Math.round(((maxY - setpoint) / setpoint) * 1000) / 10);
  const steadyStateError = Math.round(Math.abs(setpoint - y) * 1000) / 1000;

  // Estimate settling time within +/- 2% band
  let settlingTimeSec = 3.0;
  for (let i = stepResponse.length - 1; i >= 0; i--) {
    if (Math.abs(stepResponse[i].output - setpoint) > 0.02 * setpoint) {
      settlingTimeSec = stepResponse[Math.min(stepResponse.length - 1, i + 1)].tSec;
      break;
    }
    if (i === 0) settlingTimeSec = 0.2;
  }

  const phaseMarginDeg = Math.round(
    Math.max(5, Math.min(88, 35 + kd * 18 - kp * 3.5 - ki * 4 + plantDamping * 14)) * 10
  ) / 10;

  return {
    overshootPct,
    settlingTimeSec,
    steadyStateError,
    phaseMarginDeg,
    stepResponse,
  };
}
