# VOLT FORGE — System Architecture

## Overview

VOLT FORGE separates **deterministic simulation math** from **React/WebGL rendering** and **progression state**, making the codebase testable, modular, and ready for future cloud persistence.

## Directory Structure

- `src/app/` — Next.js App Router pages:
  - `/` (`page.tsx`) — Landing page with interactive 3D wafer hero.
  - `/campus` (`campus/page.tsx`) — Engineering Campus Dashboard with lab unlock & mission tracking.
  - `/labs/[labId]` (`labs/[labId]/page.tsx`) — Dynamic laboratory host with model-transparency banner and unlock gate.
  - `/profile` (`profile/page.tsx`) — Callsign, achievements, saved experiments vault, and local reset.
- `src/lib/simulators/` — Pure, framework-agnostic TypeScript simulation engines:
  - `siliconFoundry.ts`, `devicePhysics.ts`, `digitalLogic.ts`, `vlsiStudio.ts`, `analogCircuit.ts`, `signalsSystems.ts`, `memoryArchitecture.ts`, `chipArchitect.ts`.
- `src/components/3d/` — Shared Three.js / React Three Fiber 3D engine (`SceneCanvas.tsx`, `SceneLighting.tsx`, `CameraController.tsx`, `InspectionControls.tsx`, `MaterialLibrary.ts`, `SimulationParticles.tsx`).
- `src/scenes/` — Dedicated lazy-loaded 3D laboratory scenes (`silicon/`, `semiconductor/`, `digital-logic/`, `vlsi/`, `analog/`, `signals/`, `memory/`, `chip/`).
- `src/components/labs/` — Interactive UI, 2D/2.5D/3D viewports, and Recharts engineering plots for each of the 8 laboratories.
- `src/store/useVoltForgeStore.ts` — Zustand store persisted to `localStorage` (`volt-forge-profile-v1`).
- `src/lib/persistence.ts` — `PersistenceAdapter` interface (`local` implemented; designed for future `supabase` auth/multiplayer drop-in).

## Visualization Stack

- **PixiJS (`pixi.js`)**: 2D hardware grid & canvas layer in Digital Logic Foundry.
- **Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`)**: Interactive 3D wafer hero, 3D fabricated wafer stack, 3D MOSFET channel visualization, and 3D SoC package view.
- **Recharts (`recharts`)**: Live MOSFET/Diode I-V curves, Analog oscilloscope & Bode plots, Signals time-domain & DFT spectrum charts.

## Future Supabase Integration

Implement `PersistenceAdapter` in `src/lib/persistence.ts` backed by Supabase Auth + Postgres (`profiles`, `saved_experiments`, `mission_progress`) without altering any simulator engine or lab UI component.
