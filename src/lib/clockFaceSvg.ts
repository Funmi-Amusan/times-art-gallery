/** Shared procedural SVG clock face (used by CTA and Report). */

export const CLOCK_SVG_NS = "http://www.w3.org/2000/svg";
export const CLOCK_CENTER = 300;
export const CLOCK_OUTER_RADIUS = 245;
export const CLOCK_NUMBER_RADIUS = 180;

function setSvgAttribute(
  element: SVGElement,
  name: string,
  value: string | number,
) {
  element.setAttributeNS(null, name, String(value));
}

export function polarToPoint(
  angle: number,
  radius: number,
): { x: number; y: number } {
  const rad = ((angle - 90) * Math.PI) / 180;

  return {
    x: CLOCK_CENTER + radius * Math.cos(rad),
    y: CLOCK_CENTER + radius * Math.sin(rad),
  };
}

export function createClockRing(
  radius: number,
  stroke: string,
  strokeWidth: number,
  opacity = 1,
) {
  const ring = document.createElementNS(CLOCK_SVG_NS, "circle");
  setSvgAttribute(ring, "cx", CLOCK_CENTER);
  setSvgAttribute(ring, "cy", CLOCK_CENTER);
  setSvgAttribute(ring, "r", radius);
  setSvgAttribute(ring, "fill", "none");
  setSvgAttribute(ring, "stroke", stroke);
  setSvgAttribute(ring, "stroke-width", strokeWidth);
  setSvgAttribute(ring, "stroke-opacity", opacity);
  return ring;
}

export function createClockTick(index: number) {
  const angle = index * 6;
  const isMajor = index % 5 === 0;

  const start = polarToPoint(
    angle,
    isMajor ? CLOCK_OUTER_RADIUS - 36 : CLOCK_OUTER_RADIUS - 20,
  );
  const end = polarToPoint(angle, CLOCK_OUTER_RADIUS);

  const tick = document.createElementNS(CLOCK_SVG_NS, "line");
  setSvgAttribute(tick, "x1", start.x);
  setSvgAttribute(tick, "y1", start.y);
  setSvgAttribute(tick, "x2", end.x);
  setSvgAttribute(tick, "y2", end.y);
  setSvgAttribute(tick, "stroke", isMajor ? "white" : "grey");
  setSvgAttribute(tick, "stroke-width", isMajor ? 3 : 1);
  setSvgAttribute(tick, "stroke-opacity", isMajor ? 1 : 0.8);
  return tick;
}

export function createClockNumber(value: number) {
  const angle = value * 30;
  const point = polarToPoint(angle, CLOCK_NUMBER_RADIUS);

  const label = document.createElementNS(CLOCK_SVG_NS, "text");
  setSvgAttribute(label, "x", point.x);
  setSvgAttribute(label, "y", point.y);
  label.setAttributeNS(null, "font-size", value % 3 === 0 ? "28px" : "18px");
  label.setAttributeNS(null, "font-family", "DMMono, Arial, sans-serif");
  label.setAttributeNS(null, "fill", value % 3 === 0 ? "white" : "grey");
  label.setAttributeNS(null, "text-anchor", "middle");
  label.setAttributeNS(null, "dominant-baseline", "central");
  label.appendChild(document.createTextNode(String(value)));
  return label;
}

export function createClockHand(
  length: number,
  width: number,
  color: string,
  opacity = 1,
) {
  const hand = document.createElementNS(CLOCK_SVG_NS, "line");
  setSvgAttribute(hand, "x1", CLOCK_CENTER);
  setSvgAttribute(hand, "y1", CLOCK_CENTER);
  setSvgAttribute(hand, "x2", CLOCK_CENTER);
  setSvgAttribute(hand, "y2", CLOCK_CENTER - length);
  setSvgAttribute(hand, "stroke", color);
  setSvgAttribute(hand, "stroke-width", width);
  setSvgAttribute(hand, "stroke-opacity", opacity);
  setSvgAttribute(hand, "stroke-linecap", "round");
  return hand;
}

export function createClockCenterDot(
  radius: number,
  fill: string,
  opacity = 1,
) {
  const dot = document.createElementNS(CLOCK_SVG_NS, "circle");
  setSvgAttribute(dot, "cx", CLOCK_CENTER);
  setSvgAttribute(dot, "cy", CLOCK_CENTER);
  setSvgAttribute(dot, "r", radius);
  setSvgAttribute(dot, "fill", fill);
  setSvgAttribute(dot, "fill-opacity", opacity);
  return dot;
}
