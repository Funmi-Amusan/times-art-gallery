"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../Button/Button";
import Copy from "../Copy/Copy";
import {
  CLOCK_CENTER,
  CLOCK_OUTER_RADIUS,
  createClockCenterDot,
  createClockHand,
  createClockNumber,
  createClockRing,
  createClockTick,
} from "@/lib/clockFaceSvg";

gsap.registerPlugin(ScrollTrigger);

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

        svg.appendChild(createClockRing(CLOCK_OUTER_RADIUS, "grey", 1, 0.45));
        svg.appendChild(
          createClockRing(CLOCK_OUTER_RADIUS - 52, "grey", 1, 0.25),
        );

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
              `rotate(${hourRotation}, ${CLOCK_CENTER}, ${CLOCK_CENTER})`,
            );

            ctaMinuteHandRef.current?.setAttributeNS(
              null,
              "transform",
              `rotate(${minuteRotation}, ${CLOCK_CENTER}, ${CLOCK_CENTER})`,
            );

            ctaAccentHandRef.current?.setAttributeNS(
              null,
              "transform",
              `rotate(${accentRotation}, ${CLOCK_CENTER}, ${CLOCK_CENTER})`,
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
    <section className="cta relative mt-[-0.75rem] h-svh w-full bg-base-200 p-3" ref={ctaRef}>
      <div className="container relative mx-auto flex h-full w-full max-w-[2000px] items-end justify-center rounded-xl bg-base-400 p-3">
        <div className="cta-inner absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-6">
          <Copy splitType="words">
            <h6 className="font-palace text-[clamp(2rem,4vw,4rem)] leading-none tracking-[-0.03em] text-base-100 uppercase">Plan Your Visit</h6>
          </Copy>

          <div className="cta-compass flex items-center justify-center">
            <svg
              ref={ctaCompassRef}
              id="cta-compass-svg"
              className="h-[300px] w-[300px] sm:h-[500px] sm:w-[500px]"
              width="600"
              height="600"
              viewBox="0 0 600 600"
              xmlns="http://www.w3.org/2000/svg"
            />
          </div>

          <Button href="/contact" theme="dark">
            Reserve your visit
          </Button>
        </div>

        <div className="cta-footer flex w-full items-center justify-between p-1.5 text-base-100">
          <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">/ Find us /</p>
          <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">/ We reply with care /</p>
        </div>
      </div>
    </section>
  );
}
