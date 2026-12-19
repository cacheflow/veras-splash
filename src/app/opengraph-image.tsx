import { ImageResponse } from "next/og";

export const alt =
  "Veras: AI that helps protect your platform's community.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#fbfaf7",
        color: "#1c1917",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", color: "#1d6146", fontSize: 28 }}>
        VERAS · TRUST &amp; SAFETY FOR ONLINE PLATFORMS
      </div>
      <div
        style={{
          display: "flex",
          maxWidth: 1000,
          fontSize: 76,
          fontWeight: 600,
          letterSpacing: -3,
        }}
      >
        AI that helps protect your platform’s community.
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#57534e" }}>
        Watch account activity. Investigate with AI. Enforce your policies.
      </div>
    </div>,
    size,
  );
}
