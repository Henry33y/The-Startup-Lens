"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown, LayoutDashboard } from "lucide-react";
import Logo from "@/components/shared/Logo";
import { AUTH_STATE_CHANGED_EVENT, getCurrentUserApi } from "@/lib/api/auth";
import { getMyBuilderApi } from "@/lib/api/builders";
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
  const [viewer, setViewer] = useState<{ username: string | null } | null>(null);
  const [viewerLoaded, setViewerLoaded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let active = true;

    const syncViewer = async () => {
      const user = await getCurrentUserApi();
      if (!active) return;

      if (!user) {
        setViewer(null);
        setViewerLoaded(true);
        return;
      }

      const builder = await getMyBuilderApi().catch(() => null);
      if (!active) return;

      setViewer({ username: builder?.username ?? null });
      setViewerLoaded(true);
    };

    void syncViewer();
    const handleAuthChange = () => {
      void syncViewer();
    };
    window.addEventListener(AUTH_STATE_CHANGED_EVENT, handleAuthChange);

    return () => {
      active = false;
      window.removeEventListener(AUTH_STATE_CHANGED_EVENT, handleAuthChange);
    };
  }, [pathname]);

  useEffect(() => {
    setCommunityOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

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
  const profileHref = viewer?.username
    ? `/builders/${viewer.username}`
    : "/onboarding";

  return (
    <header
      className={cn(
        "lens-chrome-dark fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300",
        isScrolled
          ? "h-[68px] border-b border-tsl-dark-grey/70 bg-tsl-black/95 backdrop-blur-md sm:h-[72px]"
          : "h-[80px] bg-tsl-black/75 backdrop-blur-md sm:h-[88px]"
      )}
    >
      <nav className="w-full max-w-container mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex items-center justify-between">
        <Logo variant="light" size="header" />

        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = isRouteActive(pathname, link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-xs lg:text-sm font-sans tracking-wider uppercase transition-all duration-200 relative py-1.5 px-2.5 rounded-full",
                  isActive
                    ? "bg-tsl-blue/15 text-tsl-blue font-bold border border-tsl-blue/40"
                    : "text-tsl-white-soft/80 font-medium hover:text-tsl-white"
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
              className={cn(
                "inline-flex items-center gap-1 text-xs lg:text-sm font-sans tracking-wider uppercase transition-all duration-200 py-1.5 px-2.5 rounded-full",
                isCommunityActive
                  ? "bg-tsl-blue/15 text-tsl-blue font-bold border border-tsl-blue/40"
                  : "text-tsl-white-soft/80 font-medium hover:text-tsl-white"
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
                <div className="rounded-2xl border border-tsl-dark-grey bg-tsl-surface p-2 shadow-2xl">
                  {COMMUNITY_LINKS.map((item) => {
                    const active =
                      !item.external &&
                      isRouteActive(pathname, item.href.split("#")[0]);
                    const itemClass = cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors",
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

        <div className="hidden md:flex items-center gap-6">
          {!viewerLoaded ? (
            <div
              aria-hidden="true"
              className="h-9 w-48 animate-pulse rounded-full bg-tsl-surface-elevated"
            />
          ) : viewer ? (
            <>
              <Link
                href={profileHref}
                className="group relative px-2.5 py-1 text-xs font-sans font-medium uppercase tracking-wider text-tsl-grey hover:text-tsl-white transition-colors duration-300 inline-flex items-center"
              >
                <span>My Profile</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-tsl-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </Link>
              <Link
                href="/dashboard"
                className="group relative inline-flex items-center justify-center btn-nav text-xs font-display font-bold uppercase tracking-widest text-tsl-black bg-tsl-white rounded-none overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,212,255,0.45)]"
              >
                <span className="absolute inset-0 bg-tsl-blue transition-transform duration-500 ease-out origin-bottom translate-y-full group-hover:translate-y-0 pointer-events-none" />
                <span className="relative z-10 flex items-center gap-1.5 transition-colors duration-300 group-hover:text-tsl-black pointer-events-none">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>DASHBOARD</span>
                </span>
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="group relative px-2.5 py-1 text-xs font-sans font-medium uppercase tracking-wider text-tsl-grey hover:text-tsl-white transition-colors duration-300 inline-flex items-center"
              >
                <span>Sign In</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-tsl-blue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </Link>
              <Link
                href="/signup"
                className="group relative inline-flex items-center justify-center btn-nav text-xs font-display font-bold uppercase tracking-widest text-tsl-black bg-tsl-white rounded-none overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,212,255,0.45)]"
              >
                <span className="absolute inset-0 bg-tsl-blue transition-transform duration-500 ease-out origin-bottom translate-y-full group-hover:translate-y-0 pointer-events-none" />
                <span className="relative z-10 flex items-center gap-1.5 transition-colors duration-300 group-hover:text-tsl-black pointer-events-none">
                  <span>JOIN THE LENS</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-tsl-white hover:text-tsl-blue focus:outline-none rounded-none"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[68px] bg-tsl-black/98 backdrop-blur-xl z-40 flex flex-col justify-between overflow-y-auto px-6 py-8 border-t border-tsl-dark-grey transition-all duration-300">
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
                      className="rounded-xl border border-tsl-dark-grey/60 bg-tsl-surface px-3.5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-tsl-white hover:border-tsl-blue hover:text-tsl-blue"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-xl border border-tsl-dark-grey/60 bg-tsl-surface px-3.5 py-2.5 text-xs font-display font-bold uppercase tracking-wider text-tsl-white hover:border-tsl-blue hover:text-tsl-blue"
                    >
                      {item.name}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-6 border-t border-tsl-dark-grey/60">
            {!viewerLoaded ? (
              <div
                aria-hidden="true"
                className="h-12 w-full animate-pulse rounded-full bg-tsl-surface-elevated"
              />
            ) : viewer ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="group relative w-full inline-flex items-center justify-center gap-2 py-4 text-center text-xs font-display font-bold uppercase tracking-widest text-tsl-black bg-tsl-white overflow-hidden transition-all duration-300"
                >
                  <span className="absolute inset-0 bg-tsl-blue transition-transform duration-500 ease-out origin-bottom translate-y-full group-hover:translate-y-0 pointer-events-none" />
                  <span className="relative z-10 flex items-center gap-2 group-hover:text-tsl-black">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Dashboard
                  </span>
                </Link>
                <Link
                  href={profileHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group relative w-full inline-flex items-center justify-center py-3.5 text-center text-xs font-sans font-medium uppercase tracking-wider text-tsl-white-soft/80 bg-tsl-surface/80 border border-tsl-dark-grey hover:border-tsl-white overflow-hidden transition-all duration-300"
                >
                  <span className="relative z-10">My Profile</span>
                </Link>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
