"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

// Sizes follow the viewport height too, so circles never reach the text.
const circle = {
  sm: "w-[min(8rem,20vh)] h-[min(8rem,20vh)] lg:w-[min(15rem,25vh)] lg:h-[min(15rem,25vh)]",
  md: "w-[min(9rem,20vh)] h-[min(9rem,20vh)] lg:w-[min(20rem,34vh)] lg:h-[min(20rem,34vh)]",
  lg: "w-[min(14rem,32vh)] h-[min(14rem,32vh)] lg:w-[min(25rem,44vh)] lg:h-[min(25rem,44vh)]",
};

function Circle({ src, size, className }) {
  return (
    <div
      className={`absolute z-[3] rounded-full overflow-hidden ${circle[size]} ${className}`}
    >
      <Image
        className="w-full h-full object-cover"
        src={src}
        width={800}
        height={800}
        alt=""
      />
    </div>
  );
}

function Stat({ intro, figure, label }) {
  return (
    <div className="w-full px-6 lg:px-0 lg:w-[60%] font-[PPNeueMachina-Regular] lg:text-center relative">
      <p className="lg:w-64 xl:w-72 text-left font-semibold leading-6 lg:leading-7 text-base lg:text-lg xl:text-[1.3rem] text-black mb-6 lg:mb-0 lg:absolute lg:bottom-full lg:-left-20">
        {intro}
      </p>
      <h2 className="font-semibold text-7xl lg:text-[min(12rem,13vw)] leading-none text-white">
        {figure}
      </h2>
      <h3 className="mt-2 text-2xl lg:text-5xl leading-tight lg:leading-none">
        {label}
      </h3>
    </div>
  );
}

function Vertical() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sildeSection = gsap.utils.toArray(".slide");

    gsap.to(sildeSection, {
      scrollTrigger: {
        trigger: ".verticalDiv",
        start: "top top",
        end: "bottom bottom",
        // markers: true,
        scrub: 2,
      },
      xPercent: -200,
    });
  }, []);

  const slide =
    "slide w-full h-screen flex items-center justify-center flex-shrink-0 relative";
  const edge = "right-0 translate-x-1/2";

  return (
    <div data-color="salmon" className="verticalDiv section w-full">
      <div className="cont h-[400vh] relative">
        <div className="slides overflow-hidden sticky top-0 left-0 flex w-full h-screen">
          <div className={slide}>
            <h2 className="font-[PPNeueMachina-Regular] text-5xl lg:text-8xl">
              Real talk,
              <br />
              Real impact
            </h2>
            <Circle
              src="/f1.png"
              size="md"
              className={`${edge} bottom-[8%] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2`}
            />
          </div>
          <div className={slide}>
            <Circle
              src="/f2.webp"
              size="sm"
              className="left-[22%] lg:left-[12%] bottom-[3%]"
            />
            <Circle
              src="/f3.jpeg"
              size="lg"
              className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
            />
            <Stat
              intro="We're on a mission to impact as many lives as possible and build a better company while we do it. Here's our progress."
              figure="20.4M"
              label="Real people, real lives, we have built products and solutions for."
            />
            <Circle
              src="/f4.png"
              size="md"
              className={`${edge} bottom-[8%] lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2`}
            />
          </div>
          <div className={slide}>
            <Circle
              src="/p1.png"
              size="sm"
              className="left-[30%] lg:left-[20%] bottom-[3%]"
            />
            <Circle
              src="/p2.png"
              size="md"
              className="left-1/2 top-[4%] -translate-x-1/2"
            />
            <Stat
              intro="Our team is global and diverse, because our individual experiences make us stronger."
              figure="49%"
              label="Expert Women in Tech"
            />
            <Circle
              src="/p3.png"
              size="md"
              className="right-4 bottom-[3%] lg:right-[3%] lg:bottom-[6%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Vertical;
