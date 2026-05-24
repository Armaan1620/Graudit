import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaComments,
  FaFacebook,
  FaGoogle,
  FaInstagram,
  FaLinkedin,
  FaNewspaper,
  FaReddit,
  FaRegFileAlt,
  FaTiktok,
  FaTripadvisor,
  FaYoutube,
} from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { SiTrustpilot, SiYelp } from "react-icons/si";

type Platform = {
  name: string;
  icon: IconType;
};

const platforms: Platform[] = [
  { name: "Google Reviews", icon: FaGoogle },
  { name: "Reddit", icon: FaReddit },
  { name: "LinkedIn", icon: FaLinkedin },
  { name: "Instagram", icon: FaInstagram },
  { name: "YouTube", icon: FaYoutube },
  { name: "Facebook", icon: FaFacebook },
  { name: "TikTok", icon: FaTiktok },
  { name: "Trustpilot", icon: SiTrustpilot },
  { name: "X / Twitter", icon: RiTwitterXFill },
  { name: "Yelp", icon: SiYelp },
  { name: "TripAdvisor", icon: FaTripadvisor },
  { name: "Blogs", icon: FaRegFileAlt },
  { name: "Forums", icon: FaComments },
  { name: "News", icon: FaNewspaper },
];

export function PlatformMonitoringSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative left-1/2 mt-18 w-screen -translate-x-1/2 overflow-hidden border-y"
      style={{
        background:
          "radial-gradient(circle at 16% 14%, rgba(220,243,101,0.12), transparent 24%), radial-gradient(circle at 84% 18%, rgba(220,243,101,0.06), transparent 18%), radial-gradient(circle at 50% 120%, rgba(255,255,255,0.05), transparent 42%), linear-gradient(180deg, #111111 0%, #0f1115 100%)",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0), rgba(220,243,101,0.24) 18%, rgba(255,255,255,0.22) 50%, rgba(220,243,101,0.24) 82%, rgba(255,255,255,0))",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0), rgba(220,243,101,0.18) 18%, rgba(255,255,255,0.18) 50%, rgba(220,243,101,0.18) 82%, rgba(255,255,255,0))",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(220,243,101,0.08), rgba(220,243,101,0.02) 30%, transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{
          background:
            "linear-gradient(0deg, rgba(220,243,101,0.06), rgba(220,243,101,0.015) 30%, transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.02), transparent 18%, transparent 82%, rgba(255,255,255,0.018))",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[960px] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            className="m-0 font-semibold tracking-tight"
            style={{
              color: "#fbfbfb",
              fontSize: "clamp(1.9rem, 3.8vw, 3rem)",
              lineHeight: 1.08,
            }}
          >
            Trusted across the platforms that shape your reputation.
          </h2>
          <p
            className="mx-auto mt-5 max-w-2xl text-sm sm:text-base"
            style={{
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.8,
            }}
          >
            Graudit monitors reviews, social media, forums, blogs, competitor sites, and
            public conversations to uncover trust gaps, sentiment shifts, and growth
            opportunities before they become missed revenue.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;

            return (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.035, ease: "easeOut" }}
                className="group rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-[2px]"
                style={{
                  color: "#fbfbfb",
                  background:
                    "transparent",
                  borderColor: "rgba(255,255,255,0.0)",
                  backdropFilter: "blur(18px)",
                  boxShadow:
                    "none",
                }}
                whileHover={{
                  borderColor: "transparent",
                  boxShadow:
                    "none",
                }}
              >
                <div className="flex flex-col items-center justify-center gap-2 text-center">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105"
                    aria-hidden
                  >
                    <Icon
                      className="h-[1.125rem] w-[1.125rem] text-white/55 transition-colors duration-300 ease-out group-hover:text-[#dcf365]"
                    />
                  </span>
                  <span className="min-w-0 leading-snug">{platform.name}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p
          className="mt-8 text-center text-sm"
          style={{ color: "rgba(255,255,255,0.65)" }}
        >
          + many more sources monitored in real time
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href="#start-audit"
            className="inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold no-underline transition-all duration-300 hover:-translate-y-[2px]"
            style={{
              background: "#dcf365",
              color: "#111111",
              boxShadow: "0 16px 36px rgba(220,243,101,0.18)",
            }}
          >
            Start your first audit
          </a>
        </div>
      </div>
    </motion.section>
  );
}
