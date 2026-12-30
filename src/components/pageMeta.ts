// Title and description for each route, for search results and link previews.
// Keep titles to 60 characters or fewer (Google cuts longer ones off) and descriptions between
// 120 and 150; the build warns about any that aren't (scripts/prerender.mjs).
// Every route listed here is prerendered and goes in the sitemap (scripts/prerender.mjs), along
// with the budget pages the current homes justify.

import { RENT_PAGES, findRentPage, rentPath } from "./rentPages";

export const SITE_URL = "https://www.zenant.club";

type PageMeta = { title: string; description: string };

export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "Zenant | Rental Homes and Flats for Rent in Bengaluru",
    description:
      "Find verified rental homes in Bengaluru: HSR Layout, Koramangala, BTM Layout, Madiwala and Silk Board. Compare rents, book visits and move in.",
  },
  "/explore": {
    title: "Flats for Rent in Bengaluru | Zenant",
    description:
      "Browse rental flats in Koramangala, BTM Layout, HSR Layout, Silk Board and nearby areas. Compare rents and amenities, then schedule a visit online.",
  },
  "/about": {
    title: "About Zenant | AI-First Rental Platform in Bengaluru",
    description:
      "Zenant is an AI-first rental platform in Bengaluru that connects tenants with verified homes from owners and brokers, from first enquiry to move-in.",
  },
  "/team": {
    title: "Our Team | Zenant",
    description:
      "Meet the team behind Zenant, the AI-first rental platform in Bengaluru, building tech that makes renting simpler for renters, owners and brokers.",
  },
  "/contact": {
    title: "Contact Zenant | Rental Homes in Bengaluru",
    description:
      "Get in touch with Zenant to find a rental home or list your property in Bengaluru. Call us, or chat with our team on WhatsApp.",
  },
  "/owners": {
    title: "List Your Property for Rent in Bengaluru | Zenant",
    description:
      "Rent out your Bengaluru home with Zenant. We market your property, screen every enquiry and arrange visits in HSR, Koramangala, BTM and nearby.",
  },
  "/careers": {
    title: "Careers at Zenant | Jobs in Bengaluru",
    description:
      "Join Zenant and help build a tenant-first rental experience in Bengaluru. See our open roles, read the job details and find out how to apply.",
  },
  ...Object.fromEntries(
    RENT_PAGES.map((page) => [rentPath(page), { title: page.title, description: page.description }])
  ),
};

// Pages kept out of search: prerendered like the rest, but marked noindex and left out of the
// sitemap. /how-we-leverage-ai is linked only from the homepage AI section.
export const UNLISTED_PAGE_META: Record<string, PageMeta> = {
  "/how-we-leverage-ai": {
    title: "How We Leverage AI | Zenant",
    description:
      "Zenant is building the AI platform for rental brokers. See where AI runs our business today, where people step in, and where we are going next.",
  },
};

export const isUnlistedPage = (path: string) => path in UNLISTED_PAGE_META;

// Budget pages depend on the homes listed, so they're looked up rather than listed above
export function pageMetaFor(path: string): PageMeta | undefined {
  if (PAGE_META[path]) return PAGE_META[path];
  if (UNLISTED_PAGE_META[path]) return UNLISTED_PAGE_META[path];
  const page = path.startsWith("/rent/") ? findRentPage(path.slice("/rent/".length)) : undefined;
  return page && { title: page.title, description: page.description };
}

// For any path not listed above; such pages are also kept out of search
export const NOT_FOUND_META: PageMeta = {
  title: "Page not found | Zenant",
  description: PAGE_META["/"].description,
};
