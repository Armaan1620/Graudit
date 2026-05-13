import { motion } from "framer-motion";

type BenefitCardProps = {
  title: string;
  body: string;
  wide?: boolean;
};

export function BenefitCard({
  title,
  body,
  wide,
}: BenefitCardProps) {
  return (
    <motion.div
    initial={{
      opacity: 0,
      y: 24,
      filter: "blur(8px)",
    }}
    whileInView={{
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
    }}
    viewport={{ once: true }}
    whileHover={{
      y: -4,
      scale: 1.1,
    }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 22,
        mass: 0.6,
        duration: 0.3,
        bounce: 0.9,
      }}
      className={`
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-6
        backdrop-blur-xl
        transition-all
        duration-500
        hover:border-blue-400/30
        hover:shadow-[0_10px_24px_rgba(217,178,169,0.18)]
        ${wide ? "sm:col-span-2" : ""}
      `}
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
        style={{
          background:
  "radial-gradient(circle at top left, rgba(217,178,169,0.10), transparent 45%)", }}
      />

      {/* Animated top border */}
      <div
        className="
          absolute
          inset-x-0
          top-0
          h-px
          bg-gradient-to-r
          from-transparent
          via-blue-400/60
          to-transparent
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      <div className="relative z-10">
        <h3
          className="
            m-0
            text-base
            font-semibold
            tracking-tight
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-3
            text-sm
            leading-7
          "
          style={{
            color: "var(--muted)",
          }}
        >
          {body}
        </p>
      </div>
    </motion.div>
  );
}