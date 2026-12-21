"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const WAVE_CONFIG = {
  points: 80,
  stretch: 10,
  sinHeight: 1,
  speed: -0.05,
};

export default function MusicToggle({ isHidden = false }) {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const waveRef = useRef({ ...WAVE_CONFIG });
  const rafRef = useRef(null);
  const timeRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const isVisibleRef = useRef(true);
  const ctxRef = useRef(null);
  const sizeRef = useRef(40);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const size = 40;
    sizeRef.current = size;

    canvas.width = size * 2;
    canvas.height = size * 2;
    ctx.scale(2, 2);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctxRef.current = ctx;

    const wave = waveRef.current;
    const midY = size / 2;

    function render() {
      if (!isVisibleRef.current) return;

      rafRef.current = requestAnimationFrame(render);

      ctx.clearRect(0, 0, size, size);
      ctx.strokeStyle = getComputedStyle(canvas).getPropertyValue("color");
      ctx.lineWidth = 1.5;

      timeRef.current += 1;
      ctx.beginPath();

      let increment = 0;

      for (let i = 0; i <= wave.points; i++) {
        if (i < wave.points / 2) {
          increment += 0.1;
        } else {
          increment += -0.1;
        }

        const x = (size / wave.points) * i;
        const y =
          midY +
          Math.sin(timeRef.current * wave.speed + i / wave.stretch) *
            wave.sinHeight *
            increment;
        ctx.lineTo(x, y);
      }

      ctx.stroke();
    }

    // IntersectionObserver to pause rendering when not visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting && !rafRef.current) {
            render();
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(canvas);

    // Initial render
    render();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    const wave = waveRef.current;
    if (!audio) return;

    const next = !isPlaying;
    setIsPlaying(next);

    gsap.killTweensOf(wave);

    if (next) {
      audio.play();
      gsap.to(wave, {
        sinHeight: 4,
        stretch: 5,
        duration: 0.4,
        ease: "power2.out",
      });
    } else {
      audio.pause();
      gsap.to(wave, {
        sinHeight: 1,
        stretch: 10,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music/bg.mp3" loop />
      <div className={`music-toggle-container fixed left-1/2 top-0 z-20 h-svh w-full max-w-[2000px] -translate-x-1/2 pointer-events-none [will-change:opacity,transform] transition-[opacity,transform] duration-250 ease-in-out ${isHidden ? "translate-y-[-1rem] opacity-0" : ""}`}>
        <button
          type="button"
          className={`music-toggle group/music-toggle absolute right-6 top-6 z-20 inline-flex h-[4.5rem] w-[4.5rem] items-center justify-center overflow-hidden rounded-[0.4rem] bg-transparent p-0 text-base-500 pointer-events-auto outline-none transition-colors duration-300 ${isPlaying ? "text-base-500" : ""}`}
          onClick={handleToggle}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Mute music" : "Play music"}
        >
          <span className="music-toggle__bg absolute inset-0 block pointer-events-none" aria-hidden="true">
            <span className={`music-toggle__base absolute inset-0 z-0 rounded-[0.4rem] bg-base-100 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isPlaying ? "scale-90" : "scale-100"}`} />
            <span className={`music-toggle__fill absolute inset-0 z-1 rounded-[0.4rem] bg-base-300 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isPlaying ? "translate-y-0" : "translate-y-full"}`} />
          </span>
          <span className="music-toggle-inner relative z-2 flex items-center justify-center">
            <canvas ref={canvasRef} className="music-toggle-canvas block h-10 w-10" />
          </span>
        </button>
      </div>
    </>
  );
}
