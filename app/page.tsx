export default function Home() {
  return (
    <main className="flex flex-col md:flex-row items-center justify-between px-8 py-16">
      {/* Texto principal */}
      <div className="max-w-xl text-center md:text-left">
        <h3 className="text-sm uppercase tracking-widest text-blue-400 font-semibold">
          Desenvolvedor Full Stack
        </h3>
        <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
          Arthur Felipe
        </h1>
        <p className="mt-4 text-gray-400 text-lg leading-relaxed">
          Desenvolvedor Full Stack apaixonado por transformar ideias em aplicações completas,
          unindo front-end moderno e back-end robusto. Neste portfólio você encontra meus projetos,
          habilidades e experiências que mostram minha jornada na tecnologia.
        </p>
        <div className="mt-6">
          <a
            href="#projetos"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition-colors"
          >
            Ver Projetos
          </a>
        </div>
      </div>

      {/* Imagem / avatar */}
      <div className="mt-10 md:mt-0 md:ml-12">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gray-800 flex items-center justify-center text-gray-500">
          imagem
        </div>
      </div>
    </main>
  );
}
