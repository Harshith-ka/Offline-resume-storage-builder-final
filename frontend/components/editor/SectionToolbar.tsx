'use client'

import { motion } from 'framer-motion'
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  Code,
  Lightbulb,
  Target,
  Languages,
  Heart,
  Star,
  Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SectionToolbarProps {
  onAddSection: (type: string) => void
}

const sectionTypes = [
  { id: 'personal', label: 'Personal Info', icon: User, color: 'from-blue-500 to-cyan-500' },
  { id: 'education', label: 'Education', icon: GraduationCap, color: 'from-purple-500 to-pink-500' },
  { id: 'experience', label: 'Experience', icon: Briefcase, color: 'from-orange-500 to-red-500' },
  { id: 'projects', label: 'Projects', icon: Code, color: 'from-green-500 to-emerald-500' },
  { id: 'skills', label: 'Skills', icon: Star, color: 'from-yellow-500 to-amber-500' },
  { id: 'internships', label: 'Internships', icon: Lightbulb, color: 'from-indigo-500 to-blue-500' },
  { id: 'achievements', label: 'Achievements', icon: Award, color: 'from-violet-500 to-purple-500' },
  { id: 'certifications', label: 'Certifications', icon: Award, color: 'from-pink-500 to-rose-500' },
  { id: 'languages', label: 'Languages', icon: Languages, color: 'from-cyan-500 to-teal-500' },
  { id: 'interests', label: 'Interests', icon: Heart, color: 'from-red-500 to-pink-500' },
  { id: 'summary', label: 'Summary', icon: Target, color: 'from-teal-500 to-green-500' }
]

export function SectionToolbar({ onAddSection }: SectionToolbarProps) {
  return (
    <div className="space-y-2">
      {sectionTypes.map((section, index) => (
        <motion.div
          key={section.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Button
            variant="ghost"
            className="w-full justify-start group hover:bg-white/5"
            onClick={() => onAddSection(section.id)}
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${section.color} flex items-center justify-center mr-3 group-hover:scale-110 transition-transform`}>
              <section.icon className="w-4 h-4 text-white" />
            </div>
            <span className="flex-1 text-left">{section.label}</span>
            <Plus className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Button>
        </motion.div>
      ))}

      <div className="pt-4 mt-4 border-t border-white/10">
        <Button
          variant="outline"
          className="w-full border-white/20 hover:bg-white/5"
          onClick={() => onAddSection('custom')}
        >
          <Plus className="w-4 h-4 mr-2" />
          Custom Section
        </Button>
      </div>
    </div>
  )
}
