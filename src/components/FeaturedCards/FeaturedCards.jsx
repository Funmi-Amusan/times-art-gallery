"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "../Button/Button";
import Copy from "../Copy/Copy";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_CARDS_DATA = [
  {
    subtitle: "Adire",
    title: "Indigo memory, folded in cloth",
    image: "/images/fabrics/img1.png",
  },
  {
    subtitle: "Ifẹ̀ bronze",
    title: "A crown of breath and metal",
    image: "/images/furniture/img2.png",
  },
  {
    subtitle: "Gelede",
    title: "The mothers’ gaze, carved in mercy",
    image: "/images/nature/img3.png",
  },
  // {
  //   subtitle: "Àṣà",
  //   title: "What rises when the spirit calls",
  //   image: "/images/abstract/img1.png",
  // },
  {
    subtitle: "Ògún",
    title: "Iron that remembers the forge",
    image: "/images/acrylic/img1.png",
  },
];

export default function FeaturedCards() {
  const featuredCardsRef = useRef(null);
  const featuredCardsContainerRef = useRef(null);

  useGSAP(
    () => {
      const section = featuredCardsRef.current;
      const cards =
        featuredCardsContainerRef.current?.querySelectorAll(".featured-card");

      if (!section || !cards?.length) return;

      let featuredCardsTrigger;

      function setup() {
        cleanup();

        cards.forEach((card) => gsap.set(card, { clearProps: "all" }));

        if (window.innerWidth < 1000) return;

        const totalCards = cards.length;

        featuredCardsTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: `+=${window.innerHeight * totalCards}px`,
          pin: true,
          pinSpacing: false,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress * totalCards;

            cards.forEach((card, i) => {
              const cardProgress = gsap.utils.clamp(0, 1, progress - i);
              const nextCardProgress = gsap.utils.clamp(
                0,
                1,
                progress - (i + 1),
              );

              gsap.set(card, {
                y: gsap.utils.interpolate("200%", "-50%", cardProgress),
                scale: gsap.utils.interpolate(1, 0.85, nextCardProgress),
                "--overlay-opacity": gsap.utils.interpolate(
                  0,
                  1,
                  nextCardProgress * 0.5,
                ),
              });
            });
          },
        });
      }

      function cleanup() {
        featuredCardsTrigger?.kill();
        featuredCardsTrigger = null;
      }

      setup();

      let featuredCardsResizeTimer;
      const handleFeaturedCardsResize = () => {
        clearTimeout(featuredCardsResizeTimer);
        featuredCardsResizeTimer = setTimeout(setup, 250);
      };

      window.addEventListener("resize", handleFeaturedCardsResize);

      return () => {
        cleanup();
        clearTimeout(featuredCardsResizeTimer);
        window.removeEventListener("resize", handleFeaturedCardsResize);
      };
    },
    { scope: featuredCardsRef },
  );

  return (
    <section className="featured-cards relative mb-[400svh] h-svh w-full overflow-hidden bg-base-200 p-3 max-[1000px]:mb-0 max-[1000px]:h-auto max-[1000px]:overflow-visible max-[1000px]:p-0" ref={featuredCardsRef}>
      <div className="container relative mx-auto h-full w-full max-w-[2000px] p-3">
        <div className="featured-cards-wrapper mx-auto flex h-full w-4/5 gap-12 max-[1000px]:h-auto max-[1000px]:w-full max-[1000px]:flex-col max-[1000px]:gap-8">
          <div className="featured-cards-header relative flex h-full flex-1 flex-col justify-center gap-3 text-base-500 max-[1000px]:h-auto max-[1000px]:py-24 max-[1000px]:pb-12">
            <Copy variant="flicker">
              <p className="mono font-dm-mono text-[0.85rem] font-medium uppercase">[ Featured Works ]</p>
            </Copy>

            <Copy splitType="words">
              <h5 className="v2 my-6 mb-12 w-4/5 font-bellefair text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.06em] normal-case max-[1000px]:w-full">Works that carry the weight of a people’s story</h5>
            </Copy>

            <Copy variant="slide" delay={0.5}>
              <Button href="/collections">View Collection</Button>
            </Copy>
          </div>

          <div
            className="featured-cards-container relative h-full flex-1 max-[1000px]:flex max-[1000px]:h-auto max-[1000px]:flex-col max-[1000px]:gap-4"
            ref={featuredCardsContainerRef}
          >
            {FEATURED_CARDS_DATA.map((card) => (
              <div className="featured-card absolute top-1/2 flex aspect-[4/5] w-full -translate-y-[200%] items-center justify-center overflow-hidden rounded-xl bg-base-100 [will-change:transform] after:absolute after:inset-0 after:z-1 after:rounded-[inherit] after:bg-base-200 after:opacity-[var(--overlay-opacity,0)] after:content-[''] after:pointer-events-none after:[will-change:opacity] max-[1000px]:relative max-[1000px]:top-auto max-[1000px]:translate-y-0 max-[1000px]:[will-change:auto]" key={card.title}>
                <div className="featured-card-img relative h-full w-full overflow-hidden rounded-lg after:absolute after:inset-0 after:z-1 after:content-[''] after:bg-[linear-gradient(360deg,rgba(15,15,15,1)_0%,rgba(15,15,15,0)_100%)]">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="featured-card-img-media object-cover"
                  />
                </div>
                <div className="featured-card-content absolute flex h-full w-full flex-col items-center justify-center p-6 text-center text-base-300">
                  <h6 className="subheader mb-[0.1875rem] font-bellefair text-[clamp(1.5rem,3vw,4rem)] leading-[0.75] italic normal-case">{card.subtitle}</h6>
                  <h5 className="font-palace text-[clamp(3rem,5vw,5rem)] leading-none tracking-[-0.03em] uppercase lg:text-[clamp(1.5rem,5vw,4rem)]">{card.title}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
