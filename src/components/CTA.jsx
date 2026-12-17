
function CTA() {
  const mensagem = encodeURIComponent(
    "Olá, Aleksandro! Acessei seu site e gostaria de conversar sobre uma oportunidade imobiliária. Pode me ajudar?"
  );

  const mensagemAnunciar = encodeURIComponent(
    "Olá, Aleksandro! Tenho um imóvel que gostaria de anunciar para venda ou locação. Gostaria de conversar sobre essa possibilidade."
  );

  return (
    <section className="bg-[#102B4A] py-12 md:py-14 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <span className="text-[#D8AD55] uppercase tracking-[3px] text-sm font-bold">
          Seu próximo passo
        </span>

        <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-4 leading-tight">
          Vamos encontrar a melhor oportunidade para você?
        </h2>

        <div className="w-20 h-1 bg-[#D8AD55] mx-auto mt-6 rounded-full" />

        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
          Seja para comprar, vender ou alugar, conte com o acompanhamento
          de um profissional para ajudar você em cada etapa.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-9">

          <a
            href={`https://wa.me/5511996108920?text=${mensagem}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-gradient-to-r from-[#F0CE7E] to-[#D8AD55] text-[#071B33] font-bold px-7 py-4 rounded-full hover:scale-105 transition-all duration-300"
          >
            Quero conversar
          </a>

          <a
            href={`https://wa.me/5511996108920?text=${mensagemAnunciar}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border-2 border-[#D8AD55] text-white font-bold px-7 py-4 rounded-full hover:bg-[#D8AD55] hover:text-[#071B33] transition-all duration-300"
          >
            Quero anunciar meu imóvel
          </a>

        </div>

      </div>
    </section>
  );
}

export default CTA;
