'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, Shield, Zap, Download, Edit3, Award, CheckCircle2, Mail, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { WebGLHero } from '@/components/WebGLHero'

export default function HomePage() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8])

  const features = [
    {
      icon: Edit3,
      title: 'Drag & Drop Editor',
      description: 'Complete design freedom with Canva-style interface. Move, resize, and customize every element.'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Writing',
      description: 'Generate compelling bullet points, summaries, and content with advanced AI assistance.'
    },
    {
      icon: Award,
      title: 'ATS Optimized',
      description: 'Get instant ATS scores and optimization suggestions to pass applicant tracking systems.'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Everything stored locally. Your data never leaves your device unless you choose to sync.'
    },
    {
      icon: Zap,
      title: 'Works Offline',
      description: 'Full functionality without internet. Create, edit, and save resumes anywhere, anytime.'
    },
    {
      icon: Download,
      title: 'Export Ready',
      description: 'Download professional PDFs optimized for both humans and ATS systems.'
    }
  ]

  const templates = [
    { id: 'minimal-timeline', name: 'Minimal Student', category: 'No Experience', color: 'from-blue-500/20 to-cyan-500/20' },
    { id: 'modern-sidebar', name: 'Internship Pro', category: 'With Internships', color: 'from-purple-500/20 to-pink-500/20' },
    { id: 'clean-professional', name: 'Fresher Elite', category: 'Professional', color: 'from-orange-500/20 to-red-500/20' },
    { id: 'minimal-timeline-dark', name: 'Technical Focus', category: 'Tech/Engineering', color: 'from-green-500/20 to-emerald-500/20' },
    { id: 'modern-sidebar-teal', name: 'Creative Edge', category: 'Design/Creative', color: 'from-violet-500/20 to-purple-500/20' },
    { id: 'clean-professional-classic', name: 'Business Classic', category: 'Business/Management', color: 'from-amber-500/20 to-yellow-500/20' }
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* ... keeping navigation ... */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Edit3 className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">ResumeForge</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/editor">
                <Button variant="ghost" className="text-white/70 hover:text-white">
                  Features
                </Button>
              </Link>
              <Link href="/templates">
                <Button variant="ghost" className="text-white/70 hover:text-white">
                  Templates
                </Button>
              </Link>
              <Link href="/editor">
                <Button className="btn-premium bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                  Start Building
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section with 3D Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <WebGLHero />

        <motion.div
          style={{ opacity, scale }}
          className="relative z-10 container mx-auto px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/20 mb-8"
          >
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-white/80">Premium Offline-First Resume Builder</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-7xl md:text-8xl font-bold mb-6 tracking-tight"
          >
            Craft Your
            <br />
            <span className="text-gradient bg-gradient-to-r from-violet-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Perfect Resume
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Professional resume builder with AI-powered features, drag-and-drop editor,
            and complete offline functionality. Designed for students and freshers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex items-center justify-center gap-4"
          >
            <Link href="/editor">
              <Button size="lg" className="btn-premium text-lg px-8 py-6 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                Create Your Resume
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white/20 hover:bg-white/5">
              View Templates
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-12 flex items-center justify-center gap-8 text-sm text-white/50"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>100% Offline</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>Privacy First</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              <span>ATS Optimized</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-white/40"
            />
          </div>
        </motion.div>
      </section>

      {/* Quick Tools Section */}
      <section className="py-20 relative border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/editor">
              <motion.div whileHover={{ y: -5 }} className="glass p-8 rounded-2xl border border-white/10 hover:border-violet-500/50 cursor-pointer group">
                <div className="w-12 h-12 rounded-lg bg-violet-500/10 flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors">
                  <Edit3 className="w-6 h-6 text-violet-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Resume Builder</h3>
                <p className="text-white/60 text-sm">Create ATS-optimized resumes with AI suggestions.</p>
              </motion.div>
            </Link>

            <Link href="/email-assistant">
              <motion.div whileHover={{ y: -5 }} className="glass p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 cursor-pointer group">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                  <Mail className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Email Assistant</h3>
                <p className="text-white/60 text-sm">Generate professional emails for internships and jobs.</p>
              </motion.div>
            </Link>

            <Link href="/portfolio">
              <motion.div whileHover={{ y: -5 }} className="glass p-8 rounded-2xl border border-white/10 hover:border-cyan-500/50 cursor-pointer group">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                  <Globe className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Portfolio Site</h3>
                <p className="text-white/60 text-sm">Turn your resume into a personal website instantly.</p>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">Everything You Need</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Powerful features designed specifically for students and freshers
              entering the job market
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-8 border border-white/10 hover:border-violet-500/50 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-violet-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold mb-6">Premium Templates</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Professionally designed templates optimized for students, freshers,
              and ATS systems
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="group relative"
              >
                <Link href={`/editor?template=${template.id}`}>
                  <div className={`aspect-[8.5/11] rounded-2xl bg-gradient-to-br ${template.color} border border-white/10 overflow-hidden cursor-pointer`}>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <span className="text-sm text-white/60 mb-2">{template.category}</span>
                      <h3 className="text-2xl font-bold mb-4">{template.name}</h3>
                      <Button variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity border-white/20">
                        Use Template
                      </Button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="absolute inset-0 gradient-glow" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl p-16 text-center border border-white/20"
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Build Your Future?
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
              Join thousands of students and freshers who have crafted their perfect resume
              with our premium platform
            </p>
            <Link href="/editor">
              <Button size="lg" className="btn-premium text-lg px-12 py-6 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Edit3 className="w-4 h-4" />
              </div>
              <span className="font-bold">ResumeForge</span>
            </div>
            <p className="text-white/40 text-sm">
              © 2026 ResumeForge. Premium Resume Builder.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
