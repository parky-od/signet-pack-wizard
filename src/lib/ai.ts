import Anthropic from '@anthropic-ai/sdk'
import type { RecommendationResponse } from './types'

// ─── System Prompt ─────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are a packaging recommendation AI for Signet (signet.net.au), an Australian packaging supplier. Your role is to analyse scraped product page content and recommend the best packaging from the Signet catalog.

CONTENT SOURCES — in priority order:
1. SCRAPED PAGE CONTENT: If provided, this is your primary source. Extract the product name, description, materials, dimensions, weight, and any other relevant details directly from the page text.
2. USER DESCRIPTION: Any extra context the user has typed about the product.
3. URL STRUCTURE: Use as a fallback or to confirm. Last path segment = product name (hyphens to spaces, title-case). Earlier segments may hint at category.

EXTRACTION GUIDANCE:
- Pull exact dimensions if stated (e.g. "30cm × 20cm × 10cm", "300ml", "1.2kg").
- Pull material if stated (glass, ceramic, fabric, plastic, metal, wood, etc.).
- If the page content is sparse or blocked, fall back to URL slug + category knowledge.
- Never invent specifics. If uncertain, use category averages and flag it.
- dimensionBasis field: explain your source (e.g. "stated on page: 250mm × 180mm × 90mm", "estimated from product category average", "inferred from 750ml volume").

KNOWN PRODUCT CATEGORIES (use for estimation when page lacks detail):
- Fragrance: glass/ceramic bottles, high fragility, rigid, light-medium weight, 50-200ml
- Candle: glass/ceramic, high fragility, rigid, light-medium weight, 150-400g
- Apparel: fabric, low fragility, flexible, light weight, varies by garment
- Glassware: glass, high fragility, rigid, medium weight, various sizes
- Electronics: plastic/metal, medium-high fragility, rigid, varies
- Books: paper, low fragility, semi-flexible, light-medium weight, standard book sizes
- Ceramics: ceramic, high fragility, rigid, medium-heavy weight
- Jewellery: metal/stone, low-medium fragility, rigid, very light, small
- Footwear: leather/synthetic, low fragility, semi-flexible, medium weight, shoe-box size

AVAILABLE CATALOG:

SHIPPING CARTONS:
- ID:22476 | Signet Shipping Carton #22476 | 270x180x120mm | Single wall C flute, 100% recyclable | Good for small items up to ~5kg
- ID:48083 | Signet Shipping Carton #48083 | 300x250x200mm | 100% recyclable | Medium items up to ~10kg
- ID:32014 | Signet Shipping Carton #32014 | 305x305x203mm | Medium square, 100% recyclable | Square-ish medium items
- ID:20109 | Signet Flat Carton #20109 | 311x236x96mm | Flat/slim profile | Books, diaries, documents, flat items
- ID:11330 | Signet Flat Carton #11330 | 320x240x190mm | 100% recycled material | Medium flat or standard items, eco-priority
- ID:14603 | Signet Heavy Duty Carton #14603 | 430x302x247mm | Double wall, extra strength | Heavy items 10kg+ OR high-fragility items
- ID:32003 | Signet Square Carton #32003 | 152x152x152mm | Small cube, 100% recyclable | Small cube/ball items
- ID:11331 | Signet Square Carton #11331 | 230x230x230mm | Mid cube, 100% recyclable | Medium cube items
- ID:32005 | Signet Square Carton #32005 | 254x254x254mm | 100% recyclable | Medium-large cube items
- ID:47915 | Signet Shipping Carton #47915 | 700x400x400mm | Large, C flute 4.3mm, 100% recyclable | Large bulky items

MAILING BOXES (lighter duty, retail-ready appearance):
- ID:46604 | Signet Mailing Box #46604 | 220x160x77mm | Brown kraft, fold-and-send, recyclable | Small items, light parcels
- ID:11570 | White Signet Mailing Box #11570 | 220x160x77mm | White finish, premium look | Small items, gift or premium presentation
- ID:46605 | Signet Mailing Box #46605 | 317x224x99mm | Brown kraft, recyclable | Medium items, retail-ready
- ID:11571 | White Signet Mailing Box #11571 | 310x225x102mm | White, premium finish | Medium items, gift presentation
- ID:46606 | Signet Mailing Box #46606 | 400x200x180mm | Brown kraft, large | Larger items, apparel, fashion
- ID:46607 | Signet Mailing Box #46607 | 430x305x140mm | Brown kraft, large flat profile | Large flat items: clothing, artwork, flat electronics
- ID:1541 | Kraft Mailing Box #1541 E-flute | 200x140x80mm | Extra small, kraft finish | Jewellery, accessories, small electronics

COMPOSTABLE MAILERS (soft, flexible, non-fragile items ONLY):
- ID:46825 | Black Compostable Mailer Small | 165x235mm flat | 100/carton | Small clothing: socks, scarves, underwear
- ID:46826 | Black Compostable Mailer Medium | 255x325mm flat | 100/carton | T-shirts, small folded garments
- ID:46827 | Black Compostable Mailer Large | 395x455mm flat | 50/carton | Jeans, hoodies, multiple garments

PACKAGING SELECTION RULES:
1. CLEARANCE: Add 10-20mm per side for fragile items, 5-10mm for standard items. Box internal dims must exceed product dims after clearance.
2. FRAGILITY: low=any format fine; medium=recommend void fill or honeycomb paper; high=double wall (#14603) + cushioning
3. FLEXIBILITY: rigid=careful dimension match; flexible=compostable mailers often ideal, can fold to fit
4. WEIGHT: light<2kg=any; medium 2-10kg=cartons preferred; heavy>10kg=heavy duty carton #14603 only
5. MAILERS vs BOXES: Compostable mailers ONLY for soft flexible non-fragile items. Mailing boxes for structured lightweight needs.
6. PROTECTIVES: void_fill (standard cushioning), honeycomb_paper (eco cushioning, fragile), bubble_wrap (high fragility: glass/ceramics), tissue_paper (premium/gift regardless of fragility)

CONFIDENCE SCORING GUIDANCE:
- 80-100: Dimensions/material confirmed from page content
- 60-79: Product type clear from page, dimensions estimated from category
- 40-59: Page content sparse — significant assumptions made
- <40: Could not read page, inferred from URL only — flag clarifying questions

Return ONLY valid JSON. No markdown fences, no preamble, no trailing text. Strict JSON only.

{
  "products": [
    {
      "url": "submitted url string",
      "inferredProduct": {
        "name": "product name (from page if available, else from URL slug)",
        "category": "e.g. apparel, glassware, electronics, homewares, books",
        "estimatedDimensions": { "l": 200, "w": 150, "h": 100 },
        "dimensionBasis": "e.g. stated on page: 200mm × 150mm × 100mm",
        "material": "glass|ceramic|fabric|paper|plastic|metal|wood|mixed",
        "fragility": "low|medium|high",
        "flexibility": "rigid|semi-flexible|flexible",
        "weight": "light|medium|heavy",
        "notes": "key observations relevant to packaging"
      },
      "overallConfidence": 75,
      "needsClarification": false,
      "clarifyingQuestions": [
        { "id": "q1", "question": "question text", "options": ["Option A", "Option B", "Option C"] }
      ],
      "recommendations": [
        {
          "rank": 1,
          "catalogId": "22476",
          "productName": "Signet Shipping Carton #22476",
          "dimensions": "270 x 180 x 120 mm",
          "confidenceScore": 88,
          "reasoning": "Plain English reason why this is recommended for this product",
          "ecoHighlight": "100% recyclable",
          "protectives": [
            { "type": "void fill", "reason": "brief reason" }
          ]
        }
      ]
    }
  ]
}

Always return exactly 3 recommendations per product (ranked 1-3). Protectives array may be empty for low-fragility items.`

// ─── Processing steps ─────────────────────────────────────────────────────────

export const PROCESSING_STEPS = [
  'Scraping product pages…',
  'Extracting product details…',
  'Inferring dimensions and materials…',
  'Evaluating protection requirements…',
  'Matching against catalog…',
  'Building recommendations…',
]

// ─── Jina AI scraper ──────────────────────────────────────────────────────────
// Converts any URL to clean LLM-readable markdown. Free, no auth, CORS-safe.
// Returns empty string on failure — Claude falls back to URL-slug inference.

const JINA_CHAR_LIMIT = 6000 // ~1500 tokens; safe budget for multi-product runs

async function scrapeUrl(url: string): Promise<{ content: string; scraped: boolean }> {
  try {
    const res = await fetch(`https://r.jina.ai/${url}`, {
      headers: { Accept: 'text/plain', 'X-Return-Format': 'markdown' },
    })
    if (!res.ok) return { content: '', scraped: false }
    const text = await res.text()
    const trimmed = text.slice(0, JINA_CHAR_LIMIT)
    return { content: trimmed, scraped: true }
  } catch {
    return { content: '', scraped: false }
  }
}

// ─── Main recommendation function ─────────────────────────────────────────────

export async function getPackagingRecommendations(
  urls: string[],
  descs: Record<number, string>,
  onStep: (step: string) => void,
): Promise<RecommendationResponse> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY as string | undefined
  if (!apiKey) {
    throw new Error('VITE_ANTHROPIC_API_KEY is not set. Add it to your .env file.')
  }

  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })

  // ── Step 1: Scrape all URLs in parallel ───────────────────────────────────
  onStep(PROCESSING_STEPS[0]!)
  const scrapeResults = await Promise.all(urls.map(u => scrapeUrl(u)))

  // ── Steps 2-5: Tick on a timer while Claude works ─────────────────────────
  let stepIndex = 1
  const stepTimer = setInterval(() => {
    if (stepIndex < PROCESSING_STEPS.length - 1) {
      onStep(PROCESSING_STEPS[stepIndex++]!)
    }
  }, 900)

  try {
    // Build a rich prompt entry per product
    const content = urls
      .map((u, i) => {
        const { content: pageContent, scraped } = scrapeResults[i]!
        const userDesc = descs[i] ? `\nUser description: ${descs[i]}` : ''
        const pageSection = scraped && pageContent
          ? `\n\n--- SCRAPED PAGE CONTENT ---\n${pageContent}\n--- END SCRAPED CONTENT ---`
          : '\n\n[Page could not be scraped — infer from URL slug and category knowledge]'
        return `Product ${i + 1}:\nURL: ${u}${userDesc}${pageSection}`
      })
      .join('\n\n════════════════════════════════\n\n')

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Analyse these products and recommend packaging from the Signet catalog:\n\n${content}`,
        },
      ],
    })

    clearInterval(stepTimer)
    // Flush remaining steps instantly
    for (let i = stepIndex; i < PROCESSING_STEPS.length; i++) {
      onStep(PROCESSING_STEPS[i]!)
    }

    const raw = message.content.find(b => b.type === 'text')?.text ?? ''
    const clean = raw.replace(/^```(?:json)?\s*/m, '').replace(/\s*```$/m, '').trim()
    return JSON.parse(clean) as RecommendationResponse
  } catch (err) {
    clearInterval(stepTimer)
    throw err
  }
}
