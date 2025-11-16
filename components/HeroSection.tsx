"use client";
import Link from "next/link";
import Image from "next/image";
import ElectricBorder from "./ElectricBorder";


export default function HeroSection() {
  return (
    <section className="page-section page-hero">
      <div className="page-shell page-hero__inner">
        <div className="hero__container">
     <div className="page-hero__content">
     <h1 className="page-title cursor-normal">
          Explore the Possibilities of Content Creation with
          </h1>
          <Image
                src="/pixel.svg"
                alt="Pixel Studio"
                width={400}
                height={190}
                priority
              />
          <p className="page-subtitle">
          Creativity has no limits at our agency, we focus on providing outstanding services in design, photography, decoration, filmmaking and development web.
          </p>
          <div className="cta-group">
            <Link className="button" href="/portfolio">
              Explore Our Work
            </Link>
            <Link className="button-secondary" href="/about-us">
              Meet the Team
            </Link>
          </div>
     </div>
      <ElectricBorder 
  color="#e8591b"
  speed={1}
  chaos={0.5}
  thickness={2}
  style={{ borderTopRightRadius:99999,borderBottomLeftRadius:99999 , borderTopLeftRadius:60,borderBottomRightRadius:0, marginLeft: 0, flexShrink: 0}}
  >
        <div className="p-3">
          <Image
            src="/astro.svg"
            alt="Pixel Studio"
            width={600}
            height={600}
            priority
          />
        </div>
      </ElectricBorder>
        </div>
      </div>
    </section>
  );
}
