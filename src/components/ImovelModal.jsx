
import { useState } from "react";

function ImovelModal({ imovel, onFechar }) {
  const [imagemAtiva, setImagemAtiva] = useState(0);

  if (!imovel) return null;

  const imagens = imovel.imagens || [];

  const mensagem = encodeURIComponent(
    `Olá, Aleksandro! Tenho interesse no imóvel: ${imovel.titulo}. Gostaria de mais informações.`
  );

  const whatsapp = `https://wa.me/5511996108920?text=${mensagem}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-6"
      onClick={onFechar}
    >
      <div
        className="bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão fechar */}
        <button
          onClick={onFechar}
          aria-label="Fechar detalhes do imóvel"
          className="absolute top-3 right-3 z-10 bg-white text-[#071B33] w-10 h-10 rounded-full shadow-md text-2xl hover:bg-[#D8AD55] transition"
        >
          ×
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Galeria */}
          <div className="p-4 sm:p-6">
            <div className="aspect-[5/3] bg-gray-200 rounded-lg overflow-hidden">
              {imagens.length > 0 ? (
                <img
                  src={imagens[imagemAtiva]}
                  alt={imovel.titulo}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  Fotos do imóvel
                </div>
              )}
            </div>

            {/* Miniaturas */}
            {imagens.length > 1 && (
              <div className="flex gap-3 mt-3 overflow-x-auto pb-2">
                {imagens.map((imagem, index) => (
                  <button
                    key={index}
                    onClick={() => setImagemAtiva(index)}
                    className={`w-20 h-16 flex-shrink-0 rounded-md overflow-hidden border-2 ${
                      imagemAtiva === index
                        ? "border-[#B58A37]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={imagem}
                      alt={`Foto ${index + 1} do imóvel`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Informações */}
          <div className="p-5 sm:p-7 lg:pt-10">

            <span className="text-[#B58A37] font-semibold uppercase text-sm">
              {imovel.finalidade} · {imovel.tipo}
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#071B33] mt-3">
              {imovel.titulo}
            </h2>

            <p className="text-gray-500 mt-2">
              {imovel.bairro} — {imovel.cidade}
            </p>

            <p className="text-3xl font-bold text-[#071B33] mt-6">
              {imovel.valor}
            </p>

            {/* Características */}
            <div className="grid grid-cols-2 gap-4 mt-7 text-sm text-gray-600">
              <p>Quartos: <strong>{imovel.quartos}</strong></p>
              <p>Banheiros: <strong>{imovel.banheiros}</strong></p>
              <p>Vagas: <strong>{imovel.vagas}</strong></p>
              <p>Área: <strong>{imovel.area} m²</strong></p>
            </div>

            {/* Descrição */}
            <div className="mt-7">
              <h3 className="text-lg font-bold text-[#071B33]">
                Sobre o imóvel
              </h3>

              <p className="text-gray-600 leading-relaxed mt-2">
                {imovel.descricao}
              </p>
            </div>

            {/* WhatsApp */}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-[#071B33] text-white font-semibold py-4 rounded-md mt-8 hover:bg-[#B58A37] transition"
            >
              Tenho interesse neste imóvel
            </a>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ImovelModal;
