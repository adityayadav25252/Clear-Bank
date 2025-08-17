import React from "react";
import photo1 from "../img/second1.png";
import photo2 from "../img/second2.png";
import photo3 from "../img/second3.png";
import photo4 from "../img/second4.png";

const SecondPage = () => {
  return (
    <div className="mb-40 justify-center  w-full flex gap-25 mt-25 ">
      <div className="  w-60 ">
        <div className="mb-8">
          <img src={photo1} className="w-30 h-30 object-cover" />
        </div>
        <div className="">
          <h1 className="text-2xl mb-3 font-bold">Branding</h1>
          <h1 className="text-base font-medium">
            We aim at helping businesses establish a strong brand presence and
            connect with their target audience.
          </h1>
        </div>
      </div>
      <div className=" w-55 ">
        <div className="mb-8">
          <img src={photo2} className="w-30 h-30 object-cover" />
        </div>
        <div className="">
          <h1 className="text-2xl mb-3 font-bold">Approaching</h1>
          <h1 className="text-base font-medium">
            We help established brands reimagine themselves and build from the
            ground up.
          </h1>
        </div>
      </div>
      <div className=" w-60 ">
        <div className="mb-8">
          <img src={photo3} className="w-30 h-30 object-cover" />
        </div>
        <div className="">
          <h1 className="text-2xl mb-3 font-bold">Thinking</h1>
          <h1 className="text-base font-medium">
            We help in brainstorming, ideation, concept dev & strategic planning
          </h1>
        </div>
      </div>
      <div className=" w-70 ">
        <div className="mb-8">
          <img src={photo4} className="w-30 h-30 object-cover" />
        </div>
        <div className="">
          <h1 className="text-2xl mb-3 font-bold">Execution</h1>
          <h1 className="text-base font-medium">
            We are geared towards delivering flawless execution & achieving
            business objectives.
          </h1>
        </div>
      </div>
    </div>
  );
};

export default SecondPage;
