export const brutalistTemplate = (data: any) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personal.name} - RAW</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Archivo+Black&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Courier Prime', monospace; background: #e0e7ff; }
        h1, h2, h3 { font-family: 'Archivo Black', sans-serif; }
        .brutal-shadow { box-shadow: 8px 8px 0px 0px #000000; transition: all 0.2s; border: 3px solid black; }
        .brutal-shadow:hover { box-shadow: 4px 4px 0px 0px #000000; transform: translate(4px, 4px); }
        .marquee { animation: scroll 20s linear infinite; }
        @keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-100%); } }
    </style>
</head>
<body class="p-4 md:p-8 min-h-screen bg-[#ff90e8]">
    
    <div class="max-w-5xl mx-auto bg-white border-4 border-black brutal-shadow min-h-[90vh] flex flex-col">
        <!-- Top Bar -->
        <div class="border-b-4 border-black bg-yellow-400 p-2 overflow-hidden flex whitespace-nowrap">
            <div class="marquee font-bold uppercase text-sm tracking-widest">
                /// SYSTEM READY /// ${data.personal.name.toUpperCase()} /// FULL STACK DEVELOPER /// OPEN TO WORK /// LOCATION: ${data.personal.location?.toUpperCase() || 'EARTH'} ///
            </div>
        </div>

        <div class="p-8 md:p-16 flex-1">
            <header class="mb-20">
                <div class="w-full flex justify-between items-start">
                    <h1 class="text-7xl md:text-9xl uppercase leading-none mb-6 text-transparent stroke-black tracking-tighter" style="-webkit-text-stroke: 3px black;">
                        ${data.personal.name.split(' ')[0]}<br>
                        <span class="text-black">${data.personal.name.split(' ')[1] || ''}</span>
                    </h1>
                    <div class="hidden md:block w-32 h-32 bg-blue-600 rounded-full border-4 border-black animate-bounce brutal-shadow"></div>
                </div>
                
                <div class="bg-black text-white p-6 inline-block transform -rotate-2 brutal-shadow max-w-2xl">
                    <p class="text-lg md:text-xl font-bold leading-tight uppercase">
                        ${data.personal.about || 'Building raw, uncensored digital experiences for the modern web.'}
                    </p>
                </div>
            </header>

            <div class="grid md:grid-cols-2 gap-12 mb-20">
                <div>
                    <h2 class="text-4xl uppercase mb-8 bg-red-500 inline-block px-4 border-2 border-black">Skills_Set</h2>
                    <ul class="space-y-2">
                        ${data.skills.map((skill: string) => `
                            <li class="flex items-center gap-4 text-xl font-bold border-b-2 border-black pb-2">
                                <span class="w-4 h-4 bg-black"></span>
                                ${skill.toUpperCase()}
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div>
                    <h2 class="text-4xl uppercase mb-8 bg-green-500 inline-block px-4 border-2 border-black">Exp_Log</h2>
                    ${data.experience ? data.experience.map((exp: any) => `
                        <div class="mb-8 border-l-8 border-black pl-6 relative">
                            <div class="absolute -left-[14px] top-0 w-6 h-6 bg-black"></div>
                            <h3 class="text-2xl font-bold">${exp.role}</h3>
                            <p class="font-bold text-blue-600 mb-2">@ ${exp.company.toUpperCase()}</p>
                            <p class="text-sm opacity-70">${exp.description}</p>
                        </div>
                    `).join('') : ''}
                </div>
            </div>

            ${data.projects ? `
            <section class="mb-20">
                <h2 class="text-5xl uppercase mb-12 text-center decoration-wavy underline decoration-4">Selected Projects</h2>
                <div class="grid md:grid-cols-2 gap-8">
                    ${data.projects.map((proj: any) => `
                        <a href="${proj.link}" class="block bg-white border-4 border-black p-6 brutal-shadow hover:bg-yellow-100">
                            <div class="flex justify-between border-b-4 border-black mb-4 pb-2">
                                <h3 class="font-bold text-2xl truncate">${proj.name}</h3>
                                <span class="bg-black text-white px-2 font-mono text-sm flex items-center">LINK -></span>
                            </div>
                            <p class="font-mono text-sm mb-6">${proj.description}</p>
                            <div class="flex gap-2 flex-wrap">
                                ${proj.tech.map((t: string) => `<span class="bg-blue-200 border border-black px-2 text-xs font-bold uppercase">${t}</span>`).join('')}
                            </div>
                        </a>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            <footer class="border-t-8 border-black pt-12 text-center">
                <h2 class="text-6xl font-bold uppercase mb-8">Ready to deploy?</h2>
                <a href="mailto:${data.personal.email}" class="inline-block bg-black text-white text-2xl font-bold px-12 py-6 border-4 border-transparent hover:bg-white hover:text-black hover:border-black transition-all">
                    INITIATE CONTACT
                </a>
                <div class="mt-12 flex justify-center gap-8 font-bold border-b-2 border-black inline-flex pb-1">
                    <a href="#" class="hover:bg-black hover:text-white px-2">GITHUB</a>
                    <a href="#" class="hover:bg-black hover:text-white px-2">TWITTER</a>
                    <a href="#" class="hover:bg-black hover:text-white px-2">LINKEDIN</a>
                </div>
            </footer>
        </div>
    </div>
</body>
</html>
`;
