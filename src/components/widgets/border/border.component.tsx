import type { GradientStop } from "../../../services/svg.service";
import GradientPath from "../gradient/gradient.component";

// Defaults live outside the component so the same array is reused every render.
// A new [] each render would look like a changed prop and redraw every time.
const DEFAULT_STOPS: GradientStop[] = [
  { offset: 0.0, color: [0.18, 0.18, 0.18, 1.0] },
  { offset: 0.5, color: [0.85, 0.85, 0.85, 1.0] },
  { offset: 1.0, color: [0.18, 0.18, 0.18, 1.0] },
];
const DEFAULT_FILL: [number, number, number, number] = [0, 0, 0, 0];

interface BorderProps {
  width: number;
  height: number;
  radius?: number;
  thickness?: number;
  stops?: GradientStop[];
  fill?: [number, number, number, number];
  debug?: boolean;
}

function Border({
  width,
  height,
  radius = 0,
  thickness = 6,
  stops = DEFAULT_STOPS,
  fill = DEFAULT_FILL,
  debug = false,
}: BorderProps) {
  const path = roundedRectPath(width, height, radius, thickness);

  return (
    <GradientPath
      canvasWidth={width}
      canvasHeight={height}
      path={path}
      thickness={thickness}
      stops={stops}
      fill={fill}
      debug={debug}
    />
  );
}

// radius is the OUTER corner radius, like CSS border-radius.
// The path runs down the middle of the stroke, so it's inset by half the
// thickness and its corner radius is (radius - half).
function roundedRectPath(
  width: number,
  height: number,
  radius: number,
  thickness: number,
): string {
  const half = thickness / 2;
  const left = half;
  const top = half;
  const right = width - half;
  const bottom = height - half;

  const maxR = Math.min(right - left, bottom - top) / 2;
  const r = Math.min(Math.max(radius - half, 0), maxR);

  // square corners — an arc with radius 0 is invalid
  if (r <= 0) {
    return `M ${left} ${top} L ${right} ${top} L ${right} ${bottom} L ${left} ${bottom} Z`;
  }

  return [
    `M ${left + r} ${top}`,
    `L ${right - r} ${top}`,
    `A ${r} ${r} 0 0 1 ${right} ${top + r}`,
    `L ${right} ${bottom - r}`,
    `A ${r} ${r} 0 0 1 ${right - r} ${bottom}`,
    `L ${left + r} ${bottom}`,
    `A ${r} ${r} 0 0 1 ${left} ${bottom - r}`,
    `L ${left} ${top + r}`,
    `A ${r} ${r} 0 0 1 ${left + r} ${top}`,
    `Z`,
  ].join(" ");
}

export default Border;
