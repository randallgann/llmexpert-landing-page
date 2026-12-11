import Link from "next/link"
import { Brain } from "lucide-react"

// LEARN_LANDING_REPOSITION §1.3: the four public repos, the walkthroughs and the site. In-page anchors keep next/link;
// GitHub and the paths served by other deployments (/talks, /docs, ...) are plain <a>.
const footerLinks = {
  Code: [
    { label: "llmexpert-platform", href: "https://github.com/randallgann/llmexpert-platform" },
    { label: "rag-widget", href: "https://github.com/randallgann/rag-widget" },
    { label: "video-processing-service", href: "https://github.com/randallgann/video-processing-service" },
    { label: "llmexpert-landing-page", href: "https://github.com/randallgann/llmexpert-landing-page" },
  ],
  Learn: [
    { label: "The architecture tour", href: "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/00-tour.md" },
    { label: "01. URL to answer", href: "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/01-url-to-answer.md" },
    { label: "02. MCP call to metered query", href: "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/02-mcp-call-to-metered-query.md" },
    { label: "Talks search", href: "/talks" },
  ],
  Site: [
    { label: "Documentation", href: "/docs" },
    { label: "Changelog", href: "/changelog" },
    { label: "Contact", href: "#contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
}

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-primary" />
              <span className="font-bold text-foreground" style={{ letterSpacing: "-0.02em" }}>
                llmexpert.io
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground">
              An open, running RAG platform. Read the code, follow the walkthroughs, try it live.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-medium tracking-wider uppercase text-muted-foreground mb-3 sm:mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <Link
                        href={link.href}
                        className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors break-words"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-border flex items-center justify-center">
          <p className="text-[10px] sm:text-xs text-muted-foreground">
            MIT licensed. &copy; {new Date().getFullYear()} llmexpert.io.
          </p>
        </div>
      </div>
    </footer>
  )
}
