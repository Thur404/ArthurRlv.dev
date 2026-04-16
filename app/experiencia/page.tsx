"use client";
import { motion } from "framer-motion";
import { 
  AcademicCapIcon, 
  RocketLaunchIcon, 
  CalendarIcon,
  MapPinIcon,
  ComputerDesktopIcon
} from "@heroicons/react/24/outline";

export default function ExperienciaPage() {
  const experiencias = [
    {
      titulo: "Curso Técnico em Desenvolvimento de Sistemas",
      local: "SENAI Petrolina",
      periodo: "2025 - 2026",
      descricao: "Atualmente cursando o programa técnico, focado em lógica de programação, banco de dados (SQL), desenvolvimento front-end (React/Next.js) e back-end. Base sólida para a minha carreira como desenvolvedor full-stack.",
      tipo: "formacao",
      icon: <AcademicCapIcon className="w-6 h-6" />
    },
    {
      titulo: "Introdução à Informática & Pacote Office",
      local: "Prepara Cursos",
      periodo: "Concluído",
      descricao: "Domínio intermediário do Pacote Microsoft Office (Word, Excel e PowerPoint). Habilidade em automação de planilhas, elaboração de documentos técnicos e apresentações profissionais.",
      tipo: "habilidade",
      icon: <ComputerDesktopIcon className="w-6 h-6" />
    },
    {
      titulo: "Em busca da primeira oportunidade",
      local: "Home Office / Presencial",
      periodo: "Presente",
      descricao: "Focado no desenvolvimento de projetos autorais e estudos intensivos em novas tecnologias. Busco aplicar minha dedicação e conhecimentos técnicos em um ambiente profissional colaborativo.",
      tipo: "objetivo",
      icon: <RocketLaunchIcon className="w-6 h-6" />
    }
  ];

  return (
    <main className="min-h-screen pt-28 pb-12 px-6 flex flex-col items-center bg-gray-950 text-white selection:bg-blue-500/30">
      
      {/* Cabeçalho da Página */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 space-y-4"
      >
        <span className="text-blue-500 font-mono text-sm tracking-widest uppercase">
          Minha Trajetória
        </span>
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter">
          Experiência & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Educação.</span>
        </h1>
      </motion.div>

      {/* Container da Timeline */}
      <section className="max-w-4xl w-full relative">
        
        {/* Linha Central (Vertical) */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-gray-800 to-transparent" />

        <div className="space-y-12">
          {experiencias.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row items-center justify-between w-full ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Espaçador para o lado vazio no desktop */}
              <div className="hidden md:block w-[45%]" />

              {/* Ponto na Timeline com Ícone */}
              <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10">
                <div className="p-2 rounded-full bg-gray-900 border-2 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)] text-blue-400">
                  {item.icon}
                </div>
              </div>

              {/* Card de Conteúdo */}
              <div className="w-full md:w-[45%] ml-12 md:ml-0">
                <div className="relative group">
                  {/* Efeito Glow no Hover */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500" />
                  
                  <div className="relative bg-gray-900/50 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-blue-500/30 transition-all duration-300 shadow-xl">
                    <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">
                      <CalendarIcon className="w-4 h-4" />
                      {item.periodo}
                    </div>
                    
                    <h2 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                      {item.titulo}
                    </h2>
                    
                    <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                      <MapPinIcon className="w-4 h-4" />
                      {item.local}
                    </div>

                    <p className="text-gray-400 leading-relaxed text-sm italic md:not-italic">
                      {item.descricao}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}