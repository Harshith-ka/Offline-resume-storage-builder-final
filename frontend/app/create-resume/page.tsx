'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Wand2, Upload, Briefcase, GraduationCap, ChevronRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';

export default function CreateResumePage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [step, setStep] = useState(1);
    const totalSteps = 3;

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        role: '',
        experienceLevel: 'Entry Level',
        skills: '',
        currentCompany: '',
        education: '',
        bio: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:8000/api/ai/create-full-resume', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await response.json();

            if (data.success) {
                // Store the generated resume in localStorage for the editor to pick up
                localStorage.setItem('ai_generated_resume', JSON.stringify(data.resume));

                const params = new URLSearchParams();
                params.set('template', 'modern-sidebar');
                params.set('mode', 'ai-generated');
                router.push(`/editor?${params.toString()}`);
            } else {
                alert(`Generation failed: ${data.error || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('AI Generation Error:', error);
            alert('Failed to connect to the AI service. Please ensure the backend is running.');
        } finally {
            setIsLoading(false);
        }
    };

    const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30 font-sans">
            {/* Navbar */}
            <nav className="border-b border-white/10 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/">
                            <Button variant="ghost" size="icon" className="group">
                                <ArrowLeft className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-purple-400" />
                            <span className="font-semibold text-lg">AI Resume Creator</span>
                        </div>
                    </div>
                    <div className="text-sm text-white/40">Step {step} of {totalSteps}</div>
                </div>
            </nav>

            <div className="container mx-auto px-6 py-12 max-w-2xl">
                {/* Progress Bar */}
                <div className="w-full h-1 bg-white/10 rounded-full mb-12 overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        initial={{ width: '0%' }}
                        animate={{ width: `${(step / totalSteps) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-[#111] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
                >
                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold mb-2">Let's start with the basics</h1>
                                <p className="text-white/60">Tell us a bit about yourself to get started.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fullName">Full Name</Label>
                                        <Input
                                            id="fullName"
                                            name="fullName"
                                            placeholder="John Doe"
                                            className="bg-white/5 border-white/10 focus:border-purple-500 h-12"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="john@example.com"
                                            className="bg-white/5 border-white/10 focus:border-purple-500 h-12"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="role">Target Job Role</Label>
                                    <Input
                                        id="role"
                                        name="role"
                                        placeholder="e.g. Senior Frontend Engineer"
                                        className="bg-white/5 border-white/10 focus:border-purple-500 h-12"
                                        value={formData.role}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold mb-2">Your Expertise</h1>
                                <p className="text-white/60">What are you good at? Our AI will highlight these strengths.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="skills">Key Skills (comma separated)</Label>
                                    <Input
                                        id="skills"
                                        name="skills"
                                        placeholder="React, Node.js, Leadership, Project Management..."
                                        className="bg-white/5 border-white/10 focus:border-purple-500 h-12"
                                        value={formData.skills}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="currentCompany">Current/Latest Company</Label>
                                        <Input
                                            id="currentCompany"
                                            name="currentCompany"
                                            placeholder="Tech Corp Inc."
                                            className="bg-white/5 border-white/10 focus:border-purple-500 h-12"
                                            value={formData.currentCompany}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="education">Latest Education</Label>
                                        <Input
                                            id="education"
                                            name="education"
                                            placeholder="University of Technology"
                                            className="bg-white/5 border-white/10 focus:border-purple-500 h-12"
                                            value={formData.education}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold mb-2">Final Touches</h1>
                                <p className="text-white/60">Anything else we should know? You can also upload an old resume.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="bio">Professional Bio / Summary (Optional)</Label>
                                    <Textarea
                                        id="bio"
                                        name="bio"
                                        placeholder="I am a passionate developer with a focus on..."
                                        className="bg-white/5 border-white/10 focus:border-purple-500 min-h-[120px] leading-relaxed resize-none"
                                        value={formData.bio}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="bg-white/5 border border-dashed border-white/20 rounded-xl p-8 text-center hover:bg-white/10 transition-colors cursor-pointer group">
                                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                        <Upload className="w-6 h-6 text-purple-400" />
                                    </div>
                                    <p className="font-medium mb-1">Upload existing resume</p>
                                    <p className="text-sm text-white/40">PDF or DOCX (We'll extract the data)</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex justify-between items-center mt-12 pt-6 border-t border-white/10">
                        {step > 1 ? (
                            <Button variant="ghost" onClick={prevStep} className="hover:bg-white/10 text-white">
                                Back
                            </Button>
                        ) : (
                            <div></div>
                        )}

                        {step < totalSteps ? (
                            <Button onClick={nextStep} className="bg-white text-black hover:bg-white/90 rounded-full px-8 h-12">
                                Next Step
                                <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        ) : (
                            <Button
                                onClick={handleGenerate}
                                disabled={isLoading}
                                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-8 h-12 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all"
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Generating Magic...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="w-4 h-4 mr-2" />
                                        Generate Resume
                                    </>
                                )}
                            </Button>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
