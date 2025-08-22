import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image as ImageIcon, X, Zap, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface ImageUploadProps {
  onImageSelect: (file: File) => void
  selectedImage: File | null
  onRemoveImage: () => void
  isAnalyzing: boolean
}

export default function ImageUpload({ onImageSelect, selectedImage, onRemoveImage, isAnalyzing }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      onImageSelect(file)
      const reader = new FileReader()
      reader.onload = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }, [onImageSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    maxFiles: 1,
    disabled: isAnalyzing
  })

  const handleRemove = () => {
    onRemoveImage()
    setPreview(null)
  }

  return (
    <div className="w-full">
      {!selectedImage ? (
        <motion.div
          {...getRootProps()}
          className={`
            relative hologram rounded-xl p-8 text-center cursor-pointer transition-all duration-300 overflow-hidden
            ${isDragActive 
              ? 'neon-border scale-105' 
              : 'border-purple-500/20 hover:border-cyan-400/40 hover:scale-102'
            }
            ${isAnalyzing ? 'cursor-not-allowed opacity-50' : ''}
          `}
          whileHover={!isAnalyzing ? { scale: 1.02 } : {}}
          whileTap={!isAnalyzing ? { scale: 0.98 } : {}}
        >
          <input {...getInputProps()} />
          
          <div className="absolute inset-0 circuit-pattern opacity-20"></div>
          
          <div className="relative z-10 flex flex-col items-center space-y-4">
            <motion.div 
              className="p-4 hologram rounded-full border border-purple-500/30"
              animate={{
                y: [0, -5, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Upload className="w-8 h-8 text-cyan-400" />
            </motion.div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-2 neon-text">
                {isDragActive ? 'اسقط الصورة هنا' : 'ارفع صورة الشارت'}
              </h3>
              <p className="text-cyan-300">
                اسحب وأسقط صورة الشارت أو انقر للاختيار
              </p>
              <p className="text-sm text-purple-400 mt-2 flex items-center justify-center space-x-1 space-x-reverse">
                <Zap className="w-4 h-4" />
                <span>JPG, PNG, GIF حتى 10MB</span>
              </p>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          className="relative hologram rounded-xl p-4 neon-border"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2 space-x-reverse">
              <ImageIcon className="w-5 h-5 text-cyan-400" />
              <span className="text-white font-medium">
                {selectedImage.name}
              </span>
            </div>
            <motion.button
              onClick={handleRemove}
              className="p-1 hover:bg-red-500/20 rounded-full transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={isAnalyzing}
            >
              <X className="w-5 h-5 text-red-400" />
            </motion.button>
          </div>
          
          {preview && (
            <div className="rounded-lg overflow-hidden relative">
              <img 
                src={preview} 
                alt="Chart preview" 
                className="w-full h-48 object-contain bg-slate-900/50 rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
              
              {isAnalyzing && (
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col justify-center items-center space-y-3 rounded-lg">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Loader2 className="w-8 h-8 text-cyan-400" />
                  </motion.div>
                  <p className="text-white font-semibold text-lg neon-text">
                    جاري التحليل...
                  </p>
                </div>
              )}
            </div>
          )}
          
          <div className="mt-3 text-sm text-cyan-300 flex items-center space-x-2 space-x-reverse">
            <Zap className="w-4 h-4" />
            <span>الحجم: {(selectedImage.size / 1024 / 1024).toFixed(2)} MB</span>
          </div>
        </motion.div>
      )}
    </div>
  )
}
