import { GrauditLogo } from "../components/GrauditLogo";
import { Link } from "react-router-dom";
import { UrlAuditForm } from "../components/UrlAuditForm";
import { RotatingText } from "@/components/RotatingText.tsx";  
import { BenefitCard } from "@/components/BenefitCard";
import { AiIntelligenceSection } from "@/components/AiIntelligenceSection";
import { CustomerServiceSection } from "@/components/CustomerServiceSection";
import { PlatformMonitoringSection } from "@/components/PlatformMonitoringSection";

export function HomePage() {
  const benefits = [
    {
      title: "A pretty website that doesn’t convert is just decoration.",
      body: "Your prospects don’t care about “having a site” — they care about booked calls, filled calendars, and new customers.",
    },
    {
      title: "Traffic is expensive. Lost trust is worse.",
      body: "You already pay for attention through SEO, ads, and content. Weak messaging, poor UX, and unclear CTAs quietly kill conversions.",
    },
    {
      title: "More traffic won’t fix a broken funnel.",
      body: "Most service businesses lose leads through the same problems: weak positioning, buried offers, no proof, and confusing user journeys.",
    },
    {
      title: "Generic advice rarely drives growth.",
      body: "A clinic, agency, and gym shouldn’t receive the same recommendations. Great audits consider your niche, competitors, and customer behavior.",
    },
    {
      title: "AI exposes what humans usually miss.",
      body: "Get a visual teardown of your site’s biggest conversion blockers, trust gaps, messaging flaws, and missed opportunities — with actionable fixes ready to present to clients.",
      wide: true,
    },
  ];

  return (
    <>
      <header className="mb-10 flex flex-col items-center justify-center gap-4 pt-4 text-center sm:mb-12 sm:gap-5">
        <GrauditLogo
          size={112}
          className="shrink-0 drop-shadow-[0_18px_42px_rgba(44,44,46,0.08)]"
        />
        <div className="min-w-0">
          <p
            className="m-0 text-sm font-semibold uppercase tracking-[0.24em]"
            style={{ color: "var(--text)" }}
          >
            Graudit
          </p>
        </div>
      </header>

      <div className="mb-8 sm:mb-10">
        <RotatingText />
      </div>

      <h5
        className="mx-auto mb-8 max-w-3xl text-center font-medium tracking-tight sm:mb-10"
        style={{ fontSize: "clamp(1.05rem, 1.8vw, 1.35rem)", lineHeight: 1.55, color: "var(--muted)" }}
      >
        Visual website audits that expose trust gaps, conversion blockers, and missed revenue opportunities.
      </h5>

      <div className="mb-24 mt-10">
        <Link
          to="/login?mode=signup"
          className="mx-auto block w-fit no-underline hover:no-underline"
          aria-label="Try Graudit for free (sign up)"
        >
          <button
            className="btn-primary mb-3 mt-3 border border-transparent px-6 py-3 text-[color:var(--on-accent)] transition-all duration-300 hover:-translate-y-[2px]"
            style={{
              fontSize: "clamp(0.95rem, 1.2vw, 1.05rem)",
              lineHeight: 1.1,
              background: "var(--accent)",
            }}
            type="button"
          >
            Try for free
          </button>
        </Link>

        <p className="text-center text-sm" style={{ color: "var(--muted)" }}>
          Trusted by teams who want calmer reporting and sharper proposals.
        </p>
      </div>

      <section className="mb-10 sm:mb-12">
        <h2
          className="m-0 mb-6 text-center font-semibold tracking-tight"
          style={{ fontSize: "clamp(1.8rem, 3vw, 2.35rem)", color: "var(--text)" }}
        >
          Why prioritize a Website Growth Audit?
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            
            <BenefitCard key={b.title} title={b.title} body={b.body} wide={b.wide} />
            
          ))}
        </div>
      </section>

      <section id="start-audit">
        <h2 className="m-0 mb-2 text-base font-semibold" style={{ fontSize: "1.125rem", color: "var(--text)" }}>
          Start an audit
        </h2>
        <p className="mb-4 mt-0 text-sm" style={{ color: "var(--muted)" }}>
          Enter a URL to queue crawl, extraction, and report generation.
        </p>
        <div className="card">
          <UrlAuditForm />
        </div>
      </section>

      <PlatformMonitoringSection />
      <AiIntelligenceSection />
      <CustomerServiceSection />
    </>
  );
}
