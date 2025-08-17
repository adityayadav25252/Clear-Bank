import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import HeroContent from '../components/HeroContent';
import MenuPage from '../pages/MenuPage';
import MarqueScroll from '../components/MarqueScroll';

const HeroPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="relative">
      <NavBar onMenuClick={toggleMenu} />
      <HeroContent />
      <MarqueScroll />
      
      {isMenuOpen && (
        <div className="fixed inset-0 z-50">
          <MenuPage onClose={toggleMenu} />
        </div>
      )}
    </div>
  );
};

export default HeroPage;