"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import animateStyles from "../../Animation.module.css";

function LandingPage() {
  const videoRef = useRef(null);
  // "loading": still frame, "playing": the video, "blocked": animated image
  const [videoState, setVideoState] = useState("loading");

  useEffect(() => {
    const video = videoRef.current;
    let active = true;
    const gestures = ["touchend", "click"];
    const removeListeners = () =>
      gestures.forEach((name) => document.removeEventListener(name, play));

    const play = () =>
      video.play().then(
        () => {
          removeListeners();
          if (active) setVideoState("playing");
        },
        (error) => {
          // Phones refuse autoplay in Low Power Mode, even for muted video.
          // Images are not restricted, so show the same clip as an animated
          // image until a touch lets the real video start.
          if (active && error.name === "NotAllowedError") {
            setVideoState("blocked");
          }
        }
      );

    video.muted = true;
    gestures.forEach((name) => document.addEventListener(name, play));
    play();

    return () => {
      active = false;
      removeListeners();
    };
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
          ".scrollHint",
          { autoAlpha: 1 },
          { autoAlpha: 0, ease: "none" },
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
          {/* Scroll hint, shown while the video is on screen */}
          <div className="scrollHint pointer-events-none z-[4] absolute bottom-[calc(100vh-97svh)] right-1/2 translate-x-1/2 flex flex-col items-center gap-1 rounded-md bg-black/60 px-3 py-3 text-sm lg:text-base text-white">
            <p>Scroll down</p>
            <svg
              className="w-5 h-5 animate-bounce motion-reduce:animate-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v16M5 13l7 7 7-7" />
            </svg>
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
            {/* Covers the video, and the play button phones draw on it, until
                the video is really playing */}
            {videoState !== "playing" && (
              <img
                className="absolute inset-0 w-full h-full object-cover"
                src={
                  videoState === "blocked"
                    ? "/3D-Shoes.webp"
                    : "/3D-Shoes-poster.jpg"
                }
                alt=""
              />
            )}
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
