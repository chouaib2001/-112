import React from 'react'
import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  index: number
}

export default function FeatureCard({ icon: Icon, title, description, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="hologram rounded-xl p-6 border border-purple-500/20 hover:border-cyan-400/40 transition-all duration-300 relative overflow-hidden group"
      whileHover={{ scale: 1.05, y: -5 }}
    >
      {/* Hover effect background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-cyan-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100"
        initial={{ scale: 0, rotate: 180 }}
        whileHover={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.3 }}
      />
      
      <div className="relative z-10">
        <div className="flex items-center space-x-3 space-x-reverse mb-4">
          <motion.div 
            className="p-2 hologram rounded-lg border border-purple-500/30"
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Icon className="w-6 h-6 text-cyan-400" />
          </motion.div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <p className="text-slate-300 leading-relaxed">{description}</p>
      </div>
      
      {/* Circuit pattern overlay */}
      <div className="absolute bottom-0 right-0 w-16 h-16 circuit-pattern opacity-20"></div>
    </motion.div>
  )
}
