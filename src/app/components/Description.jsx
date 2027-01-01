"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

const quote =
  "Working with the Animato team has been such a pleasure! We took on a significant project to rebuild our entire platform and the team approached the project with our best interests in mind. They continue to prioritize the end user experience and offer amazing expertise in all of the areas we lack internally. I would personally be lost without this team, their ability to problem solve, their openness to feedback and desire to build the product like it is their own.";

function Description() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const textAnimate = gsap.utils.toArray(".textPara span");

    gsap.set(".textPara span", { opacity: 0.35 });

    gsap.to(textAnimate, {
      scrollTrigger: {
        trigger: ".Description",
        start: "top 60%",
        end: "center 55%",
        scrub: 0.3,
        // markers: true,
      },
      opacity: 1,
      stagger: 0.03,
      ease: "power2",
    });
  }, []);

  return (
    <div
      data-color="cyan"
      className="Description section w-full min-h-[70vh] flex items-center justify-center py-24"
    >
      <div className="text w-full px-6 lg:px-0 lg:w-[70%] flex flex-col items-center justify-center">
        <h3 className="textPara text-xl leading-8 lg:text-3xl font-light text-center lg:leading-[2.8rem]">
          {quote.split(" ").map((word, i) => (
            <React.Fragment key={i}>
              <span>{word}</span>{" "}
            </React.Fragment>
          ))}
        </h3>

        <div className="person flex flex-col items-center justify-center mt-10 gap-5">
          <div className="image w-32 h-32 overflow-hidden rounded-full">
            <Image
              className="w-full h-full object-cover rounded-full"
              src="/person.jpeg"
              width={256}
              height={256}
              alt="Miranda Ernst"
            />
          </div>
          <h1 className="text-2xl">Miranda Ernst</h1>
          <h3>Product Manager, Platform Rebuild Project</h3>
        </div>
      </div>
    </div>
  );
}

export default Description;
