/**
 * The Coddify logo as vector shapes, measured from the original artwork (the cover of the
 * "How we work" deck). Used by the site logo, the favicon and the link preview image, so the
 * mark is identical everywhere.
 */

/** The "C with a dot": an open ring and a dot that sits inside the opening. Drawn in 92 x 100. */
export const mark = {
  viewBox: "0 0 92 100",
  ring: "M79.8 20.2 A42.2 42.2 0 1 0 79.8 79.8",
  ringWidth: 15.6,
  dot: { cx: 83.4, cy: 50, r: 8.6 },
  gradient: [
    { offset: "0%", color: "#d184f6" },
    { offset: "45%", color: "#9349dc" },
    { offset: "100%", color: "#5b21a8" },
  ],
} as const;

const D = (x: number) =>
  `M${x} 3 h61.5 a73.5 73.5 0 0 1 0 147 h-61.5 z M${x + 20.5} 23.5 v106 h41 a53 53 0 0 0 0 -106 z`;

/** The spaced CODDIFY lettering. Drawn in 1263 x 152; the final Y is separate as it has its own colour. */
export const wordmark = {
  viewBox: "0 0 1263 152",
  strokeWidth: 20.5,
  c: "M122.5 29.5 A65.75 65.75 0 1 0 122.5 122.5",
  o: { cx: 279.5, cy: 76, r: 65.75 },
  ddif: [
    D(432),
    D(646),
    "M860.5 3 h20.5 v147 h-20.5 z",
    "M970 3 h104 v20.5 h-83.5 v45.5 h73.5 v20 h-73.5 v61 h-20.5 z",
  ].join(" "),
  y: "M1130 3 h24 l42.5 69 l42.5 -69 h24 l-56.5 90 v57 h-20 v-57 z",
} as const;
