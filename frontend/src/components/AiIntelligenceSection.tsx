import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const metrics = [
  {
    value: "25M",
    lines: ["ACTIVE DOMAINS", "MONITORED"],
  },
  {
    value: "25B+",
    lines: ["MENTIONS", "DELIVERED"],
  },
  {
    value: "154",
    lines: [
      "WE'RE CURRENTLY WORKING",
      "WITH CUSTOMERS FROM 154",
      "COUNTRIES",
    ],
  },
] as const;

const capabilities = [
  {
    title: "108 languages supported",
    body: "Our AI-powered language detection helps you track mentions that matter.",
    tag: "Language",
  },
  {
    title: "Context of Discussion",
    body: "We distill numerous brand mentions into actionable and digestible insights.",
    tag: "Context",
  },
  {
    title: "Advanced Sentiment Analysis",
    body: "Easy access to positive and negative brand mentions.",
    tag: "Sentiment",
  },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function AiIntelligenceSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden"
      aria-labelledby="ai-intelligence-heading"
      style={{
        background:
          "radial-gradient(circle at 12% 8%, rgba(220,243,101,0.09), transparent 32%), radial-gradient(circle at 88% 24%, rgba(203,205,213,0.22), transparent 28%), linear-gradient(180deg, #fafaf9 0%, #ffffff 42%, #f7f7f6 100%)",
      }}
    >
      {/* Blend from dark section above */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-32"
        style={{
         // background:
         //   "linear-gradient(180deg, #0f1115 0%, rgba(15,17,21,0.55) 18%, transparent 100%)",
          background: "transparent",
        }}
      />
      {/* Blend into dark section below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32"
        style={{
          //background:
         //   "linear-gradient(0deg, #0f1115 0%, rgba(15,17,21,0.5) 12%, transparent 100%)",
          background: "transparent",
        }}
      />

      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(44,44,46,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(44,44,46,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 72%)",
        }}
      />

      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-20 top-[18%] h-64 w-64 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(220,243,101,0.18), transparent 68%)",
        }}
      />
      <motion.div
        animate={{ opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className="pointer-events-none absolute -right-16 top-[42%] h-72 w-72 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(203,205,213,0.35), transparent 70%)",
        }}
      />

      {/* Abstract word-cloud accents */}
      <div
        className="pointer-events-none absolute right-[6%] top-[12%] hidden select-none font-semibold tracking-tight text-[color:var(--text)] opacity-[0.04] lg:block"
        style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", lineHeight: 1.1 }}
        aria-hidden
      >
        sentiment · context · signals · mentions · language · trust · reach
      </div>

      <div className="relative z-10 mx-auto max-w-[1080px] px-5 pb-28 pt-20 sm:px-8 sm:pb-32 sm:pt-24 lg:pb-36 lg:pt-28">
        {/* Top metrics */}
        <div className="grid gap-10 sm:gap-12 md:grid-cols-3 md:gap-6 lg:gap-10">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.value}
              custom={index * 0.1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-4% 0px" }}
              className={`relative ${index > 0 ? "md:border-l md:border-[rgba(44,44,46,0.08)] md:pl-8 lg:pl-10" : ""}`}
            >
              <p
                className="m-0 font-semibold tracking-tight text-[color:var(--text)]"
                style={{
                  fontSize: "clamp(2.75rem, 5.5vw, 4.5rem)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.03em",
                }}
              >
                {metric.value}
              </p>
              <motion.div
                className="mt-3 space-y-0.5"
                custom={index * 0.1 + 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {metric.lines.map((line) => (
                  <p
                    key={line}
                    className="m-0 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[color:var(--text)] sm:text-[0.68rem]"
                    style={{ lineHeight: 1.5 }}
                  >
                    {line}
                  </p>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* AI copy + ambient indicators */}
        <div className="mt-20 grid items-start gap-12 lg:mt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <motion.div
            custom={0.15}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <p
              className="m-0 mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.26em]"
              style={{ color: "var(--muted)" }}
            >
              Intelligence layer
            </p>
            <h2
              id="ai-intelligence-heading"
              className="m-0 max-w-xl font-semibold tracking-tight text-[color:var(--text)]"
              style={{
                fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)",
                lineHeight: 1.12,
              }}
            >
              AI-powered is not just a buzzword.
            </h2>
            <p
              className="mt-6 max-w-lg text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--muted)", lineHeight: 1.85 }}
            >
              Our AI definitely gets sarcasm. Get it? We&apos;ve just used sarcasm to
              talk about sarcasm. Take that AI.
            </p>
            <p
              className="mt-4 max-w-lg text-sm leading-relaxed sm:text-base"
              style={{ color: "color-mix(in srgb, var(--text) 72%, var(--muted))", lineHeight: 1.85 }}
            >
              Honestly, though, Artificial Intelligence helps you make sense of the data
              to save you time.
            </p>

            <motion.div
              custom={0.28}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-10"
            >
              <Link
                to="/login?mode=signup"
                className="inline-flex items-center justify-center rounded-2xl border border-transparent px-7 py-3.5 text-sm font-semibold no-underline transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "var(--text)",
                  color: "#fbfbfb",
                  boxShadow: "0 14px 36px rgba(44,44,46,0.14)",
                }}
              >
                Sign up free
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden min-h-[220px] lg:block"
            aria-hidden
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 top-0 rounded-2xl border px-3 py-2 text-xs font-medium"
              style={{
                borderColor: "rgba(44,44,46,0.08)",
                background: "rgba(255,255,255,0.72)",
                backdropFilter: "blur(12px)",
                color: "var(--text)",
                boxShadow: "0 12px 32px rgba(44,44,46,0.06)",
              }}
            >
              <span
                className="mb-1 block text-[0.6rem] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--muted)" }}
              >
                Processing
              </span>
              2.4M signals / hr
            </motion.div>

            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute left-[8%] top-[38%] rounded-2xl border px-3 py-2.5 text-xs"
              style={{
                borderColor: "rgba(44,44,46,0.07)",
                background: "rgba(255,255,255,0.8)",
                color: "var(--text)",
                boxShadow: "0 10px 28px rgba(44,44,46,0.05)",
              }}
            >
              <span className="text-[#5a8f3c]">●</span> Positive sentiment
            </motion.div>

            <motion.div
              animate={{ opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[12%] right-[18%] flex h-24 w-40 items-end gap-1 rounded-xl border px-3 pb-3 pt-4"
              style={{
                borderColor: "rgba(44,44,46,0.06)",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(247,247,246,0.85))",
              }}
            >
              {[40, 65, 48, 82, 58, 74].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background:
                      i % 2 === 0
                        ? "rgba(44,44,46,0.12)"
                        : "rgba(220,243,101,0.45)",
                  }}
                />
              ))}
            </motion.div>

            <div
              className="absolute left-[22%] top-[18%] h-28 w-28 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(220,243,101,0.2), transparent 70%)",
              }}
            />
          </motion.div>
        </div>

        {/* Capability cards */}
        <div className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {capabilities.map((card, index) => (
            <motion.article
              key={card.title}
              custom={0.2 + index * 0.08}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-4% 0px" }}
              className={`group relative overflow-hidden rounded-3xl border p-6 transition-shadow duration-500 sm:p-7 ${
                index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
              style={{
                borderColor: "rgba(44,44,46,0.06)",
                background:
                  "linear-gradient(165deg, rgba(255,255,255,0.95) 0%, rgba(250,250,249,0.88) 100%)",
                boxShadow:
                  "0 1px 0 rgba(255,255,255,0.9) inset, 0 20px 48px rgba(44,44,46,0.05)",
              }}
              whileHover={{
                boxShadow:
                  "0 1px 0 rgba(255,255,255,0.95) inset, 0 28px 56px rgba(44,44,46,0.08)",
              }}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
                style={{
                  background:
                    "radial-gradient(circle, rgba(220,243,101,0.14), transparent 70%)",
                }}
              />
              <span
                className="relative text-[0.62rem] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--muted)" }}
              >
                {card.tag}
              </span>
              <h3
                className="relative mt-3 text-lg font-semibold tracking-tight text-[color:var(--text)] sm:text-xl"
                style={{ lineHeight: 1.25 }}
              >
                {card.title}
              </h3>
              <p
                className="relative mt-3 text-sm leading-relaxed"
                style={{ color: "var(--muted)", lineHeight: 1.75 }}
              >
                {card.body}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Mobile-only ambient badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 flex flex-wrap gap-2 lg:hidden"
          aria-hidden
        >
          {["AI Processing", "108 Languages", "Sentiment"].map((label) => (
            <span
              key={label}
              className="rounded-full border px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em]"
              style={{
                borderColor: "rgba(44,44,46,0.08)",
                color: "var(--muted)",
                background: "rgba(255,255,255,0.7)",
              }}
            >
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
