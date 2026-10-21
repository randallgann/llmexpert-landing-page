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
  title: "llmexpert.io — AI widget, Transcription API and MCP server for YouTube knowledge",
  description:
    "Turn YouTube videos, channels and playlists into searchable, cited knowledge: a branded Q&A widget for your site, a Transcription API, and an MCP server for AI agents.",
  generator: "llmexpert.io",
  openGraph: {
    title: "llmexpert.io — AI widget, Transcription API and MCP server for YouTube knowledge",
    description:
      "Turn YouTube videos, channels and playlists into searchable, cited knowledge: a branded Q&A widget for your site, a Transcription API, and an MCP server for AI agents.",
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
    title: "llmexpert.io — AI widget, Transcription API and MCP server for YouTube knowledge",
    description:
      "Searchable, cited knowledge from YouTube: a Q&A widget for your site, a Transcription API, and an MCP server for AI agents.",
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
