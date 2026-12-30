import {
  ArrowRight,
  BellRing,
  Bot,
  CalendarCheck,
  Compass,
  Handshake,
  MapPin,
  MapPinned,
  MessageCircle,
  Phone,
  PhoneCall,
  Quote,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Footer } from "./Footer";

// "How We Leverage AI": the investor page. The only link to it is at the end of the homepage
// AiAdvantage section; it's kept out of the sitemap and search (UNLISTED_PAGE_META in pageMeta.ts,
// vercel.json) and otherwise shared by direct link.
//
// Every claim here matches what the backend (zenant-brainback) does today. Check there before
// adding one. Styles: src/styles/aiPages.css

const stats = [
  { value: "16,000+", label: "renter enquiries handled since March 2026" },
  { value: "100+", label: "new rental enquiries a day" },
  { value: "24/7", label: "AI on WhatsApp, nights and weekends included" },
];

type Use = {
  icon: typeof Bot;
  title: string;
  description: string;
  // Shown full width with a label, to stand out from the other cards
  highlight?: string;
};

const uses: Use[] = [
  {
    icon: MessageCircle,
    title: "AI that talks to every lead",
    description:
      "Every enquiry on WhatsApp is answered by our AI assistant within moments, day or night. It asks one question at a time until it knows the area, home type, budget, move-in date and furnishing.",
  },
  {
    icon: Quote,
    title: "AI that understands requirements, with proof",
    description:
      "AI reads the conversation and saves a requirement to our CRM only when it can quote the renter's own words. Three independent AI passes have to agree, or nothing is saved, so the data our team works from is clean.",
  },
  {
    icon: MapPinned,
    title: "AI and live maps for matching",
    description:
      "We place the renter's area on Google Maps and work out real drive times, at weekday traffic, to every home we have. Homes are ranked by commute, not just by locality name.",
  },
  {
    icon: ShieldCheck,
    title: "AI that never makes things up",
    description:
      "The AI can only recommend homes, rents and deposits that exist in our live database, and it answers questions about a home from that home's own record. Automated checks review every reply before it is sent.",
  },
  {
    // services/owner_checks.py in zenant-brainback: Yes/No template, Meta catalogue then database
    icon: RefreshCw,
    title: "Live listings the AI can trust",
    highlight: "Twice a week",
    description:
      "Every Monday and Friday, owners get a WhatsApp message asking whether their home is still available. One tap on Yes keeps it live on our WhatsApp catalogue and website; No hides it everywhere instantly. So the AI only ever recommends homes that are actually available.",
  },
  {
    icon: Compass,
    title: "AI that turns \"no results\" into a next step",
    description:
      "When nothing matches, the AI works out why: budget, home type or area. Then it offers the closest real alternative, such as a nearby area that has what the renter wants and how far it is.",
  },
  {
    icon: CalendarCheck,
    title: "AI that books the visit",
    description:
      "The AI turns \"tomorrow at 5\" into a confirmed visit slot, checks it against visiting hours, and records it for the field team. No back-and-forth calls.",
  },
  {
    icon: BellRing,
    title: "AI follow-ups",
    description:
      "When a lead goes quiet, AI reads the chat and judges whether they're still interested, have said no or asked us to wait. Only then does it send a short, personal nudge, in English or Hinglish.",
  },
  {
    icon: TrendingUp,
    title: "AI that makes our ads smarter",
    description:
      "Every lead, qualified lead, booked visit and closed deal is reported back to Meta, so our ads learn to find renters who actually move in, not just people who click.",
  },
  {
    // "Ram", the Truffl voice agent (api/ram_tools.py in zenant-brainback). It calls renters, so
    // write "it calls you" rather than "call our AI" unless it gets a number people can ring.
    icon: PhoneCall,
    title: "AI that talks on the phone",
    highlight: "Live every day",
    description:
      "Our AI voice agent calls renters, asks for their area, home type, budget and move-in date, and answers questions from our own list of homes. It sends photos on WhatsApp during the call and takes visit requests.",
  },
];

const handovers = [
  {
    icon: Phone,
    title: "The renter asks for a person",
    description: "The AI alerts an agent straight away, with the renter's details and the home they asked about.",
  },
  {
    icon: CalendarCheck,
    title: "A visit is wanted within the hour",
    description: "Too soon to book automatically, so an agent is alerted to coordinate it live.",
  },
  {
    icon: Handshake,
    title: "The visit is booked",
    description: "The AI steps back and our agent runs the visit, negotiates and closes the deal.",
  },
];

const flow = ["Enquiry", "AI qualifies", "AI matches", "AI books the visit"];

// The localities our published homes are in today (properties table, December 2026)
const areas = [
  "BTM Layout",
  "Koramangala",
  "HSR Layout",
  "Silk Board",
  "Madiwala",
  "Ejipura",
  "SG Palya",
  "ITI Layout",
  "JP Nagar",
];

const sectionWrap = "max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12";
const h2Style = { fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.2, marginBottom: "1.25rem" } as const;
const leadStyle = { lineHeight: 1.7, maxWidth: "44rem", marginBottom: "3rem" } as const;

export function LeverageAiPage() {
  return (
    <>
      <main>
        {/* ── Who we are ───────────────────────────────────────── */}
        <section className="bg-[#FEF2E2] pt-28 md:pt-36 pb-16 md:pb-20">
          <div className={sectionWrap}>
            <p className="ai-eyebrow font-lora">
              <Bot className="w-4 h-4" aria-hidden="true" />
              How We Leverage AI
            </p>
            <h1
              className="font-heading-78 text-[#3B2F2F]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1.2, marginBottom: "2rem", maxWidth: "52rem" }}
            >
              An AI-first platform for rental brokers.
            </h1>
            <p
              className="font-lora text-[#3B2F2F]"
              style={{ fontSize: "1.25rem", lineHeight: 1.75, opacity: 0.9, maxWidth: "44rem", marginBottom: "3rem" }}
            >
              Zenant is not a brokerage. We're building the AI platform that rental brokers run their
              business on: it talks to every lead, understands what they need, matches them to homes
              and books the visit.
            </p>

            <div className="ai-stats">
              {stats.map((stat) => (
                <div key={stat.value} className="ai-stat">
                  <div className="ai-stat__value font-heading-78">{stat.value}</div>
                  <div className="ai-stat__label font-lora">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How we leverage AI ───────────────────────────────── */}
        <section className="bg-white py-16 md:py-24">
          <div className={sectionWrap}>
            <h2 className="font-heading-78 text-[#3B2F2F]" style={h2Style}>
              Where AI works in our business
            </h2>
            <p className="font-lora text-[#3B2F2F] text-xl" style={{ ...leadStyle, opacity: 0.9 }}>
              AI is not a feature we added on top. It runs the work a broker's team would otherwise do
              by hand, from the first message to the booked visit.
            </p>

            <div className="ai-grid">
              {uses.map(({ icon: Icon, title, description, highlight }, index) => (
                <div key={title} className={highlight ? "ai-card ai-card--highlight" : "ai-card"}>
                  <div className="ai-card__icon">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="ai-card__number font-heading-78">
                    {String(index + 1).padStart(2, "0")}
                    {highlight && <span className="ai-card__badge">{highlight}</span>}
                  </div>
                  <h3 className="ai-card__title font-heading">{title}</h3>
                  <p className="ai-card__text font-lora">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Where humans step in ─────────────────────────────── */}
        <section className="bg-[#3B2F2F] py-16 md:py-24">
          <div className={sectionWrap}>
            <h2 className="font-heading-78 text-white" style={h2Style}>
              Where humans step in
            </h2>
            <p className="font-lora text-xl" style={{ ...leadStyle, color: "rgba(255,255,255,0.8)", marginBottom: "2rem" }}>
              AI handles every lead. A human agent steps in only when the AI can't, or shouldn't,
              do the job.
            </p>

            <div className="ai-flow font-lora" aria-label="How a lead moves from AI to an agent">
              {flow.map((step) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span className="ai-flow__step">{step}</span>
                  <ArrowRight className="ai-flow__arrow w-4 h-4" aria-hidden="true" />
                </span>
              ))}
              <span className="ai-flow__step ai-flow__step--human">Agent closes the deal</span>
            </div>

            <div className="ai-grid ai-grid--3">
              {handovers.map(({ icon: Icon, title, description }) => (
                <div key={title} className="ai-card ai-card--dark">
                  <div className="ai-card__icon">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="ai-card__title font-heading">{title}</h3>
                  <p className="ai-card__text font-lora">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Where we operate today ───────────────────────────── */}
        <section className="bg-white py-16 md:py-24">
          <div className={sectionWrap}>
            <h2 className="font-heading-78 text-[#3B2F2F]" style={h2Style}>
              Where we operate today
            </h2>
            <p className="font-lora text-[#3B2F2F] text-xl" style={{ ...leadStyle, opacity: 0.9, marginBottom: "2rem" }}>
              We started small on purpose: a handful of micro-markets in South Bengaluru, where our
              brokers are concentrated and we can prove the model end to end.
            </p>
            <ul className="ai-chips font-lora">
              {areas.map((area) => (
                <li key={area} className="ai-chip">
                  <MapPin className="w-4 h-4 text-[#A04E3C]" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Vision ───────────────────────────────────────────── */}
        <section className="bg-[#FEF2E2] py-16 md:py-24">
          <div className={sectionWrap}>
            <div className="bg-[#A04E3C]" style={{ borderRadius: "1.5rem", padding: "2.5rem 1.5rem" }}>
              <p className="ai-eyebrow font-lora" style={{ color: "rgba(255,255,255,0.85)" }}>
                Our vision
              </p>
              <h2
                className="font-heading-78 text-white"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2, marginBottom: "1.5rem", maxWidth: "48rem" }}
              >
                From South Bengaluru to all of Bengaluru, in one year.
              </h2>
              <p
                className="font-lora text-white"
                style={{ fontSize: "1.25rem", lineHeight: 1.7, opacity: 0.9, maxWidth: "44rem", marginBottom: "1.25rem" }}
              >
                AI is how we scale. Because AI handles the conversations, matching, scheduling and
                follow-ups, each new area needs far fewer people than a traditional brokerage would.
              </p>
              <p
                className="font-lora text-white"
                style={{ fontSize: "1.25rem", lineHeight: 1.7, opacity: 0.9, maxWidth: "44rem" }}
              >
                Over the next year we'll extend from our South Bengaluru micro-markets across the
                whole city, and onboard brokers onto the platform so they can run their business on
                the same AI.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
