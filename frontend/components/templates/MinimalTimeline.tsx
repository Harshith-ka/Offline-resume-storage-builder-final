import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

interface TemplateProps {
    data: any;
    sections: any[];
    darkMode?: boolean;
}

export const MinimalTimeline: React.FC<TemplateProps> = ({ data, sections, darkMode = false }) => {
    const { personal } = data;

    const getSections = (type: string) => sections.filter(s => s.type === type);
    const experience = getSections('experience');
    const education = getSections('education');
    const skills = getSections('skills');

    const theme = darkMode ? {
        bg: 'bg-slate-900',
        text: 'text-slate-100',
        subText: 'text-slate-400',
        border: 'border-slate-700',
        dotBorder: 'border-white',
        dotBg: 'bg-slate-900',
        timelineLine: 'border-slate-700'
    } : {
        bg: 'bg-white',
        text: 'text-slate-900',
        subText: 'text-slate-500',
        border: 'border-slate-900',
        dotBorder: 'border-slate-900',
        dotBg: 'bg-white',
        timelineLine: 'border-slate-300'
    };

    return (
        <div className={`w-full h-full min-h-[11in] ${theme.bg} ${theme.text} p-12 font-sans transition-colors`}>
            {/* Header */}
            <header className={`mb-12 border-b ${theme.border} pb-8`}>
                <h1 className={`text-5xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'} uppercase tracking-tight mb-2`}>
                    {personal.name}
                </h1>
                <p className={`text-xl ${theme.subText} uppercase tracking-widest mb-6`}>
                    {personal.title}
                </p>

                <div className={`flex flex-wrap gap-6 text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {personal.phone && (
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <span>{personal.phone}</span>
                        </div>
                    )}
                    {personal.email && (
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            <span>{personal.email}</span>
                        </div>
                    )}
                    {personal.location && (
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{personal.location}</span>
                        </div>
                    )}
                </div>
            </header>

            <div className="grid grid-cols-[250px_1fr] gap-12">
                {/* Left Column (Skills, Contact, etc) */}
                <div className="space-y-12">
                    {skills.length > 0 && (
                        <section>
                            <h3 className={`text-lg font-bold uppercase tracking-widest border-b ${theme.border} pb-2 mb-4`}>
                                Skills
                            </h3>
                            <ul className="space-y-2">
                                {skills.map(s => (
                                    s.content.items?.map((item: string, i: number) => (
                                        <li key={i} className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                                            • {item}
                                        </li>
                                    ))
                                ))}
                            </ul>
                        </section>
                    )}
                </div>

                {/* Right Column (Experience Timeline) */}
                <div className={`relative border-l ${theme.timelineLine} pl-8 space-y-12`}>
                    {/* Timeline Dot Helper */}
                    <style jsx>{`
                .timeline-dot::before {
                    content: '';
                    position: absolute;
                    left: -37px;
                    top: 6px;
                    width: 12px;
                    height: 12px;
                    background: ${darkMode ? '#0f172a' : 'white'};
                    border: 3px solid ${darkMode ? 'white' : '#0f172a'};
                    border-radius: 50%;
                }
             `}</style>

                    {experience.length > 0 && (
                        <section>
                            <h3 className="text-lg font-bold uppercase tracking-widest mb-8 flex items-center gap-4">
                                <span className={`${darkMode ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'} p-1 rounded-full`}>
                                    {/* Icon placeholder */}
                                </span>
                                Work Experience
                            </h3>

                            <div className="space-y-10">
                                {experience.map(exp => (
                                    <div key={exp.id} className="relative timeline-dot">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className={`text-xl font-bold ${theme.text}`}>{exp.content.company}</h4>
                                            <span className={`text-sm font-medium ${theme.subText}`}>{exp.content.period}</span>
                                        </div>
                                        <div className={`${darkMode ? 'text-slate-300' : 'text-slate-600'} font-medium mb-3`}>{exp.content.title}</div>
                                        <ul className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'} leading-relaxed space-y-2`}>
                                            {exp.content.points?.map((point: string, i: number) => (
                                                <li key={i}>• {point}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {education.length > 0 && (
                        <section className="mt-12">
                            <h3 className="text-lg font-bold uppercase tracking-widest mb-8">
                                Education
                            </h3>

                            <div className="space-y-8">
                                {education.map(edu => (
                                    <div key={edu.id} className="relative timeline-dot">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className={`text-xl font-bold ${theme.text}`}>{edu.content.degree}</h4>
                                            <span className={`text-sm font-medium ${theme.subText}`}>{edu.content.period}</span>
                                        </div>
                                        <div className={`${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{edu.content.school}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Other Sections */}
                    {sections.filter(s => !['experience', 'education', 'skills', 'languages', 'summary'].includes(s.type)).map(section => (
                        <section key={section.id} className="mt-12">
                            <h3 className="text-lg font-bold uppercase tracking-widest mb-8">
                                {section.title}
                            </h3>
                            <div className={`${darkMode ? 'text-slate-400' : 'text-slate-600'} leading-relaxed whitespace-pre-wrap`}>
                                {section.content.description || section.content.text ||
                                    (Array.isArray(section.content.items) ? section.content.items.join(', ') : '')}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
};
