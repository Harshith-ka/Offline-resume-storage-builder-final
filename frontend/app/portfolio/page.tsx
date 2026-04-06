'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Monitor, Download, Code, Globe, Layout, Palette, Zap, Grid, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { developerTemplate } from '@/lib/portfolio-templates/developer';
import { designerTemplate } from '@/lib/portfolio-templates/designer';
import { minimalTemplate } from '@/lib/portfolio-templates/minimal';
import { modernTemplate } from '@/lib/portfolio-templates/modern';
import { brutalistTemplate } from '@/lib/portfolio-templates/brutalist';

const MOCK_RESUME_DATA = {
    personal: {
        name: 'Harshith',
        email: 'harshith@example.com',
        phone: '+91 9876543210',
        portfolio: 'harshith.dev',
        title: 'Full Stack Engineer',
        about: 'I build accessible, pixel-perfect, and performant web applications. I enjoy creating software that solves real-world problems.',
        location: 'Bangalore, India'
    },
    education: [
        { school: 'IIT Bombay', degree: 'B.Tech Computer Science', period: '2020-2024' }
    ],
    experience: [
        {
            company: 'TechCorp Inc.',
            role: 'Software Engineer Intern',
            period: 'Summer 2023',
            description: 'Built high-performance API services using Go and reduced latency by 30%.'
        },
        {
            company: 'StartUp Lab',
            role: 'Frontend Developer',
            period: '2022 - 2023',
            description: 'Led the UI redesign using React/Next.js, improving user retention by 15%.'
        }
    ],
    projects: [
        {
            name: 'AI Resume Builder',
            description: 'An intelligent resume creation tool with auto-formatting and AI suggestions.',
            tech: ['React', 'OpenAI API', 'Tailwind'],
            link: '#'
        },
        {
            name: 'E-Commerce Dashboard',
            description: 'Real-time analytics dashboard for store owners to track sales and inventory.',
            tech: ['Next.js', 'Supabase', 'Recharts'],
            link: '#'
        },
        {
            name: 'TaskMaster',
            description: 'Collaborative project management tool with real-time sockets.',
            tech: ['Node.js', 'Socket.io', 'Redis'],
            link: '#'
        }
    ],
    skills: ['React', 'Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS', 'TypeScript'],
};

const templates = [
    {
        id: 'developer',
        name: 'DevPortfolio',
        category: 'Developer',
        icon: Code,
        description: 'Dark mode, code-centric design for engineers.',
        generator: developerTemplate,
        color: 'cyan'
    },
    {
        id: 'modern',
        name: 'Bento Grid',
        category: 'Modern',
        icon: Grid,
        description: 'Trendy grid-based layout for product designers.',
        generator: modernTemplate,
        color: 'blue'
    },
    {
        id: 'designer',
        name: 'Creative Studio',
        category: 'Creative',
        icon: Palette,
        description: 'Bold typography and high contrast for designers.',
        generator: designerTemplate,
        color: 'pink'
    },
    {
        id: 'brutalist',
        name: 'Neo Brutalist',
        category: 'Creative',
        icon: Terminal,
        description: 'Raw, high-contrast, terminal-inspired aesthetic.',
        generator: brutalistTemplate,
        color: 'yellow'
    },
    {
        id: 'minimal',
        name: 'Zen Minimal',
        category: 'Minimal',
        icon: Layout,
        description: 'Clean, distraction-free layout focused on content.',
        generator: minimalTemplate,
        color: 'zinc'
    }
];

export default function PortfolioPage() {
    const [selectedTemplateId, setSelectedTemplateId] = useState('developer');
    const [htmlContent, setHtmlContent] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const template = templates.find(t => t.id === selectedTemplateId);
        if (template) {
            setHtmlContent(template.generator(MOCK_RESUME_DATA));
        }
    }, [selectedTemplateId]);

    const handleDownload = () => {
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'index.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const categories = ['All', 'Developer', 'Creative', 'Modern', 'Minimal'];
    const filteredTemplates = activeCategory === 'All'
        ? templates
        : templates.filter(t => t.category === activeCategory);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
            <nav className="border-b border-white/10 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/">
                            <Button variant="ghost" size="icon" className="hover:bg-white/10 text-white">
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <Globe className="w-5 h-5 text-cyan-400" />
                            <span className="font-semibold text-lg">Portfolio Generator</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            onClick={handleDownload}
                            className="bg-cyan-600 hover:bg-cyan-700 text-white"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Download Code
                        </Button>
                    </div>
                </div>
            </nav>

            <div className="flex flex-1 overflow-hidden h-[calc(100vh-64px)]">
                {/* Sidebar Controls */}
                <div className="w-96 border-r border-white/10 bg-[#111] overflow-y-auto flex flex-col">
                    <div className="p-6">
                        <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">Categories</h2>
                        <div className="flex flex-wrap gap-2 mb-8">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={cn(
                                        "text-xs px-3 py-1.5 rounded-full transition-all border",
                                        activeCategory === cat
                                            ? "bg-white text-black border-white"
                                            : "bg-transparent text-white/60 border-white/10 hover:border-white/30"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <h2 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">Select Template</h2>
                        <div className="space-y-4">
                            {filteredTemplates.map(template => (
                                <div
                                    key={template.id}
                                    onClick={() => setSelectedTemplateId(template.id)}
                                    className={cn(
                                        "group p-4 rounded-xl border cursor-pointer transition-all relative overflow-hidden",
                                        selectedTemplateId === template.id
                                            ? `bg-${template.color}-500/10 border-${template.color}-500/50`
                                            : "bg-[#1a1a1a] border-white/10 hover:border-white/20"
                                    )}
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <div className={cn(
                                                "w-8 h-8 rounded-lg flex items-center justify-center",
                                                selectedTemplateId === template.id ? `bg-${template.color}-500/20` : "bg-white/5"
                                            )}>
                                                <template.icon className={cn(
                                                    "w-4 h-4",
                                                    selectedTemplateId === template.id ? `text-${template.color}-400` : "text-white/40"
                                                )} />
                                            </div>
                                            <div>
                                                <h3 className={cn(
                                                    "font-medium text-sm",
                                                    selectedTemplateId === template.id ? "text-white" : "text-white/80"
                                                )}>
                                                    {template.name}
                                                </h3>
                                                <span className="text-[10px] text-white/40 uppercase tracking-wide">{template.category}</span>
                                            </div>
                                        </div>
                                        {selectedTemplateId === template.id && (
                                            <div className={`w-2 h-2 rounded-full bg-${template.color}-400 animate-pulse`} />
                                        )}
                                    </div>
                                    <p className="text-xs text-white/50 leading-relaxed pl-10">
                                        {template.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto p-6 border-t border-white/5 bg-[#0f0f0f]">
                        <div className="flex items-start gap-3 p-3 bg-yellow-500/5 border border-yellow-500/10 rounded-lg">
                            <Zap className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                            <p className="text-xs text-yellow-200/80">
                                <strong>Pro Tip:</strong> Download the code and deploy it to GitHub Pages or Netlify for free hosting!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Live Preview */}
                <div className="flex-1 bg-[#0f172a] p-8 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
                            backgroundSize: '24px 24px'
                        }}
                    />

                    <div className="w-full h-full max-w-6xl flex flex-col shadow-2xl rounded-xl overflow-hidden relative z-10 transition-all duration-500">
                        <div className="h-10 bg-[#1e293b] flex items-center px-4 gap-2 border-b border-white/5 shrink-0">
                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            <div className="ml-4 flex-1 flex justify-center">
                                <div className="bg-[#0f172a] text-slate-400 text-xs px-3 py-1 rounded-md flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    harshith-portfolio.dev
                                </div>
                            </div>
                        </div>
                        <iframe
                            srcDoc={htmlContent}
                            className="w-full flex-1 bg-white"
                            title="Portfolio Preview"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
