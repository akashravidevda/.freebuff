import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { IconLibrary } from "@/components/Icons";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const PAGE_META = {
  "/": {
    title: "Sunkiran Dimex — From Code to Customers",
    description:
      "Sunkiran Dimex builds websites, runs performance marketing and automates customer acquisition.",
    bodyClass: "",
    mainClass: "",
  },
  "/about": {
    title: "About Sunkiran Dimex",
    description:
      "Meet Sunkiran Dimex, a technology and digital marketing partner specializing in Meta Ads for businesses across India.",
    bodyClass: "about-page",
    mainClass: "about-content",
  },
  "/workshop": {
    title: "Grow My Customers · Sunkiran Dimex Workshop",
    description:
      "Grow My Customers is Sunkiran Dimex’s free, 90-minute live Meta Ads workshop with Kiran Hajare.",
    bodyClass: "workshop-page",
    mainClass: "workshop-content",
  },
};

export function Layout({ children }) {
  const { pathname, hash } = useLocation();
  const meta = PAGE_META[pathname] || PAGE_META["/"];

  useEffect(() => {
    document.title = meta.title;
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement("meta");
      descTag.name = "description";
      document.head.appendChild(descTag);
    }
    descTag.content = meta.description;
    document.body.className = meta.bodyClass;
  }, [meta]);

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <IconLibrary />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className={meta.mainClass || undefined} tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
