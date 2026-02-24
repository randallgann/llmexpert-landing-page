import type { Metadata } from "next"
import Link from "next/link"
import { Brain } from "lucide-react"

export const metadata: Metadata = {
  title: "Privacy Policy - llmexpert.io",
  description: "Privacy Policy for llmexpert.io",
}

export default function PrivacyPage() {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Effective date: February 2026</p>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Introduction</h2>
          <p className="text-muted-foreground leading-relaxed">
            llmexpert.io ("we", "us", or "our") operates the llmexpert.io website and AI chat widget
            service. This Privacy Policy explains how we collect, use, and protect your personal
            information when you visit our site or use our service. By using llmexpert.io, you agree
            to the collection and use of information in accordance with this policy.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Information We Collect</h2>
          <p className="text-muted-foreground leading-relaxed">
            We collect information you provide directly to us, such as when you create an account,
            fill out a contact form, or subscribe to a plan. This may include your name, email
            address, and payment information.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-3">
            We also automatically collect certain usage data when you visit our website, including
            your IP address, browser type, pages visited, and time spent on those pages. We use
            cookies and similar tracking technologies to enhance your experience and analyze traffic
            patterns.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>Provide, maintain, and improve our services</li>
            <li>Process transactions and send related information</li>
            <li>Send you technical notices, updates, and support messages</li>
            <li>Respond to your comments and questions</li>
            <li>Analyze usage patterns to improve our product and user experience</li>
            <li>Send marketing communications (you may opt out at any time)</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Data Sharing</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do not sell, trade, or rent your personal information to third parties. We may share
            your information with trusted service providers who assist us in operating our website
            and delivering our services, provided those parties agree to keep this information
            confidential. We may also disclose your information when required by law or to protect
            our rights.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Data Security</h2>
          <p className="text-muted-foreground leading-relaxed">
            We implement reasonable technical and organizational measures to protect your personal
            information against unauthorized access, alteration, disclosure, or destruction. However,
            no method of transmission over the internet or electronic storage is 100% secure.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Your Rights</h2>
          <p className="text-muted-foreground leading-relaxed">
            You have the right to access, correct, or delete your personal information at any time.
            You may also opt out of marketing communications by clicking the unsubscribe link in any
            email we send. To exercise these rights, please contact us at the address below.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about this Privacy Policy, please contact us at{" "}
            <a href="mailto:privacy@llmexpert.io" className="text-primary hover:underline">
              privacy@llmexpert.io
            </a>
            .
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Changes to This Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify you of any changes
            by posting the new policy on this page with an updated effective date. Your continued use
            of our service after changes are posted constitutes your acceptance of the revised policy.
          </p>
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
