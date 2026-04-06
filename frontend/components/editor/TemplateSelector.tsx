'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface TemplateSelectorProps {
  onClose: () => void
  onSelect: (id: string) => void
}

const templates = [
  {
    id: 'modern-sidebar',
    name: 'Modern Sidebar',
    category: 'No Experience',
    description: 'Clean design with dark sidebar, perfect for visual hierarchy',
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/50',
    featured: true
  },
  {
    id: 'minimal-timeline',
    name: 'Minimal Timeline',
    category: 'Detailed History',
    description: 'Timeline layout great for showing career progression',
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-500/50',
    featured: true
  },
  {
    id: 'clean-professional',
    name: 'Clean Professional',
    category: 'Corporate',
    description: 'Balanced two-column layout for senior roles',
    color: 'from-orange-500/20 to-red-500/20',
    borderColor: 'border-orange-500/50',
    featured: true
  },
  {
    id: 'minimal-timeline-dark',
    name: 'Tech Timeline Dark',
    category: 'Detailed History',
    description: 'Dark mode version of the timeline layout',
    color: 'from-slate-800 to-black',
    borderColor: 'border-slate-700',
    featured: false
  },
  {
    id: 'modern-sidebar-teal',
    name: 'Modern Teal',
    category: 'Creative',
    description: 'Teal accent sidebar for a fresh look',
    color: 'from-teal-500/20 to-emerald-500/20',
    borderColor: 'border-teal-500/50',
    featured: false
  },
  {
    id: 'clean-professional-classic',
    name: 'Corporate Classic',
    category: 'Corporate',
    description: 'Traditional layout with serif fonts',
    color: 'from-gray-200 to-slate-200',
    borderColor: 'border-slate-300',
    featured: false
  }
]

export function TemplateSelector({ onClose, onSelect }: TemplateSelectorProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass rounded-2xl border border-white/20 w-full max-w-6xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div>
              <h2 className="text-2xl font-bold">Choose a Template</h2>
              <p className="text-sm text-white/60 mt-1">
                All templates are ATS-optimized and fully customizable
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Templates Grid */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="group relative cursor-pointer"
                >
                  {/* Featured Badge */}
                  {template.featured && (
                    <div className="absolute -top-2 -right-2 z-10">
                      <div className="glass rounded-full px-3 py-1 border border-violet-500/50 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-violet-400" />
                        <span className="text-xs font-semibold">Featured</span>
                      </div>
                    </div>
                  )}

                  {/* Template Card */}
                  <div className={`relative aspect-[8.5/11] rounded-xl bg-gradient-to-br ${template.color} border ${template.borderColor} overflow-hidden transition-all group-hover:border-violet-500/50`}>
                    {/* Preview Overlay */}
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />

                    {/* Mock Content */}
                    <div className="absolute inset-0 p-6 space-y-4">
                      <div className="h-16 bg-white/10 rounded" />
                      <div className="h-2 bg-white/10 rounded w-3/4" />
                      <div className="h-2 bg-white/10 rounded w-1/2" />
                      <div className="space-y-2 mt-8">
                        <div className="h-2 bg-white/10 rounded" />
                        <div className="h-2 bg-white/10 rounded" />
                        <div className="h-2 bg-white/10 rounded w-4/5" />
                      </div>
                      <div className="space-y-2 mt-8">
                        <div className="h-2 bg-white/10 rounded" />
                        <div className="h-2 bg-white/10 rounded w-3/4" />
                      </div>
                    </div>

                    {/* Hover Action */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        className="btn-premium bg-gradient-to-r from-violet-600 to-purple-600"
                        onClick={() => {
                          onSelect(template.id)
                          onClose()
                        }}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Use Template
                      </Button>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold">{template.name}</h3>
                      <span className="text-xs text-white/50">{template.category}</span>
                    </div>
                    <p className="text-sm text-white/60">{template.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Start from Scratch Option */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 glass rounded-xl border border-white/20 p-8 text-center"
            >
              <h3 className="text-xl font-bold mb-2">Start from Scratch</h3>
              <p className="text-white/60 mb-6">
                Create a completely custom resume with full design freedom
              </p>
              <Button
                variant="outline"
                className="border-white/20 hover:bg-white/5"
                onClick={onClose}
              >
                Blank Canvas
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
