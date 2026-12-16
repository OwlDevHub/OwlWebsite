/**
 * Bridge between React components and the Lenis smooth-scroll instance.
 * SmoothScroll registers itself here so any component can request a scroll
 * that Lenis can animate correctly (native scrollIntoView fights Lenis).
 */

let lenisInstance = null;

export const setLenis = (instance) => {
  lenisInstance = instance;
};

export const scrollToSelector = (
  selector,
  { offset = 0, immediate = false } = {},
) => {
  const el = document.querySelector(selector);
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, {
      offset,
      duration: immediate ? 0 : 0.9,
      immediate,
      force: true, // works even while scrolling is locked (palette open)
    });
  } else {
    el.scrollIntoView({
      behavior: immediate ? "auto" : "smooth",
      block: "start",
    });
  }
};
