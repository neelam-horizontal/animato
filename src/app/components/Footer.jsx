"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import Button from "./Button";
import ScrollTrigger from "gsap/ScrollTrigger";

function Footer() {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const capsuleSection = gsap.utils.toArray(".Footer");

    const tl = gsap.timeline();

    tl.fromTo(
      ".logoName",
      {
        yPercent: 0,
        opacity: 0,
      },
      {
        scrollTrigger: {
          trigger: capsuleSection,
          start: "top 60%",
          end: "bottom bottom",
          // markers: true,
          scrub: 4,
        },
        // Percent of the letter height, so it stays right when the window resizes
        yPercent: -40,
        opacity: 1,
        rotate: 0,
        ease: "power4",
        duration: 1,
        transformOrigin: "bottom top",
        delay: 0.85,
        scrub: 1,
        stagger: {
          each: 0.1,
        },
      }
    );
  }, []);

  return (
    <div className="Footer section w-full overflow-hidden">
      <div className="topDiv grid grid-cols-2 lg:flex lg:flex-row justify-between gap-x-6 gap-y-12 px-6 lg:px-[5rem] py-[4rem]">
        <div className="contactpst text-xl lg:text-2xl flex flex-col gap-5">
          <a href="#main">Home</a>
          <a href="#solutions">Solutions</a>
          <a href="#about">About</a>
          <a href="#team">Team</a>
          <p>Contact</p>
        </div>
        <div className="subscribe order-first col-span-2 lg:order-none text-2xl lg:text-4xl">
          <h1 className="max-w-[30rem] leading-tight">
            Join our mailing list for the latest updates.
          </h1>
          <div className="subscribeForm flex flex-col sm:flex-row gap-4 lg:gap-6 text-lg xl:text-2xl mt-7">
            <input
              className="px-6 py-4 w-full sm:w-64 xl:w-[22rem]"
              type="email"
              aria-label="Email address"
              placeholder="Email address"
            />
            <Button className="px-8 py-4 w-fit bg-[#f5f19c] text-black border-[1px] border-[#f5f19c] [--btn-ink:#f5f19c]">
              Subscribe
            </Button>
          </div>
        </div>
        <div className="contactpst text-xl lg:text-2xl flex flex-col gap-5">
          <a href="#insights">Insights</a>
          <p>Newsroom</p>
          <p>Resources</p>
          <p>Careers</p>
        </div>
      </div>
      <div className="LogoDiv mt-[calc(0.6em+2rem)] lg:mt-[0.6em] flex flex-row text-[14vw] lg:text-[min(13rem,14vw)] justify-center gap-[0.06em] relative -z-[10] -mb-[1em]">
        <span className="logoName">A</span>
        <span className="logoName">N</span>
        <span className="logoName">I</span>
        <span className="logoName">M</span>
        <span className="logoName">A</span>
        <span className="logoName">T</span>
        <span className="logoName">O</span>
      </div>
      <div className="bottom bg-black z-10 flex flex-col">
        <hr className="w-[95%] mx-auto" />
        <div className="bottomDiv flex flex-col md:flex-row justify-between gap-6 px-6 lg:px-[5rem] py-10 lg:py-[4rem]">
          <div className="privacy flex flex-row gap-6">
            <p>Privacy Policy</p>
            <p>Terms of Use</p>
          </div>
          <div>Copyright © {currentYear} Animato Inc. All rights reserved.</div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
