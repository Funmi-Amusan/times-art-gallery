"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Copy from "../Copy/Copy";

import "./About.css";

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
    image: "/images/img7.jpg",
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
    <section className="about" ref={aboutRef}>
      <div className="container">
        <div className="about-wrapper">
          <div className="about-intro">
            <Copy variant="flicker">
              <p className="mono about-label">[ The Gallery ]</p>
            </Copy>

            <Copy splitType="words">
              <h5 className="v2 about-title">
                A Lagos gallery for art across painting, textile, sculpture, furniture, and the
                spaces between.
              </h5>
            </Copy>
          </div>

          <div className="about-services">
            <div className="about-services-left">
              <div className="about-services-left-header">
                <Copy splitType="words">
                  <h6 className="v2">
                    We hold artists and objects the way a city holds its rooms: with
                    tenderness, rigour, and pride.
                  </h6>
                </Copy>
              </div>

              <div className="about-services-left-copy">
                <div className="about-services-image">
                  <Image
                    src="/images/museum.png"
                    alt=""
                    fill
                    sizes="140px"
                    className="about-services-image-media"
                    quality={80}
                  />
                </div>

                <p className="about-services-copy">
                  From quiet studios to busy streets, from collectors’ walls to
                  public rooms—each piece carries the warmth of hands, the
                  patience of makers, and the courage of those who keep visual
                  culture alive in Lagos.
                </p>
              </div>
            </div>

            <div className="about-services-right">
              <Copy splitType="words">
                <h6 className="v2">What we steward</h6>
              </Copy>

              <div className="about-services-grid">
                {services.map((service, id) => (
                  <div className="about-service-card" key={service.title}>

                    <p className="mono sm">0{id + 1} {service.title}</p>
                    <div className="about-service-image">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 28vw"
                        className="about-service-image-media"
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
