import React, { useEffect, useRef } from "react";
import fourth from "../img/homebanner.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FourthPage = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    gsap.fromTo(
      card,
      { y: 500 },
      {
        y: -600, 
        ease: "expo.out",
        scrollTrigger: {
          trigger: card,
          // markers: true, 
          start: "top bottom", 
          end: "bottom+=-100 top",
          scrub: 1, 
        },
      }
    );
  }, []);

  return (
    <div className="bg-[#121212] text-white flex mt-110 justify-start  ">
      {/* Card (Image) */}
      <div className="pl-30  pt-30">
        <img
          ref={cardRef}
          src={fourth}
          alt="Fourth Page"
          className="w-[550px] h-full"
        />
      </div>

      {/* Text */}
      <div className="ml-10  pt-30  flex flex-col ">
        <div className="pl-20 ">
          <h1 className="text-lg font-medium  mb-4">WHO WE ARE</h1>
          <h1 className="text-6xl font-bold  mb-4 ">
            WE ARE LEADING <br /> BRAND BUILDING <br /> AGENCY{" "}
          </h1>
        </div>
        <div className="text-[#999999] text-lg ml-50 mt-10   p-10">
          <h1>
            Strix is a brand building agency that thrives at the <br />
            junction of strategy and creativity. What we do is <br />
            both art and sci ce. It's about showing up and <br />
            buckling down. Dreaming big and finding the <br />
            breakthroughs. Together, we can create <br />
            future-proofed brands with plenty of room for <br />
            growth.
          </h1>
          <button className=" text-white px-9 py-16 rounded-[50%] mt-17 hover:bg-[#e0e0e0] hover:text-black transition duration-300">
            Explore Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default FourthPage;
