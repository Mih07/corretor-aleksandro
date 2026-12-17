
function Servicos() {
  const servicos = [
    {
      numero: "01",
      icone: "⌂",
      titulo: "Compra e venda",
      descricao:
        "Orientação durante a busca, apresentação de oportunidades e acompanhamento das etapas da negociação de compra ou venda."
    },
    {
      numero: "02",
      icone: "⚿",
      titulo: "Locação de imóveis",
      descricao:
        "Apoio para quem deseja alugar um imóvel, com atendimento próximo e atenção às necessidades de cada cliente."
    },
    {
      numero: "03",
      icone: "▤",
      titulo: "Administração de imóveis",
      descricao:
        "Atuação na administração de imóveis, buscando organização, transparência e comunicação durante o processo."
    }
  ];

  return (
    <section
      id="servicos"
      className="bg-white py-14 md:py-20"
    >
      <div className="max-w-[1250px] mx-auto px-6 md:px-10">

        {/* CABEÇALHO */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">

          <span className="text-[#B58A37] font-bold text-xs md:text-sm tracking-[2px] uppercase">
            Como posso ajudar você?
          </span>

          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071B33] mt-3">
            Soluções imobiliárias para cada momento
          </h2>

          <div className="w-20 h-1 bg-[#D8AD55] mx-auto mt-5 rounded-full" />

          <p className="text-[#666666] text-sm md:text-base mt-5 leading-relaxed">
            Seja para comprar, vender, alugar ou administrar um imóvel,
            conte com atendimento próximo e acompanhamento em cada etapa.
          </p>

        </div>

        {/* CARDS DE SERVIÇOS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {servicos.map((servico) => (
            <article
              key={servico.numero}
              className="group relative bg-[#071B33] text-white p-7 md:p-8 rounded-xl overflow-hidden shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >

              <div className="absolute top-0 right-0 w-24 h-24 border-t border-r border-[#D8AD55]/30 rounded-tr-xl" />

              <div className="flex items-center justify-between mb-7">

                <span className="text-[#D8AD55] text-4xl font-serif">
                  {servico.icone}
                </span>

                <span className="text-[#D8AD55]/60 text-sm font-semibold tracking-widest">
                  {servico.numero}
                </span>

              </div>

              <h3 className="font-serif text-2xl font-bold mb-4">
                {servico.titulo}
              </h3>

              <div className="w-12 h-1 bg-[#D8AD55] rounded-full mb-5 group-hover:w-20 transition-all duration-300" />

              <p className="text-gray-300 text-sm leading-relaxed">
                {servico.descricao}
              </p>

            </article>
          ))}

        </div>

        {/* CHAMADA PARA CONTATO */}
        <div className="text-center mt-10">

          <p className="text-[#071B33] font-medium mb-5">
            Está procurando um imóvel ou precisa de atendimento?
          </p>

          <a
            href={`https://wa.me/5511996108920?text=${encodeURIComponent(
            "Olá, Aleksandro! Conheci seu site e gostaria de saber mais sobre seus serviços imobiliários. Tenho interesse em conversar sobre compra, venda, locação ou administração de imóveis. Poderia me orientar?"
          )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#D8AD55] hover:bg-[#C69B43] text-[#071B33] font-bold px-8 py-3 rounded-full transition-all duration-300 hover:-translate-y-1"
          >
            Converse com Aleksandro
          </a>

        </div>

      </div>
    </section>
  );
}

export default Servicos;
