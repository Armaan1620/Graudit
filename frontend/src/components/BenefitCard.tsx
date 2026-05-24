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
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, margin: "-12% 0px" }}
      whileHover={{
        y: -4,
        scale: 1.01,
      }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 24,
        mass: 0.8,
      }}
      className={`
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-[color:var(--border)]
        bg-[rgba(255,255,255,0.52)]
        p-6
        backdrop-blur-md
        transition-all
        duration-300
        hover:border-[rgba(44,44,46,0.12)]
        hover:shadow-[0_20px_48px_rgba(44,44,46,0.08)]
        ${wide ? "sm:col-span-2" : ""}
      `}
    >
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(220,243,101,0.14), transparent 42%)",
        }}
      />

      <div
        className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(220,243,101,0.8)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <h3 className="m-0 text-[1.02rem] font-semibold tracking-tight">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7" style={{ color: "var(--muted)" }}>
          {body}
        </p>
      </div>
    </motion.div>
  );
}