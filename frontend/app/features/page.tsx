'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Zap, Sparkles, Layout, Bot, FileCheck, Share2, Shield, MousePointerClick } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
    {
        icon: Bot,
        title: 'AI-Powered Writing',
        description: 'Our advanced AI analyzes your experience and suggests professional, impactful bullet points tailored to your role.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Layout,
        title: 'ATS-Friendly Templates',
        description: 'Designed by HR experts, our templates are optimized for Applicant Tracking Systems to ensure your resume gets seen.',
        color: 'from-purple-500 to-pink-500'
    },
    {
        icon: Sparkles,
        title: 'Smart Formatting',
        description: 'Forget about margins and spacing. Our engine handles all the layout details automatically, ensuring a polished look.',
        color: 'from-orange-500 to-amber-500'
    },
    {
        icon: Share2,
        title: 'Instant Portfolio',
        description: 'Turn your resume into a stunning personal website with one click. Choose from multiple modern themes.',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: FileCheck,
        title: 'Cover Letter Generator',
        description: 'Generate tailored cover letters for every application. Our AI matches your skills to the job description.',
        color: 'from-red-500 to-rose-500'
    },
    {
        icon: Shield,
        title: 'Privacy First',
        description: 'Your data stays on your device. We don\'t store your personal information on our servers.',
        color: 'from-indigo-500 to-violet-500'
    }
];

export default function FeaturesPage() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30">
            {/* Navbar */}
            <nav className="border-b border-white/10 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/">
                        <Button variant="ghost" size="icon" className="group">
                            <ArrowLeft className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                        </Button>
                    </Link>
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                        <span className="font-semibold text-lg">Premium Features</span>
                    </div>
                    <div className="w-10"></div> {/* Spacer for alignment */}
                </div>
            </nav>

            <main className="container mx-auto px-6 py-20 relative overflow-hidden">
                {/* Hero Section */}
                <div className="text-center max-w-3xl mx-auto mb-24 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/80 to-white/60 tracking-tight">
                            Supercharge your<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Career Growth</span>
                        </h1>
                        <p className="text-xl text-white/60 leading-relaxed mb-10">
                            Built for professionals who want to stand out. Our suite of AI-powered tools gives you the unfair advantage in your job search.
                        </p>
                        <Link href="/editor">
                            <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-white/90">
                                Build Your Resume
                                <MousePointerClick className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                {/* Ambient Background Lights */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />


                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} p-0.5 mb-6`}>
                                <div className="w-full h-full bg-[#0a0a0a] rounded-[14px] flex items-center justify-center">
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-white/60 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-32 p-12 rounded-[2.5rem] bg-gradient-to-br from-purple-900/50 to-blue-900/50 border border-white/10 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to land your dream job?</h2>
                        <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
                            Join thousands of professionals who have accelerated their careers with our premium resume builder.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/editor">
                                <Button size="lg" className="h-14 px-10 text-lg rounded-full bg-white text-black hover:bg-white/90 w-full sm:w-auto">
                                    Get Started Now
                                </Button>
                            </Link>
                            <Link href="/portfolio">
                                <Button size="lg" variant="outline" className="h-14 px-10 text-lg rounded-full border-white/20 hover:bg-white/10 w-full sm:w-auto">
                                    View Portfolio Templates
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
