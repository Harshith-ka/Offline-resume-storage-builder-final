import { useCallback, useState, useEffect } from 'react'
import { motion, Reorder } from 'framer-motion'
import { GripVertical, Trash2, Edit, Copy, Eye, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ModernSidebar } from '@/components/templates/ModernSidebar'
import { MinimalTimeline } from '@/components/templates/MinimalTimeline'
import { CleanProfessional } from '@/components/templates/CleanProfessional'

interface Section {
  id: string
  type: string
  title: string
  content: any
  position: { x: number; y: number }
  size: { width: number; height: number }
}

interface ResumeCanvasProps {
  data: any
  onChange: (data: any) => void
  activeSection: string | null
  onSelectSection: (id: string | null) => void
}

export function ResumeCanvas({
  data,
  onChange,
  activeSection,
  onSelectSection
}: ResumeCanvasProps) {
  // Removed local state to fix desync issues
  const sections = data.sections || [];

  const handleReorder = (newSections: any[]) => {
    onChange({ ...data, sections: newSections });
  };

  const updateSectionContent = (id: string, field: string, value: string) => {
    onChange({
      ...data,
      sections: sections.map((s: any) =>
        s.id === id
          ? { ...s, content: { ...s.content, [field]: value } }
          : s
      )
    });
  };

  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit')

  // Switch to preview automatically only initially if template is present
  useEffect(() => {
    if (data.templateId && viewMode === 'edit') {
      // Optional: could auto-switch, but let's keep user control
      // setViewMode('preview') 
    }
  }, [data.templateId])

  const renderTemplate = () => {
    const templateId = data.templateId;
    const templateData = {
      personal: data.personal || {},
    };
    const templateSections = sections; // Use the live sections

    if (templateId === 'modern-sidebar') {
      return <ModernSidebar data={templateData} sections={templateSections} />;
    }
    if (templateId === 'minimal-timeline') {
      return <MinimalTimeline data={templateData} sections={templateSections} />;
    }
    if (templateId === 'clean-professional') {
      return <CleanProfessional data={templateData} sections={templateSections} />;
    }
    // New Variants
    if (templateId === 'minimal-timeline-dark') {
      return <MinimalTimeline data={templateData} sections={templateSections} darkMode={true} />;
    }
    if (templateId === 'modern-sidebar-teal') {
      return <ModernSidebar data={templateData} sections={templateSections} headerColor="#0d9488" />; // Teal-600
    }
    if (templateId === 'clean-professional-classic') {
      return <CleanProfessional data={templateData} sections={templateSections} font="serif" />;
    }
    return null;
  };

  const currentTemplate = renderTemplate();

  const handleDeleteSection = useCallback((id: string) => {
    onChange({
      ...data,
      sections: sections.filter((s: any) => s.id !== id)
    })
    onSelectSection(null)
  }, [data, sections, onChange, onSelectSection])

  const handleDuplicateSection = useCallback((id: string) => {
    const section = sections.find((s: any) => s.id === id)
    if (section) {
      const newSection = {
        ...section,
        id: `${Date.now()}`,
        position: { x: section.position.x, y: section.position.y + 50 }
      }
      onChange({
        ...data,
        sections: [...sections, newSection]
      })
    }
  }, [data, sections, onChange])

  return (
    <div className="relative">
      {/* View Toggle */}
      <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-[#1a1a1a] p-1.5 rounded-full shadow-xl flex gap-1 border border-white/10 z-50">
        <Button
          size="sm"
          variant={viewMode === 'edit' ? 'default' : 'ghost'}
          onClick={() => setViewMode('edit')}
          className={`rounded-full px-6 transition-all ${viewMode === 'edit' ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-500/25' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
        >
          <Edit className="w-4 h-4 mr-2" />
          Editor
        </Button>
        <Button
          size="sm"
          variant={viewMode === 'preview' ? 'default' : 'ghost'}
          onClick={() => setViewMode('preview')}
          className={`rounded-full px-6 transition-all ${viewMode === 'preview' ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-500/25' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
        >
          <Eye className="w-4 h-4 mr-2" />
          Preview
        </Button>
      </div>

      {/* Template Preview Mode */}
      {viewMode === 'preview' && currentTemplate ? (
        <div id="resume-content" className="relative shadow-2xl animate-in fade-in zoom-in duration-300">
          {currentTemplate}
          {/* Overlay to switch back to edit */}
          <div className="absolute top-4 right-4 z-10">
            <Button size="sm" className="bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 text-black" onClick={() => setViewMode('edit')}>
              <Edit className="w-4 h-4 mr-2" />
              Back to Edit
            </Button>
          </div>
        </div>
      ) : (
        /* Editor Mode (Draggable Canvas) */
        <motion.div
          id="resume-content"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white text-black rounded-lg shadow-2xl overflow-hidden min-h-[11in] relative transform-gpu transition-all"
          style={{
            width: '8.5in',
            margin: '0 auto'
          }}
          onClick={() => onSelectSection(null)}
        >
          {/* Grid Background for Alignment - Canva like feel */}
          <div
            className="absolute inset-0 pointer-events-none opacity-5"
            style={{
              backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          />

          {/* Header Section (Fixed at top usually, but editable) */}
          <div className="p-8 border-b border-dashed border-gray-200 hover:bg-violet-50/50 transition-colors group relative" onClick={(e) => { e.stopPropagation(); onSelectSection('header'); }}>
            <h1 className="text-4xl font-bold mb-2">
              <input
                className="bg-transparent border-none outline-none w-full placeholder:text-gray-300 focus:bg-violet-50/50 rounded px-1 -ml-1 transition-colors"
                value={data.personal?.name || ''}
                placeholder="Your Name Here"
                onChange={(e) => onChange({ ...data, personal: { ...data.personal, name: e.target.value } })}
              />
            </h1>
            <div className="flex gap-4 text-gray-600">
              <input
                className="bg-transparent border-none outline-none w-auto placeholder:text-gray-300 focus:bg-violet-50/50 rounded px-1 -ml-1 transition-colors"
                value={data.personal?.email || ''}
                placeholder="name@example.com"
                onChange={(e) => onChange({ ...data, personal: { ...data.personal, email: e.target.value } })}
              />
              <span>•</span>
              <input
                className="bg-transparent border-none outline-none w-auto placeholder:text-gray-300 focus:bg-violet-50/50 rounded px-1 -ml-1 transition-colors"
                value={data.personal?.phone || ''}
                placeholder="+1 234 567 890"
                onChange={(e) => onChange({ ...data, personal: { ...data.personal, phone: e.target.value } })}
              />
            </div>
          </div>

          {/* Draggable Sections */}
          <Reorder.Group
            axis="y"
            values={sections}
            onReorder={handleReorder}
            className="relative p-8 space-y-4 min-h-[500px]"
          >
            {sections.map((section: any) => (
              <Reorder.Item
                key={section.id}
                value={section}
                className={`group relative bg-white border-2 rounded-xl p-6 cursor-move transition-all ${activeSection === section.id
                  ? 'border-violet-500 shadow-xl scale-[1.01] z-10 ring-4 ring-violet-500/10'
                  : 'border-transparent hover:border-violet-200 hover:shadow-lg'
                  }`}
                onClick={(e: React.MouseEvent) => {
                  e.stopPropagation();
                  onSelectSection(section.id);
                }}
                whileDrag={{ scale: 1.05, cursor: 'grabbing', boxShadow: '0px 20px 40px rgba(0,0,0,0.1)' }}
              >
                {/* Drag Handle - Canva style floating */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing p-2 bg-white shadow-md rounded-full border border-gray-100 text-gray-400 hover:text-violet-600">
                  <GripVertical className="w-4 h-4" />
                </div>

                {/* Section Header */}
                <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-2">
                  <input
                    className="font-bold text-lg text-violet-600 bg-transparent border-none outline-none placeholder:text-violet-300 focus:ring-2 focus:ring-violet-500/20 rounded px-1"
                    value={section.title}
                    onChange={(e) => {
                      handleReorder(sections.map((s: any) => s.id === section.id ? { ...s, title: e.target.value } : s))
                    }}
                  />

                  {/* Section Controls */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-sm rounded-lg border border-gray-100 p-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDuplicateSection(section.id)
                      }}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-gray-400 hover:text-red-600 hover:bg-red-50"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteSection(section.id)
                      }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                {/* Section Content - Inline Editable */}
                <div className="space-y-3">
                  {section.type === 'education' && (
                    <div className="space-y-1">
                      <div className="flex gap-4">
                        <input
                          className="font-semibold w-full bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1"
                          value={section.content.school || ''}
                          onChange={(e) => updateSectionContent(section.id, 'school', e.target.value)}
                          placeholder="University / School Name"
                        />
                        <input
                          className="text-sm text-gray-500 w-[150px] text-right bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1"
                          value={section.content.period || ''}
                          onChange={(e) => updateSectionContent(section.id, 'period', e.target.value)}
                          placeholder="2018 - 2022"
                        />
                      </div>
                      <div className="flex gap-4">
                        <input
                          className="text-sm text-gray-600 w-full bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1"
                          value={section.content.degree || ''}
                          onChange={(e) => updateSectionContent(section.id, 'degree', e.target.value)}
                          placeholder="Degree / Major"
                        />
                      </div>
                    </div>
                  )}
                  {section.type === 'experience' && (
                    <div className="space-y-2">
                      <div className="flex gap-4">
                        <input
                          className="font-semibold w-full bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1"
                          value={section.content.title || ''}
                          onChange={(e) => updateSectionContent(section.id, 'title', e.target.value)}
                          placeholder="Job Title"
                        />
                        <input
                          className="text-sm text-gray-500 w-[150px] text-right bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1"
                          value={section.content.period || ''}
                          onChange={(e) => updateSectionContent(section.id, 'period', e.target.value)}
                          placeholder="Jan 2022 - Present"
                        />
                      </div>
                      <div className="flex gap-4">
                        <input
                          className="text-sm text-gray-600 w-full bg-transparent border-none outline-none focus:bg-gray-50 rounded px-1"
                          value={section.content.company || ''}
                          onChange={(e) => updateSectionContent(section.id, 'company', e.target.value)}
                          placeholder="Company Name"
                        />
                      </div>
                      <textarea
                        className="w-full text-sm text-gray-600 bg-transparent border-none outline-none focus:bg-gray-50 rounded p-1 resize-none"
                        rows={3}
                        value={Array.isArray(section.content.points) ? section.content.points.join('\n') : (section.content.description || '')}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                          const points = e.target.value.split('\n');
                          onChange({
                            ...data,
                            sections: sections.map((s: any) =>
                              s.id === section.id
                                ? { ...s, content: { ...s.content, points } }
                                : s
                            )
                          });
                        }}
                        placeholder="Key achievements (one per line)..."
                      />
                    </div>
                  )}

                  {/* Generic Text Area for others */}
                  {['summary', 'custom', 'items', 'projects'].some(t => section.type === t || !['education', 'experience'].includes(section.type)) && (
                    <textarea
                      className="w-full text-sm text-gray-600 bg-transparent border-none outline-none focus:bg-gray-50 rounded p-1 resize-none"
                      rows={3}
                      value={section.content.description || section.content.text || (Array.isArray(section.content.items) ? section.content.items.join(', ') : '') || ''}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                        // Simple mapper for generic fields
                        if (section.type === 'summary') updateSectionContent(section.id, 'text', e.target.value);
                        else if (section.type === 'skills') {
                          const newItems = e.target.value.split(','); // Use var to allow string[] type inference or cast if needed in update
                          // Since updateSectionContent only takes string, we need to bypass it or handle array
                          onChange({
                            ...data,
                            sections: sections.map((s: any) =>
                              s.id === section.id
                                ? { ...s, content: { ...s.content, items: newItems } }
                                : s
                            )
                          });
                        }
                        else updateSectionContent(section.id, 'description', e.target.value);
                      }}
                      placeholder="Type your details here..."
                    />
                  )}
                </div>

                {/* Resize Handle (Visual Only for now) */}
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-violet-500/20 rounded-tl-lg cursor-se-resize opacity-0 group-hover:opacity-100 transition-opacity" />
              </Reorder.Item>
            ))}
          </Reorder.Group>

          {/* Empty State */}
          {sections.length === 0 && (
            <div className="flex items-center justify-center p-12 border-2 border-dashed border-gray-200 rounded-xl m-8">
              <div className="text-center text-gray-400">
                <Plus className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-lg font-medium">Drop sections here</p>
                <p className="text-sm">or click to add from sidebar</p>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Resume Actions */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <Button variant="outline" className="text-black border-black/20">
          Preview
        </Button>
        <Button variant="outline" className="text-black border-black/20">
          A4 View
        </Button>
        <Button variant="outline" className="text-black border-black/20">
          Letter View
        </Button>
      </div>
    </div>
  )
}
