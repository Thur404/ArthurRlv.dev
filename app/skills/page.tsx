"use client";
import { motion } from "framer-motion";
import { 
  CodeBracketIcon, 
  WrenchScrewdriverIcon,
  CircleStackIcon
} from "@heroicons/react/24/outline";

// URLs dos ícones oficiais (Devicon) - Links estáveis em SVG
const techIcons: any = {
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Nextjs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  Nodejs: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  Tailwind: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  // Ícones do Pacote Office individuais
  Word: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftword/microsoftword-original.svg",
  Excel: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftexcel/microsoftexcel-original.svg",
  PowerPoint: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftpowerpoint/microsoftpowerpoint-original.svg"
};

export default function SkillsPage() {
  const categories = [
    {
      title: "Front-end",
      icon: <CodeBracketIcon className="w-6 h-6 text-blue-400" />,
      skills: [
        { name: "React", icon: techIcons.React },
        { name: "Next.js", icon: techIcons.Nextjs },
        { name: "Tailwind CSS", icon: techIcons.Tailwind },
      ]
    },
    {
      title: "Back-end & DB",
      icon: <CircleStackIcon className="w-6 h-6 text-cyan-400" />,
      skills: [
        { name: "Node.js", icon: techIcons.Nodejs },
        { name: "TypeScript", icon: techIcons.TypeScript },
      ]
    },
    {
      title: "Produtividade",
      icon: <WrenchScrewdriverIcon className="w-6 h-6 text-indigo-400" />,
      skills: [
        { name: "Word", icon: techIcons.Word },
        { name: "Excel", icon: techIcons.Excel },
        { name: "PowerPoint", icon: techIcons.PowerPoint },
      ]
    }
  ];

  return (
    <main className="min-h-screen pt-28 pb-12 px-6 flex flex-col items-center bg-gray-950 text-white selection:bg-blue-500/30">
      
      {/* Cabeçalho */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 space-y-4"
      >
        <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
          Stack Tecnológica
        </span>
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter">
          Minhas <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Skills.</span>
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto leading-relaxed text-sm md:text-base">
          Tecnologias que utilizo no meu dia a dia no curso técnico do SENAI Petrolina e em meus projetos pessoais.
        </p>
      </motion.div>

      {/* Grid de Categorias */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative group"
          >
            {/* Efeito Glow de fundo */}
            <div className="absolute -inset-0.5 bg-gradient-to-b from-blue-500/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
            
            <div className="relative bg-gray-900/40 backdrop-blur-2xl border border-white/5 p-8 rounded-3xl h-full flex flex-col items-center">
              <div className="mb-6 p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:scale-110 group-hover:border-blue-500/50 transition-all duration-500">
                {category.icon}
              </div>
              
              <h2 className="text-xl font-bold mb-8 tracking-tight">{category.title}</h2>
              
              <div className="grid grid-cols-2 gap-6 w-full">
                {category.skills.map((skill, sIdx) => (
                  <motion.div 
                    key={sIdx}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="w-14 h-14 p-3 rounded-xl bg-gray-800/50 flex items-center justify-center border border-white/5 hover:border-blue-500/50 hover:bg-gray-800 transition-all duration-300 shadow-lg">
                      <img 
                        src={skill.icon} 
                        alt={skill.name} 
                        className="w-10 h-10 object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300" 
                      />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-blue-400 transition-colors text-center leading-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer / Nota de aprendizado */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-20 p-6 rounded-2xl border border-dashed border-white/10 text-gray-500 text-xs font-mono"
      >
        // Formação contínua: Curso Técnico SENAI (2025-2026)
      </motion.div>
    </main>
  );
}