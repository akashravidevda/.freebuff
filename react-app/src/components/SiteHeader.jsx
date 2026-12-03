import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/Icons";

export function SiteHeader() {
  const { pathname } = useLocation();
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 1110px)").matches
      : false
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const isWorkshop = pathname === "/workshop";
  const ctaLabel = isWorkshop ? "Reserve My Seat" : "Get a consultation";
  const ctaHref = isWorkshop ? "#register" : pathname === "/about" ? "#contact" : "/#contact";
  const contactHref = pathname === "/" ? "#contact" : "/#contact";

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1110px)");
    const handleMediaChange = () => {
      const compact = mq.matches;
      const restoreFocus =
        compact &&
        navRef.current &&
        navRef.current.contains(document.activeElement);
      setIsCompact(compact);
      setMenuOpen(false);
      if (restoreFocus && toggleRef.current) {
        toggleRef.current.focus();
      }
    };

    handleMediaChange();
    mq.addEventListener("change", handleMediaChange);
    return () => mq.removeEventListener("change", handleMediaChange);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateOffset = () => {
      if (menuOpen) return;
      const height = Math.ceil(header.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--header-height", `${height}px`);
    };

    updateOffset();
    const observer = new ResizeObserver(updateOffset);
    observer.observe(header);
    return () => observer.disconnect();
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (
        isCompact &&
        menuOpen &&
        ((navRef.current && navRef.current.contains(event.target)) ||
          event.target === toggleRef.current)
      ) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isCompact, menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleNavLinkClick = (hashId) => {
    setMenuOpen(false);
    if (hashId) {
      const target = document.getElementById(hashId);
      if (target) {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  };

  return (
    <header ref={headerRef} className="site-header">
      <div className="container header-inner">
        <Link className="brand" to={pathname === "/" ? "/#top" : "/"}>
          <img src="/assets/sun.svg" width="39" height="39" alt="" />
          <span>
            <strong>Sunkiran Dimex</strong>
            <small>Digital Marketing &amp; Automation Partner</small>
          </span>
        </Link>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          hidden={!isCompact}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>Menu</span>
          <Icon name="chevron" className="menu-chevron" />
          <Icon name="menu" className="menu-hamburger" />
        </button>

        <nav
          ref={navRef}
          className="site-nav"
          id="site-nav"
          aria-label="Main navigation"
          hidden={isCompact && !menuOpen}
        >
          <NavLink
            to="/"
            end
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => handleNavLinkClick()}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            onClick={() => handleNavLinkClick()}
          >
            About Us
          </NavLink>
          <NavLink
            to="/workshop"
            aria-current={pathname === "/workshop" ? "page" : undefined}
            onClick={() => handleNavLinkClick()}
          >
            Our Workshop
          </NavLink>
          <Link to={contactHref} onClick={() => handleNavLinkClick("contact")}>
            Contact
          </Link>
          <a href="https://sunkirandimex.com/privacy-policy.html">Privacy</a>
          <Button asChild className="button button-primary mobile-consultation">
            {ctaHref.startsWith("#") ? (
              <a href={ctaHref} onClick={() => handleNavLinkClick(ctaHref.slice(1))}>
                {ctaLabel} <Icon name="arrow" />
              </a>
            ) : (
              <Link to={ctaHref} onClick={() => handleNavLinkClick("contact")}>
                {ctaLabel} <Icon name="arrow" />
              </Link>
            )}
          </Button>
        </nav>

        <Button asChild className="button button-primary header-consultation">
          {ctaHref.startsWith("#") ? (
            <a href={ctaHref}>
              {ctaLabel} <Icon name="arrow" />
            </a>
          ) : (
            <Link to={ctaHref}>
              {ctaLabel} <Icon name="arrow" />
            </Link>
          )}
        </Button>
      </div>
    </header>
  );
}
