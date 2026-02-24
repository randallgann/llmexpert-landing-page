import type { Metadata } from "next"
import Link from "next/link"
import { Brain } from "lucide-react"

export const metadata: Metadata = {
  title: "Documentation - llmexpert.io",
  description: "Get started with llmexpert.io - AI chat widget documentation",
}

const quickSetupSteps = [
  {
    step: 1,
    title: "Create your account",
    description: "Sign up at llmexpert.io and choose a plan that fits your needs.",
  },
  {
    step: 2,
    title: "Add your content",
    description:
      "Upload documents, paste URLs, or add FAQs to build your content collection. The AI learns from everything you provide.",
  },
  {
    step: 3,
    title: "Customize the widget",
    description:
      "Set your brand colors, logo, and welcome message so the chat bubble matches your site.",
  },
  {
    step: 4,
    title: "Copy the embed code",
    description:
      "Grab the one-line JavaScript snippet from your dashboard.",
  },
  {
    step: 5,
    title: "Paste into your site",
    description:
      "Add the snippet before the closing </body> tag on any page where you want the chat bubble to appear.",
  },
]

const features = [
  {
    title: "AI-powered answers",
    description:
      "Visitors get accurate, instant answers sourced directly from your content — no hallucinations from random internet data.",
  },
  {
    title: "Custom branding",
    description:
      "Match the widget to your brand with custom colors, logo, and messaging. It looks like it belongs on your site.",
  },
  {
    title: "Visitor analytics",
    description:
      "See what questions visitors are asking and how well the widget is performing with built-in conversation analytics.",
  },
  {
    title: "Multiple content collections",
    description:
      "Organize your content into separate collections — useful for multi-product companies or different audiences.",
  },
  {
    title: "API access",
    description:
      "Pro and Business plan users get API access to integrate the chat functionality into custom workflows and applications.",
  },
]

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Minimal header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <Brain className="w-5 h-5 text-primary" />
            <span className="font-bold text-foreground" style={{ letterSpacing: "-0.02em" }}>
              llmexpert.io
            </span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Documentation</h1>
        <p className="text-muted-foreground leading-relaxed mb-12">
          Everything you need to get your AI chat widget live on your website.
        </p>

        {/* Getting Started */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4">Getting Started</h2>
          <p className="text-muted-foreground leading-relaxed">
            llmexpert.io lets you add an AI-powered chat bubble to any website in minutes. The
            widget answers visitor questions using your own content — so every answer is accurate and
            relevant to your product. You provide the content, we handle the AI infrastructure, and
            your visitors get instant answers without digging through docs or waiting for support.
            No AI expertise required.
          </p>
        </section>

        {/* Quick Setup */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-6">Quick Setup</h2>
          <div className="space-y-4">
            {quickSetupSteps.map((item) => (
              <div
                key={item.step}
                className="flex gap-4 p-4 rounded-lg border border-border bg-card"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features Overview */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-6">Features Overview</h2>
          <div className="space-y-6">
            {features.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-sm font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Plans */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4">Plans</h2>
          <p className="text-muted-foreground leading-relaxed">
            llmexpert.io offers four tiers: <strong className="text-foreground">Free</strong>,{" "}
            <strong className="text-foreground">Starter</strong>,{" "}
            <strong className="text-foreground">Pro</strong>, and{" "}
            <strong className="text-foreground">Business</strong>. The Free plan lets you explore
            the product with limited monthly conversations. Paid plans unlock higher conversation
            limits, multiple content collections, custom branding, and API access.{" "}
            <Link href="/#pricing" className="text-primary hover:underline">
              See full pricing details &rarr;
            </Link>
          </p>
        </section>

        {/* Support */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4">Support</h2>
          <p className="text-muted-foreground leading-relaxed">
            Need help? Reach out via our{" "}
            <Link href="/#contact" className="text-primary hover:underline">
              contact form
            </Link>{" "}
            or email us directly at{" "}
            <a href="mailto:support@llmexpert.io" className="text-primary hover:underline">
              support@llmexpert.io
            </a>
            . Paid plan customers receive priority email support.
          </p>
        </section>

        <div className="mt-12 pt-8 border-t border-border">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; Back to home
          </Link>
        </div>
      </main>
    </div>
  )
}
