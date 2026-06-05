"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "@/components/Button/Button";
import Copy from "@/components/Copy/Copy";
import {
  CLOCK_CENTER,
  CLOCK_OUTER_RADIUS,
  CLOCK_SVG_NS,
  createClockCenterDot,
  createClockHand,
  createClockNumber,
  createClockRing,
  createClockTick,
} from "@/lib/clockFaceSvg";
import { getReportVariant } from "@/data/reportVariants";

import "@/app/report/report.css";

gsap.registerPlugin(ScrollTrigger);

const REPORT_WIPE_START_ANGLE = 225;
const REPORT_CLOCK_SIZE = 600;

/**
 * @param {{ variant: string }} props
 */
export default function FieldReport({ variant }) {
  const config = getReportVariant(variant);
  const { hero, discovery, current, layers, dataBlocks } = config;

  const reportSectionRef = useRef(null);
  const reportClockSvgRef = useRef(null);

  useGSAP(
    () => {
      const reportSection = reportSectionRef.current;
      const reportClockSvg = reportClockSvgRef.current;
      if (!reportSection || !reportClockSvg) return;

      const reportLayers = [...reportSection.querySelectorAll(".report-img")];
      const reportWiperHand = reportSection.querySelector(".report-wiper-hand");
      const reportWiperFixed = reportSection.querySelector(
        ".report-wiper-fixed",
      );

      const reportWipeStartAngle = REPORT_WIPE_START_ANGLE;
      const reportTotal = layers.length;
      const reportSegmentSize = 1 / reportTotal;
      const reportCompassRotations = layers.map(
        (img) => img.compassRotation ?? 0,
      );
      let reportCompassPrevSegmentIndex = -1;

      while (reportClockSvg.firstChild)
        reportClockSvg.removeChild(reportClockSvg.firstChild);

      const reportClockDialGroup = document.createElementNS(
        CLOCK_SVG_NS,
        "g",
      );
      reportClockSvg.appendChild(reportClockDialGroup);

      reportClockDialGroup.appendChild(
        createClockRing(CLOCK_OUTER_RADIUS, "grey", 1, 0.45),
      );
      reportClockDialGroup.appendChild(
        createClockRing(CLOCK_OUTER_RADIUS - 52, "grey", 1, 0.25),
      );

      for (let i = 0; i < 60; i += 1) {
        reportClockDialGroup.appendChild(createClockTick(i));
      }

      for (let i = 1; i <= 12; i += 1) {
        reportClockDialGroup.appendChild(createClockNumber(i));
      }

      const reportHourHand = createClockHand(105, 6, "white");
      const reportMinuteHand = createClockHand(155, 4, "grey", 0.95);
      const reportAccentHand = createClockHand(190, 2, "#ffae00");
      reportClockSvg.appendChild(reportHourHand);
      reportClockSvg.appendChild(reportMinuteHand);
      reportClockSvg.appendChild(reportAccentHand);
      reportClockSvg.appendChild(createClockCenterDot(46, "white", 0.08));
      reportClockSvg.appendChild(createClockCenterDot(8, "white", 0.95));

      for (let i = 0; i < reportTotal; i++) {
        const reportClip = `conic-gradient(from ${reportWipeStartAngle}deg, #000 0deg, transparent 0deg)`;
        reportLayers[i].style.maskImage = reportClip;
        reportLayers[i].style.webkitMaskImage = reportClip;
      }

      gsap.set(reportWiperHand, { rotation: reportWipeStartAngle });
      gsap.set(reportWiperFixed, { opacity: 0 });
      gsap.set(reportLayers, { scale: 1.25 });

      function reportSetDialRotation(el, angle) {
        el.setAttributeNS(
          null,
          "transform",
          `rotate(${angle} ${CLOCK_CENTER} ${CLOCK_CENTER})`,
        );
      }

      const reportRingTweenState = {
        angle: reportCompassRotations[0] ?? 0,
      };
      reportSetDialRotation(reportClockDialGroup, reportRingTweenState.angle);

      function reportSetMask(el, angle) {
        const reportMask = `conic-gradient(from ${reportWipeStartAngle}deg, #000 ${angle}deg, transparent ${angle}deg)`;
        el.style.maskImage = reportMask;
        el.style.webkitMaskImage = reportMask;
      }

      function reportGetImageScale(imageIndex, segmentIndex, localProgress) {
        const reportCyclesAhead = segmentIndex - imageIndex;

        if (reportCyclesAhead < 0) return 1.25;
        if (reportCyclesAhead === 0) {
          return 1.25 - 0.125 * localProgress;
        }
        if (reportCyclesAhead === 1) {
          return 1.125 - 0.125 * localProgress;
        }
        return 1;
      }

      function reportOnScroll(progress) {
        const reportSegmentIndex = Math.min(
          Math.floor(progress / reportSegmentSize),
          reportTotal - 1,
        );
        if (reportCompassPrevSegmentIndex !== reportSegmentIndex) {
          reportCompassPrevSegmentIndex = reportSegmentIndex;
          const reportCompassTargetAngle =
            reportCompassRotations[reportSegmentIndex] ?? 0;
          gsap.to(reportRingTweenState, {
            angle: reportCompassTargetAngle,
            duration: 0.75,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => {
              reportSetDialRotation(
                reportClockDialGroup,
                reportRingTweenState.angle,
              );
            },
          });
        }
        const reportLocalProgress =
          (progress - reportSegmentIndex * reportSegmentSize) /
          reportSegmentSize;

        const reportAngle = reportLocalProgress * 360;

        const reportHandRotation =
          reportWipeStartAngle + reportSegmentIndex * 360 + reportAngle;
        gsap.set(reportWiperHand, { rotation: reportHandRotation });

        const reportIsWiping = reportAngle > 0 && reportAngle < 360;
        gsap.set(reportWiperFixed, { opacity: reportIsWiping ? 1 : 0 });

        for (let i = 0; i < reportTotal; i++) {
          if (i < reportSegmentIndex) {
            reportSetMask(reportLayers[i], 360);
          } else if (i === reportSegmentIndex) {
            reportSetMask(reportLayers[i], reportAngle);
          } else {
            reportSetMask(reportLayers[i], 0);
          }

          const reportZoomScale = reportGetImageScale(
            i,
            reportSegmentIndex,
            reportLocalProgress,
          );
          gsap.set(reportLayers[i], { scale: reportZoomScale });
        }

        const reportClockMinuteRotation = progress * 360 * 2;
        const reportClockHourRotation = reportClockMinuteRotation / 12;
        const reportClockAccentRotation = progress * 720;

        reportHourHand.setAttributeNS(
          null,
          "transform",
          `rotate(${reportClockHourRotation}, ${CLOCK_CENTER}, ${CLOCK_CENTER})`,
        );
        reportMinuteHand.setAttributeNS(
          null,
          "transform",
          `rotate(${reportClockMinuteRotation}, ${CLOCK_CENTER}, ${CLOCK_CENTER})`,
        );
        reportAccentHand.setAttributeNS(
          null,
          "transform",
          `rotate(${reportClockAccentRotation}, ${CLOCK_CENTER}, ${CLOCK_CENTER})`,
        );
      }

      reportOnScroll(0);

      const reportTotalScroll = window.innerHeight * 2 * reportTotal;
      const reportExtraScroll = window.innerHeight * 2;

      const reportScrollTrigger = ScrollTrigger.create({
        trigger: reportSection,
        start: "top top",
        end: `+=${reportTotalScroll + reportExtraScroll}`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          reportOnScroll(self.progress);
        },
      });

      return () => {
        reportScrollTrigger.kill();
        gsap.killTweensOf([reportRingTweenState]);
        while (reportClockSvg.firstChild)
          reportClockSvg.removeChild(reportClockSvg.firstChild);
      };
    },
    { scope: reportSectionRef, dependencies: [variant] },
  );

  return (
    <>
      <section className="report-hero">
        <div className="container">
          <div className="report-hero-grid">
            <div className="report-hero-image">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                className="report-hero-image-media"
              />
            </div>
            <div className="report-hero-right">
              <div className="report-header">
                <Copy animateOnScroll={false} delay={0.65}>
                  <h1 className="subheader">{hero.subheader}</h1>
                  <h1>{hero.title}</h1>
                </Copy>
              </div>
              <div className="report-hero-meta">
                <div className="report-hero-meta-left">
                  <Copy variant="flicker" delay={0.85} animateOnScroll={false}>
                    <p className="mono sm">{hero.metaLeft[0]}</p>
                    <p className="mono sm">{hero.metaLeft[1]}</p>
                  </Copy>
                </div>
                <div className="report-hero-meta-right">
                  <Copy variant="flicker" delay={0.85} animateOnScroll={false}>
                    <p className="mono sm">{hero.metaRight[0]}</p>
                    <p className="mono sm">{hero.metaRight[1]}</p>
                  </Copy>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="report-discovery">
        <div className="container">
          <div className="report-copy-grid">
            <div className="report-copy-empty" />
            <div className="report-copy-content">
              <Copy splitType="words">
                <h5 className="v2">{discovery.title}</h5>
              </Copy>
              <Copy splitType="lines">
                <p className="lg">{discovery.paragraphs[0]}</p>
              </Copy>

              <Copy splitType="lines">
                <p className="lg">{discovery.paragraphs[1]}</p>
              </Copy>
            </div>
          </div>
        </div>
      </section>

      <section className="report-section" ref={reportSectionRef}>
        <div className="report-canvas">
          <div className="report-layer">
            {layers.map((img, i) => (
              <div
                className="report-img"
                key={`${variant}-${img.src}-${i}`}
                style={{
                  zIndex: i,
                  maskImage: `conic-gradient(from ${REPORT_WIPE_START_ANGLE}deg, #000 0deg, transparent 0deg)`,
                  WebkitMaskImage: `conic-gradient(from ${REPORT_WIPE_START_ANGLE}deg, #000 0deg, transparent 0deg)`,
                }}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 100vmin"
                  className="report-img-media"
                />
                {dataBlocks[i]?.map((block, j) => (
                  <div
                    className={`report-data-block report-data-${block.position}`}
                    key={`${block.label}-${j}`}
                  >
                    <p className="sm">{block.label}</p>
                    <p className="mono">{block.value}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <svg
            ref={reportClockSvgRef}
            className="report-clock"
            width={REPORT_CLOCK_SIZE}
            height={REPORT_CLOCK_SIZE}
            viewBox={`0 0 ${REPORT_CLOCK_SIZE} ${REPORT_CLOCK_SIZE}`}
            xmlns="http://www.w3.org/2000/svg"
          />
          <div className="report-wiper-fixed">
            <div className="report-wiper-line">
              <div className="report-wiper-dot" />
            </div>
          </div>
          <div className="report-wiper-hand">
            <div className="report-wiper-line">
              <div className="report-wiper-dot" />
            </div>
          </div>
        </div>
      </section>

      <section className="report-current-conditions">
        <div className="container">
          <div className="report-copy-grid">
            <div className="report-copy-empty" />
            <div className="report-copy-content">
              <Copy splitType="words">
                <h5 className="v2">{current.title}</h5>
              </Copy>
              <Copy splitType="lines">
                <p className="lg">{current.paragraphs[0]}</p>
              </Copy>

              <Copy splitType="lines">
                <p className="lg">{current.paragraphs[1]}</p>
              </Copy>

              <Copy variant="slide" delay={0.5}>
                <Button href={current.ctaHref}>{current.ctaLabel}</Button>
              </Copy>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
