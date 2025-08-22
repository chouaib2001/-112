import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Pause, Target, BarChart3, Clock, Zap, AlertTriangle, Brain } from 'lucide-react'

interface AnalysisResultProps {
  result: {
    recommendation: 'buy' | 'sell' | 'wait'
    confidence: number
    analysis_details: string
    patterns_detected: string[]
  }
}

export default function AnalysisResult({ result }: AnalysisResultProps) {
  const [countdown, setCountdown] = useState(5)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const getRecommendationConfig = () => {
    switch (result.recommendation) {
      case 'buy':
        return {
          icon: TrendingUp,
          text: 'شراء',
          color: 'text-green-400',
          bgColor: 'bg-green-500/20',
          borderColor: 'border-green-500/30',
          glowColor: 'shadow-green-500/50'
        }
      case 'sell':
        return {
          icon: TrendingDown,
          text: 'بيع',
          color: 'text-red-400',
          bgColor: 'bg-red-500/20',
          borderColor: 'border-red-500/30',
          glowColor: 'shadow-red-500/50'
        }
      case 'wait':
        return {
          icon: Pause,
          text: 'انتظار',
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-500/20',
          borderColor: 'border-yellow-500/30',
          glowColor: 'shadow-yellow-500/50'
        }
    }
  }

  const config = getRecommendationConfig()
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className="hologram rounded-xl p-6 neon-border relative overflow-hidden"
    >
      {/* Countdown Warning */}
      <motion.div
        className="absolute top-2 left-2 bg-orange-500/20 border border-orange-500/30 rounded-lg p-2 flex items-center space-x-1 space-x-reverse"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        <AlertTriangle className="w-4 h-4 text-orange-400" />
        <span className="text-orange-300 text-sm font-medium">{countdown}s</span>
      </motion.div>

      <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2 space-x-reverse">
        <BarChart3 className="w-6 h-6 text-cyan-400" />
        <span className="neon-text">نتائج التحليل</span>
      </h3>

      {/* Recommendation */}
      <motion.div 
        className={`${config.bgColor} ${config.borderColor} border rounded-lg p-4 mb-6 relative overflow-hidden ${config.glowColor} shadow-2xl`}
        whileHover={{ scale: 1.02 }}
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <motion.div 
              className={`p-2 rounded-full ${config.bgColor} border ${config.borderColor}`}
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Icon className={`w-6 h-6 ${config.color}`} />
            </motion.div>
            <div>
              <p className="text-slate-300 text-sm">التوصية</p>
              <p className={`text-2xl font-bold ${config.color} neon-text`}>
                {config.text}
              </p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center space-x-2 space-x-reverse">
              <Target className="w-5 h-5 text-cyan-400" />
              <span className="text-white font-semibold text-xl">
                {result.confidence}% دقة
              </span>
            </div>
            <motion.div
              className="flex items-center space-x-1 space-x-reverse mt-1"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-purple-300 text-sm">تحليل متقدم</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Analysis Details */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-white mb-3 flex items-center space-x-2 space-x-reverse">
          <Brain className="w-5 h-5 text-purple-400" />
          <span>تفاصيل التحليل</span>
        </h4>
        <motion.p 
          className="text-cyan-200 leading-relaxed hologram p-4 rounded-lg circuit-pattern"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {result.analysis_details}
        </motion.p>
      </div>

      {/* Detected Patterns */}
      {result.patterns_detected.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-white mb-3 flex items-center space-x-2 space-x-reverse">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <span>الأنماط المكتشفة</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {result.patterns_detected.map((pattern, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="hologram border border-purple-500/20 rounded-lg p-3 hover:border-cyan-400/40 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <span className="text-purple-300 text-sm">{pattern}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Timestamp */}
      <div className="mt-6 pt-4 border-t border-slate-700/50">
        <motion.div 
          className="flex items-center space-x-2 space-x-reverse text-slate-400 text-sm"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Clock className="w-4 h-4" />
          <span>تم التحليل في: {new Date().toLocaleString('ar-SA')}</span>
        </motion.div>
      </div>
    </motion.div>
  )
}
