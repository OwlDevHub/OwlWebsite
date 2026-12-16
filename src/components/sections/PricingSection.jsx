import { useRef, useState, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { Reveal, RevealStagger, RevealItem } from "../ui/Reveal";
import TiltCard from "../ui/TiltCard";
import plans from "../../data/plans";

const PricingSection = () => {
  const [activeDot, setActiveDot] = useState(0);
  const wrapRef = useRef(null);
  const tickingRef = useRef(false);

  // rAF-throttled: the scroll event fires much faster than we can render.
  const onScroll = useCallback(() => {
    if (tickingRef.current) return;
    tickingRef.current = true;
    requestAnimationFrame(() => {
      tickingRef.current = false;
      const el = wrapRef.current;
      if (!el) return;
      const idx = Math.round(el.scrollLeft / el.clientWidth);
      setActiveDot(Math.min(idx, plans.length - 1));
    });
  }, []);

  return (
    <div className="section" id="pricing">
      <div className="section-inner">
        <Reveal>
          <div className="section-header">
            <h2 className="handwrite_h2">
              Start free. Scale when you're ready.
            </h2>
            <p className="section-desc">
              No hidden fees. Upgrade when you need more.
            </p>
          </div>
        </Reveal>
        <div ref={wrapRef} className="pricing-scroll-wrap" onScroll={onScroll}>
          <RevealStagger className="pricing-grid" staggerDelay={0.08}>
            {plans.map((plan) => (
              <RevealItem key={plan.name} variant="fadeUp">
                <TiltCard
                  className={`pricing-card${plan.featured ? " featured" : ""}`}
                >
                  <h3>{plan.name}</h3>
                  <div className="pricing-amount">
                    <span className="pricing-currency">$</span>
                    <span className="pricing-value">{plan.price}</span>
                    <span className="pricing-period">
                      / {plan.period}
                    </span>
                  </div>
                  <p className="pricing-desc">{plan.about}</p>
                  <ul className="pricing-features">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <FontAwesomeIcon icon={faCheck} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#download_app"
                    className={`btn${plan.featured ? " btn--primary" : " btn--secondary"}`}
                  >
                    {plan.cta}
                  </a>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
        <p className="pricing-note">
          OWL is currently in closed beta - pricing plans will become available
          after the release.
        </p>
        <div className="pricing-more">
          <Link to="/pricing" className="feature-split__link">
            Compare all plans <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="pricing-dots">
          {plans.map((_, i) => (
            <span
              key={i}
              className={`pricing-dot${i === activeDot ? " active" : ""}`}
              onClick={() => {
                const el = wrapRef.current;
                if (el) {
                  el.scrollTo({
                    left: i * el.clientWidth,
                    behavior: "smooth",
                  });
                }
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingSection;
