
function Captacao() {
  const mensagem = encodeURIComponent(
    "Olá, Aleksandro! Tenho um imóvel que gostaria de anunciar para venda ou locação. Gostaria de saber como funciona o seu atendimento."
  );

  return (
    <section
      id="anunciar-imovel"
      className="bg-[#071B33] py-20 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        <span className="text-[#D8AD55] uppercase tracking-[0.25em] text-sm font-semibold">
          Para proprietários
        </span>

        <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-white mt-5 leading-tight">
          Tem um imóvel para vender ou alugar?
        </h2>

        <p className="text-[#D8AD55] text-xl md:text-2xl mt-5">
          Vamos encontrar a melhor oportunidade para ele.
        </p>

        <p className="text-gray-300 max-w-2xl mx-auto mt-5 leading-relaxed">
          Conte com atendimento personalizado e acompanhamento
          profissional em cada etapa da negociação.
        </p>

        <a
          href={`https://wa.me/5511996108920?text=${mensagem}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-9 bg-[#D8AD55] text-[#071B33] font-bold px-9 py-4 rounded-md hover:bg-white transition duration-300"
        >
          Quero anunciar meu imóvel
        </a>

      </div>
    </section>
  );
}

export default Captacao;
