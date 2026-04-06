'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, Check, Wand2, Sparkles, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { EmailTemplate } from '@/lib/email-templates';

interface EmailEditorProps {
    template: EmailTemplate | null;
    resumeData: any; // Using any for now, should be typed properly
}

export const EmailEditor: React.FC<EmailEditorProps> = ({ template, resumeData }) => {
    const [subject, setSubject] = useState('');
    const [body, setBody] = useState('');
    const [copied, setCopied] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleAIAction = async (type: 'improve' | 'summarize') => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/api/ai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: body,
                    type: type,
                    context: `Subject: ${subject}\nTarget Role: [Target Role]\nUser Bio: ${resumeData?.personal?.bio || ''}`
                }),
            });
            const data = await response.json();
            if (data.success) {
                setBody(data.content);
            } else {
                alert(`AI Error: ${data.error || 'Failed to process email'}`);
            }
        } catch (error) {
            console.error('AI Error:', error);
            alert('Failed to connect to AI service');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (template) {
            // Auto-fill placeholders on template load
            let newSubject = template.subject;
            let newBody = template.body;

            const replacements: Record<string, string> = {
                '{Name}': resumeData?.personal?.name || '[Your Name]',
                '{Email}': resumeData?.personal?.email || '[Your Email]',
                '{Phone}': resumeData?.personal?.phone || '[Your Phone]',
                '{College}': resumeData?.education?.[0]?.school || '[Your College]',
                '{Degree}': resumeData?.education?.[0]?.degree || '[Your Degree]',
                '{Role}': '[Target Role]',
                '{Company}': '[Company Name]',
                '{Skills}': resumeData?.skills?.join(', ') || '[Your Skills]',
                '{Portfolio}': resumeData?.personal?.portfolio || '',
            };

            Object.entries(replacements).forEach(([key, value]) => {
                newSubject = newSubject.replaceAll(key, value);
                newBody = newBody.replaceAll(key, value);
            });

            setSubject(newSubject);
            setBody(newBody);
        }
    }, [template, resumeData]);

    const handleCopy = () => {
        const fullEmail = `Subject: ${subject}\n\n${body}`;
        navigator.clipboard.writeText(fullEmail);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!template) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-white/50 p-8 text-center">
                <Wand2 className="w-12 h-12 mb-4 opacity-50" />
                <h3 className="text-xl font-medium mb-2">Select a Template</h3>
                <p>Choose a category and template from the sidebar to get started.</p>
            </div>
        );
    }

    return (
        <Card className="bg-[#1a1a1a] border-white/10 h-full flex flex-col">
            <CardContent className="p-6 flex-1 flex flex-col gap-4">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-semibold text-white">{template.title}</h2>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopy}
                        className="border-violet-500/50 text-violet-400 hover:bg-violet-500/10"
                    >
                        {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                        {copied ? 'Copied' : 'Copy Email'}
                    </Button>
                </div>

                <div className="flex gap-2 mb-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleAIAction('improve')}
                        disabled={loading}
                        className="text-white/60 hover:text-white hover:bg-white/5 h-8 px-3"
                    >
                        <Sparkles className="w-3.5 h-3.5 mr-2 text-violet-400" />
                        AI Polish
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleAIAction('summarize')}
                        disabled={loading}
                        className="text-white/60 hover:text-white hover:bg-white/5 h-8 px-3"
                    >
                        <FileText className="w-3.5 h-3.5 mr-2 text-blue-400" />
                        AI Summarize
                    </Button>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-medium text-white/60 uppercase">Subject Line</label>
                    <Input
                        value={subject}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSubject(e.target.value)}
                        className="bg-black/50 border-white/10 text-white focus:border-violet-500"
                    />
                </div>

                <div className="flex-1 flex flex-col space-y-2">
                    <label className="text-xs font-medium text-white/60 uppercase">Email Body</label>
                    <Textarea
                        value={body}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setBody(e.target.value)}
                        className="flex-1 min-h-[400px] bg-black/50 border-white/10 text-white focus:border-violet-500 font-mono text-sm leading-relaxed p-4 resize-none"
                    />
                </div>
            </CardContent>
        </Card>
    );
};
