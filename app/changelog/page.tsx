import type { Metadata } from "next"
import Link from "next/link"
import { Brain } from "lucide-react"

export const metadata: Metadata = {
  title: "Changelog - llmexpert.io",
  description: "What's new in llmexpert.io - version history and updates",
}

const releases = [
  {
    version: "v1.0",
    date: "February 2026",
    label: "Initial Release",
    items: [
      "AI-powered chat widget that answers visitor questions from your own content",
      "Custom branding and styling — match the widget to your site's look and feel",
      "Content collection management — upload documents, URLs, and FAQs",
      "Visitor conversation analytics — see what your visitors are asking",
      "Four pricing tiers: Free, Starter, Pro, and Business",
      "Email support for paid plan customers",
      "API access for Pro and Business plan subscribers",
    ],
  },
]

export default function ChangelogPage() {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Changelog</h1>
        <p className="text-muted-foreground leading-relaxed mb-12">
          A running log of what's new, improved, and fixed in llmexpert.io.
        </p>

        {/* Timeline */}
        <div className="space-y-12">
          {releases.map((release) => (
            <div key={release.version} className="border-l-2 border-primary pl-6">
              <div className="flex items-baseline gap-3 mb-2">
                <h2 className="text-xl font-semibold text-foreground">{release.version}</h2>
                <span className="text-sm text-muted-foreground">&mdash; {release.date}</span>
              </div>
              <p className="text-xs font-medium tracking-wider uppercase text-primary mb-4">
                {release.label}
              </p>
              <ul className="space-y-2">
                {release.items.map((item) => (
                  <li key={item} className="flex gap-2 text-muted-foreground">
                    <span className="text-primary mt-1.5 flex-shrink-0">&#8226;</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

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
