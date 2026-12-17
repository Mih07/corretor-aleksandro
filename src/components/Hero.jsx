
import casaDestaque from "../assets/casa-destaque.png";
import fotoAleksandro from "../assets/aleksandro.png";

// true = mostra a foto no computador
// false = esconde a foto
const mostrarFotoCorretor = false;

function Hero() {
  const mensagem = encodeURIComponent(
    "Olá, Aleksandro! Tenho um imóvel que gostaria de anunciar para venda ou locação. Gostaria de saber como funciona o seu atendimento."
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#071B33] text-white"
    >
      <div className="relative max-w-[1600px] mx-auto min-h-[480px]">

        {/* DETALHE DOURADO LATERAL */}
        <div className="absolute left-0 top-0 h-full w-8 md:w-14 bg-gradient-to-b from-[#F0CE7E] via-[#D8AD55] to-[#A87520] [clip-path:polygon(0_0,100%_0,45%_100%,0_100%)]" />

        {/* IMAGEM DA CASA */}
        <div className="absolute right-0 top-0 w-full lg:w-[60%] h-full">
          <img
            src={casaDestaque}
            alt="Residência moderna em destaque"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#071B33] via-[#071B33]/80 to-transparent" />
        </div>

        {/* CONTEÚDO PRINCIPAL */}
        <div
          className={`relative z-10 grid grid-cols-1 ${
            mostrarFotoCorretor
              ? "lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-x-12"
              : "lg:grid-cols-1"
          } items-center min-h-[480px] px-6 md:px-12 lg:px-20`}
        >

          {/* FOTO DO CORRETOR */}
        {mostrarFotoCorretor && (
          <div className="hidden lg:flex items-center justify-center h-[480px]">
            <img
              src={fotoAleksandro}
              alt="Aleksandro Lopes, corretor de imóveis"
              className="max-h-[330px] max-w-full object-contain -translate-y-6 drop-shadow-2xl"
            />
          </div>
        )}

          {/* TEXTO PRINCIPAL */}
          <div className="py-8 lg:py-10 max-w-3xl">

            <span className="text-[#D8AD55] font-bold uppercase tracking-[2px] text-xs md:text-sm">
              Seu corretor de imóveis em Jundiaí e região
            </span>

            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-[1.05] mt-3">
              Seu imóvel merece uma boa
              <span className="block text-[#E9BD62]">
                negociação.
              </span>
            </h1>

            <div className="w-24 h-1 bg-[#D8AD55] mt-4 mb-4 rounded-full" />

            <p className="text-white text-base md:text-lg leading-relaxed max-w-xl">
              Conte com acompanhamento profissional, atendimento personalizado e soluções para conectar seu imóvel às pessoas certas.
            </p>
            
            <span className="text-[#D8AD55] font-bold uppercase tracking-[2px] text-xs md:text-sm">
              Quer vender ou alugar seu imóvel?
            </span>

            

            {/* BOTÕES */}
            <div className="flex flex-wrap gap-3 mt-5">

              <a
                href={`https://wa.me/5511996108920?text=${mensagem}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#F0CE7E] to-[#D8AD55] text-[#071B33] font-bold text-sm md:text-base px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
              >
                <span>◉</span>
                QUERO ANUNCIAR MEU IMÓVEL
              </a>

              <a
                href="#imoveis"
                className="inline-flex items-center justify-center border-2 border-[#D8AD55] bg-[#F5F3EE] text-[#071B33] font-semibold text-sm md:text-base px-6 py-3 rounded-full hover:bg-[#D8AD55] hover:text-[#071B33] transition-all duration-300"
              >
                Está procurando um imóvel?
              </a>

            </div>

            <p className="text-gray-400 text-xs mt-4">
              Aleksandro Lopes | Corretor de Imóveis | CRECI 321722
            </p>

          </div>
        </div>
      </div>

      {/* LINHA DOURADA INFERIOR */}
      <div className="h-1 bg-gradient-to-r from-[#071B33] via-[#D8AD55] to-[#071B33]" />

    </section>
  );
}

export default Hero;
