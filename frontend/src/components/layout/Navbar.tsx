"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import Logo from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Stories", href: "/stories" },
  { name: "Builders", href: "/builders" },
  { name: "Startups", href: "/startups" },
  { name: "Services", href: "/discover" },
  { name: "Events", href: "/events" },
];

const COMMUNITY_LINKS: Array<{
  name: string;
  href: string;
  desc: string;
  external?: boolean;
}> = [
  { name: "About The Lens", href: "/about", desc: "Mission & story" },
  { name: "Our Team", href: "/about#team", desc: "People behind TSL" },
  {
    name: "Join Community",
    href: "/community",
    desc: "WhatsApp group & channel",
  },
  { name: "Submit a Story", href: "/submit", desc: "Pitch your build" },
  { name: "Contact Us", href: "/contact", desc: "Partnerships & press" },
];

const COMMUNITY_ROUTES = ["/about", "/community", "/submit", "/contact"];

function isRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setCommunityOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCommunityOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCommunityOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  if (isAuthPage) return null;

  const isCommunityActive = COMMUNITY_ROUTES.some((route) =>
    isRouteActive(pathname, route)
  );
  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "lens-chrome-dark fixed left-0 right-0 z-50 flex items-center transition-all duration-300",
        isHome
          ? "top-3 h-[68px] px-3 sm:top-4 sm:h-[72px] sm:px-5"
          : isScrolled
            ? "top-0 h-[68px] border-b border-tsl-blue/20 bg-tsl-black/92 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:h-[72px]"
            : "top-0 h-[80px] border-b border-white/[0.06] bg-tsl-black/80 backdrop-blur-xl sm:h-[88px]"
      )}
    >
      <nav
        className={
          isHome
            ? "mx-auto flex h-full w-full max-w-[1240px] items-center justify-between rounded-full border border-white/10 bg-[#0A0F18]/92 px-4 shadow-[0_20px_45px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:px-6 lg:px-8"
            : "w-full max-w-container mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex items-center justify-between"
        }
      >
        <Logo variant="light" size="header" />

        <div
          className={cn(
            "hidden items-center gap-5 lg:gap-7",
            isHome ? "lg:flex" : "md:flex"
          )}
        >
          {NAV_LINKS.map((link) => {
            const isActive = isRouteActive(pathname, link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center rounded-full px-3 py-1.5 font-sans transition-all duration-200",
                  isHome
                    ? "text-sm font-medium tracking-[-0.01em]"
                    : "text-xs uppercase tracking-wider lg:text-[13px]",
                  isActive
                    ? isHome
                      ? "border border-sky-300/30 bg-sky-300/15 font-semibold text-sky-200"
                      : "border border-tsl-blue/40 bg-tsl-blue/15 font-bold text-tsl-blue"
                    : isHome
                      ? "text-white/75 hover:text-white"
                      : "font-medium text-tsl-white-soft/80 hover:text-tsl-white"
                )}
              >
                {link.name}
              </Link>
            );
          })}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCommunityOpen(true)}
            onMouseLeave={() => setCommunityOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCommunityOpen((prev) => !prev)}
              aria-expanded={communityOpen}
              aria-haspopup="true"
              className={cn(
                "inline-flex min-h-11 items-center gap-1 rounded-full px-3 py-1.5 font-sans transition-all duration-200",
                isHome
                  ? "text-sm font-medium tracking-[-0.01em]"
                  : "text-xs uppercase tracking-wider lg:text-[13px]",
                isCommunityActive
                  ? isHome
                    ? "border border-sky-300/30 bg-sky-300/15 font-semibold text-sky-200"
                    : "border border-tsl-blue/40 bg-tsl-blue/15 font-bold text-tsl-blue"
                  : isHome
                    ? "text-white/75 hover:text-white"
                    : "font-medium text-tsl-white-soft/80 hover:text-tsl-white"
              )}
            >
              <span>Community</span>
              <ChevronDown
                className={cn(
                  "w-3.5 h-3.5 transition-transform duration-200",
                  communityOpen && "rotate-180"
                )}
              />
            </button>

            {communityOpen && (
              <div className="absolute left-0 top-full pt-2 w-64">
                <div
                  className={
                    isHome
                      ? "rounded-3xl border border-white/10 bg-[#101D2E]/98 p-2 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                      : "rounded-2xl border border-tsl-blue/25 bg-tsl-surface/95 p-2 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
                  }
                >
                  {COMMUNITY_LINKS.map((item) => {
                    const active =
                      !item.external &&
                      isRouteActive(pathname, item.href.split("#")[0]);
                    const itemClass = cn(
                      "flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors",
                      active
                        ? "bg-tsl-blue/15 text-tsl-blue"
                        : "text-tsl-white hover:bg-tsl-surface-elevated"
                    );
                    const content = (
                      <>
                        <div>
                          <div className="text-xs font-display font-bold uppercase tracking-wider">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-tsl-grey font-sans">
                            {item.desc}
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-tsl-grey" />
                      </>
                    );

                    if (item.external) {
                      return (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setCommunityOpen(false)}
                          className={itemClass}
                        >
                          {content}
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setCommunityOpen(false)}
                        className={itemClass}
                      >
                        {content}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className={cn(
            "hidden items-center",
            isHome ? "gap-3 lg:flex" : "gap-6 md:flex"
          )}
        >
          <Link
            href="/login"
            className={cn(
              "group relative inline-flex min-h-11 items-center px-2.5 py-1 font-sans font-medium transition-colors duration-300",
              isHome
                ? "text-sm tracking-[-0.01em] text-white/70 hover:text-white"
                : "text-xs uppercase tracking-wider text-tsl-grey hover:text-tsl-white"
            )}
          >
            <span>Sign In</span>
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-tsl-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
          </Link>
          <Link
            href="/signup"
            className={
              isHome
                ? "group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-full bg-[#BFE6FA] px-5 py-3 font-sans text-sm font-semibold tracking-[-0.01em] text-[#12202F] transition-colors duration-300 hover:bg-white"
                : "group relative inline-flex items-center justify-center btn-nav text-xs font-display font-bold uppercase tracking-widest text-tsl-black bg-tsl-white rounded-none overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,212,255,0.45)]"
            }
          >
            {!isHome && (
              <span className="absolute inset-0 bg-tsl-blue transition-transform duration-500 ease-out origin-bottom translate-y-full group-hover:translate-y-0 pointer-events-none" />
            )}
            <span className="relative z-10 flex items-center gap-1.5 transition-colors duration-300 group-hover:text-tsl-black pointer-events-none">
              <span>{isHome ? "Join the Lens" : "JOIN THE LENS"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full border border-tsl-surface-border bg-tsl-surface/70 text-tsl-white hover:border-tsl-blue/50 hover:text-tsl-blue",
            isHome ? "lg:hidden" : "md:hidden"
          )}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div
          className={
            isHome
              ? "fixed inset-x-3 bottom-3 top-[92px] z-40 flex flex-col justify-between overflow-y-auto rounded-[2rem] border border-white/10 bg-tsl-black/[0.98] px-6 py-8 shadow-[0_28px_60px_-28px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 sm:inset-x-5 sm:top-[96px] lg:hidden"
              : "md:hidden fixed inset-0 top-[80px] bg-tsl-black/[0.98] backdrop-blur-xl z-40 flex flex-col justify-between overflow-y-auto px-6 py-8 border-t border-tsl-dark-grey transition-all duration-300"
          }
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = isRouteActive(pathname, link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "font-display text-2xl font-bold uppercase tracking-tight transition-colors py-2 border-b border-tsl-dark-grey/30 flex items-center justify-between",
                    isActive ? "text-tsl-blue" : "text-tsl-white hover:text-tsl-blue"
                  )}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-5 h-5 text-tsl-grey" />
                </Link>
              );
            })}

            <div className="pt-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-tsl-grey mb-3">
                Community &amp; Team
              </p>
              <div className="grid grid-cols-2 gap-2">
                {COMMUNITY_LINKS.map((item) =>
                  item.external ? (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-11 items-center rounded-xl border border-tsl-dark-grey/60 bg-tsl-surface px-3.5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-tsl-white hover:border-tsl-blue hover:text-tsl-blue"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-11 items-center rounded-xl border border-tsl-dark-grey/60 bg-tsl-surface px-3.5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-tsl-white hover:border-tsl-blue hover:text-tsl-blue"
                    >
                      {item.name}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-6 border-t border-tsl-dark-grey/60">
            <Link
              href="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="group relative w-full inline-flex items-center justify-center py-4 text-center text-xs font-display font-bold uppercase tracking-widest text-tsl-black bg-tsl-white overflow-hidden transition-all duration-300"
            >
              <span className="absolute inset-0 bg-tsl-blue transition-transform duration-500 ease-out origin-bottom translate-y-full group-hover:translate-y-0 pointer-events-none" />
              <span className="relative z-10 group-hover:text-tsl-black">JOIN THE LENS</span>
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="group relative w-full inline-flex items-center justify-center py-3.5 text-center text-xs font-sans font-medium uppercase tracking-wider text-tsl-white-soft/80 bg-tsl-surface/80 border border-tsl-dark-grey hover:border-tsl-white overflow-hidden transition-all duration-300"
            >
              <span className="relative z-10">Already Building? Sign In</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
