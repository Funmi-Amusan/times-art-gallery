"use client";

import Image from "next/image";
import Preloader, { isInitialLoad } from "@/components/Preloader/Preloader";
import Showreel from "@/components/Showreel/Showreel";
import About from "@/components/About/About";
import FeaturedCards from "@/components/FeaturedCards/FeaturedCards";
import CTA from "@/components/CTA/CTA";
import Copy from "@/components/Copy/Copy";

export default function Home() {
  const footerDelay = isInitialLoad ? 4 : 0.75;

  return (
    <>
      <Preloader />

      <section className="hero relative h-svh w-full bg-base-100 p-3">
        <div className="hero-img absolute inset-0 before:absolute before:inset-0 before:z-10 before:content-[''] before:bg-[linear-gradient(to_top,rgba(15,15,15,0.2)_0%,rgba(15,15,15,0.1)_30%,rgba(15,15,15,0.1)_70%,rgba(15,15,15,0.2)_100%)]">
          <Image
            src="/images/hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-img-media object-cover"
            quality={85}
          />
        </div>

        <div className="container relative mx-auto flex h-full w-full max-w-[2000px] items-end p-3">
          <div className="hero-header absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 px-3 text-center text-base-300 lg:w-auto lg:px-0">
            <h1 className="subheader mb-[-0.25em] translate-x-[-0.5em] font-bellefair text-[4.75vw] leading-[0.75] italic normal-case lg:translate-x-[-5rem] lg:translate-y-2 lg:text-[clamp(4rem,5vw,5rem)] max-[999px]:text-[4.75vw]">TIMES</h1>
            <h1 className="hero-title-main flex flex-nowrap items-baseline justify-center gap-[0.1em] font-palace text-[9.5vw] leading-none tracking-[-0.03em] uppercase lg:gap-[0.15em] lg:text-[clamp(7.5rem,15vw,15rem)]">
              <span>Art</span>
              <span>Gallery</span>
            </h1>
          </div>

          <div className="hero-footer z-10 flex w-full items-end justify-between gap-4 text-base-300 sm:items-center">
            <Copy variant="flicker" delay={footerDelay} animateOnScroll={false}>
              <p className="mono sm whitespace-nowrap font-dm-mono text-[clamp(0.55rem,1.75vw,0.7rem)] font-medium uppercase">Where Every Brushstroke Remembers</p>
            </Copy>
            <Copy variant="flicker" delay={footerDelay} animateOnScroll={false}>
              <p className="mono sm whitespace-nowrap font-dm-mono text-[clamp(0.55rem,1.75vw,0.7rem)] font-medium uppercase">[ Est. 1961 ]</p>
            </Copy>
          </div>
        </div>
      </section>

      <About />

      <Showreel />

      <CTA />

      <FeaturedCards />
    </>
  );
}
