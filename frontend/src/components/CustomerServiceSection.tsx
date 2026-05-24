import { motion } from "framer-motion";

type SpecialistPortrait = {
  id: string;
  src: string;
  alt: string;
  className: string;
  size: "sm" | "md" | "lg";
  delay: number;
};

const sizeClasses = {
  sm: "h-[4.5rem] w-[4.5rem] sm:h-20 sm:w-20",
  md: "h-20 w-20 sm:h-[5.5rem] sm:w-[5.5rem]",
  lg: "h-[5.5rem] w-[5.5rem] sm:h-28 sm:w-28",
} as const;

const leftStats = [
  { label: "24/7 Coverage" },
  { label: "Human-led specialists" },
  { label: "Avg response < 5 min" },
];

const specialists: SpecialistPortrait[] = [
  {
    id: "s1",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Customer specialist portrait",
    className: "left-[2%] top-0 z-10",
    size: "md",
    delay: 0.05,
  },
  {
    id: "s2",
    src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Customer specialist portrait",
    className: "left-[28%] top-10 z-20",
    size: "lg",
    delay: 0.12,
  },
  {
    id: "s3",
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Customer specialist portrait",
    className: "left-[54%] top-2 z-30",
    size: "sm",
    delay: 0.18,
  },
  {
    id: "s4",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Customer specialist portrait",
    className: "left-[12%] top-[42%] z-20",
    size: "lg",
    delay: 0.24,
  },
  {
    id: "s5",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Customer specialist portrait",
    className: "left-[40%] top-[38%] z-40",
    size: "md",
    delay: 0.3,
  },
  {
    id: "s6",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Customer specialist portrait",
    className: "left-[66%] top-[34%] z-10",
    size: "md",
    delay: 0.36,
  },
  {
    id: "s7",
    src: "https://images.unsplash.com/photo-1544005315-94ddf0286df2?auto=format&fit=crop&w=400&h=500&q=80",
    alt: "Customer specialist portrait",
    className: "left-[78%] top-14 z-[25] hidden sm:block",
    size: "sm",
    delay: 0.42,
  },
];

function Portrait({
  portrait,
  index,
}: {
  portrait: SpecialistPortrait;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.5, delay: portrait.delay, ease: "easeOut" }}
      className={`group absolute ${portrait.className}`}
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 5.5 + index * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        <div
          className={`${sizeClasses[portrait.size]} overflow-hidden rounded-full border transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-[rgba(220,243,101,0.45)] group-hover:shadow-[0_0_0_1px_rgba(220,243,101,0.2),0_18px_40px_rgba(0,0,0,0.35)]`}
          style={{
            borderColor: "rgba(255,255,255,0.1)",
            boxShadow: "0 14px 36px rgba(0,0,0,0.28)",
          }}
        >
          <img
            src={portrait.src}
            alt={portrait.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover grayscale-[0.35] opacity-[0.88] transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:opacity-100"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CustomerServiceSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 78% 22%, rgba(220,243,101,0.1), transparent 28%), radial-gradient(circle at 12% 68%, rgba(220,243,101,0.05), transparent 22%), radial-gradient(circle at 50% 0%, rgba(255,255,255,0.04), transparent 36%), linear-gradient(180deg, #0f1115 0%, #101216 48%, #0d0f12 100%)",
      }}
      aria-labelledby="customer-service-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.015), transparent 24%, transparent 76%, rgba(255,255,255,0.01))",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1080px] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 xl:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-xl"
          >
            <p
              className="m-0 text-[0.68rem] font-semibold uppercase tracking-[0.28em] sm:text-xs"
              style={{ color: "rgba(220,243,101,0.82)" }}
            >
              WORLD CLASS CUSTOMER SERVICE
            </p>

            <h2
              id="customer-service-heading"
              className="mt-5 font-semibold tracking-tight"
              style={{
                color: "#fbfbfb",
                fontSize: "clamp(2.35rem, 5.2vw, 4.25rem)",
                lineHeight: 1.02,
              }}
            >
              <span className="block">80+ Specialists</span>
              <span
                className="mt-1 block"
                style={{ color: "rgba(255,255,255,0.72)" }}
              >
                at your service
              </span>
            </h2>

            <p
              className="mt-6 max-w-md text-sm leading-relaxed sm:text-base"
              style={{ color: "rgba(255,255,255,0.62)", lineHeight: 1.85 }}
            >
              Customer service is not just a department, it is the philosophy behind
              our entire company.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {leftStats.map((stat, index) => (
                <motion.span
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.06, ease: "easeOut" }}
                  className="rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide"
                  style={{
                    color: "rgba(255,255,255,0.78)",
                    borderColor: "rgba(255,255,255,0.1)",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  {stat.label}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:max-w-none">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[min(100%,22rem)] w-[min(100%,22rem)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-80 sm:w-80"
              style={{
                background:
                  "radial-gradient(circle, rgba(220,243,101,0.14) 0%, rgba(220,243,101,0.04) 42%, transparent 72%)",
              }}
            />
            <div
              className="pointer-events-none absolute right-[8%] top-[18%] h-36 w-36 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)",
              }}
            />

            <div className="relative mx-auto aspect-[5/4] w-full min-h-[17rem] max-w-[480px] sm:min-h-[19rem] lg:max-w-none">
              {specialists.map((portrait, index) => (
                <Portrait key={portrait.id} portrait={portrait} index={index} />
              ))}

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.5, ease: "easeOut" }}
                className="absolute bottom-2 right-[4%] z-50 sm:bottom-4 sm:right-[8%]"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-2xl border px-3.5 py-2.5 text-xs font-medium sm:px-4 sm:py-3 sm:text-sm"
                  style={{
                    color: "#fbfbfb",
                    borderColor: "rgba(220,243,101,0.22)",
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.04))",
                    backdropFilter: "blur(16px)",
                    boxShadow:
                      "inset 0 1px 0 rgba(255,255,255,0.08), 0 16px 40px rgba(0,0,0,0.28), 0 0 24px rgba(220,243,101,0.08)",
                  }}
                >
                  <span
                    className="mb-0.5 block text-[0.65rem] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: "rgba(220,243,101,0.9)" }}
                  >
                    Always on
                  </span>
                  Avg response &lt; 5 min
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
