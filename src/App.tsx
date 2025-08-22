import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Target, Zap, Shield, TrendingUp, BarChart3 } from 'lucide-react'
import Header from './components/Header'
import ImageUpload from './components/ImageUpload'
import AnalysisResult from './components/AnalysisResult'
import FeatureCard from './components/FeatureCard'
import Footer from './components/Footer'
import BackgroundEffects from './components/BackgroundEffects'
import { useAnalysis } from './hooks/useAnalysis'

function App() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const { analyzeImage, isAnalyzing, result, setResult } = useAnalysis()

  const handleImageUpload = async (file: File) => {
    setSelectedImage(file)
    setResult(null) // Clear previous result

    // Start analysis immediately
    await analyzeImage(file)
    
    // Clear the preview after analysis is complete, so the result can show
    setSelectedImage(null)
    
    // Set timeout to clear the result
    setTimeout(() => {
      setResult(null)
    }, 5000)
  }

  const handleRemoveImage = () => {
    setSelectedImage(null)
    setResult(null)
  }

  const features = [
    {
      icon: Brain,
      title: 'ذكاء اصطناعي متقدم',
      description: 'نموذج مدرب على آلاف الشارتات الحقيقية لتحليل دقيق وموثوق'
    },
    {
      icon: Target,
      title: 'دقة عالية',
      description: 'نسبة دقة تصل إلى 85% في التوصيات بناءً على التحليل الفني المتقدم'
    },
    {
      icon: Zap,
      title: 'تحليل سريع',
      description: 'احصل على توصيات فورية خلال ثوانٍ من رفع صورة الشارت'
    },
    {
      icon: Shield,
      title: 'خصوصية تامة',
      description: 'صورك محمية ولا يتم حفظها على خوادمنا لضمان الخصوصية'
    }
  ]

  return (
    <div className="min-h-screen relative">
      <BackgroundEffects />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 neon-text glitch">
            تحليل احترافي للشارتات
          </h2>
          <p className="text-xl text-cyan-300 mb-8 max-w-2xl mx-auto">
            استخدم قوة الذكاء الاصطناعي للحصول على توصيات تداول دقيقة
            مبنية على التحليل الفني المتقدم للشموع اليابانية
          </p>
        </motion.div>

        {/* Main Analysis Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center space-x-2 space-x-reverse">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                  <span>ارفع صورة الشارت</span>
                </h3>
                
                <ImageUpload
                  onImageSelect={handleImageUpload}
                  selectedImage={selectedImage}
                  onRemoveImage={handleRemoveImage}
                  isAnalyzing={isAnalyzing}
                />
              </motion.div>
            </div>

            {/* Results Section */}
            <div className="h-full">
              {result ? (
                <AnalysisResult result={result} />
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="hologram rounded-xl p-8 text-center hex-grid h-full flex flex-col justify-center items-center"
                >
                  <BarChart3 className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    في انتظار التحليل
                  </h3>
                  <p className="text-cyan-200">
                    ارفع صورة الشارت لبدء التحليل التلقائي
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12 neon-text">
            لماذا المحلل الذكي؟
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="hologram rounded-xl p-6 text-center border border-yellow-500/30"
        >
          <h4 className="text-lg font-semibold text-yellow-400 mb-2">تنبيه مهم</h4>
          <p className="text-yellow-200">
            التحليلات المقدمة هي للاسترشاد فقط وليست نصائح استثمارية. 
            التداول في الأسواق المالية ينطوي على مخاطر قد تؤدي إلى خسائر.
            يُنصح بالحصول على استشارة مالية مهنية قبل اتخاذ قرارات الاستثمار.
          </p>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}

export default App
