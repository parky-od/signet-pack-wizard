// ─── Core domain types ────────────────────────────────────────────────────────

export interface InferredProduct {
  name: string
  category: string
  estimatedDimensions: { l: number; w: number; h: number }
  dimensionBasis: string
  material: string
  fragility: 'low' | 'medium' | 'high'
  flexibility: 'rigid' | 'semi-flexible' | 'flexible'
  weight: 'light' | 'medium' | 'heavy'
  notes: string
}

export interface ClarifyingQuestion {
  id: string
  question: string
  options: string[]
}

export interface Protective {
  type: string
  reason: string
}

export interface Recommendation {
  rank: 1 | 2 | 3
  catalogId: string
  productName: string
  dimensions: string
  confidenceScore: number
  reasoning: string
  ecoHighlight: string
  protectives: Protective[]
}

export interface ProductResult {
  url: string
  inferredProduct: InferredProduct
  overallConfidence: number
  needsClarification: boolean
  clarifyingQuestions: ClarifyingQuestion[]
  recommendations: Recommendation[]
}

export interface RecommendationResponse {
  products: ProductResult[]
}

// ─── App state types ──────────────────────────────────────────────────────────

export type Phase = 'input' | 'processing' | 'results'
export type FeedbackVote = 'up' | 'down' | null
export type FeedbackMap = Record<string, FeedbackVote>

// ─── Catalog types ────────────────────────────────────────────────────────────

export type CatalogCategory = 'carton' | 'mailing-box' | 'mailer'

export interface CatalogSku {
  id: string
  name: string
  dimensions: string
  description: string
  category: CatalogCategory
  eco: boolean
}
