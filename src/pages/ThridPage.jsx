import React from "react";
import VideoMask from "../components/VideoMask";

const ThridPage = () => {
  return (
    <div className="h-screen  ">
      <div className="flex flex-col items-center px-50  ">
        <div className="text-7xl font-medium text-center ">
          DESIGN AND{" "}
          <span className="font-serif font-thin underline decoration-1 decoration-black underline-offset-7">
            TECHNOLOGY
          </span>{" "}
          STUDIO TRANSFORMING YOUR
          <span className="font-serif font-thin underline decoration-1 decoration-black underline-offset-7">
            {" "}
            IDEAS{" "}
          </span>{" "}
          INTO REALITY
        </div>
        <div className="text-[#555555] leading-9 mt-10 text-2xl text-center font-medium px-50">
          Creating a successful digital services for innovative start-up and
          <br />
          established businesses with trendy design and
          <br />
          development.
        </div>
      </div>
      <VideoMask />
    </div>
  );
};

export default ThridPage;
