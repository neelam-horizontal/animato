"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import Button from "./Button";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

const cardData = [
  {
    id: 1,
    headerTitle: "Designed for People",
    content:
      "We start with the people who will use the product, and design each screen around what they came to do.",
    icon: "/camera.svg",
  },
  {
    id: 2,
    headerTitle: "Shaped from Ideas",
    content:
      "We turn an early idea into a prototype you can try, so decisions are made on something real.",
    icon: "/inspiration.svg",
  },
  {
    id: 3,
    headerTitle: "Built to Work",
    content:
      "We develop, test and debug software, apps and tools with the same care we put into the design.",
    icon: "/setting.svg",
  },
  {
    id: 4,
    headerTitle: "Driven by Purpose",
    content:
      "We believe technology can improve lives when it is crafted with empathy, intention and expertise.",
    icon: "/target.svg",
  },
];

function Craft() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cardSection = gsap.utils.toArray(".cardContiner");
    const capsuleSelected = gsap.utils.toArray(".cards");

    // Set the start color explicitly. Otherwise GSAP records the first card's
    // color while the page is still on the black theme, leaving it white.
    gsap.fromTo(capsuleSelected, { color: "#1f2f32" }, {
      scrollTrigger: {
        trigger: cardSection,
        start: "top 40%",
        end: "bottom 40%",
        // markers: true,
        scrub: 2,
      },
      ease: "power4",
      color: "var(--cyan)",
      backgroundColor: "var(--dark-cyan)",
      width: () => (window.innerWidth >= 1024 ? "80%" : "100%"),
      duration: 1,
      delay: 1.5,
      scrub: 4,
      stagger: {
        each: 0.1,
      },
    });
  }, []);

  return (
    <div
      data-color="cyan"
      id="about"
      className="craft section relative w-full px-6 lg:px-10 py-16 lg:py-10 flex flex-col lg:flex-row justify-between items-start gap-10"
    >
      <div className="lText w-full lg:w-[40%] lg:sticky top-0 left-0">
        <p className="text-xl leading-8 lg:text-3xl font-light lg:leading-[3rem]">
          Animato is a software studio founded on the belief that technology
          should put people first. Whether they are employees, members,
          customers, or clients, we never forget the real people we're
          designing for.
        </p>
        <h1 className="text-4xl leading-tight lg:text-5xl lg:leading-tight xl:text-6xl xl:leading-tight 2xl:text-[4.5rem] 2xl:leading-[6rem] mt-12 lg:mt-20 font-[PPNeueMachina-Regular] mb-10">
          We Craft{" "}
          <span className="whitespace-nowrap">Human-Centric</span> Software
        </h1>
        <Button
          href="#solutions"
          className="block px-10 py-5 w-fit border-[1px] border-current"
        >
          Our Solutions
        </Button>
      </div>
      <div id="solutions" className="cardsBlock lg:mt-[20%] flex flex-col gap-6 lg:gap-12 w-full lg:w-2/5">
        {cardData.map((item, key) => (
          <div key={key} className="cardContiner One">
            <div className="cards flex flex-row justify-between w-full lg:w-2/3 px-5 py-4 gap-6 lg:gap-[3rem] border-[1px] border-[--dark-cyan]">
              <div className="flex flex-col flex-1">
                <h2 className="bg-none text-inherit text-xl font-bold leading-snug mb-2">
                  {item.headerTitle}
                </h2>
                <p>{item.content}</p>
              </div>

              <div className="cards__icon shrink-0 w-10 content-center">
                <div className="svg w-embed">
                  <Image
                    className="w-full h-auto"
                    src={item.icon}
                    width={30}
                    height={30}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Craft;
