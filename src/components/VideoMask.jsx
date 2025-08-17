import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import video from "../img/video-frame.png"; // replace with your video file path

export default function VideoMask() {
  const overlayRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      overlayRef.current,
      { opacity: 0, scale: 1.1 },
      { opacity: 1, scale: 1, duration: 1.5, ease: "power3.out" }
    );
  }, []);

  return (

    <div className="flex items-center justify-center h-screen mt-20 mb-60 bg-[#1c1d20]">

      <div className="relative h-[70%] w-[70%]">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="https://videos.pexels.com/video-files/1612305/1612305-hd_1920_1080_25fps.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <img
          ref={overlayRef}
          src={video}
          className="absolute top-0 left-0 w-full h-full object-cover z-10"
        />
      </div>
    </div>
  );
}
