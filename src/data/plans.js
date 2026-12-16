const plans = [
  {
    name: "Free",
    price: 0,
    period: "month",
    about:
      "Free forever. Basic access to the app's core features with limits on usage and data volume",
    cta: "Start Free",
    featured: false,
    features: [
      "Up to 3 projects",
      "Task & project management",
      "CLI mode",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: 5.9,
    period: "month",
    about:
      "Enhanced features for professional users, including prioritized support and increased limits",
    cta: "Go Pro",
    featured: true,
    features: [
      "Unlimited projects",
      "Real-time collaboration",
      "Cross-device sync",
    ],
  },
  {
    name: "Premium",
    price: 8.9,
    period: "month",
    about:
      "Full access to all app features, including exclusive content and personalized settings",
    cta: "Go Premium",
    featured: false,
    features: [
      "Everything in Pro",
      "Admin controls & roles",
      "Custom integrations",
      "Priority support",
    ],
  },
];

// Yearly billing is 20% off twelve monthly payments.
export const YEARLY_DISCOUNT = 0.2;

export const getPlanPrice = (plan, billing = "monthly") => {
  if (!plan.price || billing !== "yearly") return plan.price;
  const total = plan.price * 12 * (1 - YEARLY_DISCOUNT);
  return Math.round(total * 100) / 100;
};

export default plans;
