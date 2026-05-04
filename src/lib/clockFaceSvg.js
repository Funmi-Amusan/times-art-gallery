/** Shared procedural SVG clock face (used by CTA and Report). */

export const CLOCK_SVG_NS = "http://www.w3.org/2000/svg";
export const CLOCK_CENTER = 300;
export const CLOCK_OUTER_RADIUS = 245;
export const CLOCK_NUMBER_RADIUS = 180;

export function polarToPoint(angle, radius) {
  const rad = ((angle - 90) * Math.PI) / 180;

  return {
    x: CLOCK_CENTER + radius * Math.cos(rad),
    y: CLOCK_CENTER + radius * Math.sin(rad),
  };
}

export function createClockRing(radius, stroke, strokeWidth, opacity = 1) {
  const ring = document.createElementNS(CLOCK_SVG_NS, "circle");
  ring.setAttributeNS(null, "cx", CLOCK_CENTER);
  ring.setAttributeNS(null, "cy", CLOCK_CENTER);
  ring.setAttributeNS(null, "r", radius);
  ring.setAttributeNS(null, "fill", "none");
  ring.setAttributeNS(null, "stroke", stroke);
  ring.setAttributeNS(null, "stroke-width", strokeWidth);
  ring.setAttributeNS(null, "stroke-opacity", opacity);
  return ring;
}

export function createClockTick(index) {
  const angle = index * 6;
  const isMajor = index % 5 === 0;

  const start = polarToPoint(
    angle,
    isMajor ? CLOCK_OUTER_RADIUS - 36 : CLOCK_OUTER_RADIUS - 20,
  );
  const end = polarToPoint(angle, CLOCK_OUTER_RADIUS);

  const tick = document.createElementNS(CLOCK_SVG_NS, "line");
  tick.setAttributeNS(null, "x1", start.x);
  tick.setAttributeNS(null, "y1", start.y);
  tick.setAttributeNS(null, "x2", end.x);
  tick.setAttributeNS(null, "y2", end.y);
  tick.setAttributeNS(null, "stroke", isMajor ? "white" : "grey");
  tick.setAttributeNS(null, "stroke-width", isMajor ? 3 : 1);
  tick.setAttributeNS(null, "stroke-opacity", isMajor ? 1 : 0.8);
  return tick;
}

export function createClockNumber(value) {
  const angle = value * 30;
  const point = polarToPoint(angle, CLOCK_NUMBER_RADIUS);

  const label = document.createElementNS(CLOCK_SVG_NS, "text");
  label.setAttributeNS(null, "x", point.x);
  label.setAttributeNS(null, "y", point.y);
  label.setAttributeNS(null, "font-size", value % 3 === 0 ? "28px" : "18px");
  label.setAttributeNS(null, "font-family", "DMMono, Arial, sans-serif");
  label.setAttributeNS(null, "fill", value % 3 === 0 ? "white" : "grey");
  label.setAttributeNS(null, "text-anchor", "middle");
  label.setAttributeNS(null, "dominant-baseline", "central");
  label.appendChild(document.createTextNode(value));
  return label;
}

export function createClockHand(length, width, color, opacity = 1) {
  const hand = document.createElementNS(CLOCK_SVG_NS, "line");
  hand.setAttributeNS(null, "x1", CLOCK_CENTER);
  hand.setAttributeNS(null, "y1", CLOCK_CENTER);
  hand.setAttributeNS(null, "x2", CLOCK_CENTER);
  hand.setAttributeNS(null, "y2", CLOCK_CENTER - length);
  hand.setAttributeNS(null, "stroke", color);
  hand.setAttributeNS(null, "stroke-width", width);
  hand.setAttributeNS(null, "stroke-opacity", opacity);
  hand.setAttributeNS(null, "stroke-linecap", "round");
  return hand;
}

export function createClockCenterDot(radius, fill, opacity = 1) {
  const dot = document.createElementNS(CLOCK_SVG_NS, "circle");
  dot.setAttributeNS(null, "cx", CLOCK_CENTER);
  dot.setAttributeNS(null, "cy", CLOCK_CENTER);
  dot.setAttributeNS(null, "r", radius);
  dot.setAttributeNS(null, "fill", fill);
  dot.setAttributeNS(null, "fill-opacity", opacity);
  return dot;
}
