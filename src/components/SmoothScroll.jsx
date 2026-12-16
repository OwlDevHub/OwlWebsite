import { useEffect } from "react";
import Lenis from "lenis";
import { setLenis } from "../utils/scrollTo";

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 0.8,
      touchMultiplier: 1,
    });
    setLenis(lenis);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Other components (e.g. CommandPalette) can pause smooth scrolling.
    const handleLock = () => lenis.stop();
    const handleUnlock = () => lenis.start();
    window.addEventListener("owl:scroll-lock", handleLock);
    window.addEventListener("owl:scroll-unlock", handleUnlock);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
      window.removeEventListener("owl:scroll-lock", handleLock);
      window.removeEventListener("owl:scroll-unlock", handleUnlock);
    };
  }, []);

  return children;
};

export default SmoothScroll;
