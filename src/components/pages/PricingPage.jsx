import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretLeft,
  faCheck,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { Reveal, RevealStagger, RevealItem } from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";
import { OwlIcon } from "../ui";
import plans, { getPlanPrice } from "../../data/plans";

const faqs = [
  {
    q: "Is there really a free plan?",
    a: "Yes. Free is free forever: up to 3 projects, task and project management, CLI mode and community support. No credit card required.",
  },
  {
    q: "When can I pay for Pro or Premium?",
    a: "OWL is currently in closed beta. Paid plans open up after the public release - join the beta now and we'll notify you by email.",
  },
  {
    q: "What do early adopters get?",
    a: "Everyone on the early access list gets 20% off the first year of any paid plan once billing opens.",
  },
  {
    q: "Can I switch or cancel later?",
    a: "Yes. You can change plans or cancel at any time - the change applies to the next billing cycle, and your data always stays yours.",
  },
  {
    q: "Do you offer refunds?",
    a: "If a paid plan is not for you, write to us within 14 days of the charge and we'll refund it - no questions asked.",
  },
  {
    q: "Is there a team or education discount?",
    a: "Yes. Teams of 5+ and students get special pricing - reach out on Telegram and we'll sort something out.",
  },
];

const BILLING = {
  monthly: { label: "Monthly", period: "month" },
  yearly: { label: "Yearly", period: "year" },
};

const PricingPage = () => {
  const [billing, setBilling] = useState("monthly");

  return (
    <div className="pricing-page" id="main-content">
      <div className="pricing-page__inner">
        <nav className="pricing-page__nav" aria-label="Pricing navigation">
          <Link to="/" className="header-logo">
            <OwlIcon />
            OWL
          </Link>
          <Link to="/" className="pricing-page__back">
            <FontAwesomeIcon icon={faCaretLeft} /> Back
          </Link>
        </nav>

        <Reveal>
          <header className="pricing-page__hero">
            <h1 className="handwrite_h2 pricing-page__title">
              Pick the plan that fits.
            </h1>
            <p className="section-desc">
              Start free, scale when your projects do. Yearly billing saves
              20%.
            </p>
          </header>
        </Reveal>

        <div
          className="billing-toggle"
          role="group"
          aria-label="Billing period"
        >
          {Object.entries(BILLING).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              className={`billing-toggle__btn${billing === key ? " active" : ""}`}
              aria-pressed={billing === key}
              onClick={() => setBilling(key)}
            >
              {label}
              {key === "yearly" && (
                <span className="billing-toggle__badge">−20%</span>
              )}
            </button>
          ))}
        </div>

        <RevealStagger className="pricing-grid" staggerDelay={0.08}>
          {plans.map((plan) => {
            const price = getPlanPrice(plan, billing);
            const perMonth = billing === "yearly" && plan.price > 0
              ? (price / 12).toFixed(2)
              : null;
            return (
              <RevealItem key={plan.name} variant="fadeUp">
                <TiltCard
                  className={`pricing-card${plan.featured ? " featured" : ""}`}
                >
                  <h3>{plan.name}</h3>
                  <div className="pricing-amount">
                    <span className="pricing-currency">$</span>
                    <span className="pricing-value">{price}</span>
                    <span className="pricing-period">
                      / {plan.price ? BILLING[billing].period : plan.period}
                    </span>
                  </div>
                  {perMonth && (
                    <p className="pricing-permo">
                      ≈ ${perMonth}/mo billed yearly
                    </p>
                  )}
                  <p className="pricing-desc">{plan.about}</p>
                  <ul className="pricing-features">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <FontAwesomeIcon icon={faCheck} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/download"
                    className={`btn${plan.featured ? " btn--primary" : " btn--secondary"}`}
                  >
                    {plan.cta}
                  </Link>
                </TiltCard>
              </RevealItem>
            );
          })}
        </RevealStagger>

        <p className="pricing-note">
          OWL is currently in closed beta - pricing plans will become
          available after the release.
        </p>

        <section className="pricing-faq" aria-labelledby="faq-title">
          <Reveal>
            <h2 className="handwrite_h2" id="faq-title">
              Questions?
            </h2>
          </Reveal>
          <div className="faq-list">
            {faqs.map(({ q, a }) => (
              <details className="faq-item" key={q}>
                <summary className="faq-question">
                  <span>{q}</span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="faq-chevron"
                    aria-hidden="true"
                  />
                </summary>
                <p className="faq-answer">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <Reveal>
          <div className="pricing-page__cta">
            <h2 className="handwrite_h2">Ready to try OWL?</h2>
            <div className="pricing-page__cta-actions">
              <Link to="/download" className="btn btn--primary">
                Download OWL
              </Link>
              <Link to="/" className="btn btn--secondary">
                Join the beta
              </Link>
            </div>
          </div>
        </Reveal>

        <footer className="pricing-page__footer">
          <span>© 2026-2027 Nighty3098</span>
          <div className="footer-links">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy</Link>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PricingPage;
