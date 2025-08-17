import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function useLenis(options = {}) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.5,
      lerp: 0.05,
      smooth: true,
      easing: (t) => t,
      ...options,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [options]);
}
