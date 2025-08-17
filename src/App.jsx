import React from "react";
import HeroPage from "./pages/HeroPage";
import SecondPage from "./pages/SecondPage";
import ThirdPage from "./pages/ThridPage";
import FourthPage from "./pages/FourthPage";
import useLenis from "./hook/useLenis";
import "./styles/global.css"; 
import DualCursor from "./components/DualCursor"; 

const App = () => {
  useLenis();

  return (
    <div className="app">
      <HeroPage />
      <SecondPage />
      <ThirdPage />
      <FourthPage />
      <DualCursor /> 
      <ThirdPage />
    </div>
  );
};

export default App;