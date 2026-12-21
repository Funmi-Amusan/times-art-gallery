"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis } from "lenis/react";
import Menu from "./components/Menu/Menu";
import Footer from "./components/Footer/Footer";
import MusicToggle from "./components/MusicToggle/MusicToggle";
import TransitionProvider from "./providers/TransitionProvider";

const MOBILE_BREAKPOINT = 1000;
const FOOTER_EXCLUDED_ROUTES = ["/catalog", "/viewing-room", "/collections"];

const LENIS_EASING = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const LENIS_SHARED = {
  easing: LENIS_EASING,
  direction: "vertical" as const,
  gestureDirection: "vertical" as const,
  smooth: true,
  infinite: false,
  wheelMultiplier: 1,
  orientation: "vertical" as const,
  smoothWheel: true,
  syncTouch: true,
};

const LENIS_MOBILE = {
  ...LENIS_SHARED,
  duration: 0.8,
  smoothTouch: true,
  touchMultiplier: 1.5,
  lerp: 0.09,
};

const LENIS_DESKTOP = {
  ...LENIS_SHARED,
  duration: 1.2,
  smoothTouch: false,
  touchMultiplier: 2,
  lerp: 0.1,
};

export default function ClientLayout({ children }) {
  const pageRef = useRef(null);
  const pageWrapperRef = useRef(null);
  const pathname = usePathname();

  const [isMobile, setIsMobile] = useState(false);
  const [areControlsHidden, setAreControlsHidden] = useState(false);

  useEffect(() => {
    const handleResize = () =>
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;

      if (currentScrollY <= 16) {
        setAreControlsHidden(false);
        lastScrollY = currentScrollY;
      } else if (Math.abs(scrollDelta) >= 8) {
        setAreControlsHidden(scrollDelta > 0);
        lastScrollY = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const lenisOptions = isMobile ? LENIS_MOBILE : LENIS_DESKTOP;
  const showFooter = !FOOTER_EXCLUDED_ROUTES.includes(pathname);

  return (
    <TransitionProvider>
      <ReactLenis root options={lenisOptions}>
        <div className="page" ref={pageRef}>
          <Menu isHidden={areControlsHidden} />
          <MusicToggle isHidden={areControlsHidden} />
          <div className="page-wrapper" ref={pageWrapperRef}>
            {children}
            {showFooter && <Footer />}
          </div>
        </div>
      </ReactLenis>
    </TransitionProvider>
  );
}
