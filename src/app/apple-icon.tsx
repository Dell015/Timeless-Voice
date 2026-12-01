import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, width: "100%", height: "100%", backgroundColor: "#0F0E0C" }}>
      {[43, 76, 112, 79, 47, 72, 40].map(height => (
        <div key={height} style={{ width: 12, height, borderRadius: 6, backgroundColor: "#C8A24A" }} />
      ))}
    </div>,
    size,
  );
}
