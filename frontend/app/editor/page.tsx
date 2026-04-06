'use client'

import { useState, useCallback, useEffect } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { motion } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import {
  Save,
  Download,
  Sparkles,
  Plus,
  Trash2,
  Eye,
  FileText,
  Layers,
  Settings,
  Zap,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ResumeCanvas } from '@/components/editor/ResumeCanvas'
import { SectionToolbar } from '@/components/editor/SectionToolbar'
import { AIAssistant } from '@/components/editor/AIAssistant'
import { TemplateSelector } from '@/components/editor/TemplateSelector'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export default function EditorPage() {
  const searchParams = useSearchParams()
  const initialTemplateId = searchParams.get('template') || 'modern-sidebar'

  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [showAI, setShowAI] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [resumeData, setResumeData] = useState<{
    personal: {
      name: string;
      email: string;
      phone: string;
      location: string;
      linkedin: string;
      portfolio: string;
      title?: string;
      photo?: string;
    },
    sections: any[],
    templateId?: string
  }>({
    personal: {
      name: 'Alex Morgan',
      email: 'alex.morgan@example.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/alexmorgan',
      portfolio: 'alexmorgan.dev',
      title: 'Senior Software Engineer'
    },
    sections: [
      {
        id: 'summary-1',
        type: 'summary',
        title: 'Professional Summary',
        content: { text: 'Passionate software engineer with 5+ years of experience building scalable web applications. Expert in React, Node.js, and cloud architecture. Proven track record of leading teams and delivering high-quality products.' }
      },
      {
        id: 'exp-1',
        type: 'experience',
        title: 'Work Experience',
        content: {
          title: 'Senior Frontend Developer',
          company: 'Tech Solutions Inc.',
          period: '2021 - Present',
          points: [
            'Led the migration of a legacy monolithic application to a micro-frontend architecture using Next.js.',
            'Improved site performance by 40% through code splitting and image optimization.',
            'Mentored 3 junior developers and conducted code reviews.'
          ]
        }
      },
      {
        id: 'exp-2',
        type: 'experience',
        title: '', // Handled by grouping usually, or individual items don't have titles in some templates? No, let's keep it consistent
        content: {
          title: 'Software Developer',
          company: 'Creative Agency',
          period: '2018 - 2021',
          points: [
            'Developed interactive marketing campaigns for Fortune 500 clients.',
            'Collaborated with designers to implement pixel-perfect UIs.',
            'Integrated third-party APIs for payment processing and analytics.'
          ]
        }
      },
      {
        id: 'edu-1',
        type: 'education',
        title: 'Education',
        content: {
          school: 'University of California, Berkeley',
          degree: 'B.S. Computer Science',
          period: '2014 - 2018'
        }
      },
      {
        id: 'skills-1',
        type: 'skills',
        title: 'Skills',
        content: { items: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'GraphQL', 'AWS'] }
      }
    ],
    templateId: initialTemplateId // Initialize with URL param
  })

  // Update template if URL changes or load AI data
  useEffect(() => {
    const mode = searchParams.get('mode')
    const templateParam = searchParams.get('template')

    if (mode === 'ai-generated') {
      const savedResume = localStorage.getItem('ai_generated_resume')
      if (savedResume) {
        try {
          const parsed = JSON.parse(savedResume)
          setResumeData(prev => ({
            ...prev,
            ...parsed,
            templateId: templateParam || prev.templateId || 'modern-sidebar'
          }))
          // Clear it so it doesn't reload on every mount if we don't want it to
          // localStorage.removeItem('ai_generated_resume')
        } catch (e) {
          console.error('Failed to parse AI resume', e)
        }
      }
    } else if (templateParam && templateParam !== resumeData.templateId) {
      setResumeData(prev => ({ ...prev, templateId: templateParam }))
    }
  }, [searchParams])

  const handleSave = useCallback(async () => {
    setIsSaving(true)
    try {
      const response = await fetch('http://localhost:8000/api/resumes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: resumeData.personal.name ? `${resumeData.personal.name}'s Resume` : 'Untitled Resume',
          personal_info: resumeData.personal,
          sections: resumeData.sections.map(s => ({
            id: s.id,
            type: s.type,
            title: s.title,
            content: s.content,
            position: s.position || { x: 0, y: 0 },
            size: s.size || { width: 100, height: 100 }
          })),
          template_id: resumeData.templateId
        })
      })

      if (response.ok) {
        alert('Resume saved successfully!')
      } else {
        const err = await response.json()
        alert(`Failed to save: ${err.detail || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('Error saving resume:', error)
      alert('Error saving resume. Is the backend running?')
    } finally {
      setIsSaving(false)
    }
  }, [resumeData])


  const handleExport = useCallback(async () => {
    const element = document.getElementById('resume-content')
    if (!element) return

    setIsExporting(true)
    try {
      const canvas = await html2canvas(element, {
        scale: 2, // High quality
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2]
      })

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2)
      pdf.save(`${resumeData.personal.name || 'resume'}.pdf`)
    } catch (error) {
      console.error('Export failed:', error)
      alert('Export failed. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }, [resumeData.personal.name])

  const handleAddSection = useCallback((type: string) => {
    let newSection: any = {
      id: `${Date.now()}`,
      type,
      title: type.charAt(0).toUpperCase() + type.slice(1),
      position: { x: 0, y: 0 },
      size: { width: 100, height: 100 }
    };

    // Define defaults based on type
    switch (type) {
      case 'education':
        newSection.title = 'Education';
        newSection.content = { school: 'University Name', degree: 'Bachelor of Science', period: '2020 - 2024' };
        break;
      case 'experience':
        newSection.title = 'Work Experience';
        newSection.content = { title: 'Job Title', company: 'Company Name', period: '2023 - Present', points: ['Key achievement'] };
        break;
      case 'skills':
        newSection.title = 'Skills';
        newSection.content = { items: ['JavaScript', 'React', 'Node.js'] };
        break;
      case 'summary':
        newSection.title = 'Professional Summary';
        newSection.content = { text: 'A brief summary of your background.' };
        break;
      case 'projects':
        newSection.title = 'Projects';
        newSection.content = { name: 'Project Name', description: 'Description', tech: 'Stack' };
        break;
      case 'custom':
        newSection.title = 'Custom Section';
        newSection.content = { description: 'Content goes here' };
        break;
      default:
        newSection.content = { description: 'Details' };
    }

    setResumeData(prev => ({
      ...prev,
      sections: [...prev.sections, newSection]
    }));
  }, []);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        {/* Top Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
        >
          <div className="container mx-auto px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/">
                  <Button variant="ghost" size="icon">
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                </Link>
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-violet-400" />
                  <span className="font-semibold">Untitled Resume</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTemplates(true)}
                  className="text-white/70 hover:text-white"
                >
                  <Layers className="w-4 h-4 mr-2" />
                  Templates
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAI(true)}
                  className="text-white/70 hover:text-white"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Assistant
                </Button>
                <div className="w-px h-6 bg-white/10 mx-2" />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="text-white/70 hover:text-white"
                >
                  <Save className={`w-4 h-4 mr-2 ${isSaving ? 'animate-spin' : ''}`} />
                  {isSaving ? 'Saving...' : 'Save'}
                </Button>
                <Button
                  size="sm"
                  onClick={handleExport}
                  disabled={isExporting}
                  className="btn-premium bg-gradient-to-r from-violet-600 to-purple-600"
                >
                  <Download className={`w-4 h-4 mr-2 ${isExporting ? 'animate-spin' : ''}`} />
                  {isExporting ? 'Exporting...' : 'Export PDF'}
                </Button>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Main Editor Layout */}
        <div className="flex pt-16 h-screen">
          {/* Left Sidebar - Section Controls */}
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            className="w-80 glass border-r border-white/10 overflow-y-auto"
          >
            <div className="p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-violet-400" />
                Add Sections
              </h2>
              <SectionToolbar onAddSection={handleAddSection} />
            </div>
          </motion.aside>

          {/* Center - Resume Canvas */}
          <main className="flex-1 overflow-y-auto p-8 bg-[#0a0a0a]">
            <div className="max-w-4xl mx-auto">
              <ResumeCanvas
                data={resumeData}
                onChange={setResumeData}
                activeSection={activeSection}
                onSelectSection={setActiveSection}
              />
            </div>
          </main>

          {/* Right Sidebar - Properties Panel */}
          <motion.aside
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            className="w-80 glass border-l border-white/10 overflow-y-auto"
          >
            <div className="p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-violet-400" />
                Properties
              </h2>
              {activeSection ? (
                (() => {
                  const section = resumeData.sections.find((s: any) => s.id === activeSection);
                  if (!section) return null;

                  const updateContent = (key: string, value: any) => {
                    setResumeData(prev => ({
                      ...prev,
                      sections: prev.sections.map((s: any) =>
                        s.id === activeSection
                          ? { ...s, content: { ...s.content, [key]: value } }
                          : s
                      )
                    }))
                  };

                  return (
                    <div className="space-y-4 animate-in slide-in-from-right duration-300">
                      <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                        <label className="text-xs text-white/50 uppercase tracking-wider font-semibold">Section Title</label>
                        <input
                          type="text"
                          value={section.title}
                          onChange={(e) => {
                            setResumeData(prev => ({
                              ...prev,
                              sections: prev.sections.map((s: any) =>
                                s.id === activeSection ? { ...s, title: e.target.value } : s
                              )
                            }))
                          }}
                          className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:outline-none focus:border-violet-500 transition-colors mt-1"
                        />
                      </div>

                      {Object.entries(section.content).map(([key, value]) => {
                        if (key === 'points' && Array.isArray(value)) {
                          return (
                            <div key={key} className="space-y-2">
                              <label className="text-xs text-white/50 uppercase tracking-wider font-semibold block">{key}</label>
                              {value.map((point: string, i: number) => (
                                <div key={i} className="flex gap-2">
                                  <textarea
                                    value={point}
                                    onChange={(e) => {
                                      const newPoints = [...value];
                                      newPoints[i] = e.target.value;
                                      updateContent('points', newPoints);
                                    }}
                                    className="flex-1 bg-white/5 border border-white/10 rounded p-2 text-sm text-white focus:border-violet-500 focus:outline-none min-h-[60px]"
                                  />
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={() => {
                                      const newPoints = value.filter((_, idx) => idx !== i);
                                      updateContent('points', newPoints);
                                    }}
                                    className="text-white/40 hover:text-red-400"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              ))}
                              <Button
                                size="sm"
                                variant="outline"
                                className="w-full border-dashed border-white/20 text-white/60 hover:text-white"
                                onClick={() => updateContent('points', [...value, 'New bullet point'])}
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Point
                              </Button>
                            </div>
                          )
                        }

                        // Simple string fields
                        if (typeof value === 'string') {
                          return (
                            <div key={key}>
                              <label className="text-xs text-white/50 uppercase tracking-wider font-semibold block mb-1">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </label>
                              <input
                                type="text"
                                value={value}
                                onChange={(e) => updateContent(key, e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:border-violet-500 focus:outline-none"
                              />
                            </div>
                          )
                        }
                        return null;
                      })}
                    </div>
                  )
                })()
              ) : (
                <div className="text-center py-12">
                  <Eye className="w-12 h-12 text-white/20 mx-auto mb-4" />
                  <p className="text-sm text-white/40">
                    Select a section to edit its properties
                  </p>
                </div>
              )}
            </div>
          </motion.aside>
        </div>

        {/* AI Assistant Modal */}
        {showAI && (
          <AIAssistant
            onClose={() => setShowAI(false)}
            resumeData={resumeData}
          />
        )}

        {/* Template Selector Modal */}
        {showTemplates && (
          <TemplateSelector
            onClose={() => setShowTemplates(false)}
            onSelect={(id: string) => setResumeData(prev => ({ ...prev, templateId: id }))}
          />
        )}
      </div>
    </DndProvider>
  )
}
