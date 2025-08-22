import React from 'react'
import { motion } from 'framer-motion'

export default function BackgroundEffects() {
  return (
    <>
      {/* Deep Space Background */}
      <div className="deep-space-bg"></div>
      
      {/* Nebula Clouds */}
      <div className="nebula-layer"></div>
      
      {/* Star Field */}
      <div className="star-field">
        {[...Array(200)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      
      {/* Neural Network Lines */}
      <div className="neural-network">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="neural-line"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
      
      {/* Energy Orbs */}
      <div className="energy-orbs">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={`energy-orb orb-${i % 4}`}
            style={{
              left: `${15 + (i * 12)}%`,
              top: `${20 + (i * 8)}%`,
            }}
            animate={{
              scale: [0.8, 1.2, 0.8],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + (i * 0.5),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.7,
            }}
          />
        ))}
      </div>
      
      {/* Holographic Grid */}
      <div className="holographic-grid">
        <div className="grid-horizontal"></div>
        <div className="grid-vertical"></div>
      </div>
      
      {/* Digital Rain (Matrix Style) */}
      <div className="digital-rain">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="rain-column"
            style={{
              left: `${i * 3.33}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {[...Array(20)].map((_, j) => (
              <span key={j} className="rain-char">
                {Math.random() > 0.5 ? '1' : '0'}
              </span>
            ))}
          </div>
        ))}
      </div>
      
      {/* Cosmic Dust */}
      <div className="cosmic-dust">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="dust-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
      
      {/* Scanning Beams */}
      <div className="scanning-beams">
        <div className="scan-beam scan-beam-1"></div>
        <div className="scan-beam scan-beam-2"></div>
        <div className="scan-beam scan-beam-3"></div>
      </div>
      
      {/* Quantum Particles */}
      <div className="quantum-field">
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            className="quantum-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      {/* Aurora Effect */}
      <div className="aurora-effect">
        <div className="aurora aurora-1"></div>
        <div className="aurora aurora-2"></div>
        <div className="aurora aurora-3"></div>
      </div>
    </>
  )
}
