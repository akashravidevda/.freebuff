import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icon } from "@/components/Icons";
import {
  getNextWorkshopSchedule,
  timestampWithTimezone,
} from "@/lib/workshopSchedule";

const LESSONS = [
  {
    icon: "target",
    title: "The acquisition system",
    description:
      "The three-step structure that brings in customer enquiries consistently.",
  },
  {
    icon: "laptop",
    title: "Campaigns that bring buyers",
    description: "Set up a Meta Ads campaign for people ready to buy.",
  },
  {
    icon: "picture",
    title: "Offer and creative pairing",
    description:
      "Pair a clear offer with ad creative that helps keep your cost per lead down.",
  },
  {
    icon: "users",
    title: "Follow-up that converts",
    description:
      "Follow up with enquiries and give interested customers a clear next step.",
  },
  {
    icon: "growth",
    title: "Reading your numbers",
    description:
      "Focus on the metrics that tell you whether a campaign is working.",
  },
  {
    icon: "chat",
    title: "Live Q&A",
    description:
      "Bring your business questions and campaign numbers for Kiran to review on the call.",
  },
];

const displayDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

function formatCountdownUnits(remainingSeconds) {
  return [
    Math.floor(remainingSeconds / 86400),
    Math.floor(remainingSeconds / 3600) % 24,
    Math.floor(remainingSeconds / 60) % 60,
    remainingSeconds % 60,
  ].map((val) => String(val).padStart(2, "0"));
}

export function WorkshopPage({
  registrationCloses = "",
  sessionStart = "",
}) {
  const fullNameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const businessRef = useRef(null);

  const explicitClosesAt = timestampWithTimezone(registrationCloses);
  const explicitStartsAt = timestampWithTimezone(sessionStart);
  const hasExplicitSchedule =
    Number.isFinite(explicitClosesAt) || Number.isFinite(explicitStartsAt);

  const resolveSchedule = () => {
    if (hasExplicitSchedule) {
      return {
        registrationClosesMs: explicitClosesAt,
        sessionStartMs: explicitStartsAt,
      };
    }
    return getNextWorkshopSchedule(Date.now());
  };

  const [schedule, setSchedule] = useState(resolveSchedule);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [mailtoHref, setMailtoHref] = useState("");

  useEffect(() => {
    const tick = () => {
      const current = Date.now();
      setNowMs(current);
      if (!hasExplicitSchedule) {
        setSchedule((prev) =>
          current >= prev.registrationClosesMs
            ? getNextWorkshopSchedule(current)
            : prev
        );
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [hasExplicitSchedule]);

  const closesAt = schedule.registrationClosesMs;
  const startsAt = schedule.sessionStartMs;
  const remaining = Number.isFinite(closesAt)
    ? Math.max(0, Math.ceil((closesAt - nowMs) / 1000))
    : 0;
  const isClosed = Number.isFinite(closesAt) && remaining === 0;

  const countdownState = {
    title: isClosed ? "Registration closed" : "Registration closes in",
    status: !Number.isFinite(closesAt)
      ? "Preview"
      : isClosed
      ? "Contact us for the next session."
      : `Closes ${displayDate.format(closesAt)} IST`,
    units: Number.isFinite(closesAt)
      ? formatCountdownUnits(remaining)
      : ["04", "02", "36", "58"],
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    for (const ref of [fullNameRef, businessRef]) {
      const field = ref.current;
      if (field && !field.value.trim()) {
        field.setCustomValidity("Please fill in this field.");
        field.reportValidity();
        return;
      }
    }

    const phone = phoneRef.current;
    if (phone) {
      const digits = phone.value.replace(/\D/g, "");
      if (
        !/^\+?[0-9() .-]+$/.test(phone.value.trim()) ||
        digits.length < 7 ||
        digits.length > 15
      ) {
        phone.setCustomValidity(
          "Enter a valid WhatsApp number, including your country code."
        );
        phone.reportValidity();
        return;
      }
    }

    const subject = "Grow My Customers workshop seat request";
    const message = [
      "Hello Sunkiran Dimex,",
      "",
      "I'd like to request a seat for the next Grow My Customers workshop.",
      "",
      `Full name: ${fullNameRef.current?.value.trim() || ""}`,
      `WhatsApp number: ${phoneRef.current?.value.trim() || ""}`,
      `Email address: ${emailRef.current?.value.trim() || ""}`,
      `Business: ${businessRef.current?.value.trim() || ""}`,
    ].join("\r\n");

    const href = `mailto:connect@sunkirandimex.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
    setMailtoHref(href);

    const draft = document.createElement("a");
    draft.href = href;
    draft.click();
  };

  const clearValidity = (event) => {
    event.target.setCustomValidity("");
  };

  return (
    <>
      <section className="workshop-hero" aria-labelledby="workshop-title">
        <div className="container workshop-hero-grid">
          <div className="workshop-intro">
            <Badge variant="eyebrow" className="workshop-label">
              Live online workshop
            </Badge>
            <h1 id="workshop-title">
              Grow My{" "}
              <em>
                Customers<span>.</span>
              </em>
            </h1>
            <p className="workshop-lead">
              Build a predictable customer acquisition system with Meta Ads in a
              90-minute live workshop with Kiran Hajare.
            </p>
            <dl className="workshop-meta">
              <div>
                <Icon name="calendar" />
                <dt>Next session</dt>
                <dd id="workshop-session">
                  {Number.isFinite(startsAt)
                    ? `${displayDate.format(startsAt)} IST`
                    : "To be announced"}
                </dd>
              </div>
              <div>
                <Icon name="video" />
                <dt>Format</dt>
                <dd>Live on Zoom · 90 min</dd>
              </div>
            </dl>
            <div className="workshop-hero-actions">
              <Button asChild className="button button-primary">
                <a href="#register">
                  Reserve My Seat <Icon name="arrow" />
                </a>
              </Button>
              <span>Free to attend</span>
            </div>
          </div>

          <div className="workshop-feature">
            <figure className="workshop-image workshop-dashboard">
              <img
                src="/assets/workshop-dashboard.webp"
                width="1100"
                height="821"
                alt="An example Meta Ads campaign dashboard displayed on a laptop."
                fetchPriority="high"
                decoding="async"
              />
              <figcaption>Example campaign dashboard</figcaption>
            </figure>
            <a className="workshop-host-link" href="#host">
              Hosted by Kiran Hajare <span>·</span> Live Q&amp;A
            </a>
          </div>
        </div>
      </section>

      <section
        className="container workshop-countdown"
        aria-labelledby="countdown-title"
        data-registration-closes={registrationCloses}
        data-session-start={sessionStart}
      >
        <div className="countdown-intro">
          <Icon name="clock" />
          <div>
            <h2 id="countdown-title">{countdownState.title}</h2>
            <p id="countdown-state" role="status">
              {countdownState.status}
            </p>
          </div>
        </div>
        <div
          className="countdown-units"
          role="timer"
          aria-live="off"
          aria-describedby="countdown-state"
        >
          <dl className="countdown-pair">
            <div>
              <dt>Days</dt>
              <dd data-unit="days">{countdownState.units[0]}</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd data-unit="hours">{countdownState.units[1]}</dd>
            </div>
          </dl>
          <dl className="countdown-pair">
            <div>
              <dt>Minutes</dt>
              <dd data-unit="minutes">{countdownState.units[2]}</dd>
            </div>
            <div>
              <dt>Seconds</dt>
              <dd data-unit="seconds">{countdownState.units[3]}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        className="container workshop-curriculum"
        id="curriculum"
        aria-labelledby="curriculum-title"
      >
        <h2 id="curriculum-title">
          A practical system,
          <br />{" "}
          <em>
            not just another ads session<span>.</span>
          </em>
        </h2>
        <ol className="workshop-lessons">
          {LESSONS.map((lesson) => (
            <li key={lesson.title}>
              <Icon name={lesson.icon} />
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container workshop-audience" aria-labelledby="audience-title">
        <h2 id="audience-title">
          Built for businesses that want{" "}
          <em>
            customers<span>.</span>
          </em>
        </h2>
        <ul>
          <li>
            <Icon name="store" />
            Business owners
          </li>
          <li>
            <Icon name="cap" />
            Coaches &amp; consultants
          </li>
          <li>
            <Icon name="bag" />
            D2C &amp; retail
          </li>
          <li>
            <Icon name="layers" />
            Agency owners
          </li>
        </ul>
      </section>

      <section className="container workshop-host" id="host" aria-labelledby="host-title">
        <div className="workshop-image workshop-host-portrait">
          <img
            src="/assets/kiran-hajare.webp"
            width="799"
            height="800"
            alt="Kiran Hajare, your workshop host."
            loading="lazy"
            decoding="async"
          />
        </div>
        <div>
          <Badge variant="eyebrow" className="workshop-label">
            Meet your host
          </Badge>
          <h2 id="host-title">Kiran Hajare</h2>
          <p className="host-role">Meta Ads &amp; Customer Acquisition Expert</p>
          <p className="host-description">
            Kiran has over six years of experience managing Meta Ads campaigns across
            more than 100 business niches. In this workshop he’ll walk you through
            the customer acquisition process he uses with clients.
          </p>
          <dl className="host-metrics">
            <div>
              <dt>of experience</dt>
              <dd>6+ years</dd>
            </div>
            <div>
              <dt>campaigns</dt>
              <dd>1,000+</dd>
            </div>
            <div>
              <dt>niches</dt>
              <dd>100+</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container workshop-register" id="register" aria-labelledby="register-title">
        <div className="register-intro">
          <h2 id="register-title">
            Join the next{" "}
            <em>
              live workshop<span>.</span>
            </em>
          </h2>
          <ul>
            <li>
              <Icon name="video" />
              <span>90-minute live masterclass &amp; Q&amp;A</span>
            </li>
            <li>
              <Icon name="file" />
              <span>Workshop blueprint &amp; SOPs</span>
            </li>
            <li>
              <Icon name="whatsapp" />
              <span>WhatsApp and calendar invites</span>
            </li>
          </ul>
        </div>

        <Card as="form" className="workshop-form" id="workshop-registration-form" aria-labelledby="form-title" onSubmit={handleSubmit}>
          <h3 id="form-title">Reserve Your Seat</h3>
          <p>Free to attend. No credit card required.</p>
          <div className="registration-fields">
            <Label>
              Full Name <span aria-hidden="true">*</span>
              <Input
                ref={fullNameRef}
                name="full-name"
                autoComplete="name"
                required
                maxLength={100}
                placeholder="Enter your full name"
                onInput={clearValidity}
              />
            </Label>
            <Label>
              WhatsApp Number <span aria-hidden="true">*</span>
              <Input
                ref={phoneRef}
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={24}
                placeholder="+91 98765 43210"
                onInput={clearValidity}
              />
            </Label>
            <Label>
              Email Address <span aria-hidden="true">*</span>
              <Input
                ref={emailRef}
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                placeholder="Enter your email"
                onInput={clearValidity}
              />
            </Label>
            <Label>
              Business / What You Sell <span aria-hidden="true">*</span>
              <Input
                ref={businessRef}
                name="business"
                required
                maxLength={250}
                placeholder="e.g. D2C fashion / B2B services"
                onInput={clearValidity}
              />
            </Label>
          </div>
          <Button className="button button-primary" type="submit">
            Reserve My Seat (100% Free) <Icon name="arrow" />
          </Button>
          <p className="registration-note" id="registration-note" role="status">
            {mailtoHref ? (
              <>
                Send the draft from your email app to request a seat.{" "}
                <a href={mailtoHref}>Open the email draft again</a>.
              </>
            ) : (
              "This opens an email draft. Send it to request a seat."
            )}
          </p>
          <p className="registration-legal">
            <a href="https://sunkirandimex.com/terms.html">Terms</a> and{" "}
            <a href="https://sunkirandimex.com/privacy-policy.html">Privacy Policy</a>
          </p>
        </Card>
      </section>

      <section className="container contact workshop-close" aria-labelledby="workshop-close-title">
        <div className="contact-panel">
          <h2 id="workshop-close-title">
            Ready to <em>grow</em> your customers?
          </h2>
          <div className="contact-actions">
            <Button asChild variant="light" className="button button-light">
              <a href="#register">
                <span>Reserve My Seat</span>
                <Icon name="arrow" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
