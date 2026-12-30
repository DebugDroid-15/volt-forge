"use client";

import React from "react";
import { GraphicsQuality } from "./GraphicsConfig";

interface PostProcessingOverlayProps {
  quality: GraphicsQuality;
  accentColor: string;
  milestoneActive?: boolean;
}

/**
 * Clean university-lab optical framing overlay.
 */
export function PostProcessingOverlay({
  quality,
  accentColor,
  milestoneActive = false,
}: PostProcessingOverlayProps) {
  if (quality !== "HIGH" || !milestoneActive) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      <div
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] opacity-35 blur-[1px] transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent 5%, ${accentColor} 50%, transparent 95%)`,
        }}
      />
    </div>
  );
}
