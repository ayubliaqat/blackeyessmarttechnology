"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import Logo from "./Logo";

const CLOSE_DELAY = 140; // ms, prevents flicker when the cursor crosses gaps

const SERVICES = [
  { title: "CCTV Surveillance", href: "/services/cctv-surveillance", slug: "cctv-surveillance" },
  { title: "Home Automation", href: "/services/home-automation", slug: "home-automation" },
  { title: "Networking", href: "/services/networking", slug: "networking" },
  { title: "Fire Alarm Systems", href: "/services/fire-alarm-systems", slug: "fire-alarm-systems" },
  { title: "Intercom Systems", href: "/services/intercom-systems", slug: "intercom-systems" },
  { title: "Sound Systems", href: "/services/sound-systems", slug: "sound-systems" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  // Close menus on route change
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }

  const openDropdown = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  }, []);

  const closeDropdown = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(
      () => setDropdownOpen(false),
      CLOSE_DELAY,
    );
  }, []);

  // Scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  const getMappedHref = (href: string) => {
    if (href === "/about") return "/about-us";
    if (href === "/contact") return "/contact-us";
    return href;
  };

  const isActive = (href: string) => {
    const mapped = getMappedHref(href);
    return mapped === "/" ? pathname === "/" : pathname.startsWith(mapped);
  };

  const linkBase =
    "relative inline-flex items-center gap-1 py-1.5 text-[0.875rem] font-medium tracking-[0.01em] transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-electric after:transition-transform duration-300 hover:text-electric hover:after:scale-x-100";

  const buttonClass =
    "inline-flex h-10 items-center justify-center rounded-pill bg-orange px-5 text-sm font-medium whitespace-nowrap text-softwhite transition-colors duration-300 hover:bg-midnight";

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full">
      {/* Bar: logo left | nav center | actions right */}
      <div
        className={`relative z-50 w-full border-b border-midnight/10 bg-white transition-[height] duration-500 ${
          scrolled
            ? "h-[3.75rem] shadow-[0_8px_24px_-16px_rgba(6,28,60,0.25)]"
            : "h-[4.25rem] md:h-[4.75rem]"
        }`}
      >
        <div className="mx-auto grid h-full w-full max-w-[1600px] grid-cols-[1fr_auto] items-center gap-3 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12 xl:px-16">
          {/* Left: logo */}
          <Link
            href="/"
            aria-label={`${SITE.name} home`}
            className="flex shrink-0 items-center justify-self-start"
          >
            <Logo
              priority
              className={`w-auto transition-[height] duration-500 ${
                scrolled ? "h-9 md:h-10" : "h-10 md:h-12"
              }`}
            />
          </Link>

          {/* Center: desktop nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center justify-self-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((item) => {
              const mappedHref = getMappedHref(item.href);
              const active = isActive(item.href);

              if ("children" in item) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdown}
                    onFocus={openDropdown}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        closeDropdown();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setDropdownOpen(false);
                    }}
                  >
                    <Link
                      href={mappedHref}
                      aria-haspopup="true"
                      aria-expanded={dropdownOpen}
                      aria-current={active ? "page" : undefined}
                      className={`${linkBase} ${
                        active || dropdownOpen
                          ? "text-electric after:scale-x-100"
                          : "text-midnight"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </Link>

                    {/* Dropdown */}
                    <div
                      className={`absolute left-1/2 top-full w-[235px] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        dropdownOpen
                          ? "visible translate-y-0 opacity-100"
                          : "invisible translate-y-2 opacity-0"
                      }`}
                    >
                      <ul className="rounded-xl border border-midnight/10 bg-white p-1.5 shadow-[0_20px_40px_-16px_rgba(6,28,60,0.28)]">
                        {SERVICES.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={service.href}
                              onClick={() => setDropdownOpen(false)}
                              className="block rounded-lg px-3 py-2 text-[0.875rem] font-medium text-midnight transition-[background-color,color] duration-200 hover:bg-silver hover:text-electric focus-visible:bg-silver focus-visible:text-electric"
                            >
                              {service.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={mappedHref}
                  aria-current={active ? "page" : undefined}
                  className={`${linkBase} ${
                    active ? "text-electric after:scale-x-100" : "text-midnight"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Book a meeting + mobile menu button */}
          <div className="flex items-center gap-3 justify-self-end">
            <div className="hidden sm:block">
              <Link href="/meeting" className={buttonClass}>
                Book a meeting
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-midnight/15 bg-white text-midnight transition-[color,border-color] duration-300 hover:border-electric hover:text-electric lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className={`fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-white pb-12 pt-24 transition-[opacity,visibility] duration-300 sm:pt-32 lg:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="mt-4 w-full px-5 sm:mt-6 sm:px-8">
          <ul className="flex flex-col divide-y divide-midnight/10 border-y border-midnight/10">
            {NAV_LINKS.map((item) => {
              const mappedHref = getMappedHref(item.href);
              if ("children" in item) {
                const subListId = `mobile-submenu-${item.label.toLowerCase().replace(/\s+/g, "-")}`;
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                      aria-expanded={mobileServicesOpen}
                      aria-controls={subListId}
                      className={`flex min-h-12 w-full cursor-pointer items-center justify-between px-3 py-3 text-base font-medium transition-colors duration-200 hover:text-electric active:bg-silver ${
                        mobileServicesOpen || isActive(item.href)
                          ? "text-electric"
                          : "text-midnight"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${
                        mobileServicesOpen
                          ? "grid-rows-[1fr]"
                          : "grid-rows-[0fr]"
                      }`}
                    >
                      <ul
                        id={subListId}
                        inert={!mobileServicesOpen}
                        className={`ml-2 flex max-h-[50vh] flex-col overflow-y-auto overflow-x-hidden border-l border-midnight/10 py-1 ${
                          mobileServicesOpen ? "visible" : "invisible"
                        }`}
                      >
                        <li>
                          <Link
                            href={mappedHref}
                            aria-current={
                              pathname === mappedHref ? "page" : undefined
                            }
                            className={`-ml-px block min-h-10 border-l-2 px-4 py-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-silver hover:text-electric focus-visible:bg-silver active:bg-silver ${
                              pathname === mappedHref
                                ? "border-electric bg-silver text-electric"
                                : "border-transparent text-midnight"
                            }`}
                          >
                            All {item.label}
                          </Link>
                        </li>
                        {SERVICES.map((service) => {
                          const current = pathname.startsWith(service.href);
                          return (
                            <li key={service.slug}>
                              <Link
                                href={service.href}
                                aria-current={current ? "page" : undefined}
                                className={`-ml-px block min-h-10 border-l-2 px-4 py-2.5 text-sm transition-colors duration-200 hover:bg-silver hover:text-electric focus-visible:bg-silver active:bg-silver ${
                                  current
                                    ? "border-electric bg-silver text-electric"
                                    : "border-transparent text-midnight/70"
                                }`}
                              >
                                {service.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={mappedHref}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block min-h-12 px-3 py-3 text-base font-medium transition-colors duration-200 hover:text-electric active:bg-silver ${
                      isActive(item.href) ? "text-electric" : "text-midnight"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/meeting" className={`${buttonClass} mt-8 w-full`}>
            Book a meeting
          </Link>
        </nav>
      </div>
    </header>
  );
}