"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useConfig } from "@/hooks/use-config"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Get started with a single site",
    features: [
      "1 website",
      "100 conversations/month",
      "1 content collection",
      "Community support",
      "LLMExpert branding",
    ],
    cta: "Get Early Access",
    featured: false,
  },
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "For growing sites with real traffic",
    features: [
      "Up to 3 websites",
      "1,000 conversations/month",
      "3 content collections",
      "Email support",
      "Basic analytics",
    ],
    cta: "Get Early Access",
    featured: false,
  },
  {
    name: "Pro",
    price: "$79",
    period: "/month",
    description: "For teams that need full control",
    features: [
      "Up to 10 websites",
      "Unlimited conversations",
      "Unlimited content collections",
      "Custom widget branding",
      "Visitor analytics",
      "Priority support",
      "API access",
    ],
    cta: "Get Early Access",
    featured: true,
  },
  {
    name: "Business",
    price: "$199",
    period: "/month",
    description: "Custom plans for large teams",
    features: [
      "Unlimited websites",
      "Unlimited conversations",
      "Dedicated infrastructure",
      "Custom integrations",
      "SLA guarantee",
      "Dedicated support",
      "SSO and team management",
    ],
    cta: "Contact Sales",
    featured: false,
  },
]

export function Pricing() {
  const shouldReduceMotion = useReducedMotion()
  const { config } = useConfig()

  const handleCTA = (planName: string) => {
    if (planName === "Business") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    } else if (config?.signupUrl) {
      window.location.href = config.signupUrl
    }
  }

  return (
    <section id="pricing" className="relative py-16 sm:py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
            <span className="text-gradient-blue">Simple</span> pricing
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">No hidden fees. Cancel anytime.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-6 sm:p-8 rounded-2xl border ${
                plan.featured ? "bg-card border-primary/50" : "bg-card/50 border-border"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-4 sm:mb-6">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl sm:text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground text-xs sm:text-sm">{plan.period}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 sm:gap-3">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? "default" : "outline"}
                size="lg"
                rounded="full"
                className="w-full gap-2"
                onClick={() => handleCTA(plan.name)}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
