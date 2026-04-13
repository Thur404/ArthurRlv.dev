"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FolderIcon,
  SparklesIcon,
  BriefcaseIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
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
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-900/90 backdrop-blur shadow-lg"
          : "bg-gray-900 shadow-md"
      }`}
    >
      <nav className="flex items-center justify-between px-6 py-4 text-white">
        {/* Logo clicável */}
        <h3 className="text-2xl font-bold text-blue-400 hover:text-blue-300 transition-colors hover:scale-105 transform">
          <Link href="/">ArthurRlv.dev</Link>
        </h3>

        {/* Links desktop */}
        <ul className="hidden md:flex space-x-8 uppercase tracking-wide text-sm">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={`flex items-center gap-2 relative transition ${
                  pathname === href
                    ? "text-blue-400 font-semibold after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-400 after:scale-x-100 after:origin-left"
                    : "hover:text-blue-400 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-400 after:scale-x-0 hover:after:scale-x-100 after:origin-left transition-transform duration-300"
                }`}
              >
                <Icon className="w-5 h-5" /> {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botão hambúrguer mobile */}
        <button
          className="md:hidden text-white focus:outline-none text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Menu mobile */}
      {isOpen && (
        <ul className="md:hidden flex flex-col space-y-4 px-6 pb-4 uppercase tracking-wide text-sm animate-fadeIn">
          {links.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className={`flex items-center gap-2 relative transition ${
                  pathname === href
                    ? "text-blue-400 font-semibold after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-400 after:scale-x-100 after:origin-left"
                    : "hover:text-blue-400 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-400 after:scale-x-0 hover:after:scale-x-100 after:origin-left transition-transform duration-300"
                }`}
              >
                <Icon className="w-5 h-5" /> {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
