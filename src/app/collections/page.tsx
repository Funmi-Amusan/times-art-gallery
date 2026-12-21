"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Observer, SplitText);

const chronicles = [
  {
    subtitle: "furniture",
    title: "Wood for Instance",
    image: "/images/furniture/img1.png",
    tags: ["Wood", "Curved", "Mahogany"],
    location: "Lagos, Nigeria",
    year: "c. 2020",
  },
  {
    subtitle: "fabric",
    title: "Threads of Memory",
    image: "/images/fabrics/img2.png",
    tags: ["Adire", "Tie-dye", "Silk"],
    location: "Ilé-Ifẹ̀, Osun State",
    year: "c. 12th Century",
  },
  {
    subtitle: "acrylic",
    title: "Colors of the Earth",
    image: "/images/acrylic/img3.png",
    tags: ["Acrylic", "Texture", "Butterflies"],
    location: "Ìgbèsà, Ogun State",
    year: "c. 1940",
  },
  {
    subtitle: "nature",
    title: "The Nature's Canopy",
    image: "/images/nature/img1.png",
    tags: ["Nature", "Clouds", "Lush"],
    location: "Abẹòkuta, Ogun State",
    year: "c. 1955",
  }
];

function preloadImages(sources) {
  return Promise.all(
    sources.map(
      (src) =>
        new Promise((resolve) => {
          const img = new window.Image();
          img.onload = resolve;
          img.onerror = resolve;
          img.src = src;
        }),
    ),
  );
}

function ChroniclesTitleLink({ href, title, collection }) {
  return (
    <Link href={href} className="chronicles-title-link group/chronicles-link pointer-events-auto relative z-2 inline-block w-fit cursor-pointer text-inherit no-underline">
      <h1 className="font-palace text-[clamp(4rem,8vw,8rem)] leading-none tracking-[-0.03em] uppercase">{title}</h1>
      <span className="chronicles-explore-cta relative isolate mt-4 inline-flex overflow-hidden rounded-[9px] border border-base-300 bg-[rgba(15,15,15,0.7)] px-[0.9rem] py-[0.65rem] font-dm-mono text-[0.75rem] font-medium tracking-[0.04em] text-base-300 uppercase before:absolute before:inset-0 before:z-0 before:translate-y-full before:bg-base-300 before:transition-transform before:duration-[350ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] before:content-[''] group-hover/chronicles-link:before:translate-y-0 group-focus-visible/chronicles-link:before:translate-y-0 group-hover/chronicles-link:text-base-500 group-focus-visible/chronicles-link:text-base-500 group-hover/chronicles-link:[text-shadow:none] group-focus-visible/chronicles-link:[text-shadow:none] transition-colors duration-250">
        <span className="relative z-1 inline-flex items-center gap-2">Explore the collection <span aria-hidden="true">→</span></span>
      </span>
    </Link>
  );
}

export default function ChroniclesPage() {
  const chroniclesPageRef = useRef(null);
  const chroniclesSlidesRef = useRef(null);
  const chroniclesCurrentRef = useRef(0);
  const chroniclesAnimatingRef = useRef(false);
  const chroniclesObserverRef = useRef(null);
  const chroniclesTimelineRef = useRef(null);
  const chroniclesSplitsRef = useRef([]);
  const chroniclesActiveFlickerSplits = useRef([]);

  useEffect(() => {
    const chroniclesSlidesEl = chroniclesSlidesRef.current;
    if (!chroniclesSlidesEl) return;

    const chroniclesSlides = [
      ...chroniclesSlidesEl.querySelectorAll(".chronicles-slide"),
    ];
    const chroniclesDecos = [
      ...chroniclesSlidesEl.querySelectorAll(".chronicles-deco"),
    ];
    const chroniclesTotal = chroniclesSlides.length;

    chroniclesSplitsRef.current = chroniclesSlides.map((slide) => {
      const chroniclesH1s = slide.querySelectorAll(
        ".chronicles-slide-title-block h1",
      );
      const chroniclesSplitInstances = [...chroniclesH1s].map((h1) =>
        SplitText.create(h1, {
          type: "words",
          wordsClass:
            "chronicles-word relative inline-block whitespace-nowrap px-[0.15em] py-[0.1em] mx-[-0.15em] my-[-0.1em] [transform-style:preserve-3d] [will-change:transform,opacity] [backface-visibility:hidden]",
        }),
      );
      return chroniclesSplitInstances;
    });

    function chroniclesGetAllWords(slideIndex) {
      return chroniclesSplitsRef.current[slideIndex].flatMap(
        (split) => split.words,
      );
    }

    function chroniclesGetSlideExtras(slide) {
      const year = slide.querySelector(".chronicles-slide-year");
      const location = slide.querySelector(".chronicles-slide-footer > .mono");
      const counter = slide.querySelector(".chronicles-slide-counter");
      const tags = [...slide.querySelectorAll(".chronicles-slide-tag")];

      return {
        flickerTargets: [year, location, counter].filter(Boolean),
        tags,
      };
    }

    function chroniclesRevertActiveFlicker() {
      chroniclesActiveFlickerSplits.current.forEach((split) => split.revert());
      chroniclesActiveFlickerSplits.current = [];
    }

    function chroniclesAnimateSlideExtras(slide, tl, startLabel) {
      chroniclesRevertActiveFlicker();

      const { flickerTargets, tags } = chroniclesGetSlideExtras(slide);

      const flickerSplits = flickerTargets.map((el) =>
        SplitText.create(el, {
          type: "chars",
          charsClass: "chronicles-flicker-char inline-block [will-change:opacity]",
        }),
      );

      chroniclesActiveFlickerSplits.current = flickerSplits;

      const allFlickerChars = flickerSplits.flatMap((split) => split.chars);

      gsap.set(allFlickerChars, { opacity: 0 });
      gsap.set(tags, { y: 50, opacity: 0 });

      tl.to(
        allFlickerChars,
        {
          duration: 0.05,
          opacity: 1,
          ease: "power2.inOut",
          stagger: {
            amount: 0.5,
            each: 0.1,
            from: "random",
          },
        },
        startLabel,
      ).to(
        tags,
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.1,
        },
        `${startLabel}+=0.2`,
      );
    }

    function chroniclesResetAllSlides() {
      chroniclesSlides.forEach((slide, i) => {
        const chroniclesIsCurrent = i === chroniclesCurrentRef.current;
        gsap.set(slide, {
          scale: 1,
          rotation: 0,
          opacity: chroniclesIsCurrent ? 1 : 0,
          visibility: chroniclesIsCurrent ? "visible" : "hidden",
        });
        slide.classList.toggle("chronicles-slide-current", chroniclesIsCurrent);

        const chroniclesWords = chroniclesGetAllWords(i);
        gsap.set(chroniclesWords, {
          opacity: chroniclesIsCurrent ? 1 : 0,
          rotationX: chroniclesIsCurrent ? 0 : -90,
          transformOrigin: "50% 50% -50px",
        });
      });
      gsap.set(chroniclesDecos, { autoAlpha: 0, yPercent: 0 });
    }

    function chroniclesInit() {
      chroniclesResetAllSlides();

      const firstSlide = chroniclesSlides[0];
      const firstWords = chroniclesGetAllWords(0);

      gsap.set(firstWords, {
        opacity: 0,
        rotationX: -90,
        transformOrigin: "50% 50% -50px",
      });

      const introTl = gsap.timeline({ delay: 0.5 });

      introTl.to(firstWords, {
        rotationX: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power3.out",
        stagger: {
          each: 0.035,
          from: "random",
        },
      });

      chroniclesAnimateSlideExtras(firstSlide, introTl, 0.5);

      introTl.add(() => {
        chroniclesRevertActiveFlicker();
      });

      function chroniclesNavigate(direction) {
        if (chroniclesAnimatingRef.current) return;
        chroniclesAnimatingRef.current = true;

        if (chroniclesTimelineRef.current) {
          chroniclesTimelineRef.current.kill();
          chroniclesTimelineRef.current = null;
        }

        const previous = chroniclesCurrentRef.current;
        chroniclesCurrentRef.current =
          direction === 1
            ? chroniclesCurrentRef.current < chroniclesTotal - 1
              ? chroniclesCurrentRef.current + 1
              : 0
            : chroniclesCurrentRef.current > 0
              ? chroniclesCurrentRef.current - 1
              : chroniclesTotal - 1;

        const currentSlide = chroniclesSlides[previous];
        const upcomingSlide = chroniclesSlides[chroniclesCurrentRef.current];
        const chroniclesUpcomingWords = chroniclesGetAllWords(
          chroniclesCurrentRef.current,
        );

        gsap.set(upcomingSlide, {
          opacity: 0,
          scale: 1,
          rotation: 0,
          visibility: "visible",
        });
        gsap.set(chroniclesUpcomingWords, {
          opacity: 0,
          rotationX: -90,
          transformOrigin: "50% 50% -50px",
        });

        const chroniclesTl = gsap.timeline({
          defaults: {
            duration: 0.8,
            ease: "power3.inOut",
          },
          onComplete: () => {
            chroniclesRevertActiveFlicker();
            chroniclesResetAllSlides();
            chroniclesTimelineRef.current = null;
            chroniclesAnimatingRef.current = false;
          },
        });

        chroniclesTimelineRef.current = chroniclesTl;

        chroniclesTl
          .addLabel("start", 0)
          .fromTo(
            chroniclesDecos,
            {
              yPercent: (pos) => (pos ? -100 : 100),
              autoAlpha: 1,
            },
            {
              yPercent: (pos) => (pos ? -50 : 50),
            },
            "start",
          )
          .to(
            currentSlide,
            {
              scale: 1.35,
              rotation: direction * 5,
            },
            "start",
          )
          .addLabel("middle", ">")
          .add(() => {
            currentSlide.classList.remove("chronicles-slide-current");
            gsap.set(currentSlide, { opacity: 0, visibility: "hidden" });
            upcomingSlide.classList.add("chronicles-slide-current");
            gsap.set(upcomingSlide, { opacity: 1, visibility: "visible" });
          }, "middle")
          .to(
            chroniclesDecos,
            {
              duration: 1.1,
              ease: "expo",
              yPercent: (pos) => (pos ? -100 : 100),
            },
            "middle",
          )
          .fromTo(
            upcomingSlide,
            {
              scale: 1.35,
              rotation: direction * 5,
            },
            {
              duration: 1.1,
              ease: "expo",
              scale: 1,
              rotation: 0,
            },
            "middle",
          )
          .to(
            chroniclesUpcomingWords,
            {
              rotationX: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              stagger: {
                each: 0.035,
                from: "random",
              },
            },
            "middle+=0.15",
          );

        chroniclesAnimateSlideExtras(
          upcomingSlide,
          chroniclesTl,
          "middle+=0.5",
        );
      }

      chroniclesObserverRef.current = Observer.create({
        type: "wheel,touch",
        onDown: () => chroniclesNavigate(-1),
        onUp: () => chroniclesNavigate(1),
        wheelSpeed: -1,
        tolerance: 10,
      });
    }

    preloadImages(chronicles.map((c) => c.image)).then(chroniclesInit);

    return () => {
      if (chroniclesTimelineRef.current) chroniclesTimelineRef.current.kill();
      if (chroniclesObserverRef.current) chroniclesObserverRef.current.kill();
      chroniclesSplitsRef.current.forEach((slideSplits) =>
        slideSplits.forEach((split) => split.revert()),
      );
      chroniclesRevertActiveFlicker();
    };
  }, []);

  const chroniclesTotal = String(chronicles.length).padStart(2, "0");

  return (
    <div className="chronicles-page relative h-svh w-full overflow-hidden bg-base-500 text-base-300" ref={chroniclesPageRef}>
      <div className="chronicles-slides grid h-svh w-full grid-cols-1 grid-rows-[100%] place-items-center overflow-hidden" ref={chroniclesSlidesRef}>
        {chronicles.map((item, i) => (
          <div className="chronicles-slide relative col-start-1 row-start-1 grid h-full w-full place-items-center overflow-hidden [will-change:transform]" key={i}>
            <div className="chronicles-slide-img relative h-full w-full overflow-hidden">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="100vw"
                className="chronicles-slide-img-media object-cover"
                priority={i === 0}
              />
            </div>
            <div className="chronicles-slide-content pointer-events-none absolute inset-0 flex flex-col items-center justify-between bg-[linear-gradient(to_top,rgba(15,15,15,0.85)_0%,rgba(15,15,15,0.42)_30%,rgba(15,15,15,0.42)_70%,rgba(15,15,15,0.58)_100%)] p-6 max-[1000px]:justify-end max-[1000px]:gap-36 max-[1000px]:pb-[4.5rem]">
              <p className="mono chronicles-slide-year font-dm-mono text-[0.85rem] font-medium text-base-300 uppercase">{item.year}</p>
              <div className="chronicles-slide-title-block relative z-0 flex flex-col items-center text-center text-base-300 [perspective:700px] [transform-style:preserve-3d] [text-shadow:0_0.1rem_0.55rem_rgba(15,15,15,0.58)] before:absolute before:inset-[-2rem_-3rem] before:z-0 before:rounded-full before:bg-[radial-gradient(ellipse_at_center,rgba(15,15,15,0.58)_0%,rgba(15,15,15,0)_72%)] before:content-[''] before:pointer-events-none [&>*]:relative [&>*]:z-1">
                <ChroniclesTitleLink
                  href={`/collections/${item.subtitle}`}
                  title={item.title}
                  collection={item.subtitle}
                />
              </div>
              <div className="chronicles-slide-footer relative flex w-full max-w-[2000px] items-center p-1.5 text-base-300 max-[1000px]:flex-col max-[1000px]:flex-wrap max-[1000px]:gap-3">
                <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{item.location}</p>
                <div className="chronicles-slide-tags absolute left-1/2 flex -translate-x-1/2 gap-2 max-[1000px]:static max-[1000px]:order-3 max-[1000px]:w-full max-[1000px]:translate-x-0 max-[1000px]:justify-center">
                  {item.tags.map((tag, j) => (
                    <span className="chronicles-slide-tag h-max rounded-[0.2rem] border border-base-300 px-[0.65rem] py-1 text-center" key={j}>
                      <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{tag}</p>
                    </span>
                  ))}
                </div>
                <p className="mono sm chronicles-slide-counter ml-auto font-dm-mono text-[0.8rem] font-medium uppercase max-[1000px]:w-full max-[1000px]:text-center">
                  TMS {String(i + 1).padStart(2, "0")} / {chroniclesTotal}
                </p>
              </div>
            </div>
          </div>
        ))}
        <div className="chronicles-deco relative col-start-1 row-start-1 h-full w-full bg-base-300 pointer-events-none [will-change:transform]"></div>
        <div className="chronicles-deco relative col-start-1 row-start-1 h-full w-full bg-base-300 pointer-events-none [will-change:transform]"></div>
      </div>
    </div>
  );
}
