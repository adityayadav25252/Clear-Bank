import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const DualCursor = () => {
  useEffect(() => {
    // Initialize positions
    let mouseX = 0, mouseY = 0;
    let circleX = 0, circleY = 0;
    let dotX = 0, dotY = 0;
    
    // Speed factors (lower = smoother but slower)
    const circleSpeed = 0.2;
    const dotSpeed = 0.1;
    
    // Lead amount for circle
    const leadAmount = 20;
    
    // Animation loop
    const animate = () => {
      // Calculate distance between mouse and circle
      const distX = mouseX - circleX;
      const distY = mouseY - circleY;
      
      // Calculate angle of movement
      const angle = Math.atan2(distY, distX);
      
      // Circle position (leads mouse)
      const leadX = mouseX + Math.cos(angle) * leadAmount;
      const leadY = mouseY + Math.sin(angle) * leadAmount;
      
      // Smooth movement for circle
      circleX += (leadX - circleX) * circleSpeed;
      circleY += (leadY - circleY) * circleSpeed;
      
      // Smooth movement for dot (follows actual mouse)
      dotX += (mouseX - dotX) * dotSpeed;
      dotY += (mouseY - dotY) * dotSpeed;
      
      // Apply positions
      gsap.set(".cursor-circle", { x: circleX, y: circleY });
      gsap.set(".cursor-dot", { x: dotX, y: dotY });
      
      requestAnimationFrame(animate);
    };
    
    // Start animation loop
    animate();
    
    // Mouse move handler
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Leading Circle */}
      <div
        className="cursor-circle"
        style={{
          width: "40px",
          height: "40px",
          border: "2px solid #360ce2",
          borderRadius: "50%",
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0.7,
          transform: "translate(-50%, -50%)",
          willChange: "transform"
        }}
      />

      {/* Following Dot */}
      <div
        className="cursor-dot"
        style={{
          width: "8px",
          height: "8px",
          backgroundColor: "#360ce2",
          borderRadius: "50%",
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9998,
          mixBlendMode: "exclusion",
          transform: "translate(-50%, -50%)",
          willChange: "transform"
        }}
      />
    </>
  );
};

export default DualCursor;