import { ArrowRight, MapPinned, MessageCircle, ShieldCheck, Sparkles, Bot } from "lucide-react";
import { Link } from "react-router-dom";

// Homepage section on how our AI helps renters. It ends with a link to the full story, with the
// platform and our plans, on /how-we-leverage-ai (LeverageAiPage.tsx).
// Styles: src/styles/aiPages.css

const points = [
  {
    icon: MessageCircle,
    title: "Instant replies, day or night",
    description:
      "Our AI assistant answers you on WhatsApp straight away, at any hour. Our AI voice agent can also call you and send photos while you talk.",
  },
  {
    icon: Sparkles,
    title: "Understands how you talk",
    description:
      "Write \"2BHK near HSR, around 35k, from next month\" and the AI picks out your area, home type, budget and move-in date.",
  },
  {
    icon: MapPinned,
    title: "Matched by real commute",
    description:
      "We use live Google Maps drive times to show you homes that are actually close to where you need to be.",
  },
  {
    icon: ShieldCheck,
    title: "Only real homes, real prices",
    description:
      "The AI only suggests homes from our verified listings, with the actual rent and deposit. Nothing made up.",
  },
];

export function AiAdvantage() {
  return (
    <section className="bg-[#3B2F2F] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <p className="ai-eyebrow ai-eyebrow--light font-lora">
          <Bot className="w-4 h-4" aria-hidden="true" />
          AI-first rentals
        </p>
        <h2
          className="font-heading-78 text-white"
          style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", lineHeight: 1.2, marginBottom: "1.25rem", maxWidth: "48rem" }}
        >
          How our AI finds your home
        </h2>
        <p
          className="font-lora text-xl"
          style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.7, maxWidth: "44rem", marginBottom: "3rem" }}
        >
          Zenant is built AI-first. Our AI does the searching, matching and scheduling, and our team
          meets you in person for the visit.
        </p>

        <div className="ai-grid ai-grid--4">
          {points.map(({ icon: Icon, title, description }) => (
            <div key={title} className="ai-card ai-card--dark">
              <div className="ai-card__icon">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="ai-card__title font-heading">{title}</h3>
              <p className="ai-card__text font-lora">{description}</p>
            </div>
          ))}
        </div>

        <p className="ai-note font-lora">
          Once your visit is booked, a Zenant agent takes over to show you the home and help you
          move in.
        </p>

        <Link to="/how-we-leverage-ai" className="ai-link font-lora">
          See how we leverage AI
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
