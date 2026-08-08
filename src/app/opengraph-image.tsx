import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          padding: "80px 96px",
          background: "linear-gradient(135deg, #0a1f33 0%, #0f2a43 55%, #0d9488 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 40,
            fontWeight: 800,
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#14b8a6",
              color: "#0a1f33",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            C
          </div>
          {site.name}
          <span style={{ color: "#5eead4" }}>.in</span>
        </div>
        <div style={{ display: "flex", fontSize: 52, fontWeight: 800, color: "white", maxWidth: 980 }}>
          {site.tagline}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1", maxWidth: 900 }}>
          {site.subTagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
