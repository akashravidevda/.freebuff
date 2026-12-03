import { Link, useLocation } from "react-router-dom";
import { Icon } from "@/components/Icons";

export function SiteFooter() {
  const { pathname } = useLocation();
  const isWorkshop = pathname === "/workshop";
  const isAbout = pathname === "/about";

  return (
    <footer className="container site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="brand" to="/#top">
            <img src="/assets/sun.svg" width="39" height="39" alt="" />
            <span>
              <strong>Sunkiran Dimex</strong>
              <small>Digital Marketing &amp; Automation Partner</small>
            </span>
          </Link>
          <p className="footer-tagline">
            From code to <em>customers.</em>
          </p>
          <p className="footer-description">
            Your technology, performance marketing and automation partner.
          </p>
        </div>

        <div>
          <h2>Services</h2>
          <ul>
            <li><Link to="/#development">Website Development</Link></li>
            <li><Link to="/#development">Software Development</Link></li>
            <li><Link to="/#development">E-Commerce Development</Link></li>
            <li><Link to="/#marketing">Performance Marketing</Link></li>
            <li><Link to="/#marketing">Social Media Marketing</Link></li>
            <li><Link to="/#marketing">SEO &amp; Local SEO</Link></li>
            <li><Link to="/#automation">Automation &amp; CRM</Link></li>
          </ul>
        </div>

        <div id="workshop">
          <h2>Company</h2>
          <ul>
            <li><Link to="/#process">How We Work</Link></li>
            <li>
              <Link to="/workshop" aria-current={isWorkshop ? "page" : undefined}>
                Our Workshop
              </Link>
            </li>
            <li><Link to="/#work">Our Work</Link></li>
            <li>
              <Link to={isAbout ? "#contact" : "/#contact"}>Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-contact">
          <h2>Contact</h2>
          <address>
            <a href="tel:+918668203310">
              <Icon name="phone" />
              +91 86682 03310
            </a>
            <a href="mailto:connect@sunkirandimex.com">
              <Icon name="mail" />
              connect@sunkirandimex.com
            </a>
          </address>
        </div>
      </div>

      <div className="footer-art" aria-hidden="true">
        <svg className="footer-sun" viewBox="0 0 245 116" preserveAspectRatio="xMinYMax meet" fill="none">
          <defs>
            <linearGradient id="footer-sun-rays" x1="12" y1="100" x2="200" y2="25" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f2a050" />
              <stop offset="1" stopColor="#a74f27" stopOpacity=".24" />
            </linearGradient>
          </defs>
          <path d="M0 56a76 76 0 0 1 112 60" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="m13 51-13-45m33 39V0m21 47 14-44m3 51 34-47m-18 61 62-49m-50 65 91-43m-80 63 121-29"
            stroke="url(#footer-sun-rays)"
            strokeWidth="1.15"
          />
        </svg>

        <svg className="footer-arches" viewBox="0 0 570 145" preserveAspectRatio="xMaxYMax meet" fill="none">
          <defs>
            <path id="footer-small-arch" d="M0 37V15C0 7 7 4 13 0c6 4 13 7 13 15v22" />
            <path
              id="footer-arch"
              d="M0 52V22C0 12 8 8 12 7c4-4 8-4 13-7 5 3 9 3 13 7 4 1 12 5 12 15v30M-3 23h6m44 0h6M-2 50h5m45 0h5"
            />
          </defs>
          <g stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
            <path d="m0 144 119-37m-89 37 89-29m-70 29v-7m42 7v-20M118 144v-44h73m-75-4h76v4h-76z" />
            <use href="#footer-small-arch" transform="translate(122 107) scale(.78 1)" />
            <use href="#footer-small-arch" transform="translate(145 107) scale(.78 1)" />
            <use href="#footer-small-arch" transform="translate(168 107) scale(.78 1)" />
            <path d="M193 144V75h136m-140-5h140v5H189zm4 9h136" />
            <use href="#footer-arch" transform="translate(201 92) scale(.75 1)" />
            <use href="#footer-arch" transform="translate(243 92) scale(.75 1)" />
            <use href="#footer-arch" transform="translate(285 92) scale(.75 1)" />
            <path d="M329 144V58h103m-109-6h113v6H323zm6 13h100" />
            <use href="#footer-arch" transform="translate(336 83) scale(.82 1.17)" />
            <use href="#footer-arch" transform="translate(382 83) scale(.82 1.17)" />
            <path d="M428 144V45h100v99m-109-106h118v7H419zm10 9 6 9m92-9-6 9M424 37l13-9h82l13 9m-95-9C443 9 462 3 478 3s35 6 41 25M471 4l7-4 7 4m-7-4v-4M528 56h42m-42 6h42m-42 5h42" />
            <path d="M439 144V101c0-16 12-23 18-25 6-6 14-6 21-12 7 6 15 6 21 12 6 2 18 9 18 25v43m-81-43h9m69 0h9m-88 6h10m68 0h10m-88 34h11m67 0h11" />
            <use href="#footer-arch" x="532" y="92" />
          </g>
        </svg>
      </div>

      <div className="legal">
        <p>© 2026 Sunkiran Dimex. All rights reserved.</p>
        <p>
          Created by <a href="https://kaxon.in/">Kaxon</a>
        </p>
      </div>
    </footer>
  );
}
