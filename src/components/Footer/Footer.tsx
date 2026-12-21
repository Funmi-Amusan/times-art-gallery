"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_ARC_TEXT =
  "Where art in Lagos is seen, named, and held with care  · ";
const FOOTER_ARC_REPEAT = 14;
const FOOTER_ARC_PATH =
  "M 0,280 C 300,280 450,40 700,40 C 950,40 1100,280 1400,280";

const FOOTER_NAV_LEFT = [
  { label: "The collection", href: "/collections" },
  { label: "In focus", href: "/report" },
];

const FOOTER_NAV_RIGHT = [
  { label: "Viewing room", href: "/viewing-room" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_SOCIALS = ["Instagram", "Twitter", "YouTube"];

export default function Footer() {
  const footerRef = useRef(null);
  const footerArcRef = useRef(null);
  const footerTextPathRef = useRef(null);

  useGSAP(
    () => {
      const footerArc = footerArcRef.current;
      const footerTextPath = footerTextPathRef.current;
      if (!footerArc || !footerTextPath) return;

      let footerTrigger;

      function setup() {
        cleanup();

        gsap.set(footerArc, { clearProps: "all" });
        footerTextPath.setAttribute("startOffset", "-30%");

        footerTrigger = ScrollTrigger.create({
          trigger: footerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
          refreshPriority: -1,
          onUpdate: (self) => {
            const footerOffset = -30 + self.progress * 60;
            footerTextPath.setAttribute("startOffset", `${footerOffset}%`);
          },
        });
      }

      function cleanup() {
        footerTrigger?.kill();
        footerTrigger = null;
      }

      setup();

      let footerResizeTimer;
      const handleFooterResize = () => {
        clearTimeout(footerResizeTimer);
        footerResizeTimer = setTimeout(setup, 250);
      };

      window.addEventListener("resize", handleFooterResize);

      return () => {
        cleanup();
        clearTimeout(footerResizeTimer);
        window.removeEventListener("resize", handleFooterResize);
      };
    },
    { scope: footerRef },
  );

  return (
    <footer className="footer relative h-svh w-full overflow-hidden bg-base-300 p-3 text-base-500" ref={footerRef}>
      <div className="footer-wrapper relative mx-auto flex h-full w-full max-w-[5000px] flex-col px-3 pt-3">
        <div className="footer-arc absolute left-1/2 top-[35%] w-[120%] -translate-x-1/2 -translate-y-1/2 pointer-events-none max-[1000px]:top-1/5 max-[1000px]:w-[180%]" ref={footerArcRef}>
          <svg
            viewBox="0 0 1400 300"
            xmlns="http://www.w3.org/2000/svg"
            className="footer-arc-svg block h-auto w-full overflow-visible"
          >
            <defs>
              <path id="footer-arc-path" d={FOOTER_ARC_PATH} fill="none" />
            </defs>
            <text className="footer-arc-text font-palace text-[clamp(1rem,2.75vw,1.25rem)] font-semibold tracking-[5px] fill-base-400 uppercase">
              <textPath
                ref={footerTextPathRef}
                href="#footer-arc-path"
                startOffset="0%"
              >
                {FOOTER_ARC_TEXT.repeat(FOOTER_ARC_REPEAT)}
              </textPath>
            </text>
          </svg>
        </div>

        <div className="footer-content mx-auto mt-auto mb-0 flex w-full max-w-[2000px] flex-col items-center gap-8 p-3">
          <div className="footer-center flex flex-col items-center gap-8 max-[1000px]:gap-6">
            <div className="footer-brand text-center">
              <h1 className="subheader translate-x-[-2rem] font-bellefair text-[clamp(2rem,4vw,6rem)] leading-[0.75] italic normal-case max-[1000px]:translate-x-[-0.5em] max-[1000px]:text-[clamp(1.75rem,4vw,2.5rem)]">TIMES</h1>
              <h1 className="font-palace text-[clamp(3rem,8vw,3rem)] leading-none tracking-[-0.03em] uppercase lg:text-[clamp(5rem,10vw,8rem)]">Art Gallery</h1>
            </div>

            <div className="footer-newsletter flex w-fit items-center overflow-hidden rounded-md bg-[#f2a90a] max-[1000px]:w-[min(100%,42rem)]">
              <input
                type="email"
                placeholder="Enter your email address"
                className="footer-newsletter-input min-w-[340px] bg-transparent px-6 font-bellefair text-xl text-base-500 outline-none placeholder:text-base-500 placeholder:opacity-50 max-[1000px]:w-auto max-[1000px]:min-w-0 max-[1000px]:flex-1 max-[1000px]:px-5 max-[1000px]:text-base"
              />
              <button className="footer-newsletter-btn cursor-pointer border-0 bg-base-500 px-7 py-4 transition-colors duration-300 hover:bg-base-400 max-[1000px]:px-5 max-[1000px]:py-4">
                <p className="mono sm m-0 font-dm-mono text-[0.8rem] font-medium text-base-100 uppercase">Subscribe</p>
              </button>
            </div>
          </div>

          <div className="footer-nav-row flex w-full items-start justify-between max-[1000px]:flex-col max-[1000px]:items-center max-[1000px]:gap-6">
            <div className="footer-nav footer-nav-left flex flex-col gap-1.5 text-left max-[1000px]:text-center">
              {FOOTER_NAV_LEFT.map(({ label, href }) => (
                <Link href={href} key={label} className="footer-nav-link">
                  <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{label}</p>
                </Link>
              ))}
            </div>

            <div className="footer-nav footer-nav-right flex flex-col gap-1.5 text-right max-[1000px]:text-center">
              {FOOTER_NAV_RIGHT.map(({ label, href }) => (
                <Link href={href} key={label} className="footer-nav-link">
                  <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{label}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-contact flex flex-col items-center gap-1.5 pb-6">
            <div className="footer-socials flex gap-8">
              {FOOTER_SOCIALS.map((name) => (
                <Link href="/" key={name} className="footer-social-link">
                  <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">{name}</p>
                </Link>
              ))}
            </div>
            <a href="mailto:hello@timesartgallery.com" className="font-bellefair text-[1.2rem] tracking-[-0.02em] text-base-400 no-underline max-[1000px]:hidden" id="footer-contact-email">
              hello@timesartgallery.com
            </a>
          </div>
        </div>

        <div className="footer-bottom mx-auto flex w-full max-w-[2000px] items-center justify-between border-t border-base-500 py-[1.125rem] max-[1000px]:gap-4">
          <p className="font-bellefair text-[0.95rem] tracking-[-0.02em] text-base-400">&copy; Times Art Gallery</p>
          <p className="font-bellefair text-[0.95rem] tracking-[-0.02em] text-base-400">Built by Funmilayo Amusan</p>
        </div>
      </div>
    </footer>
  );
}
