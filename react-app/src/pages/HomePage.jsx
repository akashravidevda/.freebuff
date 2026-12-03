import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/Icons";

const SERVICES = [
  {
    id: "development",
    image: "/assets/development.svg",
    titleLine1: "Technology &",
    titleLine2: "Development",
    description: "Build fast, reliable and scalable digital platforms for your business.",
    items: [
      "Website development",
      "E-commerce development",
      "Custom web applications",
    ],
  },
  {
    id: "marketing",
    image: "/assets/marketing.svg",
    titleLine1: "Digital",
    titleLine2: "Marketing",
    description: "Reach the right audience and generate measurable growth.",
    items: [
      "Performance marketing",
      "Social media marketing",
      "SEO & local SEO",
    ],
  },
  {
    id: "automation",
    image: "/assets/automation.svg",
    titleLine1: "Lead Generation &",
    titleLine2: "Automation",
    description: "Turn enquiries into customers with simple, effective automation.",
    items: [
      "Lead generation systems",
      "WhatsApp automation",
      "CRM setup & integration",
    ],
  },
];

const PROCESS_STEPS = [
  {
    icon: "target",
    step: "01",
    title: "Understand",
    description: "Discover your goals, audience and growth opportunities.",
  },
  {
    icon: "layers",
    step: "02",
    title: "Build",
    description: "Create the right digital assets and infrastructure.",
  },
  {
    icon: "megaphone",
    step: "03",
    title: "Attract",
    description: "Bring qualified audiences through the right channels.",
  },
  {
    icon: "funnel",
    step: "04",
    title: "Convert",
    description: "Turn interest into enquiries, leads and customers.",
  },
  {
    icon: "growth",
    step: "05",
    title: "Optimize",
    description: "Measure, improve and scale what works best.",
  },
];

const PROJECTS = [
  {
    href: "#case-study",
    image: "/assets/school.svg",
    title: "School Admissions",
    description: "Digital campaigns and enquiry automation",
  },
  {
    image: "/assets/clinic.svg",
    title: "Clinic Management",
    description: "Website, lead tracking and WhatsApp flows",
  },
  {
    image: "/assets/store.svg",
    title: "D2C Storefront",
    description: "E-commerce setup and growth marketing",
  },
];

export function HomePage() {
  const railRef = useRef(null);
  const controlsRef = useRef(null);
  const workHeadingRef = useRef(null);
  const leadingProjectRef = useRef(0);
  const announceRef = useRef(false);

  const [controlsHidden, setControlsHidden] = useState(true);
  const [prevDisabled, setPrevDisabled] = useState(true);
  const [nextDisabled, setNextDisabled] = useState(true);
  const [statusText, setStatusText] = useState("");

  const visibleCount = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return 3;
    return Number(getComputedStyle(rail).getPropertyValue("--visible-cards")) || 3;
  }, []);

  const projectOffset = useCallback((index) => {
    const rail = railRef.current;
    if (!rail || !rail.children.length) return 0;
    const projects = Array.from(rail.children);
    return projects[index].offsetLeft - projects[0].offsetLeft;
  }, []);

  const updateRail = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const projects = Array.from(rail.children);
    if (!projects.length) return;

    const visible = visibleCount();
    const last = Math.max(0, projects.length - visible);
    const nearestIndex = projects.reduce(
      (nearest, _project, index) =>
        Math.abs(projectOffset(index) - rail.scrollLeft) <
        Math.abs(projectOffset(nearest) - rail.scrollLeft)
          ? index
          : nearest,
      0
    );
    const leading = Math.min(last, nearestIndex);
    leadingProjectRef.current = leading;

    setPrevDisabled(leading === 0);
    setNextDisabled(leading >= last);

    if (
      !last &&
      controlsRef.current &&
      controlsRef.current.contains(document.activeElement)
    ) {
      workHeadingRef.current?.focus({ preventScroll: true });
    }
    setControlsHidden(!last);

    if (announceRef.current) {
      setStatusText(
        `Showing project ${leading + 1}${
          visible > 1 ? ` to ${Math.min(projects.length, leading + visible)}` : ""
        } of ${projects.length}.`
      );
      announceRef.current = false;
    }
  }, [projectOffset, visibleCount]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let scrollTimer;
    const onScroll = () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(updateRail, 90);
    };

    rail.addEventListener("scroll", onScroll, { passive: true });
    const observer = new ResizeObserver(() => {
      const target = Math.min(
        leadingProjectRef.current,
        Math.max(0, rail.children.length - visibleCount())
      );
      rail.scrollLeft = projectOffset(target);
      updateRail();
    });
    observer.observe(rail);
    updateRail();

    return () => {
      clearTimeout(scrollTimer);
      rail.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [projectOffset, updateRail, visibleCount]);

  const moveRail = (disabled, direction) => {
    if (disabled) return;
    const rail = railRef.current;
    if (!rail) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    announceRef.current = true;
    const target = Math.max(
      0,
      Math.min(
        rail.children.length - visibleCount(),
        leadingProjectRef.current + direction
      )
    );
    rail.scrollTo({
      left: projectOffset(target),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  };

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <Badge className="expert">
              <Icon name="target" /> Customer Acquisition Expert
            </Badge>
            <h1 id="hero-title">
              From Code <em>to Customers.</em>
            </h1>
            <p className="hero-description">
              Web development, performance marketing and automation built to bring
              you real business growth.
            </p>
            <div className="actions">
              <Button asChild className="button button-primary">
                <a href="#contact">
                  Get a Free Consultation <Icon name="arrow" />
                </a>
              </Button>
              <Button asChild variant="outline" className="button button-outline">
                <a href="#work">Explore Our Work</a>
              </Button>
            </div>
            <ul className="hero-outcomes">
              <li>
                <Icon name="target" />
                Get More
                <br /> Enquiries
              </li>
              <li>
                <Icon name="growth" />
                Increase
                <br /> Conversions
              </li>
              <li>
                <Icon name="gear" />
                Automate
                <br /> Your Business
              </li>
            </ul>
          </div>
          <figure className="hero-art">
            <img
              src="/assets/dashboard.svg"
              alt="Illustrative laptop dashboard showing a rising growth chart and an enquiry workflow through WhatsApp, CRM and automation."
              width="820"
              height="680"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="results" aria-label="Sunkiran Dimex results">
        <svg className="ribbon" viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="ribbon-brown">
              <stop stopColor="#53260f" />
              <stop offset=".6" stopColor="#2d160f" />
              <stop offset="1" stopColor="#411d10" />
            </linearGradient>
            <linearGradient id="ribbon-gold">
              <stop stopColor="#ffd162" />
              <stop offset=".53" stopColor="#e9630b" />
              <stop offset="1" stopColor="#ffc65e" />
            </linearGradient>
          </defs>
          <path
            fill="url(#ribbon-gold)"
            d="M0 14C360-3 1010 64 1440 0V153C1065 205 444 114 0 164Z"
          />
          <path
            fill="url(#ribbon-brown)"
            d="M0 28C298-3 1020 67 1440 0V133C1068 212 377 105 0 164Z"
          />
        </svg>
        <dl className="container metrics">
          <div>
            <Icon name="layers" />
            <dt>Projects Delivered</dt>
            <dd>250+</dd>
          </div>
          <div>
            <Icon name="users" />
            <dt>Clients</dt>
            <dd>100+</dd>
          </div>
          <div>
            <Icon name="growth" />
            <dt>Average Growth</dt>
            <dd>3.5×</dd>
          </div>
          <div>
            <Icon name="diamond" />
            <dt>Client Retention</dt>
            <dd>90%</dd>
          </div>
        </dl>
      </section>

      <section className="container services" id="services" aria-labelledby="services-title">
        <h2 className="ruled" id="services-title">
          Build. Grow. Convert.
        </h2>
        <p className="lead">End-to-End Digital Solutions to Get You More Customers.</p>
        <div className="service-grid">
          {SERVICES.map((service) => (
            <Card as="article" key={service.id} className="service-card" id={service.id}>
              <img src={service.image} width="360" height="160" alt="" loading="lazy" />
              <h3>
                {service.titleLine1}
                <br /> {service.titleLine2}
              </h3>
              <p>{service.description}</p>
              <ul className="check-list">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <aside className="container" aria-label="One service partner">
        <div className="partner">
          <img src="/assets/target.svg" width="280" height="190" alt="" loading="lazy" />
          <p>
            A single partner for{" "}
            <strong>Technology, Marketing and Automation.</strong>
          </p>
          <ul className="check-list">
            <li>Strategy</li>
            <li>Implementation</li>
            <li>Growth</li>
          </ul>
        </div>
      </aside>

      <section className="container process" id="process" aria-labelledby="process-title">
        <h2 className="ruled" id="process-title">
          From Strategy to <em>Scale.</em>
        </h2>
        <ol className="timeline">
          {PROCESS_STEPS.map((item) => (
            <li key={item.step}>
              <span className="node">
                <Icon name={item.icon} />
              </span>
              <Badge variant="step" className="step-number" aria-hidden="true">
                {item.step}
              </Badge>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container" id="industries" aria-labelledby="industry-title">
        <div className="industries">
          <h2 id="industry-title">
            Industries
            <br /> We Serve
          </h2>
          <ul>
            <li>
              <Icon name="cap" />
              Education
            </li>
            <li>
              <Icon name="heart" />
              Healthcare
            </li>
            <li>
              <Icon name="building" />
              Real Estate
            </li>
            <li>
              <Icon name="cart" />
              E-commerce
            </li>
            <li>
              <Icon name="factory" />
              Manufacturing
            </li>
            <li>&amp; More</li>
          </ul>
        </div>
      </section>

      <section className="container case-study" id="case-study" aria-labelledby="case-title">
        <div className="case-panel">
          <img
            className="case-image"
            src="/assets/school.svg"
            width="720"
            height="420"
            alt="Illustration of a school campus."
            loading="lazy"
          />
          <div className="case-content">
            <p className="location">
              <Icon name="pin" /> Pune, Maharashtra
            </p>
            <h2 id="case-title">
              300+ Admissions <em>in 60 Days.</em>
            </h2>
            <p>Meta Ads, WhatsApp follow-up and CRM routing.</p>
            <details className="case-details">
              <summary className="button button-light">
                <span className="case-open-label">View Case Study</span>
                <span className="case-close-label">Close Case Study</span>{" "}
                <Icon name="arrow" />
              </summary>
              <p>
                The school used Meta Ads to reach families, followed up with enquiries
                on WhatsApp, and routed leads into a CRM so the admissions team could
                manage them in one place.
              </p>
            </details>
          </div>
          <img
            className="case-chart"
            src="/assets/marketing.svg"
            width="360"
            height="160"
            alt=""
            loading="lazy"
          />
        </div>
      </section>

      <section className="container work" id="work" aria-labelledby="work-title">
        <div className="work-heading">
          <h2 className="ruled" id="work-title" ref={workHeadingRef} tabIndex={-1}>
            Selected Client <em>Work.</em>
          </h2>
          <div className="work-controls" ref={controlsRef} hidden={controlsHidden}>
            <Button
              type="button"
              size="icon"
              className="round-button previous"
              aria-label="Previous client project"
              aria-controls="project-rail"
              aria-disabled={prevDisabled}
              onClick={() => moveRail(prevDisabled, -1)}
            >
              <Icon name="arrow" />
            </Button>
            <Button
              type="button"
              size="icon"
              className="round-button"
              aria-label="Next client project"
              aria-controls="project-rail"
              aria-disabled={nextDisabled}
              onClick={() => moveRail(nextDisabled, 1)}
            >
              <Icon name="arrow" />
            </Button>
          </div>
        </div>

        <ul className="project-rail" id="project-rail" ref={railRef}>
          {PROJECTS.map((project) => (
            <li key={project.title}>
              {project.href ? (
                <a className="project-card" href={project.href}>
                  <img
                    src={project.image}
                    width="720"
                    height="420"
                    alt=""
                    loading="lazy"
                  />
                  <div className="project-copy">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <Icon name="arrow" className="project-arrow" />
                  </div>
                </a>
              ) : (
                <Card className="project-card">
                  <img
                    src={project.image}
                    width="720"
                    height="420"
                    alt=""
                    loading="lazy"
                  />
                  <div className="project-copy">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </Card>
              )}
            </li>
          ))}
        </ul>
        <p className="visually-hidden" id="project-status" role="status">
          {statusText}
        </p>
      </section>

      <section className="container contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-panel">
          <h2 id="contact-title">
            Let’s Build Your <em>Growth System.</em>
          </h2>
          <div className="contact-actions">
            <ul>
              <li>
                <Icon name="rocket" />
                More Leads
              </li>
              <li>
                <Icon name="growth" />
                Higher Sales
              </li>
              <li>
                <Icon name="gear" />
                Business Automation
              </li>
            </ul>
            <div className="actions">
              <Button asChild variant="light" className="button button-light">
                <a href="mailto:connect@sunkirandimex.com?subject=Free%20consultation%20request">
                  <span>Get a Free Consultation</span> <Icon name="arrow" />
                </a>
              </Button>
              <Button asChild variant="onDark" className="button button-on-dark">
                <a href="https://wa.me/918668203310">
                  <Icon name="whatsapp" /> <span>Chat on WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
