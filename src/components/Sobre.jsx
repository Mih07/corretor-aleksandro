
import fotoAleksandro from "../assets/aleksandro.png";

function Sobre() {
  const diferenciais = [
    {
      icone: "✦",
      titulo: "Atendimento personalizado",
      descricao: "Entender suas necessidades para encontrar oportunidades que façam sentido."
    },
    {
      icone: "✦",
      titulo: "Transparência",
      descricao: "Clareza nas informações e segurança durante as negociações."
    },
    {
      icone: "✦",
      titulo: "Agilidade",
      descricao: "Condução prática e organizada de cada etapa."
    },
    {
      icone: "✦",
      titulo: "Acompanhamento próximo",
      descricao: "Suporte desde o primeiro contato até a conclusão da negociação."
    }
  ];

  return (
    <section id="sobre" className="bg-[#F5F3EE] py-12 md:py-16">

      <div className="max-w-[1250px] mx-auto px-6 md:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-center">

          {/* FOTO */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-[300px]">

              <div className="absolute -top-3 -left-3 w-full h-full border-2 border-[#D8AD55] rounded-tl-[55px] rounded-br-[55px]" />

              <img
                src={fotoAleksandro}
                alt="Aleksandro Lopes, corretor de imóveis"
                className="relative z-10 w-full h-[250px] sm:h-[300px]  lg:h-[340px] object-cover object-top rounded-tl-[55px] rounded-br-[55px] shadow-lg"
              />

              <div className="absolute z-20 -bottom-4 right-0 bg-[#071B33] text-white px-5 py-3 shadow-lg">
                <p className="font-serif text-lg font-bold">
                  Aleksandro Lopes
                </p>
                <p className="text-[#D8AD55] text-[10px] tracking-wider font-semibold">
                  CORRETOR DE IMÓVEIS
                </p>
                <p className="text-xs mt-1">CRECI 321722</p>
              </div>

            </div>
          </div>

          {/* APRESENTAÇÃO */}
          <div className="pt-4 lg:pt-0">

            <span className="text-[#B58A37] font-bold text-xs md:text-sm tracking-[2px] uppercase">
              Conheça seu corretor
            </span>

            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071B33] mt-3 leading-tight">
              Mais do que encontrar imóveis,
              <span className="block text-[#B58A37]">
                realizar conquistas.
              </span>
            </h2>

            <div className="w-20 h-1 bg-[#D8AD55] mt-4 mb-5 rounded-full" />

            <p className="text-[#333333] text-sm md:text-base leading-relaxed mb-3">
            Olá, sou Aleksandro Lopes, corretor de imóveis na cidade de Jundiaí – SP.
            </p>

            <p className="txt-[#555555] text-sm md:text-base leading-relaxed mb-3">
            Atuo no mercado imobiliário com foco em locação, venda e administração de imóveis, oferecendo um atendimento próximo, transparente e personalizado. Sou também corretor associado ao QuintoAndar, a maior imobiliária digital da América Latina, com uma diversidade de ótimos imóveis na região.
            </p>

            <p className="text-[#555555] text-sm md:text-base leading-relaxed mb-3">
            Acredito que cada imóvel representa uma oportunidade, uma conquista ou a realização de um projeto. Por isso, meu trabalho vai muito além de apresentar imóveis ou intermediar negociações; procuro compreender as necessidades de cada cliente e encontrar soluções que realmente façam sentido.
            </p>

            <p className="text-[#555555] text-sm md:text-base leading-relaxed">
            Meu compromisso é construir relacionamentos duradouros, com responsabilidade, dedicação e transparência em cada negociação.
            </p>


          </div>
        </div>

        {/* DIFERENCIAIS */}
        <div className="mt-14 border-t border-[#D8AD55]/50 pt-8">

          <div className="text-center mb-7">
            <span className="text-[#B58A37] text-xs font-bold tracking-[2px] uppercase">
              O que você encontra no meu atendimento
            </span>

            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#071B33] mt-2">
              Um atendimento pensado em você
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {diferenciais.map((item, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-xl border border-[#D8AD55]/30 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-[#B58A37] text-2xl">
                  {item.icone}
                </span>

                <h4 className="text-[#071B33] font-bold text-base mt-3 mb-2">
                  {item.titulo}
                </h4>

                <p className="text-[#666666] text-sm leading-relaxed">
                  {item.descricao}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Sobre;
