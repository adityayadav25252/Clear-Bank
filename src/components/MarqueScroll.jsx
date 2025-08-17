import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const MarqueScroll = () => {
  const marqueeRef = useRef(null)
  const marqueeContentRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    if (!marqueeRef.current || !marqueeContentRef.current) return

    // Get the width of the content
    const contentWidth = marqueeContentRef.current.offsetWidth

    // Clone the content for seamless looping
    const clone = marqueeContentRef.current.cloneNode(true)
    clone.style.position = 'absolute'
    clone.style.left = `${contentWidth}px` // Position clone immediately to the right
    marqueeRef.current.appendChild(clone)

    // GSAP Animation with proper infinite looping
    animationRef.current = gsap.to([marqueeContentRef.current, clone], {
      x: -contentWidth,
      duration: 20,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % contentWidth)
      }
    })

    // Cleanup function
    return () => {
      if (animationRef.current) animationRef.current.kill()
      if (marqueeRef.current && clone) {
        marqueeRef.current.removeChild(clone)
      }
    }
  }, [])

  return (
    <div 
      ref={marqueeRef}
      className="relative bg-black w-full h-[92px] text-white flex items-center overflow-hidden"
    >
      <div 
        ref={marqueeContentRef}
        className="flex whitespace-nowrap relative"
      >
        {['AGENCY', 'TYPOGRAPHY', 'DESIGN', 'INTERACTION', 'ELEMENT', 
          'DIGITAL SOLUTION', 'STRATEGY', 'BRANDING', 'DEVELOPMENT', 'STUDIO'].map((text, index) => (
          <h1 
            key={index}
            className="inline-block mx-20 text-2xl font-bold"
          >
            {text}
          </h1>
        ))}
      </div>
    </div>
  )
}

export default MarqueScroll