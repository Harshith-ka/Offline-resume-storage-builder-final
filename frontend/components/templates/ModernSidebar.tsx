import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin } from 'lucide-react';

interface TemplateProps {
    data: any;
    sections: any[];
    headerColor?: string; // Custom color prop
}

export const ModernSidebar: React.FC<TemplateProps> = ({ data, sections, headerColor = '#2c3e50' }) => {
    const { personal } = data;

    // Helper to get sections by type
    const getSections = (type: string) => sections.filter(s => s.type === type);

    const experience = getSections('experience');
    const education = getSections('education');
    const skills = getSections('skills');
    const languages = getSections('languages');
    const summary = getSections('summary');

    return (
        <div className="flex w-full h-full min-h-[11in] bg-white text-gray-800 font-sans">
            {/* Left Sidebar */}
            <div className="w-[300px] text-white p-8 flex flex-col gap-8 shrink-0 transition-colors" style={{ backgroundColor: headerColor }}>
                <div className="text-center">
                    {/* Placeholder for Photo */}
                    <div className="w-32 h-32 mx-auto bg-gray-400 rounded-full mb-4 border-4 border-white/20 overflow-hidden">
                        {personal.photo ? (
                            <img src={personal.photo} alt={personal.name} className="w-full h-full object-cover" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-white/50">
                                {personal.name?.[0]}
                            </div>
                        )}
                    </div>

                    <h2 className="text-xl font-bold text-white mb-2">Contact</h2>
                    <div className="space-y-3 text-sm text-white/80 text-left">
                        {personal.phone && (
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 shrink-0" />
                                <span>{personal.phone}</span>
                            </div>
                        )}
                        {personal.email && (
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 shrink-0" />
                                <span className="break-all">{personal.email}</span>
                            </div>
                        )}
                        {personal.location && (
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 shrink-0" />
                                <span>{personal.location}</span>
                            </div>
                        )}
                        {personal.portfolio && (
                            <div className="flex items-center gap-2">
                                <Globe className="w-4 h-4 shrink-0" />
                                <span>{personal.portfolio}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Skills */}
                {skills.length > 0 && (
                    <div>
                        <h2 className="text-xl font-bold text-white border-b border-white/20 pb-2 mb-4">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.map(s => (
                                s.content.items?.map((item: string, i: number) => (
                                    <span key={i} className="px-2 py-1 bg-white/10 rounded text-sm">
                                        {item}
                                    </span>
                                ))
                            ))}
                        </div>
                    </div>
                )}

                {/* Languages - Fixed to show description if items empty */}
                {languages.length > 0 && (
                    <div>
                        <h2 className="text-xl font-bold text-white border-b border-white/20 pb-2 mb-4">Languages</h2>
                        <div className="space-y-2 text-sm text-white/80">
                            {languages.map((s, idx) => (
                                <div key={idx}>
                                    {/* Try items array first */}
                                    {s.content.items && s.content.items.length > 0 ? (
                                        <ul className="space-y-1">
                                            {s.content.items.map((item: string, i: number) => (
                                                <li key={i}>• {item}</li>
                                            ))}
                                        </ul>
                                    ) : (
                                        /* Fallback to text description */
                                        <p className="whitespace-pre-wrap">{s.content.description || s.content.text}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8">
                <header className="mb-8 border-b-2 border-gray-200 pb-8">
                    <h1 className="text-4xl font-bold text-[#2c3e50] uppercase tracking-wide mb-2">
                        {personal.name}
                    </h1>
                    <p className="text-xl text-gray-500 font-medium tracking-widest uppercase">
                        {personal.title || 'Professional Title'}
                    </p>
                </header>

                {/* Profile */}
                {summary.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-[#2c3e50] uppercase mb-4 flex items-center gap-2">
                            <span className="w-8 h-1 bg-[#2c3e50]"></span>
                            Profile
                        </h2>
                        <p className="text-gray-600 leading-relaxed">
                            {summary[0].content.text}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {experience.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-[#2c3e50] uppercase mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-[#2c3e50]"></span>
                            Work Experience
                        </h2>
                        <div className="space-y-6">
                            {experience.map(exp => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="text-lg font-bold text-gray-800">{exp.content.title}</h3>
                                        <span className="text-sm font-bold text-gray-500 whitespace-nowrap">{exp.content.period}</span>
                                    </div>
                                    <div className="text-gray-600 font-medium mb-2">{exp.content.company}</div>
                                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                        {exp.content.points?.map((point: string, i: number) => (
                                            <li key={i} className="pl-1">{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-[#2c3e50] uppercase mb-6 flex items-center gap-2">
                            <span className="w-8 h-1 bg-[#2c3e50]"></span>
                            Education
                        </h2>
                        <div className="space-y-6">
                            {education.map(edu => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="text-lg font-bold text-gray-800">{edu.content.degree}</h3>
                                        <span className="text-sm font-bold text-gray-500">{edu.content.period}</span>
                                    </div>
                                    <div className="text-gray-600 font-medium">{edu.content.school}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Other Sections */}
                {sections.filter(s => !['experience', 'education', 'skills', 'languages', 'summary'].includes(s.type)).map(section => (
                    <section key={section.id} className="mb-8">
                        <h2 className="text-xl font-bold text-[#2c3e50] uppercase mb-4 flex items-center gap-2">
                            <span className="w-8 h-1 bg-[#2c3e50]"></span>
                            {section.title}
                        </h2>
                        <div className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                            {section.content.description || section.content.text ||
                                (Array.isArray(section.content.items) ? section.content.items.join(', ') : '')}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
};
