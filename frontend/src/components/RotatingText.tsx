import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const texts = [
  <>
    Get More
    <br />
    Leads.
  </>,
  <>
    Fix Trust
    <br />
    Gaps.
  </>,
  <>
    Turn Visitors Into
    <br />
    Clients.
  </>,
  <>
    Audit What Costs
    <br />
    You Revenue.
  </>,
  <>
  Increase Conversion.
  </>
];

export function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative mx-auto h-[110px] overflow-hidden sm:h-[140px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 20,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            y: -20,
            filter: "blur(8px)",
          }}
          transition={{
            duration: 0.45,
          }}
          className="absolute inset-0 text-center font-semibold tracking-tight"
          style={{
            fontSize: "clamp(2rem, 5vw, 4rem)",
            lineHeight: 1.05,
            color: "var(--text)",
          }}
        >
          {texts[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}