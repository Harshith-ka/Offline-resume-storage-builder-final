export const modernTemplate = (data: any) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personal.name} - Modern Portfolio</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #f3f4f6; }
        .bento-card { background: white; border-radius: 1.5rem; transition: all 0.3s ease; border: 1px solid rgba(0,0,0,0.05); }
        .bento-card:hover { transform: translateY(-4px); box-shadow: 0 10px 40px -10px rgba(0,0,0,0.1); }
    </style>
</head>
<body class="text-gray-900 antialiased p-4 md:p-8 min-h-screen flex items-center justify-center">
    <div class="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 md:grid-rows-[auto_auto_auto]">
        
        <!-- Profile Card (Large, spans 2 cols, 2 rows) -->
        <div class="bento-card md:col-span-2 md:row-span-2 p-8 md:p-12 flex flex-col justify-between overflow-hidden relative">
            <div class="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div>
                <div class="w-20 h-20 bg-gray-900 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mb-6 shadow-xl">
                    ${data.personal.name.charAt(0)}
                </div>
                <h1 class="text-4xl md:text-5xl font-bold mb-4 tracking-tight">${data.personal.name}</h1>
                <p class="text-xl text-gray-500 font-medium">${data.personal.title || 'Product Developer'}</p>
                 <p class="mt-6 text-gray-600 leading-relaxed max-w-sm">
                    ${data.personal.about || 'Crafting digital experiences with a focus on motion, interaction, and clean code.'}
                </p>
            </div>
            <div class="mt-8 flex gap-3">
                <a href="mailto:${data.personal.email}" class="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors">Contact Me</a>
                <button class="bg-white border border-gray-200 text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">Resume</button>
            </div>
        </div>

        <!-- Socials (Small) -->
        <div class="bento-card md:col-span-1 p-6 flex flex-col items-center justify-center text-center group bg-blue-600 text-white border-none hover:bg-blue-700">
             <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mb-2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
             <span class="font-bold">LinkedIn</span>
        </div>

        <div class="bento-card md:col-span-1 p-6 flex flex-col items-center justify-center text-center group bg-black text-white border-none hover:bg-zinc-800">
             <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mb-2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
             <span class="font-bold">GitHub</span>
        </div>

        <!-- Skills (Medium) -->
        <div class="bento-card md:col-span-2 p-8">
            <h3 class="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Tech Stack</h3>
            <div class="flex flex-wrap gap-2">
                 ${data.skills.slice(0, 8).map((skill: string) => `
                    <span class="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 cursor-default">${skill}</span>
                `).join('')}
            </div>
        </div>

        <!-- Projects (Spans bottom) -->
        ${data.projects && data.projects.length > 0 ? `
            <div class="bento-card md:col-span-4 p-8 md:p-10">
                <div class="flex justify-between items-end mb-6">
                    <h3 class="text-2xl font-bold">Featured Work</h3>
                    <a href="#" class="text-blue-600 font-semibold text-sm hover:underline">View All</a>
                </div>
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                     ${data.projects.map((proj: any) => `
                        <a href="${proj.link}" class="group block p-5 rounded-xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-lg transition-all">
                            <div class="mb-3 flex justify-between items-center">
                                <div class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                                </div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gray-300 group-hover:text-gray-900"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                            </div>
                            <h4 class="font-bold text-lg mb-1 group-hover:text-blue-600">${proj.name}</h4>
                            <p class="text-sm text-gray-500 mb-3 line-clamp-2">${proj.description}</p>
                            <div class="flex gap-2">
                                ${proj.tech.slice(0, 2).map((t: string) => `<span class="text-[10px] bg-white border px-2 py-0.5 rounded text-gray-500">${t}</span>`).join('')}
                            </div>
                        </a>
                     `).join('')}
                </div>
            </div>
        ` : ''}
        
         <!-- Experience (Wide) -->
         ${data.experience ? `
            <div class="bento-card md:col-span-4 p-10 bg-[#111] text-white border-none">
                 <h3 class="text-2xl font-bold mb-8">Experience</h3>
                 <div class="grid md:grid-cols-2 gap-8">
                    ${data.experience.map((exp: any) => `
                        <div class="border-l-2 border-gray-700 pl-6 hover:border-blue-500 transition-colors">
                            <h4 class="text-xl font-bold">${exp.role}</h4>
                            <p class="text-gray-400 text-sm mb-2">${exp.company} • ${exp.period}</p>
                            <p class="text-gray-500 leading-relaxed">${exp.description}</p>
                        </div>
                    `).join('')}
                 </div>
            </div>
         ` : ''}

    </div>
</body>
</html>
`;
