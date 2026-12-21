"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Copy from "@/components/Copy/Copy";

gsap.registerPlugin(ScrollTrigger);

const transmitCards = [
  {
    id: "transmit-card-1",
    image: "/transmit/transmit-card-1.png",
    index: "01",
    label: "A word in passing",
    value: "hello@timesartgallery.com",
    label2: "We write back",
    value2: "Within two gentle days",
  },
  {
    id: "transmit-card-2",
    image: "/transmit/transmit-card-2.png",
    index: "02",
    label: "Beside the curators",
    value: "curator@timesartgallery.com",
    label2: "Deep looking",
    value2: "Private study · by arrangement",
  },
  {
    id: "transmit-card-3",
    image: "/transmit/transmit-card-3.png",
    index: "03",
    label: "Gatherings & young eyes",
    value: "events@timesartgallery.com",
    label2: "The hall stays alive",
    value2: "Talks, tours, year-round",
  },
];

const MOBILE_BREAKPOINT = 1000;

export default function TransmitPage() {
  const transmitStickyRef = useRef(null);
  const transmitContainerRef = useRef(null);
  const transmitHeaderRef = useRef(null);
  const transmitGapCompleted = useRef(false);
  const transmitFlipCompleted = useRef(false);

  useGSAP(
    () => {
      const transmitSection = transmitStickyRef.current;
      const transmitContainer = transmitContainerRef.current;
      const transmitHeader = transmitHeaderRef.current;
      if (!transmitSection || !transmitContainer || !transmitHeader) return;

      const transmitCardEls = [
        ...transmitSection.querySelectorAll(".transmit-card"),
      ];
      const transmitCard1 = transmitSection.querySelector("#transmit-card-1");
      const transmitCard2 = transmitSection.querySelector("#transmit-card-2");
      const transmitCard3 = transmitSection.querySelector("#transmit-card-3");

      let transmitScrollTrigger;

      function setup() {
        cleanup();

        transmitCardEls.forEach((card) =>
          gsap.set(card, { clearProps: "all" }),
        );
        gsap.set(transmitContainer, { clearProps: "all" });
        gsap.set(transmitHeader, { clearProps: "all" });

        transmitGapCompleted.current = false;
        transmitFlipCompleted.current = false;

        if (window.innerWidth < MOBILE_BREAKPOINT) return;

        gsap.set(transmitHeader, { y: 40, opacity: 0 });

        transmitScrollTrigger = ScrollTrigger.create({
          trigger: transmitSection,
          start: "top top",
          end: `+=${window.innerHeight * 4}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            const transmitProgress = self.progress;

            if (transmitProgress >= 0.1 && transmitProgress <= 0.25) {
              const transmitHeaderProgress = gsap.utils.mapRange(
                0.1,
                0.25,
                0,
                1,
                transmitProgress,
              );
              gsap.set(transmitHeader, {
                y: gsap.utils.mapRange(0, 1, 40, 0, transmitHeaderProgress),
                opacity: transmitHeaderProgress,
              });
            } else if (transmitProgress < 0.1) {
              gsap.set(transmitHeader, { y: 40, opacity: 0 });
            } else {
              gsap.set(transmitHeader, { y: 0, opacity: 1 });
            }

            if (transmitProgress <= 0.25) {
              const transmitWidth = gsap.utils.mapRange(
                0,
                0.25,
                80,
                60,
                transmitProgress,
              );
              gsap.set(transmitContainer, { width: `${transmitWidth}%` });
            } else {
              gsap.set(transmitContainer, { width: "60%" });
            }

            if (transmitProgress >= 0.35 && !transmitGapCompleted.current) {
              gsap.to(transmitContainer, {
                gap: "16px",
                duration: 0.5,
                ease: "power3.out",
              });
              gsap.to(transmitCardEls, {
                borderRadius: "12px",
                duration: 0.5,
                ease: "power3.out",
              });
              transmitGapCompleted.current = true;
            } else if (
              transmitProgress < 0.35 &&
              transmitGapCompleted.current
            ) {
              gsap.to(transmitContainer, {
                gap: "0px",
                duration: 0.5,
                ease: "power3.out",
              });
              gsap.to(transmitCard1, {
                borderRadius: "12px 0 0 12px",
                duration: 0.5,
                ease: "power3.out",
              });
              gsap.to(transmitCard2, {
                borderRadius: "0px",
                duration: 0.5,
                ease: "power3.out",
              });
              gsap.to(transmitCard3, {
                borderRadius: "0 12px 12px 0",
                duration: 0.5,
                ease: "power3.out",
              });
              transmitGapCompleted.current = false;
            }

            if (transmitProgress >= 0.525 && !transmitFlipCompleted.current) {
              gsap.to(transmitCardEls, {
                rotationY: 180,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: 0.1,
              });
              gsap.to([transmitCard1, transmitCard3], {
                y: 30,
                rotationZ: (i) => [-12, 12][i],
                duration: 0.75,
                ease: "power3.inOut",
              });
              transmitFlipCompleted.current = true;
            } else if (
              transmitProgress < 0.525 &&
              transmitFlipCompleted.current
            ) {
              gsap.to(transmitCardEls, {
                rotationY: 0,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: -0.1,
              });
              gsap.to([transmitCard1, transmitCard3], {
                y: 0,
                rotationZ: 0,
                duration: 0.75,
                ease: "power3.inOut",
              });
              transmitFlipCompleted.current = false;
            }
          },
        });
      }

      function cleanup() {
        transmitScrollTrigger?.kill();
        transmitScrollTrigger = null;
      }

      setup();

      let transmitResizeTimer;
      const handleTransmitResize = () => {
        clearTimeout(transmitResizeTimer);
        transmitResizeTimer = setTimeout(setup, 250);
      };

      window.addEventListener("resize", handleTransmitResize);

      return () => {
        cleanup();
        clearTimeout(transmitResizeTimer);
        window.removeEventListener("resize", handleTransmitResize);
      };
    },
    { scope: transmitStickyRef },
  );

  return (
    <>
      <section className="transmit-hero relative h-svh w-full bg-base-300 text-base-500">
        <div className="container relative mx-auto flex h-full w-full max-w-[2000px] items-end p-3">
          <div className="transmit-hero-header absolute left-1/2 top-1/2 w-[90%] -translate-x-1/2 -translate-y-1/2 max-[1000px]:w-[calc(100%-2rem)]">
            <Copy animateOnScroll={false} delay={0.65}>
              <h1 className="subheader translate-x-[-6rem] font-bellefair text-[clamp(2rem,4vw,6rem)] leading-[0.75] italic normal-case max-[1000px]:translate-x-0 max-[1000px]:text-[clamp(1.5rem,3.5vw,2.5rem)]">We are listening</h1>
              <h1 className="text-center font-palace text-[clamp(3rem,8vw,4rem)] leading-[0.9] tracking-[-0.03em] uppercase lg:text-[clamp(7.5rem,15vw,15rem)]">Reach the gallery</h1>
            </Copy>
          </div>
          <div className="transmit-hero-footer mx-auto flex w-full justify-between p-3 max-[1000px]:items-center max-[1000px]:gap-3 max-[1000px]:p-4">
            <Copy variant="flicker" delay={0.85} animateOnScroll={false}>
              <p className="mono sm whitespace-nowrap font-dm-mono text-[clamp(0.55rem,1.75vw,0.75rem)] font-medium uppercase">Victoria Island, Lagos</p>
            </Copy>
            <Copy variant="flicker" delay={0.85} animateOnScroll={false}>
              <p className="mono sm whitespace-nowrap font-dm-mono text-[clamp(0.55rem,1.75vw,0.75rem)] font-medium uppercase">[ Doors open with warmth ]</p>
            </Copy>
          </div>
        </div>
      </section>

      <section className="transmit-sticky relative h-svh w-full bg-base-400 p-3 max-[1000px]:h-auto max-[1000px]:overflow-visible max-[1000px]:p-0" ref={transmitStickyRef}>
        <div className="container relative mx-auto flex h-full w-full max-w-[2000px] flex-col items-center justify-center rounded-xl bg-base-400 p-3 max-[1000px]:h-auto max-[1000px]:gap-8 max-[1000px]:rounded-none max-[1000px]:py-32">
          <div className="transmit-sticky-header absolute left-1/2 top-[20%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-base-100 [will-change:transform,opacity] max-[1000px]:relative max-[1000px]:left-auto max-[1000px]:top-auto max-[1000px]:w-[calc(100%-2rem)] max-[1000px]:translate-x-0 max-[1000px]:translate-y-0 max-[1000px]:whitespace-normal max-[1000px]:[will-change:auto]" ref={transmitHeaderRef}>
            <h6 className="v2 font-bellefair text-[clamp(2.25rem,7vw,3.5rem)] leading-[0.95] tracking-[-0.06em] normal-case lg:text-[clamp(2.5rem,5vw,5rem)]">Three threads to pull—each answered by hand</h6>
          </div>

          <div className="transmit-card-container relative flex w-4/5 translate-y-[30px] [perspective:1000px] [will-change:width] max-[1000px]:w-full max-[1000px]:translate-y-0 max-[1000px]:flex-col max-[1000px]:gap-4 max-[1000px]:[perspective:none] max-[1000px]:[will-change:auto]" ref={transmitContainerRef}>
            {transmitCards.map((card) => (
              <div className="transmit-card relative flex-1 aspect-[5/7] [transform-style:preserve-3d] [transform-origin:top] max-[1000px]:flex-none max-[1000px]:aspect-square max-[1000px]:rounded-xl max-[1000px]:[transform-style:flat] max-[1000px]:[transform-origin:center]" id={card.id} key={card.id}>
                <div className="transmit-card-front absolute h-full w-full overflow-hidden rounded-[inherit] [backface-visibility:hidden] max-[1000px]:hidden">
                  <Image
                    src={card.image}
                    alt={card.label}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                    className="transmit-card-front-media object-cover"
                  />
                </div>
                <div className={`transmit-card-back absolute flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit] p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)] max-[1000px]:p-6 max-[1000px]:[transform:none] ${card.id === "transmit-card-1" ? "bg-base-500 text-base-100" : card.id === "transmit-card-2" ? "bg-base-300 text-base-500" : "bg-base-200 text-base-500"}`}>
                  <span className="transmit-card-index absolute left-6 top-6 font-dm-mono text-[0.8rem] uppercase opacity-40">[ {card.index} ]</span>
                  <div className="transmit-card-info flex flex-col gap-24 max-[1000px]:gap-8">
                    <div className="transmit-card-block flex flex-col gap-1">
                      <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase opacity-35">{card.label}</p>
                      <a
                        href={`mailto:${card.value}`}
                        className="transmit-card-email break-words text-inherit no-underline hover:underline hover:underline-offset-[0.2em] focus-visible:underline focus-visible:underline-offset-[0.2em] font-bellefair text-[1.5rem] tracking-[-0.02em]"
                      >
                        {card.value}
                      </a>
                    </div>
                    <div className="transmit-card-block flex flex-col gap-1">
                      <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase opacity-35">{card.label2}</p>
                      <p className="font-bellefair text-[1.5rem] tracking-[-0.02em]">{card.value2}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
