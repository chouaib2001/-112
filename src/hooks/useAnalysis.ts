import { useState } from 'react'
import { supabase, AnalysisResult } from '../lib/supabase'

const API_BASE_URL = 'http://localhost:8000'

export function useAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  // Helper to check server status silently
  const checkServerStatus = async (): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`, {
        method: 'GET',
        signal: AbortSignal.timeout(2000) // 2-second timeout
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  const analyzeImage = async (file: File): Promise<void> => {
    setIsAnalyzing(true)
    
    const isServerOnline = await checkServerStatus();

    if (isServerOnline) {
      // --- Real Analysis Path ---
      try {
        const formData = new FormData()
        formData.append('file', file)

        const response = await fetch(`${API_BASE_URL}/analyze-chart`, {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          throw new Error('Server responded with an error');
        }

        const data = await response.json()
      
        if (!data.success) {
          throw new Error(data.message || 'فشل في تحليل الشارت')
        }

        const analysisResult: AnalysisResult = {
          recommendation: data.result.recommendation,
          confidence: data.result.confidence,
          analysis_details: data.result.analysis_details,
          patterns_detected: data.result.patterns_detected,
          image_url: URL.createObjectURL(file)
        }

        // Save to Supabase
        try {
          await supabase
            .from('analysis_history')
            .insert([{ ...analysisResult, image_url: file.name }]);
        } catch (dbError) {
          console.warn('Database save warning:', dbError)
        }

        setResult(analysisResult)

      } catch (error) {
        console.error('Real analysis failed, falling back to mock:', error)
        await mockAnalysis(file, 'حدث خطأ أثناء الاتصال بالخادم. تم استخدام التحليل المحاكي.');
      } finally {
        setIsAnalyzing(false)
      }
    } else {
      // --- Mock Analysis Path (Server Offline) ---
      console.warn('AI server is offline. Using mock analysis.');
      await mockAnalysis(file, 'تم استخدام التحليل المحاكي لأن خادم AI غير متصل.');
      setIsAnalyzing(false);
    }
  }

  // Mock analysis with a reason parameter
  const mockAnalysis = async (file: File, reason: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const timeBasedFactor = new Date().getSeconds() % 3
    let recommendation: 'buy' | 'sell' | 'wait' = 'wait'
    let confidence = 75
    let patterns = ['تحليل محاكي', 'نمط أساسي']
    let details = ''

    if (timeBasedFactor === 0) {
        recommendation = 'buy'
        confidence = Math.floor(Math.random() * 15) + 80
        patterns = ['نمط الشمعة الصاعدة', 'كسر مستوى المقاومة']
        details = 'التحليل المحاكي يظهر إشارات إيجابية مع اتجاه صاعد محتمل.'
    } else if (timeBasedFactor === 1) {
        recommendation = 'sell'
        confidence = Math.floor(Math.random() * 15) + 75
        patterns = ['نمط الشمعة الهابطة', 'كسر مستوى الدعم']
        details = 'التحليل المحاكي يشير إلى ضغوط بيع محتملة.'
    } else {
        recommendation = 'wait'
        confidence = Math.floor(Math.random() * 10) + 65
        patterns = ['حركة جانبية', 'تردد في السوق']
        details = 'التحليل المحاكي يظهر حالة تردد في السوق.'
    }

    const mockResult: AnalysisResult = {
      recommendation,
      confidence,
      analysis_details: `${details} (${reason})`,
      patterns_detected: patterns,
      image_url: URL.createObjectURL(file)
    }

    setResult(mockResult)
  }

  return {
    analyzeImage,
    isAnalyzing,
    result,
    setResult
  }
}
