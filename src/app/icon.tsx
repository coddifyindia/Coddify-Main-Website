import { ImageResponse } from "next/og";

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
        <svg width="26" height="26" viewBox="0 0 100 100">
          <path
            d="M70 24 A35 35 0 1 0 70 76"
            fill="none"
            stroke="#9b6bef"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <circle cx="78" cy="50" r="9" fill="#b794f6" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
