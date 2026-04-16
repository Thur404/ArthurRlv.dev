"use client";
import { motion } from "framer-motion";
import { 
  CodeBracketIcon, 
  ArrowTopRightOnSquareIcon,
  GlobeAltIcon
} from "@heroicons/react/24/outline";

export default function ProjetosPage() {
  const projetos = [
    {
      titulo: "Portfolio Pessoal",
      descricao: "Este portfolio que você está navegando agora, desenvolvido com Next.js 13, Tailwind CSS e Framer Motion para animações fluidas.",
      techs: ["Next.js", "Tailwind", "Framer Motion"],
      github: "https://github.com/seu-usuario",
      demo: "#",
      imagem: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426"
    },
    {
      titulo: "Sistema de Gestão (Estudo)",
      descricao: "Projeto em desenvolvimento focado em lógica de banco de dados e gerenciamento de estados no Front-end.",
      techs: ["React", "TypeScript", "Node.js"],
      github: "https://github.com/seu-usuario",
      demo: "#",
      imagem: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=2340"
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
          Meu Trabalho
        </span>
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter">
          Projetos <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Destaque.</span>
        </h1>
        <p className="text-gray-400 max-w-lg mx-auto leading-relaxed">
          Uma seleção dos meus projetos desenvolvidos no SENAI e em estudos independentes.
        </p>
      </motion.div>

      {/* Grid de Projetos */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        {projetos.map((projeto, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative"
          >
            {/* Efeito Glow atrás do card */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl blur opacity-0 group-hover:opacity-20 transition duration-500" />
            
            <div className="relative bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden flex flex-col h-full hover:border-blue-500/30 transition-all">
              
              {/* Imagem do Projeto */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={projeto.imagem} 
                  alt={projeto.titulo}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
                />
              </div>

              {/* Conteúdo */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {projeto.techs.map((tech) => (
                    <span key={tech} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {tech}
                    </span>
                  ))}
                </div>

                <h2 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                  {projeto.titulo}
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {projeto.descricao}
                </p>

                {/* Links */}
                <div className="flex gap-4">
                  <a 
                    href={projeto.github}
                    target="_blank"
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-blue-400 transition-colors"
                  >
                    <CodeBracketIcon className="w-5 h-5" />
                    Código
                  </a>
                  <a 
                    href={projeto.demo}
                    target="_blank"
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-blue-400 transition-colors"
                  >
                    <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}