"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LandingPage from "./components/LandingPage";
import Craft from "./components/Craft";
import Vertical from "./components/Vertical";
import Team from "./components/Team";
import Description from "./components/Description";
import Collaborate from "./components/Collaborate";
import Capsules from "./components/Capsules";
import SubFooter from "./components/SubFooter";
import Footer from "./components/Footer";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const themedSections = gsap.utils.toArray("[data-color]");

    const setTheme = (section) => {
      if (section?.dataset?.color) {
        document.body.setAttribute("theme", section.dataset.color);
      }
    };

    // Ensure initial theme matches the first themed section.
    setTheme(themedSections[0]);

    const triggers = themedSections.map((section, index) =>
      ScrollTrigger.create({
        trigger: section,
        start: "top 50%",
        end: "bottom 50%",
        // markers: true,
        onEnter: function () {
          setTheme(section);
        },
        onEnterBack: function () {
          setTheme(section);
        },
        onLeaveBack: function () {
          setTheme(themedSections[index - 1]);
        },
      })
    );

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <body theme="black">
        <LandingPage />
        <Craft />
        <Vertical />
        <Team />
        <Description />
        <Collaborate />
        <Capsules />
        <SubFooter />
        <Footer />
      </body>
    </>
  );
}
