"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Copy from "../Copy/Copy";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Painting & mixed media",
    image: "/images/acrylic/img1.png",
    alt: "Paintings and mixed media artworks",
  },
  {
    title: "Textiles & fiber",
    image: "/images/fabrics/img1.png",
    alt: "Textile and fiber art works",
  },
  {
    title: "Sculpture & installation",
    image: "/images/furniture/img2.png",
    alt: "Sculpture and installation artworks",
  },
  {
    title: "Furniture & design objects",
    image: "/images/furniture/img1.png",
    alt: "Furniture and design objects",
  },
  {
    title: "Photography & moving image",
    image: "/images/nature/img1.png",
    alt: "Photography and moving image pieces",
  },
  {
    title: "Stewardship & conservation",
    image: "/images/museum.png",
    alt: "Art stewardship and conservation process",
  },
];

export default function About() {
  const aboutRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".about-service-card");
      if (!cards.length) return;

      gsap.set(cards, { y: 300, opacity: 0 });

      gsap.to(cards, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".about-services-grid",
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: aboutRef },
  );

  return (
    <section className="about w-full bg-base-200 p-3" ref={aboutRef}>
      <div className="container relative mx-auto h-full w-full max-w-[2000px] p-3">
        <div className="about-wrapper mx-auto w-4/5 max-[1000px]:w-full">
          <div className="about-intro grid grid-cols-[180px_1fr] items-start gap-12 py-6 pb-32 text-base-500 max-[1000px]:grid-cols-1 max-[1000px]:gap-6 max-[1000px]:py-12">
            <Copy variant="flicker">
              <p className="mono about-label font-dm-mono text-[0.85rem] font-medium uppercase">[ The Gallery ]</p>
            </Copy>

            <Copy splitType="words">
              <h5 className="v2 about-title max-w-[900px] font-bellefair text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.06em] normal-case">
                A Lagos gallery for art across painting, textile, sculpture, furniture, and the
                spaces between.
              </h5>
            </Copy>
          </div>

          <div className="about-services flex gap-12 py-16 pb-24 max-[1000px]:flex-col">
            <div className="about-services-left sticky top-3 flex h-svh w-[min(400px,40%)] shrink-0 self-start flex-col justify-between gap-12 py-12 max-[1000px]:static max-[1000px]:h-max max-[1000px]:w-full max-[1000px]:gap-24">
              <div className="about-services-left-header">
                <Copy splitType="words">
                  <h6 className="v2 font-bellefair text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.06em] normal-case">
                    We hold artists and objects the way a city holds its rooms: with
                    tenderness, rigour, and pride.
                  </h6>
                </Copy>
              </div>

              <div className="about-services-left-copy">
                <div className="about-services-image relative mb-6 h-[180px] w-[140px] overflow-hidden rounded-md">
                  <Image
                    src="/images/museum.png"
                    alt=""
                    fill
                    sizes="140px"
                    className="about-services-image-media object-cover"
                    quality={80}
                  />
                </div>

                <p className="about-services-copy mb-6 max-w-[430px] font-bellefair text-[1.3rem] tracking-[-0.02em]">
                  From quiet studios to busy streets, from collectors’ walls to
                  public rooms—each piece carries the warmth of hands, the
                  patience of makers, and the courage of those who keep visual
                  culture alive in Lagos.
                </p>
              </div>
            </div>

            <div className="about-services-right flex flex-1 flex-col gap-24 py-12">
              <Copy splitType="words">
                <h6 className="v2 font-bellefair text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-[-0.06em] normal-case">What we steward</h6>
              </Copy>

              <div className="about-services-grid grid grid-cols-2 gap-3">
                {services.map((service, id) => (
                  <div className="about-service-card grid aspect-[5/7] grid-rows-[auto_minmax(0,1fr)] gap-4 overflow-hidden rounded-md border border-black/10 p-4" key={service.title}>

                    <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">0{id + 1} {service.title}</p>
                    <div className="about-service-image relative h-full min-h-0 w-full overflow-hidden rounded">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 28vw"
                        className="about-service-image-media object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
