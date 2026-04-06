export const developerTemplate = (data: any) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personal.name} - Developer Portfolio</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .glass { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.05); }
        .glass:hover { background: rgba(255, 255, 255, 0.05); border-color: rgba(6,182,212,0.3); }
    </style>
</head>
<body class="bg-[#0f172a] text-slate-300 font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
    <div class="max-w-5xl mx-auto px-6 py-20">
        <!-- Hero -->
        <header class="flex flex-col-reverse md:flex-row items-center justify-between gap-12 mb-32">
            <div class="flex-1 space-y-8 animate-fade-in-up">
                <div>
                    <span class="text-cyan-400 font-mono text-sm tracking-wider mb-2 block">Hi, I am</span>
                    <h1 class="text-6xl md:text-7xl font-bold text-white tracking-tight">
                        ${data.personal.name}.
                    </h1>
                    <h2 class="text-4xl md:text-5xl font-bold text-slate-400 mt-2">
                        I build things for the web.
                    </h2>
                </div>
                <p class="text-lg text-slate-400 leading-relaxed max-w-lg">
                    ${data.personal.about || 'A passionate developer focused on building scalable web applications and crafting intuitive user experiences.'}
                </p>
                <div class="flex gap-4 pt-4">
                    <a href="mailto:${data.personal.email}" class="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-medium transition-all shadow-[0_0_20px_rgba(8,145,178,0.3)] hover:shadow-[0_0_30px_rgba(8,145,178,0.5)]">
                        Get In Touch
                    </a>
                    ${data.personal.portfolio ? `<a href="${data.personal.portfolio}" class="px-8 py-4 border border-slate-700 hover:border-cyan-500/50 rounded font-medium transition-colors text-slate-300 hover:text-white">View Work</a>` : ''}
                </div>
            </div>
            
            <!-- Code Block Animation Placeholder -->
             <div class="relative group hidden md:block">
                <div class="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div class="relative w-80 h-80 bg-[#1e293b] rounded-lg border border-slate-700 p-6 font-mono text-sm overflow-hidden shadow-2xl">
                    <div class="flex gap-2 mb-4">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div class="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div class="space-y-2 text-slate-400">
                        <p><span class="text-purple-400">const</span> <span class="text-blue-400">developer</span> = {</p>
                        <p class="pl-4">name: <span class="text-green-400">'${data.personal.name}'</span>,</p>
                        <p class="pl-4">role: <span class="text-green-400">'${data.personal.title || 'Developer'}'</span>,</p>
                        <p class="pl-4">skills: [</p>
                        ${data.skills.slice(0, 4).map((s: string) => `<p class="pl-8"><span class="text-green-400">'${s}'</span>,</p>`).join('')}
                        <p class="pl-4">]</p>
                        <p>};</p>
                    </div>
                </div>
            </div>
        </header>

        <!-- Experience -->
        ${data.experience && data.experience.length > 0 ? `
        <section class="mb-32 max-w-3xl">
            <h2 class="text-2xl font-bold text-white mb-12 flex items-center gap-4">
                <span class="text-cyan-400 font-mono text-xl">01.</span> Experience
                <span class="h-px bg-slate-800 flex-1 ml-4"></span>
            </h2>
            <div class="space-y-12 border-l border-slate-800 pl-8 ml-3">
                ${data.experience.map((exp: any) => `
                    <div class="relative group">
                        <div class="absolute -left-[37px] top-1 w-4 h-4 rounded-full bg-[#0f172a] border-2 border-cyan-500 group-hover:bg-cyan-500 transition-colors"></div>
                        <h3 class="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">${exp.role} <span class="text-cyan-400">@ ${exp.company}</span></h3>
                        <p class="text-mono text-sm text-slate-500 mb-4 tracking-wide">${exp.period}</p>
                        <p class="text-slate-400 leading-relaxed">
                            ${exp.description}
                        </p>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <!-- Projects -->
        ${data.projects && data.projects.length > 0 ? `
        <section class="mb-32">
             <h2 class="text-2xl font-bold text-white mb-12 flex items-center gap-4">
                <span class="text-cyan-400 font-mono text-xl">02.</span> Some Things I've Built
                <span class="h-px bg-slate-800 flex-1 ml-4"></span>
            </h2>
            <div class="grid md:grid-cols-2 gap-6">
                 ${data.projects.map((proj: any) => `
                    <div class="glass p-8 rounded-xl transition-all duration-300 group">
                        <div class="flex justify-between items-start mb-6">
                            <div class="text-cyan-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                            </div>
                            <a href="${proj.link}" class="text-slate-400 hover:text-cyan-400 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                            </a>
                        </div>
                        <h3 class="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">${proj.name}</h3>
                        <p class="text-slate-400 mb-6 text-sm leading-relaxed">
                            ${proj.description}
                        </p>
                        <div class="flex flex-wrap gap-3 mt-auto font-mono text-xs text-slate-500">
                            ${proj.tech.map((t: string) => `<span>${t}</span>`).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <!-- Contact -->
        <footer class="text-center max-w-2xl mx-auto py-20">
            <h2 class="text-4xl font-bold text-white mb-6">What's Next?</h2>
            <p class="text-slate-400 mb-12 text-lg">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
            </p>
            <a href="mailto:${data.personal.email}" class="px-8 py-4 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 rounded font-medium transition-colors">
                Say Hello
            </a>
            <p class="mt-20 text-sm text-slate-600 font-mono">
                Built by ${data.personal.name}
            </p>
        </footer>
    </div>
</body>
</html>
`;
