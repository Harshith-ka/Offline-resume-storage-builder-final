import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface TemplateProps {
    data: any;
    sections: any[];
    font?: 'sans' | 'serif';
}

export const CleanProfessional: React.FC<TemplateProps> = ({ data, sections, font = 'sans' }) => {
    const { personal } = data;

    const getSections = (type: string) => sections.filter(s => s.type === type);
    const experience = getSections('experience');
    const education = getSections('education');
    const skills = getSections('skills');
    const summary = getSections('summary');

    const fontClass = font === 'serif' ? 'font-serif' : 'font-sans';

    return (
        <div className={`w-full h-full min-h-[11in] bg-white text-zinc-900 ${fontClass} flex flex-col`}>
            {/* Header */}
            <div className="bg-[#f8f9fa] p-12 border-b border-zinc-200">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-5xl font-bold text-zinc-900 mb-2 tracking-tight">
                            {personal.name}
                        </h1>
                        <p className="text-2xl text-zinc-500 font-light">
                            {personal.title}
                        </p>
                    </div>
                    {/* Optional Photo */}
                    {personal.photo && (
                        <div className="w-24 h-24 rounded-lg overflow-hidden border border-zinc-200 shadow-sm">
                            <img src={personal.photo} alt="" className="w-full h-full object-cover" />
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-1">
                {/* Left Column (Main Content) */}
                <div className="w-[65%] p-12 pr-8 border-r border-zinc-100">
                    {summary.length > 0 && (
                        <section className="mb-10">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4">Profile</h3>
                            <p className="text-zinc-700 leading-relaxed text-lg">
                                {summary[0].content.text}
                            </p>
                        </section>
                    )}

                    {experience.length > 0 && (
                        <section className="mb-10">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-6">Experience</h3>
                            <div className="space-y-8">
                                {experience.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="text-xl font-bold text-zinc-800">{exp.content.title}</h4>
                                            <span className="text-sm font-medium text-zinc-400">{exp.content.period}</span>
                                        </div>
                                        <div className="text-zinc-600 font-medium mb-3">{exp.content.company}</div>
                                        <ul className="list-disc list-inside text-zinc-600 space-y-1">
                                            {exp.content.points?.map((point: string, i: number) => (
                                                <li key={i}>{point}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {education.length > 0 && (
                        <section>
                            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-6">Education</h3>
                            <div className="space-y-6">
                                {education.map(edu => (
                                    <div key={edu.id}>
                                        <h4 className="text-lg font-bold text-zinc-800">{edu.content.degree}</h4>
                                        <div className="text-zinc-600">{edu.content.school}</div>
                                        <div className="text-sm text-zinc-400 mt-1">{edu.content.period}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Other Sections */}
                    {sections.filter(s => !['experience', 'education', 'skills', 'languages', 'summary'].includes(s.type)).map(section => (
                        <section key={section.id} className="mb-10">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-4">{section.title}</h3>
                            <div className="text-zinc-700 leading-relaxed whitespace-pre-wrap">
                                {section.content.description || section.content.text ||
                                    (Array.isArray(section.content.items) ? section.content.items.join(', ') : '')}
                            </div>
                        </section>
                    ))}
                </div>

                {/* Right Column (Sidebar Information) */}
                <div className="w-[35%] p-12 pl-8 bg-zinc-50 h-full">
                    <section className="mb-10">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-6">Contact</h3>
                        <div className="space-y-4 text-sm text-zinc-600">
                            {personal.email && (
                                <div className="flex flex-col">
                                    <span className="font-semibold text-zinc-900 mb-1">Email</span>
                                    <span className="break-all">{personal.email}</span>
                                </div>
                            )}
                            {personal.phone && (
                                <div className="flex flex-col">
                                    <span className="font-semibold text-zinc-900 mb-1">Phone</span>
                                    <span>{personal.phone}</span>
                                </div>
                            )}
                            {personal.location && (
                                <div className="flex flex-col">
                                    <span className="font-semibold text-zinc-900 mb-1">Address</span>
                                    <span>{personal.location}</span>
                                </div>
                            )}
                            {personal.linkedin && (
                                <div className="flex flex-col">
                                    <span className="font-semibold text-zinc-900 mb-1">LinkedIn</span>
                                    <a href={personal.linkedin} className="text-blue-600 hover:underline break-all">linkedin.com/in/...</a>
                                </div>
                            )}
                        </div>
                    </section>

                    {skills.length > 0 && (
                        <section className="mb-10">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 mb-6">Skills</h3>
                            <div className="space-y-4">
                                {skills.map(skill => (
                                    <div key={skill.id}>
                                        <h4 className="font-bold text-zinc-900 mb-2 text-sm">{skill.title || 'Technical'}</h4>
                                        <ul className="space-y-2">
                                            {skill.content.items?.map((item: string, i: number) => (
                                                <li key={i} className="text-sm text-zinc-600 flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full"></span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};
