import { useState } from "react";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const mensagem = encodeURIComponent(
    "Olá, Aleksandro! Acessei seu site e gostaria de conhecer melhor seu trabalho como corretor de imóveis. Tenho interesse em conversar sobre compra, venda ou locação de um imóvel. Podemos conversar?"
  );

  const linkWhatsApp = `https://wa.me/5511996108920?text=${mensagem}`;

  const links = [
    { nome: "Início", destino: "#inicio" },
    { nome: "Sobre", destino: "#sobre" },
    { nome: "Imóveis", destino: "#imoveis" },
    { nome: "Serviços", destino: "#servicos" },
    { nome: "Anunciar imóvel", destino: "#anunciar-imovel" },
    { nome: "Regiões", destino: "#regioes" },
    { nome: "Contato", destino: "#contato" },
  ];

  return (
    <header className="relative z-50 bg-[#071B33] border-b border-[#D8AD55]/40">
      <div className="max-w-[2000px] mx-auto px-6 lg:px-8 py-5 flex items-center justify-between gap-4">

        {/* LOGO */}
        <a href="#inicio" className="flex items-center gap-3 shrink-0">
          <svg
            viewBox="0 0 64 64"
            className="w-16 h-16 text-[#D8AD55]"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 29 L32 5 L59 29" />
            <path d="M13 25 V56 H51 V25" />
            <path d="M25 56 V39 H39 V56" />
            <path d="M23 28 H28 V33 H23 Z" />
            <path d="M36 28 H41 V33 H36 Z" />
          </svg>

          <div className="leading-tight">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">
              Aleksandro Lopes
            </h2>

            <p className="text-[#D8AD55] text-sm md:text-base font-bold tracking-wide">
              CORRETOR DE IMÓVEIS
            </p>

            <span className="text-white text-sm md:text-base">
              CRECI 321722
            </span>
          </div>
        </a>

        {/* MENU DESKTOP */}
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-3 xl:gap-5">
          {links.map((link) => (
            <a
              key={link.destino}
              href={link.destino}
              className="text-white text-sm xl:text-base font-medium whitespace-nowrap hover:text-[#D8AD55] transition-colors duration-300"
            >
              {link.nome}
            </a>
          ))}
        </nav>

        {/* BOTÃO WHATSAPP */}
        <a
          href={linkWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex shrink-0 items-center justify-center border-2 border-[#D8AD55] text-white px-5 py-3 rounded-full text-sm font-bold ml-3 hover:bg-[#D8AD55] hover:text-[#071B33] transition-all duration-300"
        >
          WhatsApp
        </a>

        {/* BOTÃO MENU MOBILE */}
        <button
          type="button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          className="lg:hidden text-[#D8AD55] text-3xl"
        >
          {menuAberto ? "×" : "☰"}
        </button>
      </div>

      {/* MENU MOBILE */}
      {menuAberto && (
        <nav className="lg:hidden bg-[#102B4A] px-6 py-5 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.destino}
              href={link.destino}
              onClick={() => setMenuAberto(false)}
              className="text-white text-base font-medium hover:text-[#D8AD55] transition-colors"
            >
              {link.nome}
            </a>
          ))}

          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D8AD55] text-[#071B33] text-center font-bold py-3 rounded-full"
          >
            Fale pelo WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}

export default Header;