
function Contato() {
  return (
    <section id="contato" className="bg-[#F5F3EE] py-12 md:py-14 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#B58A37] font-bold uppercase tracking-[2px] text-sm">
            Vamos conversar?
          </span>

          <h2 className="font-serif text-3xl md:text-5xl font-bold text-[#071B33] mt-3">
            Seu próximo passo começa com uma boa conversa.
          </h2>

          <div className="w-20 h-1 bg-[#D8AD55] mx-auto mt-5 rounded-full" />

          <p className="text-gray-600 text-base md:text-lg mt-4 leading-relaxed">
            Seja para comprar, vender ou alugar um imóvel,
            estou à disposição para entender suas necessidades
            e ajudar você a encontrar o melhor caminho.
          </p>

          <a
            href={`https://wa.me/5511996108920?text=${encodeURIComponent(
              "Olá, Aleksandro! Acessei seu site e gostaria de mais informações sobre seu atendimento imobiliário. Tenho interesse em conhecer melhor as oportunidades de compra, venda ou locação de imóveis. Podemos conversar?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 mt-6 bg-gradient-to-r from-[#F0CE7E] to-[#D8AD55] text-[#071B33] font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
          >
            <span>◉</span>
            FALAR COM ALEKSANDRO
          </a>
        </div>

        <div className="border-t border-[#D8AD55]/40 mt-10 pt-7 text-center">
          <h3 className="font-serif text-2xl font-bold text-[#071B33]">
            Aleksandro Lopes
          </h3>

          <p className="text-[#B58A37] font-semibold mt-1">
            CORRETOR DE IMÓVEIS
          </p>

          <p className="text-gray-600 text-sm mt-1">
            CRECI 321722
          </p>

          <p className="text-gray-500 text-sm mt-3">
            Jundiaí e região | São Paulo
          </p>
        </div>

      </div>
    </section>
  );
}

export default Contato;
