"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { MessageSquare, FileText, Bot, Copy, Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// Facts verified against the live product (Issue #32 §1.2): the /mcp endpoint, Bearer API key auth,
// the 14 tools from tools/list (search_talks added 2026-10; re-checked 2026-12-11, LEARN_LANDING_REPOSITION §1.1), and x402 on
// transcribe, query_collection and search_talks (the three routes /.well-known/x402 lists; USDC on Base).
const MCP_URL = "https://llmexpert.io/mcp"
const WALKTHROUGH_02_URL = "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/02-mcp-call-to-metered-query.md"
// The Registry UI has no per-server page, but ?q= pre-fills its search and filters to our listing (the
// results sit below its "Recently Updated" grid). The name is also shown and copyable (Issue #32 P2/P3).
const REGISTRY_NAME = "io.llmexpert/transcription"
const REGISTRY_URL = `https://registry.modelcontextprotocol.io/?q=${encodeURIComponent(REGISTRY_NAME)}`

const MCP_CONFIG = JSON.stringify(
  {
    mcpServers: {
      llmexpert: {
        type: "http",
        url: MCP_URL,
        headers: { Authorization: "Bearer YOUR_API_KEY" },
      },
    },
  },
  null,
  2,
)

const offerings = [
  {
    icon: MessageSquare,
    title: "Q&A widget",
    audience: "For creators",
    description:
      "Index your YouTube channel and embed a branded chat bubble on your site that answers your visitors from your own videos.",
  },
  {
    icon: FileText,
    title: "Transcription API",
    audience: "For developers",
    description:
      "A /v1 REST API with an API key: transcribe YouTube videos, channels and playlists into collections, then ask questions and get cited answers.",
  },
  {
    icon: Bot,
    title: "MCP server",
    audience: "For AI agents",
    description:
      "The same API as MCP tools over Streamable HTTP, so agents like Claude can transcribe, search and query YouTube content directly.",
  },
]

const toolGroups = [
  {
    title: "Transcribe and collections",
    tools: [
      { name: "quote", note: "free" },
      { name: "transcribe" },
      { name: "create_collection", note: "free" },
      { name: "add_sources" },
      { name: "get_status" },
      { name: "get_transcript" },
      { name: "query_collection" },
    ],
  },
  {
    title: "Talks",
    tools: [{ name: "search_talks" }],
  },
  {
    title: "Channels",
    tools: [
      { name: "query_channel" },
      { name: "list_channels" },
      { name: "list_sources" },
      { name: "get_source" },
      { name: "add_source" },
    ],
  },
  {
    title: "Account",
    tools: [{ name: "get_usage" }],
  },
]

export function Developers() {
  const shouldReduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [nameCopied, setNameCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_CONFIG)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleCopyName = async () => {
    try {
      await navigator.clipboard.writeText(REGISTRY_NAME)
      setNameCopied(true)
      setTimeout(() => setNameCopied(false), 2000)
    } catch {
      setNameCopied(false)
    }
  }

  return (
    <section id="developers" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            For people <span className="text-gradient-blue">and agents</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            One knowledge base from your YouTube content, three ways to use it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {offerings.map((offering, index) => (
            <motion.div
              key={offering.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl border border-border bg-card/50"
            >
              <offering.icon className="w-6 h-6 text-primary mb-4" aria-hidden="true" />
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">{offering.audience}</p>
              <h3 className="text-lg font-semibold text-foreground mb-2">{offering.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{offering.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 p-6 sm:p-8 rounded-2xl border border-primary/50 bg-card"
        >
          <div className="min-w-0">
            <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">Connect the MCP server</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Endpoint <code className="font-mono text-foreground break-all">{MCP_URL}</code> (Streamable HTTP). Authenticate
              with <code className="font-mono text-foreground">Authorization: Bearer &lt;API key&gt;</code>.
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Create an API key in your dashboard under <span className="text-foreground">Settings → Developer API keys</span>,
              then add this to your MCP client:
            </p>

            <div className="relative">
              <pre className="overflow-x-auto max-w-full rounded-xl border border-border bg-background p-4 pr-12 text-xs sm:text-sm font-mono text-foreground">
                <code>{MCP_CONFIG}</code>
              </pre>
              <button
                type="button"
                onClick={handleCopy}
                className="absolute top-2 right-2 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors"
                aria-label={copied ? "Copied" : "Copy MCP config"}
              >
                {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              </button>
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              <a href={WALKTHROUGH_02_URL} className="text-primary hover:underline">
                Walkthrough 02 follows one tool call through the gateway, the key checks and the charge.
              </a>
            </p>

            <p className="text-sm text-muted-foreground mt-4">
              No account? <code className="font-mono text-foreground">transcribe</code>,{" "}
              <code className="font-mono text-foreground">query_collection</code> and{" "}
              <code className="font-mono text-foreground">search_talks</code> can be paid per call in USDC on Base via x402.
            </p>

            <div className="mt-6">
              <Button asChild variant="outline" rounded="full" className="gap-2 bg-transparent">
                <a href={REGISTRY_URL} target="_blank" rel="noopener noreferrer">
                  Find us in the MCP Registry
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </Button>
              <p className="mt-3 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                Search for
                <span className="inline-flex items-center gap-1">
                  <code className="font-mono text-foreground">{REGISTRY_NAME}</code>
                  <button
                    type="button"
                    onClick={handleCopyName}
                    className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors"
                    aria-label={nameCopied ? "Copied" : "Copy server name"}
                  >
                    {nameCopied ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>
                </span>
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="text-base font-semibold text-foreground mb-4">14 tools</h3>
            <div className="space-y-5">
              {toolGroups.map((group) => (
                <div key={group.title}>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">{group.title}</p>
                  <ul className="flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="px-2.5 py-1 rounded-md border border-border/70 bg-background text-xs font-mono text-foreground"
                      >
                        {tool.name}
                        {tool.note && <span className="text-muted-foreground"> · {tool.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
