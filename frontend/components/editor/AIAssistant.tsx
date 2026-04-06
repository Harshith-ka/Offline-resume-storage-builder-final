'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Sparkles,
  Wand2,
  FileText,
  BarChart3,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AIAssistantProps {
  onClose: () => void
  resumeData?: any
}

export function AIAssistant({ onClose, resumeData }: AIAssistantProps) {
  const [activeTab, setActiveTab] = useState<'write' | 'improve' | 'score' | 'summarize'>('write')
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [scoreData, setScoreData] = useState<any>(null)

  const features = [
    {
      id: 'write',
      label: 'AI Writing',
      icon: Wand2,
      description: 'Generate professional content for your resume'
    },
    {
      id: 'improve',
      label: 'Enhance',
      icon: Sparkles,
      description: 'Improve existing bullet points and descriptions'
    },
    {
      id: 'score',
      label: 'ATS Score',
      icon: BarChart3,
      description: 'Check ATS compatibility and get suggestions'
    },
    {
      id: 'summarize',
      label: 'Summarize',
      icon: FileText,
      description: 'Generate a professional summary for your resume'
    }
  ]

  const handleGenerate = async () => {
    setLoading(true)
    setResult(null)
    setScoreData(null)

    try {
      if (activeTab === 'score') {
        const resumeText = input || JSON.stringify(resumeData)
        const response = await fetch('http://localhost:8000/api/ai/ats-score', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            resume_text: resumeText,
            job_description: input && input !== resumeText ? input : undefined
          }),
        })
        const data = await response.json()
        if (data.success) {
          setScoreData(data.score)
        } else {
          setResult(`Error: ${data.error || 'Failed to get score'}`)
        }
      } else {
        const response = await fetch('http://localhost:8000/api/ai/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: input,
            type: activeTab,
            context: `User resume data: ${JSON.stringify(resumeData?.personal)}`
          }),
        })
        const data = await response.json()
        if (data.success) {
          setResult(data.content)
        } else {
          setResult(`Error: ${data.error || 'Failed to generate content'}`)
        }
      }
    } catch (error) {
      setResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass rounded-2xl border border-white/20 w-full max-w-3xl max-h-[80vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold">AI Assistant</h2>
                <p className="text-sm text-white/60">Enhance your resume with AI</p>
              </div>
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

          {/* Feature Tabs */}
          <div className="flex gap-2 p-6 pb-0">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setActiveTab(feature.id as any)}
                className={`flex-1 p-4 rounded-xl transition-all ${activeTab === feature.id
                  ? 'bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/50'
                  : 'glass border border-white/10 hover:border-white/20'
                  }`}
              >
                <feature.icon className={`w-5 h-5 mx-auto mb-2 ${activeTab === feature.id ? 'text-violet-400' : 'text-white/60'
                  }`} />
                <div className="text-sm font-semibold">{feature.label}</div>
                <div className="text-xs text-white/50 mt-1">{feature.description}</div>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {activeTab === 'write' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    What would you like to write about?
                  </label>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="E.g., Frontend developer internship at TechCorp where I built React components..."
                    className="w-full h-32 bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={loading || !input}
                  className="w-full btn-premium bg-gradient-to-r from-violet-600 to-purple-600"
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="mr-2"
                      >
                        <Sparkles className="w-4 h-4" />
                      </motion.div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Content
                    </>
                  )}
                </Button>
              </div>
            )}

            {activeTab === 'improve' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Paste your existing content
                  </label>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Paste your bullet points or descriptions here..."
                    className="w-full h-32 bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={loading || !input}
                  className="w-full btn-premium bg-gradient-to-r from-violet-600 to-purple-600"
                >
                  <Wand2 className="w-4 h-4 mr-2" />
                  Enhance Content
                </Button>
              </div>
            )}

            {activeTab === 'summarize' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Paste your experience or details to summarize
                  </label>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="E.g., I have worked as a software engineer for 5 years, using React and Node.js..."
                    className="w-full h-32 bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <Button
                  onClick={handleGenerate}
                  disabled={loading || !input}
                  className="w-full btn-premium bg-gradient-to-r from-violet-600 to-purple-600"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Summary
                </Button>
              </div>
            )}

            {activeTab === 'score' && (
              <div className="space-y-4">
                <div className="glass rounded-xl p-6 border border-white/10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm text-white/60">ATS Compatibility Score</span>
                    <div className={`text-4xl font-bold ${scoreData ? 'text-green-400' : 'text-white/20'}`}>
                      {scoreData ? `${scoreData.overall_score}/100` : '--/100'}
                    </div>
                  </div>

                  {!scoreData && !loading && (
                    <div className="text-center py-8">
                      <p className="text-sm text-white/40 mb-4">Click below to analyze your current resume against ATS standards.</p>
                      <Button
                        onClick={handleGenerate}
                        className="bg-violet-600 hover:bg-violet-700"
                      >
                        Analyze Now
                      </Button>
                    </div>
                  )}

                  {scoreData && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="text-xs text-white/40 uppercase mb-1">Keywords</div>
                          <div className="font-bold text-violet-400">{scoreData.keyword_score}%</div>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="text-xs text-white/40 uppercase mb-1">Formatting</div>
                          <div className="font-bold text-blue-400">{scoreData.formatting_score}%</div>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-white/5 border border-white/10">
                          <div className="text-xs text-white/40 uppercase mb-1">Length</div>
                          <div className="font-bold text-emerald-400">{scoreData.length_score}%</div>
                        </div>
                      </div>

                      <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2">
                        {scoreData.suggestions.map((suggestion: any, i: number) => (
                          <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                            {suggestion.severity === 'high' ? (
                              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5" />
                            ) : (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5" />
                            )}
                            <div className="flex-1">
                              <div className="text-sm font-medium">{suggestion.message}</div>
                              <div className="text-xs text-white/40 mt-1">Impact: +{suggestion.impact} points</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Button
                        onClick={handleGenerate}
                        variant="outline"
                        className="w-full border-white/10 hover:bg-white/5 text-xs text-white/60"
                      >
                        Refresh Analysis
                      </Button>
                    </div>
                  )}

                  {loading && (
                    <div className="text-center py-8">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="mx-auto w-8 h-8 mb-4 text-violet-500"
                      >
                        <Sparkles className="w-8 h-8" />
                      </motion.div>
                      <p className="text-sm text-white/60">Analyzing your resume structure...</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Result Display */}
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-xl p-6 border border-violet-500/30"
              >
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="font-semibold">Generated Content</span>
                </div>
                <div className="bg-white/5 rounded-lg p-4 font-mono text-sm whitespace-pre-wrap">
                  {result}
                </div>
                <div className="flex gap-2 mt-4">
                  <Button className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600">
                    <FileText className="w-4 h-4 mr-2" />
                    Use This Content
                  </Button>
                  <Button variant="outline" className="border-white/20">
                    Regenerate
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
