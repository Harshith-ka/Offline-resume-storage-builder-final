'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, ChevronRight, Briefcase, GraduationCap, Users, Building2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { emailTemplates, EmailTemplate } from '@/lib/email-templates';
import { EmailEditor } from '@/components/email/EmailEditor';

// Mock resume data for preview - in real app would come from Context/Store
const MOCK_RESUME_DATA = {
    personal: {
        name: 'Harshith',
        email: 'harshith@example.com',
        phone: '+91 9876543210',
        portfolio: 'harshith.dev',
    },
    education: [
        { school: 'IIT Bombay', degree: 'B.Tech Computer Science' }
    ],
    skills: ['React', 'Next.js', 'Python', 'FastAPI'],
};

export default function EmailAssistantPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>('Internship');
    const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);

    const categories = [
        { id: 'Internship', icon: GraduationCap, label: 'Internships' },
        { id: 'Job', icon: Briefcase, label: 'Jobs' },
        { id: 'Company', icon: Building2, label: 'Company / HR' },
        { id: 'Networking', icon: Users, label: 'Networking' },
    ];

    const filteredTemplates = emailTemplates.filter(t => t.category === selectedCategory);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
            {/* Navbar */}
            <nav className="border-b border-white/10 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/">
                            <Button variant="ghost" size="icon" className="hover:bg-white/10 text-white">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <Mail className="w-5 h-5 text-violet-400" />
                            <span className="font-semibold text-lg">Email Assistant</span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Content */}
            <div className="flex flex-1 overflow-hidden h-[calc(100vh-64px)]">
                {/* Sidebar */}
                <div className="w-80 border-r border-white/10 bg-[#111] overflow-y-auto">
                    <div className="p-4">
                        <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4 px-2">Categories</h2>
                        <div className="space-y-1 mb-8">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={cn(
                                        "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all",
                                        selectedCategory === cat.id
                                            ? "bg-violet-500/20 text-violet-300"
                                            : "text-white/60 hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    <cat.icon className="w-4 h-4" />
                                    {cat.label}
                                    {selectedCategory === cat.id && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
                                </button>
                            ))}
                        </div>

                        <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4 px-2">Templates</h2>
                        <div className="space-y-2">
                            {filteredTemplates.map((template) => (
                                <motion.div
                                    key={template.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    onClick={() => setSelectedTemplate(template)}
                                    className={cn(
                                        "p-3 rounded-lg border cursor-pointer transition-all text-left group",
                                        selectedTemplate?.id === template.id
                                            ? "bg-violet-500/10 border-violet-500/50"
                                            : "bg-[#1a1a1a] border-white/10 hover:border-white/20"
                                    )}
                                >
                                    <h3 className={cn(
                                        "font-medium text-sm mb-1 group-hover:text-violet-300 transition-colors",
                                        selectedTemplate?.id === template.id ? "text-violet-300" : "text-white"
                                    )}>
                                        {template.title}
                                    </h3>
                                    <div className="flex flex-wrap gap-1">
                                        {template.tags.map(tag => (
                                            <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/50 border border-white/5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Editor Area */}
                <div className="flex-1 p-6 bg-[#0a0a0a] overflow-hidden">
                    <EmailEditor template={selectedTemplate} resumeData={MOCK_RESUME_DATA} />
                </div>
            </div>
        </div>
    );
}
