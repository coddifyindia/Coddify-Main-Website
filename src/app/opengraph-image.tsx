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
          background: "radial-gradient(circle at 85% 10%, #4b2399 0%, #221640 40%, #150c27 75%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 40,
            fontWeight: 800,
            color: "white",
          }}
        >
          <svg width="56" height="56" viewBox="0 0 100 100">
            <path
              d="M70 24 A35 35 0 1 0 70 76"
              fill="none"
              stroke="#9b6bef"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <circle cx="78" cy="50" r="8" fill="#b794f6" />
          </svg>
          <span style={{ letterSpacing: 8 }}>CODDIF</span>
          <span style={{ color: "#b794f6", letterSpacing: 8, marginLeft: -12 }}>Y</span>
        </div>
        <div style={{ display: "flex", fontSize: 52, fontWeight: 800, color: "white", maxWidth: 980 }}>
          {site.tagline}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#c7bfdd", maxWidth: 900 }}>
          {site.subTagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
