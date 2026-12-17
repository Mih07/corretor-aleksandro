
function Footer() {
  return (
    <footer className="bg-[#041426] text-white px-6 pt-14 pb-6">
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">

          {/* IDENTIFICAÇÃO */}
          <div>
            <h3 className="font-serif text-2xl font-bold">
              Aleksandro Lopes
            </h3>

            <p className="text-[#D8AD55] text-sm font-bold tracking-wider mt-2">
              CORRETOR DE IMÓVEIS
            </p>

            <p className="text-gray-400 text-sm mt-2">
              CRECI 321722
            </p>

            <p className="text-gray-400 text-sm mt-4 leading-relaxed">
              Atendimento imobiliário com transparência,
              dedicação e acompanhamento personalizado.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-[#D8AD55] font-bold text-lg mb-4">
              Navegação
            </h4>

            <div className="flex flex-col gap-3 text-gray-300 text-sm">
              <a href="#inicio" className="hover:text-[#D8AD55]">Início</a>
              <a href="#sobre" className="hover:text-[#D8AD55]">Sobre</a>
              <a href="#servicos" className="hover:text-[#D8AD55]">Serviços</a>
              <a href="#imoveis" className="hover:text-[#D8AD55]">Imóveis</a>
              <a href="#regioes" className="hover:text-[#D8AD55]">Regiões</a>
              <a href="#anunciar-imovel" className="hover:text-[#D8AD55]">Anunciar imóvel</a>
              <a href="#contato" className="hover:text-[#D8AD55]">Contato</a>
            </div>
          </div>

          {/* CONTATO */}
          <div>
            <h4 className="text-[#D8AD55] font-bold text-lg mb-4">
              Entre em contato
            </h4>

            <p className="text-gray-300 text-sm mb-4">
              Jundiaí e região – SP
            </p>

            
            <div className="flex flex-wrap items-center gap-4">

            {/* BOTÃO WHATSAPP */}
            <a
                href={`https://wa.me/5511996108920?text=${encodeURIComponent(
                "Olá, Aleksandro! Conheci seu trabalho pelo seu site e gostaria de conversar sobre uma oportunidade imobiliária. Podemos falar?"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#D8AD55] text-[#071B33] font-bold px-6 py-3 rounded-full hover:bg-[#F0CE7E] transition-all duration-300"
            >
                <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
                aria-hidden="true"
                >
                <path d="M12.04 2a9.87 9.87 0 0 0-8.49 14.9L2.5 22l5.25-1.38A9.96 9.96 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.1.81.83-3.02-.2-.31A8.13 8.13 0 1 1 12.04 20.1Zm4.46-6.08c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.09 3.62.57.25 1.02.4 1.37.51.58.18 1.1.15 1.51.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/>
                </svg>
                WhatsApp
            </a>

            {/* BOTÃO INSTAGRAM */}
            <a
                href="https://www.instagram.com/p/DgmsHl7S4Pa/?hvrq=MjhyOTM4YXAyZnly"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#D8AD55] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#D8AD55] hover:text-[#071B33] transition-all duration-300"
            >
                <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="w-5 h-5"
                aria-hidden="true"
                >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                Instagram
            </a>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Aleksandro Lopes. Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
