"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../Button/Button";
import Copy from "../Copy/Copy";

import "./CTA.css";

gsap.registerPlugin(ScrollTrigger);

const CTA_SVG_NS = "http://www.w3.org/2000/svg";
const CTA_CENTER = 300;
const CTA_OUTER_RADIUS = 245;
const CTA_NUMBER_RADIUS = 180;

function polarToPoint(angle, radius) {
  const rad = ((angle - 90) * Math.PI) / 180;

  return {
    x: CTA_CENTER + radius * Math.cos(rad),
    y: CTA_CENTER + radius * Math.sin(rad),
  };
}

function createClockRing(radius, stroke, strokeWidth, opacity = 1) {
  const ring = document.createElementNS(CTA_SVG_NS, "circle");
  ring.setAttributeNS(null, "cx", CTA_CENTER);
  ring.setAttributeNS(null, "cy", CTA_CENTER);
  ring.setAttributeNS(null, "r", radius);
  ring.setAttributeNS(null, "fill", "none");
  ring.setAttributeNS(null, "stroke", stroke);
  ring.setAttributeNS(null, "stroke-width", strokeWidth);
  ring.setAttributeNS(null, "stroke-opacity", opacity);
  return ring;
}

function createClockTick(index) {
  const angle = index * 6;
  const isMajor = index % 5 === 0;

  const start = polarToPoint(
    angle,
    isMajor ? CTA_OUTER_RADIUS - 36 : CTA_OUTER_RADIUS - 20,
  );
  const end = polarToPoint(angle, CTA_OUTER_RADIUS);

  const tick = document.createElementNS(CTA_SVG_NS, "line");
  tick.setAttributeNS(null, "x1", start.x);
  tick.setAttributeNS(null, "y1", start.y);
  tick.setAttributeNS(null, "x2", end.x);
  tick.setAttributeNS(null, "y2", end.y);
  tick.setAttributeNS(null, "stroke", isMajor ? "white" : "grey");
  tick.setAttributeNS(null, "stroke-width", isMajor ? 3 : 1);
  tick.setAttributeNS(null, "stroke-opacity", isMajor ? 1 : 0.8);
  return tick;
}

function createClockNumber(value) {
  const angle = value * 30;
  const point = polarToPoint(angle, CTA_NUMBER_RADIUS);

  const label = document.createElementNS(CTA_SVG_NS, "text");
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

function createClockHand(length, width, color, opacity = 1) {
  const hand = document.createElementNS(CTA_SVG_NS, "line");
  hand.setAttributeNS(null, "x1", CTA_CENTER);
  hand.setAttributeNS(null, "y1", CTA_CENTER);
  hand.setAttributeNS(null, "x2", CTA_CENTER);
  hand.setAttributeNS(null, "y2", CTA_CENTER - length);
  hand.setAttributeNS(null, "stroke", color);
  hand.setAttributeNS(null, "stroke-width", width);
  hand.setAttributeNS(null, "stroke-opacity", opacity);
  hand.setAttributeNS(null, "stroke-linecap", "round");
  return hand;
}

function createClockCenterDot(radius, fill, opacity = 1) {
  const dot = document.createElementNS(CTA_SVG_NS, "circle");
  dot.setAttributeNS(null, "cx", CTA_CENTER);
  dot.setAttributeNS(null, "cy", CTA_CENTER);
  dot.setAttributeNS(null, "r", radius);
  dot.setAttributeNS(null, "fill", fill);
  dot.setAttributeNS(null, "fill-opacity", opacity);
  return dot;
}

export default function CTA() {
  const ctaRef = useRef(null);
  const ctaCompassRef = useRef(null);
  const ctaHourHandRef = useRef(null);
  const ctaMinuteHandRef = useRef(null);
  const ctaAccentHandRef = useRef(null);

  useGSAP(
    () => {
      const svg = ctaCompassRef.current;
      if (!svg) return;

      let ctaTrigger;

      function setup() {
        cleanup();

        while (svg.firstChild) svg.removeChild(svg.firstChild);

        svg.appendChild(createClockRing(CTA_OUTER_RADIUS, "grey", 1, 0.45));
        svg.appendChild(createClockRing(CTA_OUTER_RADIUS - 52, "grey", 1, 0.25));

        for (let i = 0; i < 60; i += 1) {
          svg.appendChild(createClockTick(i));
        }

        for (let i = 1; i <= 12; i += 1) {
          svg.appendChild(createClockNumber(i));
        }

        const hourHand = createClockHand(105, 6, "white");
        const minuteHand = createClockHand(155, 4, "grey", 0.95);
        const accentHand = createClockHand(190, 2, "#ffae00");

        ctaHourHandRef.current = hourHand;
        ctaMinuteHandRef.current = minuteHand;
        ctaAccentHandRef.current = accentHand;

        svg.appendChild(hourHand);
        svg.appendChild(minuteHand);
        svg.appendChild(accentHand);

        svg.appendChild(createClockCenterDot(46, "white", 0.08));
        svg.appendChild(createClockCenterDot(8, "white", 0.95));

        ctaTrigger = ScrollTrigger.create({
          trigger: ctaRef.current,
          start: "top 75%",
          end: "bottom 25%",
          scrub: true,
          onUpdate: (self) => {
            const minuteRotation = self.progress * 360;
            const hourRotation = minuteRotation / 12;
            const accentRotation = self.progress * 720;

            ctaHourHandRef.current?.setAttributeNS(
              null,
              "transform",
              `rotate(${hourRotation}, ${CTA_CENTER}, ${CTA_CENTER})`,
            );

            ctaMinuteHandRef.current?.setAttributeNS(
              null,
              "transform",
              `rotate(${minuteRotation}, ${CTA_CENTER}, ${CTA_CENTER})`,
            );

            ctaAccentHandRef.current?.setAttributeNS(
              null,
              "transform",
              `rotate(${accentRotation}, ${CTA_CENTER}, ${CTA_CENTER})`,
            );
          },
        });
      }

      function cleanup() {
        ctaTrigger?.kill();
        ctaTrigger = null;
      }

      setup();

      let ctaResizeTimer;
      const handleCtaResize = () => {
        clearTimeout(ctaResizeTimer);
        ctaResizeTimer = setTimeout(setup, 250);
      };

      window.addEventListener("resize", handleCtaResize);

      return () => {
        cleanup();
        clearTimeout(ctaResizeTimer);
        window.removeEventListener("resize", handleCtaResize);
        while (svg.firstChild) svg.removeChild(svg.firstChild);
      };
    },
    { scope: ctaRef },
  );

  return (
    <section className="cta" ref={ctaRef}>
      <div className="container">
        <div className="cta-inner">
          <Copy splitType="words">
            <h6>Plan Your Visit</h6>
          </Copy>

          <div className="cta-compass">
            <svg
              ref={ctaCompassRef}
              id="cta-compass-svg"
              width="600"
              height="600"
              viewBox="0 0 600 600"
              xmlns="http://www.w3.org/2000/svg"
            />
          </div>

          <Button href="/transmit" theme="dark">
            Reserve your visit
          </Button>
        </div>

        <div className="cta-footer">
          <p className="mono sm">/ Find us /</p>
          <p className="mono sm">/ We reply with care /</p>
        </div>
      </div>
    </section>
  );
}