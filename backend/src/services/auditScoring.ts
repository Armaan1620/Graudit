import type { StoredFinding, StoredPage, StoredReport } from "../store/models.js";

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

function scoreToPct(s: number): number {
  return Math.round(clamp01(s) * 100);
}

export function generateFindings(primaryPages: StoredPage[]): StoredFinding[] {
  const findings: StoredFinding[] = [];
  const home = primaryPages[0];

  if (home) {
    if (!home.metaDescription || home.metaDescription.length < 50) {
      findings.push({
        id: crypto.randomUUID(),
        auditId: home.auditId,
        category: "Messaging",
        severity: "medium",
        title: "Homepage meta description is missing or thin",
        description:
          "Search snippets influence click-through. Add a benefit-led description that matches the service and location.",
        evidence: { url: home.url, note: "No meta description or too short." },
      });
    }

    if ((home.h1Count ?? 0) !== 1) {
      findings.push({
        id: crypto.randomUUID(),
        auditId: home.auditId,
        category: "Technical",
        severity: "low",
        title: "Homepage heading structure could be cleaner",
        description: "Aim for exactly one H1 that states the primary offer clearly.",
        evidence: { url: home.url, note: `H1 count: ${home.h1Count ?? 0}` },
      });
    }

    if ((home.imagesMissingAlt ?? 0) > 0) {
      findings.push({
        id: crypto.randomUUID(),
        auditId: home.auditId,
        category: "Traffic",
        severity: "low",
        title: "Some images are missing alt text",
        description:
          "Alt text improves accessibility and can support image search visibility. Add short, descriptive alts.",
        evidence: { url: home.url, note: `Missing alt: ${home.imagesMissingAlt}` },
      });
    }

    if (!home.hasContactInfo) {
      findings.push({
        id: crypto.randomUUID(),
        auditId: home.auditId,
        category: "Conversion",
        severity: "high",
        title: "Contact info isn’t clearly visible",
        description:
          "Local-service sites should make phone/email obvious above-the-fold and repeated in the footer/header.",
        evidence: { url: home.url, note: "No obvious phone/email detected in text." },
      });
    }

    if (!home.hasForms) {
      findings.push({
        id: crypto.randomUUID(),
        auditId: home.auditId,
        category: "Conversion",
        severity: "medium",
        title: "No forms detected on the main page",
        description:
          "Add a simple lead capture path (contact form or booking) to reduce friction for visitors who don’t want to call.",
        evidence: { url: home.url, note: "No <form> tags found." },
      });
    }

    if ((home.trustSignalCount ?? 0) === 0) {
      findings.push({
        id: crypto.randomUUID(),
        auditId: home.auditId,
        category: "Trust",
        severity: "high",
        title: "Trust signals are not prominent",
        description:
          "Add reviews, testimonials, certifications, and proof (before/after, outcomes) near your primary CTA.",
        evidence: { url: home.url, note: "No review/testimonial keywords detected." },
      });
    }
  }

  return findings;
}

export function scoreReport(primaryPages: StoredPage[], findings: StoredFinding[]): StoredReport["scores"] {
  const home = primaryPages[0];

  const traffic =
    0.6 +
    (home?.imagesMissingAlt ? -0.02 * Math.min(home.imagesMissingAlt, 10) : 0) +
    (home?.metaDescription ? 0.15 : -0.1);

  const conversion =
    0.6 +
    (home?.hasContactInfo ? 0.15 : -0.2) +
    (home?.hasForms ? 0.1 : -0.1) +
    (home?.ctaCount ? 0.05 : -0.05);

  const trust = 0.55 + (home?.trustSignalCount ? 0.12 : -0.15);
  const messaging = 0.55 + (home?.title ? 0.08 : -0.05) + (home?.metaDescription ? 0.08 : -0.05);
  const technical = 0.6 + ((home?.h1Count ?? 0) === 1 ? 0.05 : -0.05) + (home?.canonical ? 0.05 : 0);

  // Penalize many high severity findings
  const high = findings.filter((f) => f.severity === "high").length;
  const penalty = 0.03 * Math.min(high, 5);

  return {
    trafficReadiness: scoreToPct(traffic - penalty),
    conversionReadiness: scoreToPct(conversion - penalty),
    trust: scoreToPct(trust - penalty),
    messagingClarity: scoreToPct(messaging - penalty),
    technicalHygiene: scoreToPct(technical - penalty),
  };
}

