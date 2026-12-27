import { ImageResponse } from "next/og";
import { mark, wordmark } from "@/components/ui/logo-shapes";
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
            gap: 24,
          }}
        >
          <svg width="59" height="64" viewBox={mark.viewBox}>
            <defs>
              <linearGradient id="mark" gradientUnits="userSpaceOnUse" x1="16" y1="8" x2="70" y2="92">
                {mark.gradient.map((stop) => (
                  <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
                ))}
              </linearGradient>
            </defs>
            <path
              d={mark.ring}
              fill="none"
              stroke="url(#mark)"
              strokeWidth={mark.ringWidth}
              strokeLinecap="round"
            />
            <circle cx={mark.dot.cx} cy={mark.dot.cy} r={mark.dot.r} fill="url(#mark)" />
          </svg>
          <svg width="232" height="28" viewBox={wordmark.viewBox}>
            <path d={wordmark.c} fill="none" stroke="white" strokeWidth={wordmark.strokeWidth} />
            <circle
              cx={wordmark.o.cx}
              cy={wordmark.o.cy}
              r={wordmark.o.r}
              fill="none"
              stroke="white"
              strokeWidth={wordmark.strokeWidth}
            />
            <path d={wordmark.ddif} fill="white" fillRule="evenodd" />
            <path d={wordmark.y} fill="#b794f6" />
          </svg>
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
