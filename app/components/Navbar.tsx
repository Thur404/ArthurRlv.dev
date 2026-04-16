"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderIcon,
  SparklesIcon,
  BriefcaseIcon,
  EnvelopeIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/projetos", label: "Projetos", icon: FolderIcon },
    { href: "/skills", label: "Skills", icon: SparklesIcon },
    { href: "/experiencia", label: "Experiência", icon: BriefcaseIcon },
    { href: "/contato", label: "Contato", icon: EnvelopeIcon },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-gray-900/70 backdrop-blur-md border-b border-white/10"
          : "py-5 bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6">
        {/* Logo com efeito de brilho */}
        <Link href="/" className="group relative">
          <h3 className="text-2xl font-black tracking-tighter text-white">
            ArthurRlv<span className="text-blue-500 group-hover:text-cyan-400 transition-colors">.dev</span>
          </h3>
          <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-2">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <li key={href} className="relative">
                <Link
                  href={href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors relative z-10 ${
                    isActive ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                  
                  {/* Indicador de página ativa com Framer Motion */}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-blue-600/20 border border-blue-500/50 rounded-full -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Botão Mobile Estilizado */}
        <button
          className="md:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <XMarkIcon className="w-6 h-6 text-white" />
          ) : (
            <Bars3Icon className="w-6 h-6 text-white" />
          )}
        </button>
      </nav>

      {/* Menu Mobile com Animação de Entrada */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-gray-900/95 backdrop-blur-xl border-b border-white/10 md:hidden"
          >
            <ul className="flex flex-col p-6 gap-4">
              {links.map(({ href, label, icon: Icon }) => (
                <motion.li 
                  key={href}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-4 p-3 rounded-xl ${
                      pathname === href 
                        ? "bg-blue-600/20 text-blue-400 border border-blue-500/30" 
                        : "text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="font-semibold uppercase tracking-widest text-xs">{label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}