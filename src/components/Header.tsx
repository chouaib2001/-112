import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Brain, Sparkles } from 'lucide-react'

export default function Header() {
  return (
    <header className="hologram border-b border-purple-500/30 backdrop-blur-md">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3 space-x-reverse"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="p-2 rounded-full neon-border"
              >
                <Brain className="w-8 h-8 text-purple-400" />
              </motion.div>
              <TrendingUp className="w-4 h-4 text-cyan-400 absolute -top-1 -right-1" />
              <Sparkles className="w-3 h-3 text-pink-400 absolute -bottom-1 -left-1" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white neon-text">المحلل الذكي</h1>
              <p className="text-cyan-300 text-sm">SmartChart AI</p>
            </div>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-6 space-x-reverse">
            <motion.div 
              className="text-right hologram p-3 rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-white font-semibold">تحليل احترافي</p>
              <p className="text-cyan-300 text-sm">بدقة عالية</p>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  )
}
