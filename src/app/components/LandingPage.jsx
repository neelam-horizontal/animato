"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import animateStyles from "../../Animation.module.css";

function LandingPage() {
  const videoRef = useRef(null);

  // Phones only autoplay muted videos, so make sure it is muted and start it
  // here as well, in case the autoPlay attribute alone was not enough.
  useEffect(() => {
    const video = videoRef.current;
    video.muted = true;

    // Low Power Mode and data savers can still refuse. Then the first touch
    // anywhere on the page starts the video.
    const gestures = ["touchend", "click"];
    const removeListeners = () =>
      gestures.forEach((name) => document.removeEventListener(name, play));
    const play = () => video.play().then(removeListeners, () => {});

    gestures.forEach((name) => document.addEventListener(name, play));
    play();

    return removeListeners;
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".home",
          start: "top top",
          end: "bottom bottom",
          // markers: true,
          scrub: 2,
        },
      });

      // Every start value is explicit. Otherwise GSAP reads the current one,
      // which is already "closed" when the page is reloaded part way down, and
      // the video never comes back at the top.
      tl.fromTo(
        ".videoDiv",
        { "--clip": "100%" },
        { "--clip": "2%", ease: "power2" },
        "animateOnScroll"
      )
        .fromTo(
          ".marqueeSlidesDiv",
          { scale: 3 },
          { scale: 1, ease: "power2" },
          "animateOnScroll"
        )
        .to(".lft", { xPercent: -10, stagger: 0.03 }, "animateSlides")
        .to(".rgt", { xPercent: 10, stagger: 0.03 }, "animateSlides")
        .fromTo(
          ".videoDiv",
          { "--clip": "2%" },
          { "--clip": "0%", ease: "power2", immediateRender: false },
          "animateSlides"
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
    id="main"
      data-color="black"
      className="main w-full relative"
    >
      <div className="home w-full h-[200vh] relative">
        <div className="containerDiv w-full sticky top-0 left-0">
          {/* Bottom Text */}
          <div className="btmText z-[4] absolute bottom-[3%] left-[5%] w-60 rounded-md bg-black/60 px-4 py-3">
            <h1 className="leading-tight">
              We build ideas. Software. Apps. Tools. For real people. Real
              lives.
            </h1>
          </div>
          {/* Video Page */}
          <div
            className={`videoDiv z-[3] w-full h-screen absolute top-0 left-0 ${animateStyles.videoDiv}`}
          >
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="heroVideo absolute inset-0 w-full h-full object-cover"
              src={`/3D-Shoes.mp4`}
            />
          </div>
          {/* Text Page */}
          <div className="marqueeContainer w-full h-screen relative overflow-hidden">
            <div className="heading z-[4] absolute top-[10%] bg-black/60 rounded-md left-1/2 -translate-x-1/2 w-72 px-4 py-3 text-center">
              <h1 className="text-xl font-regular">
                We build software, apps and tools that stay
              </h1>
            </div>
            <div className="marqueeSlidesDiv absolute scale-[0.3] top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%]">
              <div className="rowTwo rgt -translate-x-1/3 w-full py-5 flex items-center gap-7 whitespace-nowrap">
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f3.jpeg"
                      width={100}
                      height={100}
                      alt="f3"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f4.png"
                      width={100}
                      height={100}
                      alt="f4"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
              </div>
              <div className="rowOne lft -translate-x-[39.4%] w-full py-5 flex items-center gap-7 whitespace-nowrap">
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f1.png"
                      width={100}
                      height={100}
                      alt="f1"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden"></div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f2.webp"
                      width={100}
                      height={100}
                      alt="f2"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
              </div>
              <div className="rowTwo rgt -translate-x-1/3 w-full py-5 flex items-center gap-7 whitespace-nowrap">
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f3.jpeg"
                      width={100}
                      height={100}
                      alt="f3"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f4.png"
                      width={100}
                      height={100}
                      alt="f4"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
              </div>
              <div className="rowThree lft -translate-x-1/6 w-full py-5 flex items-center gap-7 whitespace-nowrap">
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f5.jpeg"
                      width={100}
                      height={100}
                      alt="f5"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden">
                    <Image
                      className="w-full h-full object-cover rounded-full"
                      src="/f6.png"
                      width={100}
                      height={100}
                      alt="f6"
                    />
                  </div>
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
                <div className="wordsInRow flex items-center gap-7">
                  <h1 className="font-semibold font-[PPNeueMachina-Regular] text-7xl">
                    classic
                  </h1>
                  <div className="imgDiv w-[3rem] h-[3rem] rounded-full bg-yellow-500 overflow-hidden" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;

// <!-- selecting all images from other website -->
// <!-- document.querySelectorAll(".hero__rows img").forEach(e => console.log(e)) -->
