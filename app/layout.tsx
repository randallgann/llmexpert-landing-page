import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, PT_Mono } from "next/font/google"
// Only load Vercel Analytics when deployed on Vercel
const isVercel = process.env.VERCEL === '1'
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _ptMono = PT_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pt-mono",
})

export const metadata: Metadata = {
  title: "llmexpert.io — an open, running RAG platform to read, run and learn from",
  description:
    "A production RAG platform (YouTube and document ingest, vector search, timestamped answers, a /v1 API and an MCP server) with its code, plans and weekly walkthroughs public. Try the conference talks search live.",
  generator: "llmexpert.io",
  openGraph: {
    title: "llmexpert.io — an open, running RAG platform to read, run and learn from",
    description:
      "A production RAG platform (YouTube and document ingest, vector search, timestamped answers, a /v1 API and an MCP server) with its code, plans and weekly walkthroughs public. Try the conference talks search live.",
    url: "https://llmexpert.io",
    siteName: "llmexpert.io",
    type: "website",
    images: [
      {
        url: "https://llmexpert.io/og.png",
        width: 1200,
        height: 630,
        alt: "llmexpert.io — AI Chat Widget for Your Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "llmexpert.io — an open, running RAG platform to read, run and learn from",
    description:
      "A production RAG platform (YouTube and document ingest, vector search, timestamped answers, a /v1 API and an MCP server) with its code, plans and weekly walkthroughs public. Try the conference talks search live.",
    images: ["https://llmexpert.io/og.png"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#141414",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${_ptMono.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {/* Vercel Analytics only loads when deployed on Vercel */}
      </body>
    </html>
  )
}
