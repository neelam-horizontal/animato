"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import Button from "./Button";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

const items = [
  {
    id: "01",
    name: "Neelam Ramrakhiani",
    title: "CEO",
    profilePic: "/neelam.jpeg",
  },
  {
    id: "02",
    name: "Jinn Kenedy",
    title: "Manager",
    profilePic: "/person.jpeg",
  },
  {
    id: "03",
    name: "Josh Cartney",
    title: "Product Manager",
    profilePic: "/person3.jpg",
  },
];

function Team() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      { desktop: "(min-width: 1024px)", mobile: "(max-width: 1023.98px)" },
      ({ conditions }) => {
        const cleanups = gsap.utils.toArray(".listElem").map((el) => {
          const picture = el.querySelector(".picture");

          const show = (e) => {
            const vars = { opacity: 1, ease: "power2", duration: 0.5 };
            // The photo follows the cursor on desktop and stays put on mobile.
            if (conditions.desktop) {
              vars.x = gsap.utils.mapRange(0, window.innerWidth, -200, 200, e.clientX);
            }
            gsap.to(picture, vars);
          };
          const hide = () =>
            gsap.to(picture, { opacity: 0, ease: "power2", duration: 0.5 });

          el.addEventListener("mousemove", show);
          el.addEventListener("mouseleave", hide);

          return () => {
            el.removeEventListener("mousemove", show);
            el.removeEventListener("mouseleave", hide);
            gsap.killTweensOf(picture);
            gsap.set(picture, { clearProps: "all" });
          };
        });

        return () => cleanups.forEach((fn) => fn());
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div id="team" data-color="black" className="team section font-[PPNeueMachina-Regular] min-h-screen w-full py-20">
      <h1 className="text-center text-5xl lg:text-8xl tracking-tight">Our Team</h1>
      {/* Team members */}
      {items.map((team) => (
          <div key={team.id} className="list mt-10 w-full px-6 lg:px-10">
            <div
              id={`listElem${team.id}`}
              className="listElem border-b-2 border-slate-800 w-full py-8 lg:py-[3rem] relative hover:bg-[#9e62d6]"
            >
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-2 z-[3]">
                <div className="left flex gap-6 lg:gap-20">
                  <h3 className="text-2xl lg:text-5xl">{team.id}</h3>
                  <h1 className="text-2xl lg:text-5xl">{team.name}</h1>
                </div>
                <h3 className="text-base lg:text-3xl">{team.title}</h3>
              </div>
              <div
                className="picture opacity-0 absolute z-[4] right-2 top-[4.25rem] min-[480px]:top-2 w-28 h-28 lg:right-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[15rem] lg:h-[15rem] overflow-hidden rounded-full bg-blue-500"
              >
                <Image
                  className="w-full h-full object-cover rounded-full"
                  src={team.profilePic}
                  width={480}
                  height={480}
                  alt={team.name}
                />
              </div>
              <div className="bluelayer absolute z-[2] bottom-0 left-0 w-full h-[0%] bg-blue-500"></div>
            </div>
          </div>
      ))}

      <Button className="block mt-24 mx-auto px-10 py-5 w-fit border-[1px] border-current">
        Meet the entire team
      </Button>
    </div>
  );
}

export default Team;
