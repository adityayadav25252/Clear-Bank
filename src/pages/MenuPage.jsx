import React, { useEffect, useRef } from "react";
import logophoto from "../img/Strix logo.png";
import menuballpurple from "../img/menuballpurple.png";
import menuballorange from "../img/menuballorange.png";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { gsap } from "gsap";

const MenuPage = ({ onClose }) => {
  const menuItems = ["HOME", "ABOUT", "SERVICE", "PORTFOLIO", "WHO WE ARE", "CONTACT"];
  const letterRefs = useRef([]);
  const menuRef = useRef(null);

  useEffect(() => {
    letterRefs.current = letterRefs.current.slice(0, menuItems.length);
  }, [menuItems]);

  useEffect(() => {
    if (!menuRef.current) return;

    const setupAnimation = (letterContainer) => {
      const top = letterContainer.querySelector(".top");
      const bottom = letterContainer.querySelector(".bottom");
      const topLetters = top.querySelectorAll(".letter");
      const bottomLetters = bottom.querySelectorAll(".letter");

      gsap.set(bottomLetters, { y: 100 });
      gsap.set(topLetters, { y: 0 });

      const handleMouseEnter = () => {
        topLetters.forEach((letter, i) => {
          if (letter.textContent === " ") return;
          gsap.to(letter, {
            y: -60,
            duration: 0.3,
            ease: "power2.out",
            delay: i * 0.05,
          });
        });

        bottomLetters.forEach((letter, i) => {
          if (letter.textContent === " ") return;
          gsap.to(letter, {
            y: 0,
            duration: 0.3,
            ease: "power2.out",
            delay: i * 0.05,
          });
        });
      };

      const handleMouseLeave = () => {
        topLetters.forEach((letter, i) => {
          if (letter.textContent === " ") return;
          gsap.to(letter, {
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.8)",
            delay: i * 0.03,
          });
        });

        bottomLetters.forEach((letter, i) => {
          if (letter.textContent === " ") return;
          gsap.to(letter, {
            y: 60,
            duration: 0.6,
            ease: "elastic.out(1, 0.8)",
            delay: i * 0.03,
          });
        });
      };

      letterContainer.addEventListener("mouseenter", handleMouseEnter);
      letterContainer.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        letterContainer.removeEventListener("mouseenter", handleMouseEnter);
        letterContainer.removeEventListener("mouseleave", handleMouseLeave);
      };
    };

    const cleanups = letterRefs.current.map(setupAnimation);
    return () => cleanups.forEach((cleanup) => cleanup && cleanup());
  }, []);

  return (
    <div className="bg-[#121212] w-full overflow-hidden h-screen flex" ref={menuRef}>
      <div className="w-68 border-2 border-[#1d1d1d]">
        <div className="h-38 border-2 border-[#1d1d1d] flex items-center justify-center">
          <img src={logophoto} alt="Logo" className="w-[195px] h-[50px]" />
        </div>
        <div className="h-[440px] text-white border-2 flex flex-col justify-end pl-10 border-[#1d1d1d]">
          <h1 className="text-2xl font-bold mb-7">Follow Us</h1>
          <div className="text-lg font-medium">
            <h2 className="hover:text-[#999999] cursor-pointer">WhatsApp</h2>
            <h2 className="hover:text-[#999999] cursor-pointer">LinkedIn</h2>
            <h2 className="hover:text-[#999999] cursor-pointer">Instagram</h2>
            <h2 className="hover:text-[#999999] cursor-pointer">Facebook</h2>
            <h2 className="hover:text-[#999999] cursor-pointer">Twitter</h2>
            <h2 className="hover:text-[#999999] cursor-pointer">YouTube</h2>
          </div>
        </div>
        <div className="h-38 border-2 border-[#1d1d1d] flex flex-col justify-end pl-10">
          <h1 className="text-white font-medium text-lg hover:text-[#999999] cursor-pointer">
            About
          </h1>
        </div>
      </div>

      <div className="w-4xl border-2 border-[#1d1d1d] text-white">
        <div className="h-8 border-2 border-[#1d1d1d]"></div>

        {menuItems.map((item, index) => (
          <div
            key={index}
            ref={(el) => (letterRefs.current[index] = el)}
            className="h-25 px-10 py-3 text-6xl font-medium border-2 border-[#1d1d1d] cursor-pointer relative"
          >
            <div className="letter-container relative h-[60px] overflow-hidden">
              <div className="top flex whitespace-pre">
                {item.split("").map((char, i) => (
                  <span key={`top-${i}`} className="letter inline-block text-white">
                    {char}
                  </span>
                ))}
              </div>
              <div className="bottom flex whitespace-pre absolute top-0 left-0">
                {item.split("").map((char, i) => (
                  <span key={`bottom-${i}`} className="letter inline-block">
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="w-92 bg-[#1d1d1d] border-2 border-[#1d1d1d]">
        <div className="flex items-center justify-end mt-10 pr-10 border-2 border-[#1d1d1d]">
          <i
            className="fa-solid fa-circle-xmark"
            style={{
              color: "#232323",
              backgroundColor: "white",
              borderRadius: "50%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              fontSize: "50px",
              cursor: "pointer",
            }}
            onClick={onClose}
          ></i>
        </div>

        <div className="border rounded-full border-[#585858] h-15 w-80 flex items-center justify-between px-5 mt-25 ml-5">
          <div className="text-[#585858]">Search keyword</div>
          <div>
            <i
              className="fa-solid fa-magnifying-glass"
              style={{
                color: "white",
                fontSize: "20px",
                cursor: "pointer",
              }}
            ></i>
          </div>
        </div>
        <div className="text-white h-96 flex flex-col justify-end pb-5 ml-5">
          <div className="text-2xl font-bold mb-6">Get in touch</div>
          <div className="flex flex-col gap-3 font-bold text-96 mb-3">
            <h1 className="hover:text-[#999999] cursor-pointer"> +(91) - 7000396461</h1>
            <h1 className="hover:text-[#999999] cursor-pointer"> strixdigitaLin@gmail.com</h1>
            <h1 className="hover:text-[#999999] cursor-pointer"> infoestrixdigitaLin</h1>
          </div>
          <div className="flex flex-col gap-1 text-96 font-bold">
            <h1>1st Floor, IJMIMA building,</h1>
            <h1>Mindspace Opposite Interface</h1>
            <h1>Building, Malad West, Mumbai</h1>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-center">
            <img src={menuballpurple} alt="" />
          </div>
          <img src={menuballorange} alt="" />
        </div>
      </div>
    </div>
  );
};

export default MenuPage;