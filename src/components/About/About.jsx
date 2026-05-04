"use client";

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
    title: "Sculpture & installation",
    image: "/images/furniture/img1.png",
    alt: "Sculpture and installation artworks",
  },
  {
    title: "Textiles & adire",
    image: "/images/fabrics/img1.png",
    alt: "Textiles and adire fabric works",
  },
  {
    title: "Photography & moving image",
    image: "/images/nature/img1.png",
    alt: "Photography and moving image pieces",
  },
  {
    title: "Oríkì, song & spoken word",
    image: "/images/img6.jpg",
    alt: "Oriki, song, and spoken word performances",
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
                A living sanctuary dedicated to the stories, symbols, and souls of Yoruba art.
              </h5>
            </Copy>
          </div>

          <div className="about-services">
            <div className="about-services-left">
              <div className="about-services-left-header">
                <Copy splitType="words">
                  <h6 className="v2">
                    We hold Yoruba artistry the way a family holds a name: with
                    tenderness, rigour, and pride.
                  </h6>
                </Copy>
              </div>

              <div className="about-services-left-copy">
                <div className="about-services-image">
                  <img src="/images/museum.png" alt="" />
                </div>

                <p className="about-services-copy">
                  From palace courts to market squares, from sacred groves to
                  city studios—each piece carries the warmth of hands, the
                  patience of teachers, and the courage of those who refuse to
                  let our stories fade.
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
                      <img src={service.image} alt={service.alt} />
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
