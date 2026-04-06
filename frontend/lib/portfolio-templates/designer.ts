export const designerTemplate = (data: any) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personal.name} - Creative Portfolio</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Space Grotesk', sans-serif; cursor: crosshair; }
        .grid-bg { 
            background-size: 40px 40px;
            background-image: linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px);
        }
        .marquee-container { overflow: hidden; white-space: nowrap; }
        .marquee-content { display: inline-block; animation: marquee 20s linear infinite; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
    </style>
</head>
<body class="bg-[#f2f2f2] text-black grid-bg min-h-screen">
    <div class="fixed top-0 w-full bg-black text-white text-xs font-bold py-2 overflow-hidden z-50">
        <div class="marquee-container">
            <div class="marquee-content">
                OPEN FOR WORK • AVAILABLE FOR FREELANCE • BASED IN ${data.personal.location || 'WORLDWIDE'} • OPEN FOR WORK • AVAILABLE FOR FREELANCE • BASED IN ${data.personal.location || 'WORLDWIDE'} • 
                OPEN FOR WORK • AVAILABLE FOR FREELANCE • BASED IN ${data.personal.location || 'WORLDWIDE'} • OPEN FOR WORK • AVAILABLE FOR FREELANCE • BASED IN ${data.personal.location || 'WORLDWIDE'} • 
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-6 pt-24 pb-12">
        <nav class="flex justify-between items-center mb-24">
            <span class="text-xl font-bold tracking-tighter border-2 border-black bg-white px-6 py-2 rounded-full hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] cursor-pointer cursor-none">
                ${data.personal.name}
            </span>
            <div class="flex gap-6 font-bold text-sm uppercase tracking-widest">
                <a href="#work" class="hover:underline decoration-2 underline-offset-4">Work</a>
                <a href="#about" class="hover:underline decoration-2 underline-offset-4">About</a>
                <a href="mailto:${data.personal.email}" class="hover:underline decoration-2 underline-offset-4">Contact</a>
            </div>
        </nav>

        <header class="mb-32">
            <h1 class="text-[12vw] leading-[0.85] font-bold tracking-tighter mb-12 mix-blend-multiply">
                CREATIVE<br>
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600">DEVELOPER</span>
                <br>& DESIGNER
            </h1>
            <div class="flex flex-col md:flex-row justify-between items-end gap-8">
                <p class="text-2xl md:text-3xl max-w-2xl font-light leading-relaxed text-gray-800">
                    ${data.personal.about || 'I craft digital experiences that blend form and function. Based in the internet, working worldwide.'}
                </p>
                <div class="animate-spin-slow w-32 h-32 rounded-full border border-black flex items-center justify-center p-4 text-center text-xs font-bold uppercase tracking-widest relative">
                   <div class="absolute inset-0 rounded-full border-t-2 border-black animate-spin"></div>
                   Scroll<br>Down
                </div>
            </div>
        </header>

        <!-- Projects (New Section) -->
        ${data.projects && data.projects.length > 0 ? `
        <section id="work" class="mb-32">
            <h2 class="text-9xl font-bold opacity-5 mb-8 -ml-4 pointer-events-none sticky top-20">WORK</h2>
            <div class="grid grid-cols-1 gap-12 relative z-10">
                ${data.projects.map((proj: any, i: number) => `
                    <div class="group bg-white border-2 border-black p-8 md:p-12 rounded-[2rem] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[6px] hover:translate-y-[6px] transition-all duration-300">
                        <div class="flex flex-col md:flex-row justify-between gap-8 mb-8">
                            <div>
                                <h3 class="text-4xl md:text-6xl font-black mb-2 uppercase group-hover:text-purple-600 transition-colors">${proj.name}</h3>
                                <div class="flex flex-wrap gap-2">
                                     ${proj.tech.map((t: string) => `
                                        <span class="px-3 py-1 border border-black rounded-full text-xs font-bold uppercase hover:bg-black hover:text-white transition-colors">${t}</span>
                                     `).join('')}
                                </div>
                            </div>
                            <div class="md:text-right">
                                <span class="text-6xl font-black text-gray-200">0${i + 1}</span>
                            </div>
                        </div>
                        <p class="text-xl md:text-2xl font-light leading-relaxed mb-8 border-l-4 border-purple-500 pl-6">
                            ${proj.description}
                        </p>
                        <a href="${proj.link}" class="inline-flex items-center gap-2 text-lg font-bold uppercase tracking-wide hover:gap-4 transition-all">
                            View Project <span class="text-2xl">→</span>
                        </a>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <section id="about" class="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
            <div class="bg-black text-white p-12 rounded-[2.5rem] rotate-1 hover:rotate-0 transition-transform duration-500 flex flex-col justify-between min-h-[500px]">
                <div>
                     <h2 class="text-5xl font-bold mb-8">Expertise</h2>
                    <div class="flex flex-wrap gap-3">
                        ${data.skills.map((skill: string) => `
                            <span class="px-6 py-3 border border-white/30 rounded-full text-lg hover:bg-white hover:text-black transition-colors cursor-default">${skill}</span>
                        `).join('')}
                    </div>
                </div>
                <div class="mt-12 p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
                    <h3 class="text-xl font-bold mb-2">Education</h3>
                     ${data.education.map((edu: any) => `
                        <div class="mb-4 last:mb-0">
                            <p class="font-bold">${edu.school}</p>
                            <p class="text-white/60">${edu.degree}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="bg-[#e0ff00] p-12 rounded-[2.5rem] border-2 border-black -rotate-1 hover:rotate-0 transition-transform duration-500 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col">
                <h2 class="text-5xl font-bold mb-12">Experience</h2>
                <div class="space-y-8 flex-1">
                    ${data.experience && data.experience.map((exp: any) => `
                        <div class="border-b-2 border-black pb-6 last:border-0 hover:pl-4 transition-all">
                            <h3 class="text-2xl font-black uppercase">${exp.role}</h3>
                            <div class="flex justify-between items-baseline mb-2 text-sm font-bold tracking-wider">
                                <span>${exp.company}</span>
                                <span>${exp.period}</span>
                            </div>
                            <p class="text-lg leading-snug font-medium opacity-80">${exp.description}</p>
                        </div>
                    `).join('') || '<p>No experience listed.</p>'}
                </div>
            </div>
        </section>

        <footer class="text-center py-20 border-t-2 border-black relative overflow-hidden bg-black text-white rounded-[3rem] mb-12">
            <div class="relative z-10 px-6"> 
                <h2 class="text-5xl md:text-8xl font-black mb-8 tracking-tighter hover:text-[#e0ff00] transition-colors cursor-pointer">
                    LET'S TALK.
                </h2>
                <a href="mailto:${data.personal.email}" class="text-2xl md:text-3xl hover:text-pink-500 transition-colors font-medium border-b-2 border-white/30 hover:border-pink-500 pb-1">
                    ${data.personal.email}
                </a>
                <div class="mt-16 flex justify-center gap-8 text-sm font-bold uppercase tracking-widest">
                    ${data.personal.portfolio ? `<a href="${data.personal.portfolio}" class="hover:text-[#e0ff00] transition-colors">Portfolio</a>` : ''}
                    <a href="#" class="hover:text-[#e0ff00] transition-colors">LinkedIn</a>
                    <a href="#" class="hover:text-[#e0ff00] transition-colors">Twitter</a>
                </div>
                <p class="mt-12 text-white/30 text-xs">
                    © ${new Date().getFullYear()} ${data.personal.name}. All rights reserved.
                </p>
            </div>
             <div class="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none" 
                 style="background-image: radial-gradient(#ffffff 1px, transparent 1px); background-size: 20px 20px;">
            </div>
        </footer>
    </div>
</body>
</html>
`;
