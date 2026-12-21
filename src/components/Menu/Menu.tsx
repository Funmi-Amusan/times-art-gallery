"use client";

import { useRef, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";

gsap.registerPlugin(useGSAP);

const MENU_PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "The collection" },
  { href: "/viewing-room", label: "Viewing room" },
  { href: "/contact", label: "Contact" },
];

const MENU_FOOTER_LINKS_LEFT = [
  { href: "https://www.instagram.com/timesartgallery", label: "Instagram" },
  { href: "https://x.com/timesartgallery", label: "X" },
];

const MENU_FOOTER_LINKS_RIGHT = [
  { href: "https://www.youtube.com/@timesartgallery", label: "YouTube" },
  { href: "mailto:contact@timesartgallery.com", label: "Email" },
];

function MenuLineLink({ href, label, className = "", onClick }) {
  return (
    <Link href={href} className={className} onClick={onClick}>
      <span className="menu-line-mask block overflow-hidden">
        <span className={`menu-line block [will-change:transform] ${
          className.includes("main")
            ? "font-palace text-[clamp(1.875rem,3.75vw,3.75rem)] leading-none tracking-[-0.03em] uppercase"
            : "font-bellefair text-[1.3rem] tracking-[-0.02em]"
        }`}>{label}</span>
      </span>
    </Link>
  );
}

export default function Menu({ isHidden = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const menuOpenTlRef = useRef(null);
  const menuCloseTlRef = useRef(null);
  const lenis = useLenis();
  const pathname = usePathname();

  useGSAP(
    () => {
      gsap.set(".menu-panel", {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
        pointerEvents: "none",
        visibility: "hidden",
      });
      gsap.set(".menu-toggle-word", { yPercent: 0 });
      gsap.set(".menu-close-word", { yPercent: 100 });
      gsap.set(".menu-line", { yPercent: 100 });

      menuOpenTlRef.current = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .set(".menu-panel", { visibility: "visible", pointerEvents: "none" }, 0)
        .to(".menu-toggle-word", { yPercent: -100, duration: 0.5 }, 0)
        .to(".menu-close-word", { yPercent: 0, duration: 0.5 }, 0)
        .to(
          ".menu-panel",
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            duration: 0.7,
          },
          0,
        )
        .set(".menu-panel", { pointerEvents: "all" }, 0.7)
        .to(".menu-line", { yPercent: 0, duration: 0.65, stagger: 0.04 }, 0.1);

      menuCloseTlRef.current = gsap
        .timeline({ paused: true, defaults: { ease: "power3.out" } })
        .set(".menu-panel", { pointerEvents: "none" }, 0)
        .to(".menu-toggle-word", { yPercent: 0, duration: 0.6 }, 0)
        .to(".menu-close-word", { yPercent: 100, duration: 0.6 }, 0)
        .to(
          ".menu-panel",
          {
            clipPath: "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
            duration: 0.65,
          },
          0.06,
        )
        .set(".menu-panel", { visibility: "hidden" }, 0.71)
        .set(".menu-line", { yPercent: 100 }, 0.75);
    },
    { scope: menuRef },
  );

  useEffect(() => {
    if (!isOpen) return;

    menuOpenTlRef.current?.pause();
    menuCloseTlRef.current?.pause(0);

    gsap.set(".menu-panel", {
      clipPath: "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)",
      pointerEvents: "none",
      visibility: "hidden",
    });
    gsap.set(".menu-toggle-word", { yPercent: 0 });
    gsap.set(".menu-close-word", { yPercent: 100 });
    gsap.set(".menu-line", { yPercent: 100 });

    lenis?.start();
    setIsOpen(false);
  }, [pathname]);

  const handleClose = () => {
    if (isOpen) {
      lenis?.start();
      menuOpenTlRef.current?.pause();
      menuCloseTlRef.current?.play(0);
      setIsOpen(false);
    }
  };

  const handleLinkClick = (href) => {
    if (href === pathname) {
      handleClose();
    }
  };

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;

      if (next) {
        lenis?.stop();
        menuCloseTlRef.current?.pause(0);
        gsap.set(".menu-line", { yPercent: 100 });
        menuOpenTlRef.current?.play(0);
      } else {
        lenis?.start();
        menuOpenTlRef.current?.pause();
        menuCloseTlRef.current?.play(0);
      }

      return next;
    });
  };

  return (
    <div className={`menu-container fixed left-1/2 top-0 z-[100000] h-svh w-full max-w-[2000px] -translate-x-1/2 pointer-events-none [will-change:opacity,transform] transition-[opacity,transform] duration-250 ease-in-out ${isHidden && !isOpen ? "translate-y-[-1rem] opacity-0" : ""}`}>
      <div className="menu fixed left-6 top-6 z-20 pointer-events-none" ref={menuRef}>
        <div className="menu-rail flex flex-col gap-1.5 pointer-events-auto">
          <Link
            href="/"
            className="menu-box menu-logo group/logo inline-flex h-[4rem] w-[4rem] items-center justify-center rounded-[0.35rem] bg-base-100"
            onClick={() => handleLinkClick("/")}
          >
            <Image
              src="/logo.svg"
              alt="Home"
              width={24}
              height={24}
              className="h-6 w-6 group-hover/logo:animate-[spin_1000ms_ease-in-out_1] group-focus-visible/logo:animate-[spin_1000ms_ease-in-out_1]"
              unoptimized
            />
          </Link>

          <button
            type="button"
            className="menu-box menu-toggle inline-flex h-32 w-[4rem] items-end justify-center rounded-[0.35rem] bg-base-100 pb-4 cursor-pointer"
            onClick={handleToggle}
            aria-expanded={isOpen}
            aria-controls="main-menu-panel"
          >
            <span className="menu-toggle-mask grid min-w-[5ch] place-items-center overflow-hidden leading-none">
              <p className="mono sm menu-toggle-word col-start-1 row-start-1 leading-none tracking-normal text-base-400 font-dm-mono text-[0.8rem] font-medium uppercase">Menu</p>
              <p className="mono sm menu-close-word col-start-1 row-start-1 leading-none tracking-normal text-base-400 font-dm-mono text-[0.8rem] font-medium uppercase">Close</p>
            </span>
          </button>
        </div>

        <aside id="main-menu-panel" className="menu-panel invisible absolute left-[4.875rem] top-0 flex h-[min(100rem,calc(100svh-3rem))] max-h-[min(60rem,calc(100svh-3rem))] w-[min(35rem,calc(100vw-7.85rem))] flex-col rounded-[0.35rem] bg-base-100 p-6 text-base-400 pointer-events-none [will-change:clip-path]">
          <div className="menu-panel-top mb-20">
            <p className="mono sm font-dm-mono text-[0.8rem] font-medium uppercase">TIMES Art Gallery</p>
          </div>

          <nav className="menu-panel-nav flex flex-col gap-4" aria-label="Main pages">
            {MENU_PRIMARY_LINKS.map((link) => (
              <MenuLineLink
                key={link.href}
                href={link.href}
                label={link.label}
                className="menu-link menu-link-main relative inline-block w-fit overflow-hidden text-base-400 no-underline after:absolute after:bottom-[5%] after:right-0 after:h-[0.165rem] after:w-full after:origin-right after:scale-x-0 after:bg-base-500 after:transition-transform after:duration-400 after:ease-[cubic-bezier(0.4,0,0.2,1)] after:content-[''] hover:after:origin-left hover:after:scale-x-100 max-[1000px]:after:hidden"
                onClick={() => handleLinkClick(link.href)}
              />
            ))}
          </nav>

          <div className="menu-panel-footer mt-auto grid grid-cols-2 gap-8 pt-10">
            <div className="menu-panel-footer-col flex flex-col gap-[0.4rem]">
              {MENU_FOOTER_LINKS_LEFT.map((link) => (
                <MenuLineLink
                  key={link.label}
                  href={link.href}
                  label={link.label}
                  className="menu-link menu-link-footer relative inline-block w-fit overflow-hidden text-base-400 no-underline after:absolute after:bottom-[5%] after:right-0 after:h-[0.095rem] after:w-full after:origin-right after:scale-x-0 after:bg-base-500 after:transition-transform after:duration-400 after:ease-[cubic-bezier(0.4,0,0.2,1)] after:content-[''] hover:after:origin-left hover:after:scale-x-100 max-[1000px]:after:hidden"
                  onClick={() => handleLinkClick(link.href)}
                />
              ))}
            </div>

            <div className="menu-panel-footer-col flex flex-col gap-[0.4rem]">
              {MENU_FOOTER_LINKS_RIGHT.map((link) => (
                <MenuLineLink
                  key={link.label}
                  href={link.href}
                  label={link.label}
                  className="menu-link menu-link-footer relative inline-block w-fit overflow-hidden text-base-400 no-underline after:absolute after:bottom-[5%] after:right-0 after:h-[0.095rem] after:w-full after:origin-right after:scale-x-0 after:bg-base-500 after:transition-transform after:duration-400 after:ease-[cubic-bezier(0.4,0,0.2,1)] after:content-[''] hover:after:origin-left hover:after:scale-x-100 max-[1000px]:after:hidden"
                  onClick={() => handleLinkClick(link.href)}
                />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
