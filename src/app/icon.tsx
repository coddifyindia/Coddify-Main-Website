import { ImageResponse } from "next/og";
import { mark } from "@/components/ui/logo-shapes";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Favicon: the Coddify "C with a dot" mark on the brand ink background.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#150c27",
          borderRadius: 7,
        }}
      >
        <svg width="22" height="24" viewBox={mark.viewBox}>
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
      </div>
    ),
    { ...size },
  );
}
