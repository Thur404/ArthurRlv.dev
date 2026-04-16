"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRightIcon, 
  CodeBracketIcon, 
  SparklesIcon 
} from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center pt-20 px-6 bg-gray-950 text-white overflow-hidden">
      {/* Background Decorativo - Brilhos de fundo */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-cyan-600/10 rounded-full blur-[120px]" />

      <section className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* Lado Esquerdo: Textos e CTA */}
        <div className="flex-1 space-y-8 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
              <SparklesIcon className="w-4 h-4" />
              Disponível para Projetos
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
              Olá, eu sou <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600">
                Arthur Felipe.
              </span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-medium text-gray-400 flex items-center justify-center md:justify-start gap-2">
              <CodeBracketIcon className="w-6 h-6 text-blue-500" />
              Desenvolvedor Full Stack
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-xl mx-auto md:mx-0"
          >
            Dedicado a construir experiências digitais modernas e robustas. 
            Atualmente focado no ecossistema <span className="text-white font-semibold">React & Next.js</span>, 
            transformando ideias complexas em interfaces elegantes no SENAI Petrolina.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
          >
            <Link 
              href="/projetos"
              className="group relative px-8 py-4 bg-blue-600 rounded-2xl font-bold flex items-center gap-2 transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              Ver Meus Projetos
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link 
              href="/contato"
              className="px-8 py-4 rounded-2xl border border-white/10 font-bold hover:bg-white/5 transition-all"
            >
              Entrar em contato
            </Link>
          </motion.div>
        </div>

        {/* Lado Direito: Foto com Moldura Animada */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Moldura de Brilho */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[3rem] blur-2xl opacity-20 animate-pulse" />
          
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[2.5rem] overflow-hidden border-2 border-white/10 shadow-2xl p-2 bg-gray-900">
            <div className="w-full h-full rounded-[2rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <Image
                src="/perfil.jpg"
                alt="Foto de Arthur Felipe"
                width={400}
                height={400}
                priority
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Badge flutuante */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-gray-900/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl z-20"
          >
            <div className="text-blue-400 font-black text-2xl">1+</div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Anos de Estudos</div>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}