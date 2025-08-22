import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type AnalysisResult = {
  id?: string
  image_url: string
  recommendation: 'buy' | 'sell' | 'wait'
  confidence: number
  analysis_details: string
  patterns_detected: string[]
  created_at?: string
}
