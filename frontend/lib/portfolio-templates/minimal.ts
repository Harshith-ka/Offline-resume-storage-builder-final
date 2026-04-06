export const minimalTemplate = (data: any) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personal.name} - ${data.personal.title || 'Portfolio'}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
    </style>
</head>
<body class="bg-[#fafafa] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
    <div class="max-w-2xl mx-auto px-6 py-24">
        <header class="mb-20">
            <h1 class="text-3xl font-semibold tracking-tight text-zinc-900 mb-2">${data.personal.name}</h1>
            <p class="text-zinc-500 mb-6">${data.personal.title || 'Developer & Designer'}</p>
            <div class="flex gap-6 text-sm text-zinc-500">
                <a href="mailto:${data.personal.email}" class="hover:text-black transition-colors border-b border-transparent hover:border-black">Email</a>
                ${data.personal.linkedin ? `<a href="https://${data.personal.linkedin}" class="hover:text-black transition-colors border-b border-transparent hover:border-black">LinkedIn</a>` : ''}
                ${data.personal.portfolio ? `<a href="${data.personal.portfolio}" class="hover:text-black transition-colors border-b border-transparent hover:border-black">Website</a>` : ''}
            </div>
        </header>

        <section class="mb-20">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-6">About</h2>
            <p class="text-zinc-600 leading-relaxed text-lg">
                ${data.personal.about || 'I am a passionate developer focused on building quality software. I have experience with a variety of technologies and I am always learning new things.'}
            </p>
        </section>

        ${data.experience && data.experience.length > 0 ? `
        <section class="mb-20">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-8">Work Experience</h2>
            <div class="space-y-10">
                ${data.experience.map((exp: any) => `
                    <div class="group grid grid-cols-[1fr_3fr] gap-4">
                        <span class="text-xs text-zinc-400 pt-1 font-mono">${exp.period}</span>
                        <div>
                            <h3 class="font-medium text-zinc-900 group-hover:text-zinc-600 transition-colors">${exp.role}</h3>
                            <p class="text-sm text-zinc-500 mb-2">${exp.company}</p>
                            <p class="text-sm text-zinc-600 leading-relaxed">${exp.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

         ${data.projects && data.projects.length > 0 ? `
        <section class="mb-20">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-8">Selected Projects</h2>
            <div class="space-y-8">
                ${data.projects.map((proj: any) => `
                    <div class="group">
                        <div class="flex items-baseline justify-between mb-2">
                             <a href="${proj.link}" class="font-medium text-zinc-900 hover:underline decoration-zinc-300 underline-offset-4">${proj.name}</a>
                             <span class="text-xs text-zinc-400 border border-zinc-200 px-2 py-0.5 rounded-full">Project</span>
                        </div>
                        <p class="text-sm text-zinc-600 mb-3 leading-relaxed">${proj.description}</p>
                        <div class="flex gap-2 text-[10px] text-zinc-400 uppercase tracking-wider font-medium">
                           ${proj.tech.slice(0, 3).map((t: string) => `<span>${t}</span>`).join('<span class="text-zinc-300">•</span>')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <section class="mb-20">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-6">Skills</h2>
            <div class="flex flex-wrap gap-2">
                ${data.skills.map((skill: string) => `
                    <span class="px-3 py-1 bg-zinc-100 text-zinc-600 rounded-full text-sm hover:bg-zinc-200 transition-colors cursor-default">
                        ${skill}
                    </span>
                `).join('')}
            </div>
        </section>

        <section class="mb-20">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-6">Education</h2>
            <div class="space-y-6">
                 ${data.education.map((edu: any) => `
                     <div class="flex justify-between items-baseline border-b border-dashed border-zinc-200 pb-4">
                        <div>
                            <h3 class="font-medium text-zinc-900">${edu.school}</h3>
                            <p class="text-sm text-zinc-500">${edu.degree}</p>
                        </div>
                        <span class="text-xs text-zinc-400 font-mono">${edu.period || 'Graduated'}</span>
                    </div>
                `).join('')}
            </div>
        </section>

        <footer class="pt-8 border-t border-zinc-100 text-sm text-zinc-400 flex justify-between items-center">
            <p>&copy; ${new Date().getFullYear()} ${data.personal.name}</p>
            <div class="flex gap-4">
                <a href="#" class="hover:text-zinc-600">Twitter</a>
                <a href="#" class="hover:text-zinc-600">GitHub</a>
            </div>
        </footer>
    </div>
</body>
</html>
`;
