"use client";

import AsciiCamera from "@/app/components/ascii-camera";

export default function AsciiCamApp() {
  return (
    <div className="space-y-3">
      <div className="inset-card px-3.5 py-2.5 text-xs text-[#B7D1CC]">
        <span className="font-mono text-[#E5B83F]">PRIVACY NOTICE:</span> Camera frames are
        processed locally in your browser via <code className="text-[#EAF4F1]">getUserMedia</code>{" "}
        and never leave your device.
      </div>
      <div className="inset-card overflow-hidden">
        <AsciiCamera />
      </div>
    </div>
  );
}
