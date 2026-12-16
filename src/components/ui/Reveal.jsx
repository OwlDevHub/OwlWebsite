import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";

const VARIANTS = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  },
};

const Reveal = ({ children, variant = "fadeUp", className, as = "div" }) => {
  const ref = useRef(null);
  // A generous bottom margin means the observer fires while the element is
  // still one viewport away: a fast scroll can no longer jump past it and
  // leave it stuck at opacity 0.
  const isInView = useInView(ref, {
    once: true,
    amount: 0.01,
    margin: "0px 0px 100% 0px",
  });
  const prefersReducedMotion = useReducedMotion();
  const v = VARIANTS[variant];
  const Component = motion[as];

  return (
    <Component
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView || prefersReducedMotion ? "visible" : "hidden"}
      variants={v}
    >
      {children}
    </Component>
  );
};

const RevealStagger = ({ children, className, staggerDelay = 0.06 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.01,
    margin: "0px 0px 100% 0px",
  });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView || prefersReducedMotion ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.05,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

const RevealItem = ({ children, variant = "fadeUp", className }) => {
  const v = VARIANTS[variant];
  return (
    <motion.div className={className} variants={v}>
      {children}
    </motion.div>
  );
};

export { Reveal, RevealStagger, RevealItem };
export default Reveal;
