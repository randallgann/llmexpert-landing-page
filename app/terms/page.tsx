import type { Metadata } from "next"
import Link from "next/link"
import { Brain } from "lucide-react"

export const metadata: Metadata = {
  title: "Terms of Service - llmexpert.io",
  description: "Terms of Service for llmexpert.io",
}

export default function TermsPage() {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mb-8">Effective date: February 2026</p>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Acceptance of Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing or using llmexpert.io ("the Service"), you agree to be bound by these Terms
            of Service ("Terms"). If you do not agree to these Terms, please do not use the Service.
            These Terms apply to all users, including visitors, customers, and contributors.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Description of Service</h2>
          <p className="text-muted-foreground leading-relaxed">
            llmexpert.io provides an AI-powered chat widget that website owners can embed on their
            sites. The widget answers visitor questions using content you provide, such as
            documentation, FAQs, and product pages. We provide tools to manage content collections,
            customize the widget appearance, and review conversation analytics.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">User Accounts</h2>
          <p className="text-muted-foreground leading-relaxed">
            To access certain features of the Service, you must create an account. You are
            responsible for maintaining the confidentiality of your account credentials and for all
            activities that occur under your account. You agree to notify us immediately of any
            unauthorized use of your account. We reserve the right to terminate accounts at our
            discretion.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Acceptable Use</h2>
          <p className="text-muted-foreground leading-relaxed mb-3">
            You agree not to use the Service for any purpose that is unlawful or prohibited by these
            Terms. Specifically, you agree not to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>Use the Service to generate or distribute illegal, harmful, or offensive content</li>
            <li>Attempt to gain unauthorized access to any part of the Service or its infrastructure</li>
            <li>Engage in any activity that interferes with or disrupts the Service</li>
            <li>Use automated scripts to access the Service without our prior written consent</li>
            <li>Violate any applicable laws or regulations</li>
          </ul>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Intellectual Property</h2>
          <p className="text-muted-foreground leading-relaxed">
            The Service and its original content, features, and functionality are and will remain the
            exclusive property of llmexpert.io. You retain ownership of all content you upload or
            provide to the Service ("Your Content"). By uploading content, you grant us a limited
            license to use it solely for the purpose of providing the Service to you.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Payment Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            Paid plans are billed on a monthly or annual subscription basis. All fees are
            non-refundable except as required by law. You may cancel your subscription at any time;
            cancellation takes effect at the end of the current billing period. We reserve the right
            to change our pricing with reasonable notice to subscribers.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            To the maximum extent permitted by applicable law, llmexpert.io shall not be liable for
            any indirect, incidental, special, consequential, or punitive damages, including loss of
            profits, data, or goodwill, arising out of or related to your use of the Service. Our
            total liability for any claim arising from these Terms shall not exceed the amount you
            paid us in the twelve months preceding the claim.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Termination</h2>
          <p className="text-muted-foreground leading-relaxed">
            We may suspend or terminate your access to the Service at any time, with or without
            cause, and with or without notice, including for violations of these Terms. Upon
            termination, your right to use the Service will immediately cease.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Governing Law</h2>
          <p className="text-muted-foreground leading-relaxed">
            These Terms shall be governed by and construed in accordance with applicable law. Any
            disputes arising under or in connection with these Terms shall be subject to the
            exclusive jurisdiction of the appropriate courts.
          </p>

          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions about these Terms, please contact us at{" "}
            <a href="mailto:legal@llmexpert.io" className="text-primary hover:underline">
              legal@llmexpert.io
            </a>
            .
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
