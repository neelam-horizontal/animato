"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import Button from "./Button";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

function Capsules() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Desktop only. On smaller screens the pills are straight, and matchMedia
    // clears the inline transform when the window narrows.
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      gsap.to(".capsule:nth-child(2)", {
        scrollTrigger: {
          trigger: ".capsules",
          start: "top 70%",
          end: "bottom bottom",
          // markers: true,
          scrub: 1,
        },
        y: 0,
        ease: "power4",
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div id="insights" className="capsules w-full flex flex-col lg:flex-row items-start justify-between gap-12 lg:h-screen lg:min-h-[56rem] mt-[100px] px-6 lg:px-16 xl:px-32 bg-[#9f9fd8] text-black overflow-hidden">
      <div className="left w-full lg:w-1/3 lg:h-full flex flex-col justify-between gap-12 pt-12 lg:py-10">
        <h1 className="text-xl leading-8 lg:text-3xl lg:leading-[2.8rem]">
          Stay up-to-date on the latest trends, innovations and thought
          leadership.
        </h1>
        <div className="heading font-[PPNeueMachina-Regular]">
          <h1 className="text-5xl xl:text-8xl">Explore Our Insights</h1>
          <Button
            href="#solutions"
            className="block w-fit mt-10 px-10 py-5 border-[1px] border-black [--btn-ink:#9f9fd8]"
          >
            Our Solutions
          </Button>
        </div>
      </div>
      <div className="right font-[PPNeueMachina-Regular] w-full lg:w-auto lg:h-full flex flex-col lg:flex-row items-center gap-12 xl:gap-20 pb-16 lg:pb-0">
        <div className="capsule lg:-rotate-[16deg] flex flex-col items-center py-10 px-6 rounded-full border-[1px] border-black">
          <div className="w-64 h-64 xl:w-72 xl:h-72 overflow-hidden rounded-full">
            <Image
              className="w-full h-full object-cover rounded-full"
              src="/Img1.png"
              width={640}
              height={640}
              alt=""
            />
          </div>
          <div className="text text-center mt-10">
            <h3 className="w-64 xl:w-72 text-2xl font-semibold">
              Equity in Tech: An International Women's Day Conversation
            </h3>
          </div>

          <span className="bg-purple-900 text-white px-4 text-xs mt-10 mb-20 rounded-full py-3">
            thought leadership
          </span>
        </div>
        <div className="capsule lg:-rotate-[16deg] lg:translate-y-60 flex flex-col items-center py-10 px-6 rounded-full border-[1px] border-black">
          <span className="bg-purple-900 text-white px-4 text-xs mt-10 rounded-full py-3">
            thought leadership
          </span>
          {/* text */}
          <div className="text text-center mt-10 mb-20">
            <h3 className="w-64 xl:w-72 text-2xl font-semibold">
              Designing for Real People: Notes from a Platform Rebuild
            </h3>
          </div>
          {/* Image */}
          <div className="w-64 h-64 xl:w-72 xl:h-72 overflow-hidden rounded-full">
            <Image
              className="w-full h-full object-cover rounded-full"
              src="/Img2.jpeg"
              width={640}
              height={640}
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Capsules;
