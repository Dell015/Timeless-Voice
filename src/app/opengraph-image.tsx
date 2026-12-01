import { ImageResponse } from "next/og";

export const alt = "Timeless Voice — Event Hosting & Voice-Over by Sander";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 96, background: "#0F0E0C", color: "#F3EEE4" }}>
      <div style={{ display: "flex", fontSize: 98, lineHeight: 1.12, fontWeight: 700 }}>
        <span>Timeless</span><span style={{ color: "#C8A24A", marginLeft: 24 }}>Voice</span>
      </div>
      <div style={{ fontSize: 36, marginTop: 30 }}>Event Hosting &amp; Voice-Over by Sander</div>
      <div style={{ fontSize: 27, color: "#C8A24A", marginTop: 54 }}>Tuguegarao, Cagayan and Isabela</div>
    </div>,
    size,
  );
}
