import Dexie, { Table } from 'dexie'

export interface Resume {
  id?: string
  title: string
  personalInfo: {
    name: string
    email: string
    phone: string
    location: string
    linkedin?: string
    portfolio?: string
  }
  sections: Section[]
  templateId?: string
  createdAt: Date
  updatedAt: Date
  version: number
}

export interface Section {
  id: string
  type: string
  title: string
  content: any
  position: { x: number; y: number }
  size: { width: number; height: number }
  order: number
}

export interface ResumeVersion {
  id?: string
  resumeId: string
  version: number
  data: Resume
  createdAt: Date
  description?: string
}

export interface Template {
  id: string
  name: string
  category: string
  description: string
  structure: any
  preview?: string
}

class ResumeDatabase extends Dexie {
  resumes!: Table<Resume, string>
  versions!: Table<ResumeVersion, string>
  templates!: Table<Template, string>

  constructor() {
    super('ResumeBuilderDB')
    
    this.version(1).stores({
      resumes: 'id, title, createdAt, updatedAt',
      versions: 'id, resumeId, version, createdAt',
      templates: 'id, name, category'
    })
  }
}

export const db = new ResumeDatabase()

// Helper functions
export async function createResume(resume: Omit<Resume, 'id' | 'createdAt' | 'updatedAt' | 'version'>): Promise<string> {
  const now = new Date()
  const id = `resume_${Date.now()}`
  
  await db.resumes.add({
    ...resume,
    id,
    createdAt: now,
    updatedAt: now,
    version: 1
  })
  
  // Create initial version
  await createVersion(id, {
    ...resume,
    id,
    createdAt: now,
    updatedAt: now,
    version: 1
  })
  
  return id
}

export async function updateResume(id: string, updates: Partial<Resume>): Promise<void> {
  const resume = await db.resumes.get(id)
  if (!resume) throw new Error('Resume not found')
  
  const updatedResume = {
    ...resume,
    ...updates,
    updatedAt: new Date(),
    version: resume.version + 1
  }
  
  await db.resumes.update(id, updatedResume)
  await createVersion(id, updatedResume)
}

export async function getResume(id: string): Promise<Resume | undefined> {
  return db.resumes.get(id)
}

export async function getAllResumes(): Promise<Resume[]> {
  return db.resumes.orderBy('updatedAt').reverse().toArray()
}

export async function deleteResume(id: string): Promise<void> {
  await db.resumes.delete(id)
  await db.versions.where('resumeId').equals(id).delete()
}

export async function createVersion(resumeId: string, data: Resume, description?: string): Promise<void> {
  await db.versions.add({
    id: `version_${Date.now()}`,
    resumeId,
    version: data.version,
    data,
    createdAt: new Date(),
    description
  })
}

export async function getVersions(resumeId: string): Promise<ResumeVersion[]> {
  return db.versions
    .where('resumeId')
    .equals(resumeId)
    .reverse()
    .sortBy('version')
}

export async function restoreVersion(versionId: string): Promise<void> {
  const version = await db.versions.get(versionId)
  if (!version) throw new Error('Version not found')
  
  await updateResume(version.resumeId, {
    ...version.data,
    version: version.data.version + 1
  })
}

// Initialize default templates
export async function initializeTemplates(): Promise<void> {
  const count = await db.templates.count()
  if (count > 0) return
  
  const defaultTemplates: Template[] = [
    {
      id: 'minimal-student',
      name: 'Minimal Student',
      category: 'No Experience',
      description: 'Clean design perfect for students with no work experience',
      structure: {
        sections: ['personal', 'education', 'skills', 'projects'],
        layout: 'single-column',
        colors: { primary: '#3B82F6', secondary: '#1E40AF' }
      }
    },
    {
      id: 'internship-pro',
      name: 'Internship Pro',
      category: 'With Internships',
      description: 'Highlight your internship experience effectively',
      structure: {
        sections: ['personal', 'summary', 'education', 'internships', 'projects', 'skills'],
        layout: 'two-column',
        colors: { primary: '#8B5CF6', secondary: '#6D28D9' }
      }
    },
    {
      id: 'fresher-elite',
      name: 'Fresher Elite',
      category: 'Professional',
      description: 'Professional template for fresh graduates',
      structure: {
        sections: ['personal', 'summary', 'education', 'experience', 'projects', 'skills', 'achievements'],
        layout: 'two-column',
        colors: { primary: '#EF4444', secondary: '#DC2626' }
      }
    }
  ]
  
  await db.templates.bulkAdd(defaultTemplates)
}

// Export/Import functionality
export async function exportResume(id: string): Promise<string> {
  const resume = await getResume(id)
  if (!resume) throw new Error('Resume not found')
  
  return JSON.stringify(resume, null, 2)
}

export async function importResume(jsonData: string): Promise<string> {
  const resume = JSON.parse(jsonData)
  delete resume.id
  return createResume(resume)
}
