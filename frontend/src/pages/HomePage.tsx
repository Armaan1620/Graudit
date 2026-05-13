import { GrauditLogo } from "../components/GrauditLogo";
import { Link } from "react-router-dom";
import { UrlAuditForm } from "../components/UrlAuditForm";
import { motion } from "framer-motion";
import { RotatingText } from "@/components/RotatingText.tsx";  
import { BenefitCard } from "@/components/BenefitCard";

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
      <header className="mb-10 flex flex-col items-center justify-center gap-4 text-center sm:mb-12 sm:gap-5">
        <GrauditLogo
          size={112}
          className="shrink-0 drop-shadow-[0_10px_34px_rgba(217,178,169,0.35)]"
        />
        <div className="min-w-0">
          <p
            className="m-3 font-semibold tracking-wide"
            style={{ color: "var(--text)", fontSize: "clamp(1rem, 2.7vw, 2.25rem)" }}
          >
            Grow + Audit with Graudit
          </p>
        </div>
      </header>

      <div className="mb-8 sm:mb-10">
  <RotatingText />
</div>

      <h5
        className="m-0 mb-8 text-center font-semibold tracking-tight sm:mb-10 "
        
        style={{  fontSize: "clamp(1.6rem, 1.2vw, 1.25rem)", lineHeight: 1.1, color: "var(--text)" }}
      >
        Visual website audits that expose trust gaps, conversion blockers, and missed revenue opportunities.
      </h5>

      <div className="mt-15 mb-29">
      <Link
        to="/login?mode=signup"
        className="mx-auto block w-fit no-underline hover:no-underline"
        aria-label="Try Graudit for free (sign up)"
        >
        <button
          className="btn-primary text-[color:var(--cream)] duration-300 hover:bg-[color:var(--blush)] mb-3 mt-3 hover:-translate-y-[2px]
hover:shadow-[0_10px_24px_rgba(217,178,169,0.18)]
transition-all
duration-300"
          style={{
            fontSize: "clamp(0.8rem, 1.4vw, 1.6rem)",
            lineHeight: 1.1,
            background: "var(--rose)",
          }}
          type="button"
        >
          Try for free!
        </button>
      </Link>

      <p className="text-center">
        1M+ users have already grown their businesses with Graudit.
      </p>
      </div>


      <section className="mb-10 sm:mb-12">
        <h2
          className="m-0 mb-6 text-center font-semibold tracking-tight"
          style={{ fontSize: "clamp(2.55rem, 3.2vw, 2.8rem)", color: "var(--text)" }}
        >
          Why prioritize a Website Growth Audit?
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b) => (
            
            <BenefitCard key={b.title} title={b.title} body={b.body} wide={b.wide} />
            
          ))}
        </div>
      </section>

      <h2 className="m-0 mb-2 text-base font-semibold" style={{ fontSize: "1.125rem" }}>
        Start an audit
      </h2>
      <p className="mb-4 mt-0 text-sm" style={{ color: "var(--muted)" }}>
        Enter a URL to queue crawl, extraction, and report generation.
      </p>
      <div className="card">
        <UrlAuditForm />
      </div>
    </>
  );
}
