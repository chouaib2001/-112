import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Heart, Zap, Shield } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="hologram border-t border-purple-500/20 py-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 circuit-pattern opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.div 
            className="flex items-center space-x-2 space-x-reverse mb-4 md:mb-0"
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Brain className="w-6 h-6 text-purple-400" />
              </motion.div>
              <Zap className="w-3 h-3 text-cyan-400 absolute -top-1 -right-1" />
            </div>
            <span className="text-white font-semibold">المحلل الذكي</span>
            <span className="text-cyan-300">SmartChart AI</span>
          </motion.div>
          
          <motion.div 
            className="flex items-center space-x-2 space-x-reverse text-slate-400"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span>صُنع بـ</span>
            <Heart className="w-4 h-4 text-red-400" />
            <span>للمتداولين المحترفين</span>
            <Shield className="w-4 h-4 text-green-400" />
          </motion.div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-slate-700/50 text-center text-slate-400 text-sm">
          <p className="neon-text">© 2025 SmartChart AI. جميع الحقوق محفوظة.</p>
          <p className="mt-2 flex items-center justify-center space-x-2 space-x-reverse">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span>
              تنبيه: التداول في الأسواق المالية ينطوي على مخاطر. استخدم التحليلات للاسترشاد فقط.
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
