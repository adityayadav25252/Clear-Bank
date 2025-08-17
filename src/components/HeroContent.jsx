import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import playBtn from "../icon/play-button.png";

const HeroContent = () => {
  const videoCircleRef = useRef(null);
  const videoModalRef = useRef(null);
  const modalVideoRef = useRef(null);
  const circleVideoRef = useRef(null);
  const strixRef = useRef(null);
  const allContentRef = useRef(null);
  const brandRef = useRef(null);
  const digitalRef = useRef(null);
  const videoIntroRef = useRef(null);
  const lineRef = useRef(null);
  const hubRef = useRef(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  useEffect(() => {
    // Text animation
    const strixLetters = strixRef.current.textContent.split("");
    const digitalLetters = digitalRef.current.textContent.split("");
    const hubLetters = hubRef.current.textContent.split("");

    strixRef.current.textContent = "";
    digitalRef.current.textContent = "";
    hubRef.current.textContent = "";

    strixLetters.forEach((letter, i) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.style.display = "inline-block";
      span.style.filter = "blur(5px)";
      span.style.letterSpacing = "20px";
      span.style.opacity = "0";
      span.style.transform = "translateX(20px)";
      span.style.willChange = "filter, letter-spacing, opacity, transform";
      strixRef.current.appendChild(span);

      gsap.to(span, {
        opacity: 1,
        filter: "blur(0px)",
        letterSpacing: "0px",
        transform: "translateX(0)",
        duration: 1,
        delay: i * 0.04,
        ease: "expo.out",
      });
    });

    const strixAnimationDuration = strixLetters.length * 0.04 + 1;

    digitalLetters.forEach((letter, i) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.style.display = "inline-block";
      span.style.filter = "blur(5px)";
      span.style.letterSpacing = "20px";
      span.style.opacity = "0";
      span.style.transform = "translateX(20px)";
      span.style.willChange = "filter, letter-spacing, opacity, transform";
      digitalRef.current.appendChild(span);

      gsap.to(span, {
        opacity: 1,
        filter: "blur(0px)",
        letterSpacing: "0px",
        transform: "translateX(0)",
        duration: 1,
        delay: strixAnimationDuration + i * 0.04,
        ease: "expo.out",
      });
    });

    const digitalAnimationDuration =
      strixAnimationDuration + digitalLetters.length * 0.04 + 1;

    hubLetters.forEach((letter, i) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.style.display = "inline-block";
      span.style.filter = "blur(5px)";
      span.style.letterSpacing = "20px";
      span.style.opacity = "0";
      span.style.transform = "translateX(20px)";
      span.style.willChange = "filter, letter-spacing, opacity, transform";
      hubRef.current.appendChild(span);

      gsap.to(span, {
        opacity: 1,
        filter: "blur(0px)",
        letterSpacing: "0px",
        transform: "translateX(0)",
        duration: 1,
        delay: digitalAnimationDuration + i * 0.04,
        ease: "expo.out",
      });
    });

    // Responsive adjustments
    const handleResize = () => {
      const width = window.innerWidth;

      if (width <= 380) {
        strixRef.current.style.fontSize = "3.5rem";
        digitalRef.current.style.fontSize = "3.5rem";
        allContentRef.current.style.marginTop = "-30px";
        allContentRef.current.style.paddingLeft = "20px";
        strixRef.current.style.paddingLeft = "5px";
        brandRef.current.style.fontSize = "15px";
        digitalRef.current.style.paddingLeft = "10px";
        videoCircleRef.current.style.display = "none";
        videoIntroRef.current.style.display = "none";
        lineRef.current.style.display = "none";
      } else if (width <= 430) {
        lineRef.current.style.display = "block";
        strixRef.current.style.fontSize = "4.5rem";
        digitalRef.current.style.fontSize = "4.5rem";
        allContentRef.current.style.marginTop = "-30px";
        allContentRef.current.style.paddingLeft = "20px";
        strixRef.current.style.paddingLeft = "5px";
        digitalRef.current.style.paddingLeft = "50px";
        videoCircleRef.current.style.display = "none";
        videoIntroRef.current.style.display = "none";
      } else if (width <= 768) {
        strixRef.current.style.fontSize = "6rem";
        digitalRef.current.style.fontSize = "6rem";
        allContentRef.current.style.paddingLeft = "40px";
        strixRef.current.style.paddingLeft = "8px";
        digitalRef.current.style.paddingLeft = "120px";
        lineRef.current.style.display = "block";
        videoCircleRef.current.style.display = "none";
        videoIntroRef.current.style.display = "none";
      } else if (width <= 1012) {
        strixRef.current.style.fontSize = "7rem";
        digitalRef.current.style.fontSize = "7rem";
        allContentRef.current.style.paddingLeft = "60px";
        lineRef.current.style.display = "block";
        strixRef.current.style.paddingLeft = "10px";
        digitalRef.current.style.paddingLeft = "160px";
        videoCircleRef.current.style.display = "none";
        videoIntroRef.current.style.display = "none";
      } else if (width <= 1200) {
        strixRef.current.style.fontSize = "8rem";
        digitalRef.current.style.fontSize = "8rem";
        lineRef.current.style.display = "block";
        allContentRef.current.style.paddingLeft = "80px";
        strixRef.current.style.paddingLeft = "12px";
        digitalRef.current.style.paddingLeft = "180px";
        videoCircleRef.current.style.display = "block";
        videoIntroRef.current.style.display = "block";
      } else {
        strixRef.current.style.fontSize = "14rem";
        lineRef.current.style.display = "block";
        digitalRef.current.style.fontSize = "9rem";
        hubRef.current.style.fontSize = "8rem";
        allContentRef.current.style.paddingLeft = "100px";
        strixRef.current.style.paddingLeft = "14px";
        digitalRef.current.style.paddingLeft = "250px";
        hubRef.current.style.paddingLeft = "750px";
        videoCircleRef.current.style.display = "block";
        videoIntroRef.current.style.display = "block";
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleVideoToggle = () => {
    const circle = videoCircleRef.current;
    const modal = videoModalRef.current;
    const modalVideo = modalVideoRef.current;
    const circleVideo = circleVideoRef.current;

    if (!circle || !modal || !modalVideo) return;

    if (isVideoOpen) {
      // Close video
      modalVideo.pause();
      const circleRect = circle.getBoundingClientRect();
      const centerX = circleRect.left + circleRect.width / 2;
      const centerY = circleRect.top + circleRect.height / 2;
      const radius = circleRect.width / 2;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const finalRadius = Math.sqrt(viewportWidth ** 2 + viewportHeight ** 2);

      gsap.to(modal, {
        x: circleRect.left,
        y: circleRect.top,
        width: circleRect.width,
        height: circleRect.height,
        duration: 0.8,
        ease: "power3.inOut",
        onStart: () => {
          modal.style.clipPath = `circle(${finalRadius}px at ${centerX}px ${centerY}px)`;
        },
        onUpdate: function () {
          const progress = 1 - this.progress();
          const currentRadius = radius + (finalRadius - radius) * progress;
          modal.style.clipPath = `circle(${currentRadius}px at ${centerX}px ${centerY}px)`;
        },
        onComplete: () => {
          modal.style.display = "none";
          modal.style.clipPath = "none";
          circleVideo.style.opacity = "1";
          setIsVideoOpen(false);
        },
      });
    } else {
      // Open video
      const circleRect = circle.getBoundingClientRect();
      const centerX = circleRect.left + circleRect.width / 2;
      const centerY = circleRect.top + circleRect.height / 2;
      const radius = circleRect.width / 2;

      gsap.set(modal, {
        display: "block",
        x: circleRect.left,
        y: circleRect.top,
        width: circleRect.width,
        height: circleRect.height,
        clipPath: `circle(${radius}px at ${radius}px ${radius}px)`,
      });

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const finalRadius = Math.sqrt(viewportWidth ** 2 + viewportHeight ** 2);

      gsap.to(modal, {
        x: 0,
        y: 0,
        width: "100vw",
        height: "100vh",
        duration: 0.8,
        ease: "power3.inOut",
        onUpdate: function () {
          const progress = this.progress();
          const currentRadius = radius + (finalRadius - radius) * progress;
          modal.style.clipPath = `circle(${currentRadius}px at ${centerX}px ${centerY}px)`;
        },
        onComplete: () => {
          modal.style.clipPath = "none";
          modalVideo.play().catch((e) => console.log("Play error:", e));
          setIsVideoOpen(true);
        },
      });

      circleVideo.style.opacity = "0";
    }
  };

  return (
    <div className=" mt-24 w-full mb-5 ">
      {/* Play Button Container */}
      <div
        className="absolute top-[75px] bg right-[100px] flex items-center gap-4 z-30"
        onClick={handleVideoToggle}
      >
        <div
          ref={videoCircleRef}
          className="relative w-[137px] h-[137px] rounded-full overflow-hidden cursor-pointer"
        >
          <video
            ref={circleVideoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            src="https://www.w3schools.com/html/mov_bbb.mp4"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src={playBtn}
              alt="Play Button"
              className="w-[30px] h-[30px] transition-opacity duration-300 opacity-100"
            />
          </div>
        </div>

        {/* Video Intro Text */}
        <div ref={videoIntroRef}>
          <h1 className="text-[1rem] font-medium">
            {isVideoOpen ? "Close" : "Watch"}
          </h1>
          <h2 className="text-[18px] font-bold">VIDEO INTRO</h2>
        </div>
      </div>

      {/* Fullscreen Video Modal */}
      <div
        ref={videoModalRef}
        className="absolute hidden  bg-black  z-20 top-0 left-0"
      >
        <video
          ref={modalVideoRef}
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
        />
      </div>

      {/* Text Content */}
      <div className="w-full px-14 py-16 relative z-10" ref={allContentRef}>
        <div
          className="w-128 text-2xl font-bold tracking-tight flex gap-5"
          ref={brandRef}
        >
          BRAND BUILDING AGENCY
          <div className="h-px w-22 bg-black mt-4" ref={lineRef}></div>
        </div>
        <div
          ref={strixRef}
          className="text-[15rem] leading-[80%] font-extrabold pl-[14px]"
        >
          VIP
        </div>
        <div ref={digitalRef} className=" leading-[100%] font-extrabold">
          DIGITAL
        </div>
        <div ref={hubRef} className=" leading-[100%] font-extrabold">
          HUB
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
