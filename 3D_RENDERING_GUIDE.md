# VOLT FORGE — 3D Rendering Guide

## Reusable 3D Engine (`src/components/3d/`)

- **`SceneCanvas.tsx`**: Single shared `<Canvas>` wrapper with `localClippingEnabled: true`, adaptive DPR (`[1, 2]` in HQ mode, `[1, 1.25]` in ECO/mobile mode), infinite reference grid toggle, and Suspense boundary.
- **`SceneLighting.tsx`**: Cleanroom studio lighting (ambient, hemisphere, key directional with optional shadow maps, rim fill, and `ContactShadows` in HQ mode).
- **`CameraController.tsx`**: Smooth `OrbitControls` with damping, zoom bounds (`1.1` to `10`), and smooth lerp transitions between `ISO`, `TOP`, `SIDE`, and `MICRO` camera presets.
- **`InspectionControls.tsx`**: Compact toolbar shared across all 8 labs providing camera presets, reset, Exploded View, Section Cut, 3D Labels, Grid, Studio Lighting, Play/Pause, and HQ/ECO quality toggle.
- **`MaterialLibrary.ts`**: Physically differentiated PBR material presets for Silicon, SiO2, Si3N4, Polysilicon, Photoresist, N+/P+ doped silicon, Copper, Aluminium, Gold, ILD, and PCB substrate.
- **`SimulationParticles.tsx`**: Single `InstancedMesh` particle engine for ion implantation beams, wafer rinse, MOSFET/diode carrier drift, and analog current flow.

## Performance & Lazy Loading

- All 8 3D scenes in `src/scenes/` are dynamically imported (`next/dynamic` with `ssr: false`) so only the active laboratory's WebGL scene is loaded.
- Particle systems use `InstancedMesh` (1 draw call per system) rather than individual React meshes.
- ECO mode reduces DPR and disables shadow maps & contact shadows for mobile/low-power devices.
