import { ArrowRight, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "./Footer";

// "Our Team". Linked from the About page and the footer.
// To add someone: put a square photo (about 600 x 600, .webp) in public/team/ and add them below.
// Without a photo the card shows their initials. Styles: src/styles/teamPage.css

type Member = {
  name: string;
  role?: string;
  photo?: string;
  linkedin: string;
};

const team: Member[] = [
  {
    name: "Amit Agrawal",
    role: "Founder",
    photo: "/team/amit.webp",
    linkedin: "https://www.linkedin.com/in/amit-agrawal-61b2211a4",
  },
  {
    name: "Nilay Chugh",
    role: "Founding Engineer",
    photo: "/team/nilay.webp",
    linkedin: "https://www.linkedin.com/in/nilaychugh",
  },
  {
    name: "Shaik Faraz",
    role: "Sales & Marketing Specialist",
    photo: "/team/faraz.webp",
    linkedin: "https://www.linkedin.com/in/shaik-f-2047881bb",
  },
  {
    name: "Shreya Kumari",
    role: "Founder's Office, Sales & Marketing",
    photo: "/team/shreya.webp",
    linkedin: "https://www.linkedin.com/in/shreya-kumari0412",
  },
  {
    name: "Jhanvi Nolkha",
    role: "Founding Team, Sales",
    photo: "/team/jhanvi.webp",
    linkedin: "https://www.linkedin.com/in/jhanvi-nolkha-814239232",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

const wrap = "max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12";

export function TeamPage() {
  return (
    <>
      <main>
        <section className="bg-[#FEF2E2] pt-28 md:pt-36 pb-16 md:pb-20">
          <div className={wrap}>
            <p
              className="font-lora text-[#A04E3C]"
              style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "1.25rem" }}
            >
              Our Team
            </p>
            <h1
              className="font-heading-78 text-[#3B2F2F]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 1.2, marginBottom: "2rem", maxWidth: "48rem" }}
            >
              The people behind Zenant.
            </h1>
            <p
              className="font-lora text-[#3B2F2F]"
              style={{ fontSize: "1.25rem", lineHeight: 1.75, opacity: 0.9, maxWidth: "40rem" }}
            >
              We're a small team in Bengaluru, building the technology that makes renting a home
              simpler for renters, owners and brokers.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-24">
          <div className={wrap}>
            <ul className="team-grid">
              {team.map(({ name, role, photo, linkedin }) => (
                <li key={name} className="team-card">
                  {photo ? (
                    <img src={photo} alt={name} width={600} height={600} loading="lazy" className="team-card__photo" />
                  ) : (
                    <div className="team-card__photo team-card__photo--initials font-heading-78" aria-hidden="true">
                      {initials(name)}
                    </div>
                  )}
                  <div className="team-card__body">
                    <h2 className="team-card__name font-heading">{name}</h2>
                    {role && <p className="team-card__role font-lora">{role}</p>}
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${name} on LinkedIn`}
                      className="team-card__link font-lora"
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                      LinkedIn
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#FEF2E2] py-16 md:py-24">
          <div className={wrap}>
            <div className="bg-[#A04E3C]" style={{ borderRadius: "1.5rem", padding: "2.5rem 1.5rem" }}>
              <h2
                className="font-heading-78 text-white"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.2, marginBottom: "1rem" }}
              >
                Want to join us?
              </h2>
              <p
                className="font-lora text-white"
                style={{ fontSize: "1.25rem", lineHeight: 1.7, opacity: 0.9, maxWidth: "40rem", marginBottom: "2rem" }}
              >
                We're growing across Bengaluru. See the roles we're hiring for.
              </p>
              <Link to="/careers" className="team-cta font-lora">
                View open roles
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
