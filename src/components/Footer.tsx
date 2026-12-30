import { Linkedin, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import { RENT_PAGES, rentLabel, rentPath } from "./rentPages";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#3B2F2F] text-white py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Zenant Logo" className="h-10 w-auto object-contain" />
            </div>
            <p className="font-lora text-white/70 leading-relaxed">
              Empowering tenants to secure housing — simplified, transparent, and affordable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 font-lora text-white/70">
              <li>
                <a href="/#home" className="hover:text-[#A04E3C] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/explore" className="hover:text-[#A04E3C] transition-colors">
                  Explore Properties
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#A04E3C] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/team" className="hover:text-[#A04E3C] transition-colors">
                  Our Team
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#A04E3C] transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="/owners" className="hover:text-[#A04E3C] transition-colors">
                  For Property Owners
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:text-[#A04E3C] transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-heading text-lg mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-4">
              <a
                href="https://www.linkedin.com/company/zenantclub/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#A04E3C] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/zenant.club"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#A04E3C] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/people/Zenantclub/61573986855336/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#A04E3C] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="font-lora text-white/70 text-sm">
              Chat with us on WhatsApp for instant assistance
            </p>
          </div>
        </div>

        {/* Popular searches */}
        <div className="border-t border-white/10 pt-8 mb-8 space-y-6">
          <h3 className="font-heading text-lg">Popular searches</h3>
          <ul className="footer-tags font-lora text-sm text-white/60">
            {RENT_PAGES.map((page) => (
              <li key={page.slug}>
                <Link to={rentPath(page)} className="hover:text-white transition-colors">
                  {rentLabel(page)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Incubator */}
        <div
          className="border-t border-white/10 pt-8 mb-8 flex items-center justify-center gap-4"
          style={{ flexWrap: "wrap" }}
        >
          <span className="font-lora text-white/60" style={{ fontSize: "1.125rem" }}>
            Incubated by
          </span>
          <a
            href="https://mesaschool.co/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mesa School of Business"
            style={{ display: "inline-flex" }}
          >
            {/* White logo with a transparent background, made from Mesa's own image (mesaschool.co) */}
            <img
              src="/partners/mesa-logo.png"
              alt="Mesa School of Business"
              width={115}
              height={40}
              loading="lazy"
              style={{ height: "40px", width: "auto" }}
            />
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-lora text-white/60 text-sm">
            © 2026 Zenant. All rights reserved.
          </p>
          <div className="flex gap-6 font-lora text-white/60 text-sm">
            <a 
              href="/Zenant-Privacy-Policy.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a 
              href="/Zenant-Terms-of-Service.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
