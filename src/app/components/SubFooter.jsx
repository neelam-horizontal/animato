"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import Button from "./Button";
import "./svgImgRotate.css";

function SubFooter() {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    gsap.set(".movingIcon", { xPercent: 0, yPercent: 0 });
    let targets = gsap.utils.toArray(".movingIcon");
    window.addEventListener("mousemove", (e) => {
      gsap.to(targets, {
        duration: 0.5,
        x: gsap.utils.mapRange(
          0,
          window.innerWidth,
          80,
          -80,
          e.clientX
        ),
        ease: "power2",
      });
    });

    window.addEventListener("mouseleave", function (e) {
      gsap.to(targets, { x: 0, ease: "power2", duration: 0.5 });
    });
  }, []);

  return (
    <div className="SubFooter text-black bg-[#f5f19c] w-full">
      <div className="topDiv flex flex-col md:flex-row items-center justify-between gap-12 px-6 lg:pl-[7rem] lg:pr-[10rem] py-[5.5rem] overflow-hidden">
        <div className="subscribe text-5xl">
          <h2 className="text-4xl lg:text-5xl font-medium">
            Join Animato Today
          </h2>
        </div>
        <div className="movingIcon relative shrink-0 w-[139.5px] h-[139.5px]">
          <div id="svgImgRotate" className="rotating absolute">
            <svg viewBox="0 0 140 140" aria-hidden="true">
              <path
                id="badgeCircle"
                d="M70 70m-62 0a62 62 0 1 1 124 0a62 62 0 1 1 -124 0"
                fill="none"
              />
              <text fontSize="9" fill="currentColor">
                <textPath href="#badgeCircle" textLength="386">
                  Back to the top • Back to the top • Back to the top • Back to the top •{" "}
                </textPath>
              </text>
            </svg>
          </div>
          <Button
            aria-label="Back to top"
            className="left-0 top-0 border border-black [--btn-ink:#f5f19c] [--fill-size:230%] w-[7.5rem] h-[7.5rem] absolute ml-[9px] mt-[9px] px-[2.78rem] py-[2.57rem] rounded-[100vw] border-solid cursor-pointer"
            onClick={goToTop}
          >
            <svg
              className="block"
              width="100%"
              height="100%"
              viewBox="0 0 32 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 0.703124C16 9.53968 8.83656 16.7031 0 16.7031"
                stroke="currentColor"
                strokeWidth="2"
              ></path>
              <path
                d="M16 0.703124C16 9.53968 23.1634 16.7031 32 16.7031"
                stroke="currentColor"
                strokeWidth="2"
              ></path>
              <path
                d="M16 0.703125L16 37.2746"
                stroke="currentColor"
                strokeWidth="2"
              ></path>
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SubFooter;
