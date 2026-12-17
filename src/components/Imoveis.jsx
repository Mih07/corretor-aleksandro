
import { useState, useRef } from "react";
import ImovelCard from "./ImovelCard";
import ImovelModal from "./ImovelModal";


function Imoveis() {
  const [imovelSelecionado, setImovelSelecionado] = useState(null);
  const [indiceAtivo, setIndiceAtivo] = useState(0);

  //Carrossel
  const carrosselRef = useRef(null);
  function moverCarrossel(direcao) {
    if (!carrosselRef.current) return;

    const primeiroCard = carrosselRef.current.querySelector(".imovel-slide");

    if (!primeiroCard) return;

    const larguraCard = primeiroCard.getBoundingClientRect().width;

    carrosselRef.current.scrollBy({
      left: direcao * (larguraCard + 24),
      behavior: "smooth",
    });
  }

  // Os imóveis reais serão cadastrados aqui.
  
const imoveis = [
  {
    id: 1,
    titulo: "Casa moderna com excelente acabamento",
    tipo: "Casa",
    finalidade: "Venda",
    bairro: "Centro",
    cidade: "Jundiaí",
    quartos: 3,
    banheiros: 2,
    vagas: 2,
    area: 150,
    valor: "R$ 250.000",
    descricao:
      "Imóvel demonstrativo para testar a apresentação dos anúncios, a galeria de fotos e os detalhes da página. As informações e imagens não representam uma oferta real.",
    imagens: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
     ]} ,

     {
    id: 2,
    titulo: "Casa moderna com excelente acabamento",
    tipo: "Casa",
    finalidade: "Venda",
    bairro: "Centro",
    cidade: "Jundiaí",
    quartos: 3,
    banheiros: 2,
    vagas: 2,
    area: 150,
    valor: "R$ 750.000",
    descricao:
      "Imóvel demonstrativo para testar a apresentação dos anúncios, a galeria de fotos e os detalhes da página. As informações e imagens não representam uma oferta real.",
    imagens: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
     ]} ,

     {
    id: 3,
    titulo: "Casa moderna com excelente acabamento",
    tipo: "Casa",
    finalidade: "Venda",
    bairro: "Centro",
    cidade: "Jundiaí",
    quartos: 3,
    banheiros: 2,
    vagas: 2,
    area: 150,
    valor: "R$ 150.000",
    descricao:
      "Imóvel demonstrativo para testar a apresentação dos anúncios, a galeria de fotos e os detalhes da página. As informações e imagens não representam uma oferta real.",
    imagens: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
     ]} ,


  {
    id: 4,
    titulo: "Apartamento com vista panorâmica",
    tipo: "Apartamento",
    finalidade: "Venda",
    bairro: "Centro",
    cidade: "Jundiaí",
    quartos: 3,
    banheiros: 2,
    vagas: 2,
    area: 150,
    valor: "R$ 50.000",
    descricao:
      "Imóvel demonstrativo para testar a apresentação dos anúncios, a galeria de fotos e os detalhes da página. As informações e imagens não representam uma oferta real.",
    imagens: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
    ] 
  }
];


  return (
    <section
      id="imoveis"
      className="bg-[#F5F3EE] py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12">
          <span className="text-[#B58A37] uppercase tracking-[0.25em] text-sm font-semibold">
            Oportunidades
          </span>

          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#071B33] mt-3">
            Encontre seu próximo imóvel
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Confira as oportunidades disponíveis e encontre
            um imóvel que combine com seus planos.
          </p>
        </div>



        {imoveis.length > 0 ? (
          
        <div className="relative">

          {/* Botão voltar */}
          {imoveis.length > 1 && (
            <button
              onClick={() => moverCarrossel(-1)}
              aria-label="Imóveis anteriores"
              className="absolute -left-3 lg:-left-6 top-1/2 -translate-y-1/2 z-10 bg-[#071B33] text-white w-10 h-10 rounded-full shadow-lg hover:bg-[#B58A37] transition"
            >
              &#10094;
            </button>
          )}

          {/* Carrossel */}
          
          <div
            ref={carrosselRef}
            onScroll={(e) => {
              const larguraCard =
                e.currentTarget.querySelector(".imovel-slide")?.getBoundingClientRect().width;

              if (!larguraCard) return;

              const novoIndice = Math.round(
                e.currentTarget.scrollLeft / (larguraCard + 24)
              );

              setIndiceAtivo(novoIndice);
            }}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >

            {imoveis.map((imovel) => (
              <div
                key={imovel.id}
                className="imovel-slide flex-none w-[85%] sm:w-[48%] lg:w-[calc((100%-3rem)/3)] snap-start"
              >
                <ImovelCard
                  imovel={imovel}
                  onVerDetalhes={setImovelSelecionado}
                />
              </div>
            ))}
          </div>

          {/* Botão avançar */}
          {imoveis.length > 1 && (
            <button
              onClick={() => moverCarrossel(1)}
              aria-label="Próximos imóveis"
              className="absolute -right-3 lg:-right-6 top-1/2 -translate-y-1/2 z-10 bg-[#071B33] text-white w-10 h-10 rounded-full shadow-lg hover:bg-[#B58A37] transition"
            >
              &#10095;
            </button>
          
          )}

          {/* Indicadores do carrossel */}
          <div className="flex justify-center gap-2 mt-4">
            {imoveis.map((imovel, index) => (
              <button
                key={imovel.id}
                onClick={() => {
                  const card = carrosselRef.current?.querySelectorAll(".imovel-slide")[index];

                  card?.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "start",
                  });
                }}
                aria-label={`Ir para imóvel ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  indiceAtivo === index
                    ? "w-7 bg-[#B58A37]"
                    : "w-2 bg-gray-400"
                }`}
              />
            ))}
          </div>

        </div>

        ) : (

          <div className="text-center py-12">
            <p className="text-[#071B33] text-lg font-medium">
              Novas oportunidades em breve!
            </p>

            <p className="text-gray-500 mt-2">
              Entre em contato para conhecer os imóveis disponíveis.
            </p>

            <a
              href="https://wa.me/5511996108920"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 bg-[#071B33] text-white px-8 py-3 rounded-md hover:bg-[#B58A37] transition"
            >
              Consultar imóveis
            </a>
          </div>
        )}

      </div>
      <ImovelModal
        imovel={imovelSelecionado}
        onFechar={() => setImovelSelecionado(null)}
        />


          {/* CHAMADA PARA QUEM NÃO ENCONTROU O IMÓVEL */}
          <div className="text-center mt-12 bg-[#F5F3EE] rounded-2xl px-6 py-10">

            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#071B33]">
              Não encontrou o imóvel ideal?
            </h3>

            <p className="text-gray-600 mt-3 max-w-xl mx-auto leading-relaxed">
              Vamos encontrar juntos! Conte ao Aleksandro o que você procura
              e receba um atendimento personalizado.
            </p>

            <a
              href={`https://wa.me/5511996108920?text=${encodeURIComponent(
                "Olá, Aleksandro! Visitei seu site, mas ainda não encontrei o imóvel ideal. Gostaria de conversar sobre o que estou procurando."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 mt-6 bg-gradient-to-r from-[#F0CE7E] to-[#D8AD55] text-[#071B33] font-bold px-7 py-3 rounded-full shadow-md hover:scale-105 transition-all duration-300"
            >
              <span>◉</span>
              ENCONTRAR MEU IMÓVEL
            </a>

          </div>

    </section>
  );
}

export default Imoveis;
