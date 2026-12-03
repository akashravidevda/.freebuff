import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/Icons";

export function AboutPage() {
  return (
    <>
      <section className="about-hero" aria-labelledby="about-title">
        <div className="container about-hero-grid">
          <div className="about-intro">
            <Badge variant="eyebrow" className="about-label">
              About us
            </Badge>
            <h1 id="about-title">
              About{" "}
              <span>
                Sunkiran{" "}
                <em>
                  Dimex<span className="about-period">.</span>
                </em>
              </span>
            </h1>
            <p className="about-lead">
              Your growth partner for technology &amp; digital marketing.
            </p>
            <p className="about-rule">
              A registered marketing agency based in Pimpri-Chinchwad, Maharashtra,
              helping businesses across India grow through Facebook and Instagram
              advertising.
            </p>
            <ul className="about-tags">
              <li>
                <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11.9 10C9.5 6.2 7.8 5 6.3 5 3.9 5 2 9.6 2 14c0 3.1 1 4.8 2.8 4.8 2.2 0 3.3-2.1 7.1-8.8Zm.2.2C14.8 5.7 16 5 17.6 5 20.1 5 22 9.6 22 14c0 3.1-1 4.8-2.8 4.8-2.2 0-3.5-2.3-7.1-8.6Z" />
                </svg>
                Meta Ads
              </li>
              <li>
                <Icon name="pin" />
                Pimpri-Chinchwad
              </li>
              <li>
                <Icon name="layers" />
                Across India
              </li>
            </ul>
          </div>

          <figure className="about-image about-dashboard">
            <img
              src="/assets/about-dashboard.webp"
              width="960"
              height="717"
              alt="Laptop displaying an example Meta Ads campaign chart."
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>Illustrative dashboard</figcaption>
          </figure>
        </div>
      </section>

      <section className="container about-team" id="who-we-are" aria-labelledby="team-title">
        <div className="about-image about-team-photo">
          <img
            src="/assets/about-team.webp"
            width="850"
            height="850"
            alt="Colleagues stacking hands around a meeting table."
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-copy">
          <Badge variant="eyebrow" className="about-label">
            Who we are
          </Badge>
          <h2 id="team-title">
            We’re a team that builds{" "}
            <em>
              growth<span className="about-period">.</span>
            </em>
          </h2>
          <p className="about-rule">
            We believe in ethical advertising, transparent results and long-term
            partnerships. We work closely with our clients to plan, run and improve
            campaigns that support their business goals.
          </p>
        </div>
      </section>

      <section className="container about-founder" id="founder" aria-labelledby="founder-title">
        <div className="about-image about-founder-photo">
          <img
            src="/assets/kiran-hajare.webp"
            width="799"
            height="800"
            alt="Kiran Hajare, founder and CEO of Sunkiran Dimex."
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-copy">
          <Badge variant="eyebrow" className="about-label">
            Our founder
          </Badge>
          <h2 id="founder-title">
            The vision behind Sunkiran{" "}
            <em>
              Dimex<span className="about-period">.</span>
            </em>
          </h2>
          <p className="founder-name">Kiran Hajare</p>
          <p className="founder-role">
            <strong>Founder &amp; CEO</strong>
            <span>Meta Ads &amp; Customer Acquisition Expert</span>
          </p>
          <p className="about-rule">
            Kiran has over six years of hands-on experience in Meta Ads and customer
            acquisition. He has managed 1,000+ ad campaigns across more than 100
            business niches, helping businesses across India grow through advertising.
          </p>
          <dl className="founder-metrics">
            <div>
              <dt>of experience</dt>
              <dd>6 years</dd>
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

      <section className="container about-services" id="meta-ads" aria-labelledby="about-services-title">
        <Badge variant="eyebrow" className="about-label">
          What we do
        </Badge>
        <h2 id="about-services-title">
          Complete Meta Ads management under{" "}
          <em>
            one roof<span className="about-period">.</span>
          </em>
        </h2>
        <div className="about-service-grid about-rule">
          <Card className="about-service">
            <span className="about-icon">
              <Icon name="megaphone" />
            </span>
            <div>
              <h3>Meta Ads Management</h3>
              <p>Campaign setup and ongoing optimization for Facebook and Instagram.</p>
            </div>
          </Card>
          <Card className="about-service">
            <span className="about-icon">
              <Icon name="users" />
            </span>
            <div>
              <h3>Audience Targeting</h3>
              <p>Reach the people most likely to engage with your business.</p>
            </div>
          </Card>
        </div>
      </section>

      <section className="container about-commitment" aria-labelledby="commitment-title">
        <div className="about-copy">
          <Badge variant="eyebrowDark" className="about-label">
            Our commitment
          </Badge>
          <h2 id="commitment-title">
            Transparent. Secure.{" "}
            <em>
              Compliant<span className="about-period">.</span>
            </em>
          </h2>
          <p className="about-rule">
            We protect your data, follow Meta’s advertising policies and explain how we
            measure results. We use those findings to improve your campaigns over time.
          </p>
        </div>
        <ul className="about-commitment-list">
          <li>
            <Icon name="check" />
            Meta Policy Compliant
          </li>
          <li>
            <Icon name="check" />
            Data Security
          </li>
          <li>
            <Icon name="check" />
            Ethical Advertising
          </li>
          <li>
            <Icon name="check" />
            Results Focused
          </li>
        </ul>
      </section>

      <section className="container contact about-contact" id="contact" aria-labelledby="about-contact-title">
        <div className="contact-panel">
          <h2 id="about-contact-title">
            Ready to <em>grow</em> your business?
          </h2>
          <div className="contact-actions">
            <Button asChild variant="light" className="button button-light">
              <a href="mailto:connect@sunkirandimex.com?subject=Free%20consultation%20request">
                <span>Get a consultation</span>
                <Icon name="arrow" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
