'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Check, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

const templates = [
    {
        id: 'minimal',
        name: 'Minimal Student',
        category: 'No Experience',
        description: 'Clean and simple layout perfect for first-time job seekers.',
        color: 'from-blue-500/20 to-cyan-500/20',
        popular: true
    },
    {
        id: 'internship',
        name: 'Internship Pro',
        category: 'With Internships',
        description: 'Highlights internship experience and academic projects effectively.',
        color: 'from-purple-500/20 to-pink-500/20',
        popular: false
    },
    {
        id: 'fresher',
        name: 'Fresher Elite',
        category: 'Professional',
        description: 'A balanced design for recent graduates entering the corporate world.',
        color: 'from-orange-500/20 to-red-500/20',
        popular: true
    },
    {
        id: 'tech',
        name: 'Technical Focus',
        category: 'Tech/Engineering',
        description: 'Emphasizes technical skills and project portfolios.',
        color: 'from-green-500/20 to-emerald-500/20',
        popular: false
    },
    {
        id: 'creative',
        name: 'Creative Edge',
        category: 'Design/Creative',
        description: 'Unique layout for designers and creative professionals.',
        color: 'from-violet-500/20 to-purple-500/20',
        popular: false
    },
    {
        id: 'business',
        name: 'Business Classic',
        category: 'Business/Management',
        description: 'Traditional yet modern structure for business roles.',
        color: 'from-amber-500/20 to-yellow-500/20',
        popular: false
    }
]

export default function TemplatesPage() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <nav className="border-b border-white/10 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/">
                            <Button variant="ghost" size="icon" className="hover:bg-white/10 text-white">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <span className="font-semibold text-lg">Resume Templates</span>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-12">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Choose Your <span className="text-violet-400">Perfect Style</span>
                    </h1>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto">
                        Professionally crafted templates designed to beat ATS systems and impress hiring managers.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {templates.map((template, index) => (
                        <motion.div
                            key={template.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative bg-[#111] rounded-2xl border border-white/10 overflow-hidden hover:border-violet-500/50 transition-all cursor-pointer"
                        >
                            <div className={`aspect-[4/3] bg-gradient-to-br ${template.color} p-8 flex items-center justify-center relative group-hover:scale-105 transition-transform duration-500`}>
                                <div className="bg-white/90 rounded shadow-2xl w-32 h-44 transform -rotate-3 transition-transform group-hover:rotate-0" />
                                <div className="bg-white rounded shadow-2xl w-32 h-44 absolute transform rotate-6 transition-transform group-hover:rotate-0 translate-x-4" />

                                {template.popular && (
                                    <div className="absolute top-4 right-4 bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-medium border border-yellow-500/50 flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-yellow-300" /> Popular
                                    </div>
                                )}
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <span className="text-xs font-medium text-violet-400 mb-1 block">{template.category}</span>
                                        <h3 className="text-xl font-bold text-white">{template.name}</h3>
                                    </div>
                                </div>
                                <p className="text-white/60 text-sm mb-6 line-clamp-2">
                                    {template.description}
                                </p>

                                <Link href="/editor">
                                    <Button className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/5">
                                        Use This Template
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    )
}
