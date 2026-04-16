import "./globals.css";
import Navbar from "./components/Navbar";
import { Inter } from "next/font/google";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
});

// CONFIGURAÇÃO COMPLETA DE SEO E META TAGS
export const metadata = {
  title: "Arthur Felipe | Dev Full Stack",
  description: "Desenvolvedor Full Stack especializado em React, Next.js e TypeScript. Conheça os projetos e competências desenvolvidos no SENAI Petrolina por Arthur Felipe.",
  keywords: [
    "Arthur Felipe", 
    "ArthurRlv", 
    "Desenvolvedor Full Stack", 
    "React", 
    "Next.js", 
    "TypeScript", 
    "Petrolina", 
    "Portfólio de Programador"
  ],
  authors: [{ name: "Arthur Felipe" }],
  creator: "Arthur Felipe",
  
  // Open Graph (Como o site aparece no WhatsApp/LinkedIn/Facebook)
  openGraph: {
    title: "Arthur Felipe | Dev Full Stack",
    description: "Transformando ideias em aplicações modernas, robustas e escaláveis.",
    url: "https://seu-portfolio.vercel.app", // Substitua pelo seu link final após o deploy
    siteName: "Arthur Felipe Portfolio",
    images: [
      {
        url: "/og-image.jpg", // Certifique-se de colocar um print do seu site com este nome na pasta /public
        width: 1200,
        height: 630,
        alt: "Preview do Portfólio de Arthur Felipe",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },

  // Configuração para o Twitter/X
  twitter: {
    card: "summary_large_image",
    title: "Arthur Felipe | Dev Full Stack",
    description: "Portfólio de projetos e stack tecnológica de Arthur Felipe.",
    images: ["/og-image.jpg"],
  },

  // Instruções para robôs de busca (Google)
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body 
        className={`${inter.className} antialiased selection:bg-blue-500/30 selection:text-white`}
      >
        {/* Navbar fixa em todas as páginas */}
        <Navbar />
        
        {/* Conteúdo principal que recebe as páginas (Home, Skills, Projetos, etc.) */}
        <main className="relative min-h-screen overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}