import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_LINKS, LEGAL_LINKS, SITE } from "@/lib/site";
import Logo from "./Logo";

const SERVICES = [
  { title: "CCTV Surveillance", href: "/services/cctv-surveillance" },
  { title: "Home Automation", href: "/services/home-automation" },
  { title: "Networking", href: "/services/networking" },
  { title: "Fire Alarm Systems", href: "/services/fire-alarm-systems" },
  { title: "Intercom Systems", href: "/services/intercom-systems" },
  { title: "Sound Systems", href: "/services/sound-systems" },
];

const linkClass =
  "relative inline-block py-3 text-sm leading-snug text-silver/75 transition-colors duration-300 after:absolute after:bottom-3 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-electric after:transition-transform after:duration-300 hover:text-electric hover:after:scale-x-100 focus-visible:text-electric focus-visible:after:scale-x-100 md:py-1 md:after:bottom-0.5";

const contactRow =
  "group flex min-h-11 w-full items-center gap-4 text-sm text-silver/75 transition-colors duration-300 hover:text-electric max-lg:rounded-xl max-lg:border max-lg:border-white/10 max-lg:px-3 max-lg:py-2";

const iconTile =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-electric/25 bg-electric/15 text-electric transition-[background-color,color] duration-300";

const iconHover = "group-hover:bg-electric group-hover:text-softwhite";

const buttonClass =
  "inline-flex h-10 items-center justify-center gap-2 rounded-pill bg-orange px-5 text-sm font-medium whitespace-nowrap text-softwhite transition-opacity duration-300 hover:opacity-90";

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 md:items-start">
      <p className="font-display text-[0.9375rem] font-medium uppercase leading-none tracking-[0.08em] text-electric">
        {children}
      </p>
      <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-electric" />
    </div>
  );
}

export default function Footer() {
  const phoneDisplay = "0315 4143012";
  const phoneHref = "+923154143012";
  const emailAddress = "Blackeyestechnology@gmail.com";

  const companyNavLinks = COMPANY_LINKS.filter(
    (link) =>
      link.href !== "/quote" &&
      link.label.trim().toLowerCase() !== "get a quote",
  );

  return (
    <footer className="relative w-full">
      <div className="relative w-full border-t-[3px] border-electric bg-midnight py-10 sm:py-12 lg:py-14">
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12">
            {/* Brand */}
            <div className="col-span-2 flex flex-col items-center gap-4 text-center md:items-start md:text-left lg:col-span-1">
              <Link
                href="/"
                aria-label={`${SITE.name} home`}
                className="inline-flex items-center justify-center"
              >
                <Logo className="h-16 w-auto md:h-20" />
              </Link>
              <p className="max-w-[36ch] text-sm leading-relaxed text-silver/75">
                {SITE.tagline}
              </p>
              <Link
                href="/contact-us"
                className={`${buttonClass} w-full sm:w-auto`}
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Services */}
            <nav
              aria-label="Services"
              className="flex flex-col items-center gap-3 text-center md:items-start md:text-left"
            >
              <FooterTitle>Services</FooterTitle>
              <ul className="flex flex-col items-center md:items-start">
                {SERVICES.map((service) => (
                  <li key={service.href}>
                    <Link href={service.href} className={linkClass}>
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Company */}
            <nav
              aria-label="Company"
              className="flex flex-col items-center gap-3 text-center md:items-start md:text-left"
            >
              <FooterTitle>Company</FooterTitle>
              <ul className="flex flex-col items-center md:items-start">
                {companyNavLinks.map((link) => {
                  const resolvedHref =
                    link.href === "/about"
                      ? "/about-us"
                      : link.href === "/contact"
                        ? "/contact-us"
                        : link.href;

                  return (
                    <li key={resolvedHref}>
                      <Link href={resolvedHref} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href="/blog" className={linkClass}>
                    Blog
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Contact */}
            <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
              <FooterTitle>Contact</FooterTitle>
              <ul className="flex flex-col gap-2">
                <li>
                  <a href={`tel:${phoneHref}`} className={contactRow}>
                    <span className={`${iconTile} ${iconHover}`}>
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${emailAddress}`} className={contactRow}>
                    <span className={`${iconTile} ${iconHover}`}>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="break-all">{emailAddress}</span>
                  </a>
                </li>
                <li className="flex min-h-11 w-full items-center gap-4 text-sm text-silver/75 max-lg:rounded-xl max-lg:border max-lg:border-white/10 max-lg:px-3 max-lg:py-2">
                  <span className={iconTile}>
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="leading-snug">
                    Office G-28, Nayab Square, Saadat Town, Bedian Road, Lahore
                    (54000)
                  </span>
                </li>

                {/* Social icons */}
                <li className="flex items-center gap-3 pt-1">
                  <a
                    href="https://www.facebook.com/Blackeyestechnology/reels/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="group flex items-center gap-2 text-sm text-silver/75 transition-colors duration-300 hover:text-electric"
                  >
                    <span className={`${iconTile} ${iconHover}`}>
                      <svg
                        className="h-4 w-4 fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </span>
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/smart_homes.ae/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="group flex items-center gap-2 text-sm text-silver/75 transition-colors duration-300 hover:text-electric"
                  >
                    <span className={`${iconTile} ${iconHover}`}>
                      <svg
                        className="h-4 w-4 fill-current"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </span>
                    <span>Instagram</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-center text-[0.8125rem] text-silver/65">
            <ul className="flex flex-wrap items-center justify-center gap-x-6">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="relative inline-block py-2 text-[0.8125rem] leading-snug text-silver/65 transition-colors duration-300 hover:text-electric focus-visible:text-electric"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              <span className="text-electric">&copy; 2026 {SITE.name}.</span> All
              rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}