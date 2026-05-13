import * as cheerio from "cheerio";

export type ExtractedSignals = {
  title?: string;
  metaDescription?: string;
  canonical?: string | null;
  headings: { h1: number; h2: number; h3: number };
  imageCount: number;
  imagesMissingAlt: number;
  internalLinks: string[];
  ctaCount: number;
  hasForms: boolean;
  hasContactInfo: boolean;
  trustSignalCount: number;
};

const PHONE_RE = /(\+?\d[\d\s().-]{7,}\d)/;
const EMAIL_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;

function normalizeLink(href: string, base: URL): string | null {
  try {
    const u = new URL(href, base);
    u.hash = "";
    if (!(u.protocol === "http:" || u.protocol === "https:")) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export function extractSignals(html: string, pageUrl: string): ExtractedSignals {
  const $ = cheerio.load(html);
  const base = new URL(pageUrl);

  const title = $("title").first().text().trim() || undefined;
  const metaDescription =
    $('meta[name="description"]').attr("content")?.trim() || undefined;
  const canonicalRaw = $('link[rel="canonical"]').attr("href")?.trim();
  const canonical = canonicalRaw ? normalizeLink(canonicalRaw, base) : null;

  const h1 = $("h1").length;
  const h2 = $("h2").length;
  const h3 = $("h3").length;

  const imgs = $("img");
  let imagesMissingAlt = 0;
  imgs.each((_i, el) => {
    const alt = $(el).attr("alt");
    if (typeof alt !== "string" || alt.trim().length === 0) imagesMissingAlt += 1;
  });

  const links: string[] = [];
  $("a[href]").each((_i, el) => {
    const href = $(el).attr("href");
    if (!href) return;
    const u = normalizeLink(href, base);
    if (!u) return;
    if (new URL(u).hostname === base.hostname) links.push(u);
  });

  const buttonText = $("a,button,input[type=\"submit\"]")
    .map((_i, el) => $(el).text().trim() || $(el).attr("value")?.trim() || "")
    .get()
    .filter(Boolean)
    .join(" · ")
    .toLowerCase();

  const ctaTokens = ["call", "book", "schedule", "get", "quote", "estimate", "contact", "start"];
  const ctaCount = ctaTokens.reduce((acc, t) => acc + (buttonText.includes(t) ? 1 : 0), 0);

  const hasForms = $("form").length > 0;

  const bodyText = $("body").text();
  const hasContactInfo = PHONE_RE.test(bodyText) || EMAIL_RE.test(bodyText);

  const trustTokens = ["review", "testimonial", "trusted", "years", "rated", "guarantee", "certified"];
  const lower = bodyText.toLowerCase();
  const trustSignalCount = trustTokens.reduce((acc, t) => acc + (lower.includes(t) ? 1 : 0), 0);

  return {
    title,
    metaDescription,
    canonical,
    headings: { h1, h2, h3 },
    imageCount: imgs.length,
    imagesMissingAlt,
    internalLinks: links,
    ctaCount,
    hasForms,
    hasContactInfo,
    trustSignalCount,
  };
}

