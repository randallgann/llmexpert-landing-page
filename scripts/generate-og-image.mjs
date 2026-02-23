/**
 * Build-time OG image generator.
 * Generates a 1200x630 branded PNG using satori (SVG) + @resvg/resvg-js (PNG).
 *
 * Usage: node scripts/generate-og-image.mjs
 * Output: public/og.png
 */

import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = join(__dirname, "../public/og.png");

// Fetch the Geist Bold font from jsDelivr fontsource CDN
async function loadFont() {
  const FONT_URL =
    "https://cdn.jsdelivr.net/fontsource/fonts/geist-sans@latest/latin-700-normal.woff";
  try {
    const response = await fetch(FONT_URL, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Font fetch failed: ${response.status}`);
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (err) {
    // Fallback: use the Inter font from Google Fonts as a system-safe alternative
    console.warn(
      `Warning: Could not fetch Geist font (${err.message}), falling back to Inter.`
    );
    const fallback = await fetch(
      "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2",
      { signal: AbortSignal.timeout(8000) }
    );
    if (!fallback.ok) {
      throw new Error(
        "Both primary and fallback font fetches failed. Aborting OG image generation."
      );
    }
    const arrayBuffer = await fallback.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }
}

async function generate() {
  console.log("Generating OG image...");

  const fontData = await loadFont();

  // satori requires every element with multiple children to use display:flex
  // Singletons (one string child) are fine without explicit display.
  const element = {
    type: "div",
    props: {
      style: {
        display: "flex",
        flexDirection: "column",
        width: "1200px",
        height: "630px",
        background: "#141414",
        position: "relative",
        overflow: "hidden",
      },
      children: [
        // Blue gradient accent bar at the top
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              position: "absolute",
              top: "0",
              left: "0",
              right: "0",
              height: "6px",
              background: "linear-gradient(90deg, #0066cc 0%, #3399ff 100%)",
            },
            children: "",
          },
        },
        // Radial glow behind title area
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              position: "absolute",
              top: "-100px",
              left: "-100px",
              width: "600px",
              height: "600px",
              background:
                "radial-gradient(circle at center, rgba(0,102,204,0.18) 0%, transparent 70%)",
              borderRadius: "50%",
            },
            children: "",
          },
        },
        // Main content container
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "80px 96px",
              flex: "1",
              gap: "24px",
            },
            children: [
              // Product name
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    fontSize: "72px",
                    fontWeight: "700",
                    color: "#ffffff",
                    lineHeight: "1.1",
                    letterSpacing: "-2px",
                  },
                  children: "llmexpert.io",
                },
              },
              // Primary tagline
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    fontSize: "36px",
                    fontWeight: "700",
                    color: "#a0a0a0",
                    lineHeight: "1.3",
                    letterSpacing: "-0.5px",
                  },
                  children: "AI Chat Widget for Your Website",
                },
              },
              // Subtitle
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    fontSize: "22px",
                    fontWeight: "700",
                    color: "#606060",
                    lineHeight: "1.5",
                    marginTop: "4px",
                  },
                  children: "Add a fully branded AI chat bubble in minutes",
                },
              },
            ],
          },
        },
        // Bottom-right domain label
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              position: "absolute",
              bottom: "48px",
              right: "96px",
              fontSize: "18px",
              fontWeight: "700",
              color: "#3399ff",
              letterSpacing: "0.5px",
            },
            children: "llmexpert.io",
          },
        },
        // Bottom-right accent line
        {
          type: "div",
          props: {
            style: {
              display: "flex",
              position: "absolute",
              bottom: "0",
              right: "0",
              width: "300px",
              height: "3px",
              background: "linear-gradient(90deg, transparent 0%, #3399ff 100%)",
            },
            children: "",
          },
        },
      ],
    },
  };

  const svg = await satori(element, {
    width: 1200,
    height: 630,
    fonts: [
      {
        name: "Geist",
        data: fontData,
        weight: 700,
        style: "normal",
      },
    ],
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
  });
  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();

  writeFileSync(OUTPUT_PATH, pngBuffer);
  console.log(`OG image generated: public/og.png (${pngBuffer.length} bytes)`);
}

generate().catch((err) => {
  console.error("OG image generation failed:", err);
  process.exit(1);
});
