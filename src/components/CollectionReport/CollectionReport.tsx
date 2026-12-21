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

gsap.registerPlugin(ScrollTrigger);

const REPORT_WIPE_START_ANGLE = 225;
const REPORT_CLOCK_SIZE = 600;

/**
 * @param {{ variant: string }} props
 */
export default function CollectionReport({ variant }) {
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
      <section className="report-hero relative h-svh w-full bg-base-400">
        <div className="container relative mx-auto flex h-full w-full max-w-[2000px] p-3">
          <div className="report-hero-grid grid h-full w-full grid-cols-2 gap-3 max-[1000px]:grid-cols-1 max-[1000px]:grid-rows-[1fr_auto]">
            <div className="report-hero-image relative h-full w-full overflow-hidden rounded-md before:absolute before:inset-0 before:z-10 before:content-[''] before:bg-[linear-gradient(to_top,rgba(15,15,15,0.1)_0%,rgba(15,15,15,0.05)_30%,rgba(15,15,15,0.05)_70%,rgba(15,15,15,0.1)_100%)]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                className="report-hero-image-media object-cover"
              />
            </div>
            <div className="report-hero-right flex flex-col justify-end p-3 max-[1000px]:p-4">
              <div className="report-header absolute top-1/2 px-8 -translate-y-1/2 text-center text-base-100 max-[1000px]:px-6">
                <Copy animateOnScroll={false} delay={0.65}>
                  <h1 className="subheader w-full font-bellefair text-[clamp(1.5rem,3vw,5rem)] leading-[1.25] text-base-300 italic normal-case">{hero.subheader}</h1>
                  <h1 className="font-palace text-[clamp(4rem,8vw,8rem)] leading-[0.85] tracking-[-0.03em] text-base-300 uppercase">{hero.title}</h1>
                </Copy>
              </div>
              <div className="report-hero-meta flex items-end justify-between">
                <div className="report-hero-meta-left flex flex-col text-base-100 opacity-50">
                  <Copy variant="flicker" delay={0.85} animateOnScroll={false}>
                    <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{hero.metaLeft[0]}</p>
                    <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{hero.metaLeft[1]}</p>
                  </Copy>
                </div>
                <div className="report-hero-meta-right flex flex-col text-right text-base-100 opacity-50">
                  <Copy variant="flicker" delay={0.85} animateOnScroll={false}>
                    <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{hero.metaRight[0]}</p>
                    <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{hero.metaRight[1]}</p>
                  </Copy>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="report-discovery relative w-full bg-base-200 py-[15svh] px-3 max-[1000px]:py-[10svh]">
        <div className="container relative mx-auto h-full w-full max-w-[2000px] p-3">
          <div className="report-copy-grid grid w-full grid-cols-2 gap-3 max-[1000px]:grid-cols-1">
            <div className="report-copy-empty" />
            <div className="report-copy-content flex flex-col gap-6">
              <Copy splitType="words">
                <h5 className="v2 font-bellefair text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.06em] normal-case">{discovery.title}</h5>
              </Copy>
              <Copy splitType="lines">
                <p className="max-w-[540px] font-bellefair text-[1.5rem] tracking-[-0.02em] opacity-70">{discovery.paragraphs[0]}</p>
              </Copy>

              <Copy splitType="lines">
                <p className="max-w-[540px] font-bellefair text-[1.5rem] tracking-[-0.02em] opacity-70">{discovery.paragraphs[1]}</p>
              </Copy>
            </div>
          </div>
        </div>
      </section>

      <section className="report-section relative h-screen w-full overflow-hidden bg-base-400" ref={reportSectionRef}>
        <div className="report-canvas relative grid h-full w-full grid-cols-1 grid-rows-[100%] place-items-center overflow-hidden">
          <div className="report-layer relative col-start-1 row-start-1 h-full w-full">
            {layers.map((img, i) => (
              <div
                className="report-img absolute inset-0 h-full w-full overflow-hidden before:absolute before:inset-0 before:z-10 before:content-[''] before:pointer-events-none before:bg-[linear-gradient(to_top,rgba(15,15,15,0.8)_0%,rgba(15,15,15,0.2)_30%,rgba(15,15,15,0.2)_70%,rgba(15,15,15,0.4)_100%)]"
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
                  className="report-img-media object-cover"
                />
                {dataBlocks[i]?.map((block, j) => (
                  <div
                    className={`report-data-block absolute z-5 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-[0.1875rem] pointer-events-none ${
                      block.position === "top-left" ? "left-1/4 top-1/4" :
                      block.position === "top-right" ? "right-[10%] top-[30%]" :
                      block.position === "bottom-left" ? "bottom-[20%] left-1/5" :
                      "bottom-[15%] right-[10%]"
                    } max-[1000px]:hidden`}
                    key={`${block.label}-${j}`}
                  >
                    <p className="font-bellefair text-[1.2rem] tracking-[-0.02em] text-base-300">{block.label}</p>
                    <p className="mono font-dm-mono text-[0.85rem] font-medium text-base-300 uppercase">{block.value}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <svg
            ref={reportClockSvgRef}
            className="report-clock z-15 col-start-1 row-start-1 h-[90vmin] w-[90vmin] origin-center [transform-box:fill-box] [will-change:transform] pointer-events-none lg:h-[70vmin] lg:w-[70vmin]"
            width={REPORT_CLOCK_SIZE}
            height={REPORT_CLOCK_SIZE}
            viewBox={`0 0 ${REPORT_CLOCK_SIZE} ${REPORT_CLOCK_SIZE}`}
            xmlns="http://www.w3.org/2000/svg"
          />
          <div className="report-wiper-fixed relative z-20 col-start-1 row-start-1 h-[150vmax] w-[2px] rotate-[225deg] origin-center pointer-events-none">
            <div className="report-wiper-line absolute left-0 top-0 h-1/2 w-full bg-base-300">
              <div className="report-wiper-dot absolute left-1/2 top-0 h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-base-300" />
            </div>
          </div>
          <div className="report-wiper-hand relative z-20 col-start-1 row-start-1 h-[150vmax] w-[2px] origin-center pointer-events-none">
            <div className="report-wiper-line absolute left-0 top-0 h-1/2 w-full bg-base-300">
              <div className="report-wiper-dot absolute left-1/2 top-0 h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-base-300" />
            </div>
          </div>
        </div>
      </section>

      <section className="report-current-conditions relative w-full bg-base-200 py-[15svh] px-3 max-[1000px]:py-[10svh]">
        <div className="container relative mx-auto h-full w-full max-w-[2000px] p-3">
          <div className="report-copy-grid grid w-full grid-cols-2 gap-3 max-[1000px]:grid-cols-1">
            <div className="report-copy-empty" />
            <div className="report-copy-content flex flex-col gap-6">
              <Copy splitType="words">
                <h5 className="v2 font-bellefair text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.06em] normal-case">{current.title}</h5>
              </Copy>
              <Copy splitType="lines">
                <p className="max-w-[540px] font-bellefair text-[1.5rem] tracking-[-0.02em] opacity-70">{current.paragraphs[0]}</p>
              </Copy>

              <Copy splitType="lines">
                <p className="max-w-[540px] font-bellefair text-[1.5rem] tracking-[-0.02em] opacity-70">{current.paragraphs[1]}</p>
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
