/**
 * SiteFooter — full-bleed premium SaaS footer (light / white theme).
 * Rendered once in App.tsx below <main> so it appears on every route.
 */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { GrauditLogo } from "@/components/GrauditLogo";

/** Shape for a single footer navigation item. */
type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterColumnProps = {
  title: string;
  links: FooterLink[];
  /** Stagger delay passed to Framer Motion (seconds). */
  delay?: number;
};

// --- Link data (centralized so copy/URLs are easy to update) ---

const productLinks: FooterLink[] = [
  { label: "Features", href: "/#start-audit" },
  { label: "Pricing", href: "#" },
  { label: "Integrations", href: "#" },
  { label: "AI Monitoring", href: "/#start-audit" },
  { label: "Analytics", href: "#" },
  { label: "API", href: "#" },
  { label: "Updates", href: "#" },
  { label: "Mobile App", href: "#" },
];

const resourceLinks: FooterLink[] = [
  { label: "Blog", href: "#" },
  { label: "Documentation", href: "#" },
  { label: "Help Center", href: "#" },
  { label: "Case Studies", href: "#" },
  { label: "Guides", href: "#" },
  { label: "Community", href: "#" },
  { label: "API Docs", href: "#" },
];

const companyLinks: FooterLink[] = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Partners", href: "#" },
  { label: "Contact", href: "mailto:hello@graudit.com" },
  { label: "Media Kit", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms", href: "#" },
];

const socialLinks = [
  { label: "X / Twitter", href: "#", icon: RiTwitterXFill },
  { label: "LinkedIn", href: "#", icon: FaLinkedin },
  { label: "GitHub", href: "#", icon: FaGithub },
  { label: "Instagram", href: "#", icon: FaInstagram },
] as const;

/** Shared scroll-reveal animation: fade in + slight upward slide. */
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/**
 * FooterLinkItem — one footer link with hover affordances.
 * Uses React Router <Link> for in-app paths; plain <a> for mailto / placeholders.
 */
function FooterLinkItem({ link }: { link: FooterLink }) {
  // group/link: Tailwind named group so child spans react to link hover
  const className =
    "group/link relative inline-flex items-center text-sm transition-all duration-300 hover:translate-x-0.5";
  const style = { color: "var(--muted)" }; // muted body link color

  const content = (
    <>
      {/* Label darkens on hover for contrast on white */}
      <span className="transition-colors duration-300 group-hover/link:text-[color:var(--text)]">
        {link.label}
      </span>
      {/* Lime underline grows left→right on hover (premium micro-interaction) */}
      <span
        className="absolute -bottom-px left-0 h-px w-0 bg-[rgba(220,243,101,0.85)] transition-all duration-300 group-hover/link:w-full"
        aria-hidden
      />
    </>
  );

  // Placeholder (#) and mailto links use <a>; internal routes use <Link>
  if (link.external || link.href.startsWith("mailto:") || link.href === "#") {
    return (
      <a
        href={link.href}
        className={className}
        style={style}
        {...(link.href === "#" ? { "aria-disabled": true, onClick: (e) => e.preventDefault() } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={link.href} className={`${className} no-underline`} style={style}>
      {content}
    </Link>
  );
}

/** FooterColumn — titled group of links (Product / Resources / Company). */
function FooterColumn({ title, links, delay = 0 }: FooterColumnProps) {
  return (
    <motion.nav
      custom={delay}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-4% 0px" }}
      aria-label={title}
    >
      {/* Column heading: bright, small caps, wide letter-spacing (editorial SaaS style) */}
      <h3
        className="m-0 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--text)]"
      >
        {title}
      </h3>
      <ul className="mt-5 list-none space-y-3 p-0">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLinkItem link={link} />
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-2% 0px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      /*
       * Full-bleed breakout: same pattern as PlatformMonitoringSection.
       * left-1/2 + w-screen + -translate-x-1/2 escapes <main>'s max-width.
       * overflow-hidden clips decorative layers at the edges.
       */
      className="relative left-1/2 mt-4 w-screen -translate-x-1/2 overflow-hidden border-t"
      style={{
        borderColor: "rgba(44, 44, 46, 0.08)", // subtle separation from page content above
        /*
         * Layered white background (not flat):
         * - soft lime + neutral radial accents
         * - gentle vertical gradient for depth
         */
         }}
    >
      {/* Hairline top highlight — faux “light catching” the footer edge (Vercel/Linear style) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(220,243,101,0.35) 20%, rgba(44,44,46,0.08) 50%, rgba(220,243,101,0.35) 80%, transparent)",
        }}
      />

      {/*
       * Grid texture overlay — CSS repeating linear-gradients form a 56px grid.
       * maskImage fades the grid out toward edges so it doesn’t feel busy.
       * pointer-events-none: decorative only, doesn’t block clicks.
       */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(44,44,46,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(44,44,46,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 30%, black 15%, transparent 70%)",
        }}
      />

      {/*
       * Ambient lime orb — bottom-left soft glow, slowly pulses opacity.
       * blur-3xl + large size = out-of-focus light source (cinematic depth).
       */}
      <motion.div
        animate={{ opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(220,243,101,0.18), transparent 68%)",
        }}
      />

      {/* Content shell — centered column; z-10 sits above all decorative layers */}
      <div className="relative z-10 mx-auto max-w-[1120px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20 lg:pt-24">
        {/*
         * Main footer grid:
         * - mobile: single column (stacked)
         * - sm: 2 columns (brand spans both via col-span-2)
         * - lg: 12-column grid — brand 4 cols, link groups 8 cols (3 equal columns inside)
         */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-14">
          {/* --- Brand column (left) --- */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="sm:col-span-2 lg:col-span-4"
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-3 no-underline"
              aria-label="Graudit home"
            >
              <GrauditLogo
                size={40}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="text-lg font-semibold tracking-tight text-[color:var(--text)] transition-colors duration-300 group-hover:opacity-80">
                Graudit
              </span>
            </Link>

            <p
              className="mt-5 max-w-sm text-sm leading-relaxed text-[color:var(--muted)]"
              style={{ lineHeight: 1.75 }}
            >
              AI-powered platform for monitoring, insights, and customer intelligence.
            </p>

            <div className="mt-6 space-y-1.5 text-sm">
              <a
                href="mailto:hello@graudit.com"
                className="block text-[color:var(--text)] transition-colors duration-300 hover:opacity-70"
              >
                hello@graudit.com
              </a>
              {/* Muted tertiary line — address placeholder */}
              <p className="m-0 text-[color:var(--muted)] opacity-70">
                San Francisco, CA · Remote-first
              </p>
            </div>

            {/* Social icon buttons — glassy squares with lime border on hover */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  custom={0.08 + index * 0.04}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(44,44,46,0.1)] bg-white/80 text-[color:var(--muted)] transition-colors duration-300 hover:border-[rgba(220,243,101,0.55)] hover:text-[color:var(--text)]"
                  style={{
                    boxShadow: "0 4px 14px rgba(44,44,46,0.05)",
                  }}
                  onClick={(e) => e.preventDefault()}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/*
           * Link columns wrapper:
           * `contents` on sm: children participate in parent grid (no extra box).
           * On lg: becomes its own 8-col span with inner 3-column grid for Product/Resources/Company.
           */}
          <div className="contents sm:contents lg:col-span-8 lg:grid lg:grid-cols-3 lg:gap-10">
            <FooterColumn title="Product" links={productLinks} delay={0.08} />
            <FooterColumn title="Resources" links={resourceLinks} delay={0.14} />
            <FooterColumn title="Company" links={companyLinks} delay={0.2} />
          </div>
        </div>

        {/* --- Bottom bar — copyright, tagline, status, language --- */}
        <motion.div
          custom={0.28}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-14 border-t pt-8 sm:mt-16 sm:pt-9"
          style={{ borderColor: "rgba(44, 44, 46, 0.08)" }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: legal + brand line */}
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
              <p className="m-0 text-sm text-[color:var(--muted)]">
                © {year} Graudit. All rights reserved.
              </p>
              <p className="m-0 text-sm font-medium text-[color:var(--text)] opacity-80">
                Built for modern brands
              </p>
            </div>

            {/* Right: operational status pill + language selector */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/*
               * Status pill — green dot with animate-ping (Tailwind) for “live” feel.
               * Outer span: positioning context; inner ping + solid dot stacked.
               */}
              <div
                className="flex items-center gap-2 rounded-full border border-[rgba(44,44,46,0.1)] bg-white/90 px-3 py-1.5 text-xs font-medium text-[color:var(--muted)]"
                style={{
                  boxShadow: "0 4px 16px rgba(44,44,46,0.04)",
                }}
              >
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-40"
                    style={{ background: "#86c947" }}
                  />
                  <span
                    className="relative inline-flex h-2 w-2 rounded-full"
                    style={{ background: "#9ed45a" }}
                  />
                </span>
                All systems operational
              </div>

              {/* Language selector placeholder — styled to match light footer */}
              <label className="flex items-center gap-2 text-sm text-[color:var(--muted)]">
                <span className="sr-only">Language</span>
                <select
                  defaultValue="en"
                  className="cursor-pointer rounded-xl border border-[rgba(44,44,46,0.12)] bg-white px-3 py-2 text-sm text-[color:var(--text)] outline-none transition-colors duration-300 focus:border-[rgba(220,243,101,0.55)]"
                  aria-label="Select language"
                >
                  <option value="en" className="bg-white">
                    English
                  </option>
                  <option value="es" className="bg-white">
                    Español
                  </option>
                  <option value="de" className="bg-white">
                    Deutsch
                  </option>
                </select>
              </label>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
