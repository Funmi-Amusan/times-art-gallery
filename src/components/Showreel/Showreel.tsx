"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

import ShowreelHeader from "./ShowreelHeader";

gsap.registerPlugin(ScrollTrigger, Flip);

export default function Showreel() {
  const showreelRef = useRef(null);

  useGSAP(
    () => {
      const section = showreelRef.current;
      const headers = gsap.utils.toArray<HTMLElement>(
        ".showreel-header",
        section,
      );
      const visual = section?.querySelector(".showreel-visual");
      const marqueeContainer = section?.querySelector(
        ".showreel-marquee-container",
      );
      const marqueeTrack = section?.querySelector(".showreel-marquee-track");

      if (!headers.length || !visual || !marqueeContainer) return;

      let showreelHeaderFlip;
      let showreelVisualFlip;
      let showreelMarqueeFlip;
      let showreelTrigger;
      let showreelMarqueeTween;

      function setup() {
        cleanup();

        headers.forEach((h) => {
          h.classList.remove("end-state", "top-0", "bottom-auto", "translate-y-0");
        });
        visual.classList.remove(
          "end-state",
          "items-center",
          "w-full",
          "h-full",
          "rounded-xl",
        );

        gsap.set([...headers, visual, marqueeContainer], {
          clearProps: "all",
        });
        if (marqueeTrack) gsap.set(marqueeTrack, { clearProps: "all" });

        // eslint-disable-next-line no-unused-expressions
        section.offsetHeight;

        marqueeContainer.style.width = `${marqueeContainer.offsetWidth}px`;

        const showreelHeaderState = Flip.getState(headers);
        const showreelVisualState = Flip.getState(visual);
        const showreelMarqueeState = Flip.getState(marqueeContainer);

        headers.forEach((h) => {
          h.classList.add("end-state", "top-0", "bottom-auto", "translate-y-0");
        });
        visual.classList.add(
          "end-state",
          "items-center",
          "w-full",
          "h-full",
          "rounded-xl",
        );

        showreelHeaderFlip = Flip.from(showreelHeaderState, {
          duration: 1,
          ease: "none",
          absolute: true,
          paused: true,
        });

        showreelVisualFlip = Flip.from(showreelVisualState, {
          duration: 1,
          ease: "none",
          absolute: false,
          paused: true,
        });

        showreelMarqueeFlip = Flip.from(showreelMarqueeState, {
          duration: 1,
          ease: "none",
          absolute: false,
          paused: true,
        });

        showreelHeaderFlip.progress(0);
        showreelVisualFlip.progress(0);
        showreelMarqueeFlip.progress(0);

        if (marqueeTrack) {
          const items = marqueeTrack.querySelectorAll("p");
          const singleSetCount = items.length / 2;
          const trackGap = parseFloat(getComputedStyle(marqueeTrack).gap || "0");
          let singleSetWidth = 0;

          for (let i = 0; i < singleSetCount; i++) {
            singleSetWidth += items[i].offsetWidth + trackGap;
          }

          gsap.set(marqueeTrack, { x: 0 });

          showreelMarqueeTween = gsap.to(marqueeTrack, {
            x: -singleSetWidth,
            duration: 12,
            ease: "none",
            repeat: -1,
          });
        }

        showreelTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 2}`,
          pin: true,
          pinSpacing: false,
          onUpdate: (self) => {
            showreelHeaderFlip.progress(self.progress);
            showreelVisualFlip.progress(self.progress);
            showreelMarqueeFlip.progress(self.progress);
          },
        });
      }

      function cleanup() {
        showreelTrigger?.kill();
        showreelHeaderFlip?.kill();
        showreelVisualFlip?.kill();
        showreelMarqueeFlip?.kill();
        showreelMarqueeTween?.kill();
      }

      setup();

      let showreelResizeTimer;
      const handleShowreelResize = () => {
        clearTimeout(showreelResizeTimer);
        showreelResizeTimer = setTimeout(setup, 250);
      };

      window.addEventListener("resize", handleShowreelResize);

      return () => {
        cleanup();
        clearTimeout(showreelResizeTimer);
        window.removeEventListener("resize", handleShowreelResize);
        marqueeContainer.style.width = "";
      };
    },
    { scope: showreelRef },
  );

  return (
    <section className="showreel relative mb-[200svh] h-svh w-full overflow-hidden bg-base-200 max-[1000px]:mb-0" ref={showreelRef}>
      <div className="showreel-header absolute bottom-0 left-0 right-0 z-2 mx-auto flex max-w-[2000px] items-center justify-center bg-base-200 px-6 py-3 [will-change:transform] -translate-y-[52.5%]" id="showreel-header-1">
        <ShowreelHeader />
      </div>

      <div className="showreel-header absolute bottom-0 left-0 right-0 z-2 mx-auto flex max-w-[2000px] items-center justify-center bg-base-200 px-6 py-3 [will-change:transform] -translate-y-[45%]" id="showreel-header-2">
        <ShowreelHeader />
      </div>

      <div className="showreel-header absolute bottom-0 left-0 right-0 z-2 mx-auto flex max-w-[2000px] items-center justify-center bg-base-200 px-6 py-3 [will-change:transform] -translate-y-[30%]" id="showreel-header-3">
        <ShowreelHeader />
      </div>

      <div className="showreel-header absolute bottom-0 left-0 right-0 z-2 mx-auto flex max-w-[2000px] items-center justify-center bg-base-200 px-6 py-3 [will-change:transform]" id="showreel-header-4">
        <ShowreelHeader />
      </div>

      <div className="container relative z-2 mx-auto flex h-full w-full max-w-[2000px] items-center justify-center p-3">
        <div className="showreel-visual relative flex h-[500px] w-1/4 items-end justify-center overflow-hidden rounded-xl max-[1000px]:w-3/4">
          <Image
            src="/images/museum.png"
            alt=""
            fill
            sizes="(max-width: 768px) 75vw, 25vw"
            className="showreel-visual-media object-cover"
          />

          <div className="showreel-marquee-container relative z-2 h-max w-full p-3 text-base-300">
            <div className="showreel-marquee w-full overflow-hidden rounded-md border border-base-300 p-1.5 text-center">
              <div className="showreel-marquee-track flex w-max gap-8 [will-change:transform]">
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
                <p className="shrink-0 whitespace-nowrap font-bellefair text-[1.2rem] tracking-[-0.02em]">Times Art Gallery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
