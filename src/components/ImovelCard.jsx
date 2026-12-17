
function ImovelCard({ imovel, onVerDetalhes }) {
  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300">

      {/* Foto principal */}
      <div className="relative aspect-[5/3] bg-gray-200 overflow-hidden">
        {imovel.imagens?.[0] ? (
          <img
            src={imovel.imagens[0]}
            alt={imovel.titulo}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            Foto do imóvel
          </div>
        )}

        {/* Finalidade */}
        <span className="absolute top-4 left-4 bg-[#071B33] text-white text-xs font-semibold px-3 py-2 rounded">
          {imovel.finalidade}
        </span>
      </div>

      {/* Informações */}
      <div className="p-5">

        <p className="text-[#B58A37] text-sm font-semibold uppercase">
          {imovel.tipo}
        </p>

        <h3 className="text-xl font-semibold text-[#071B33] mt-2">
          {imovel.titulo}
        </h3>

        <p className="text-gray-500 text-sm mt-1">
          {imovel.bairro} — {imovel.cidade}
        </p>

        {/* Características */}
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-5">
          <span>{imovel.quartos} quartos</span>
          <span>{imovel.banheiros} banheiros</span>
          <span>{imovel.vagas} vagas</span>
          <span>{imovel.area} m²</span>
        </div>

        {/* Valor */}
        <p className="text-2xl font-bold text-[#071B33] mt-5">
          {imovel.valor}
        </p>

        {/* Botão */}
        <button
          onClick={() => onVerDetalhes(imovel)}
          className="w-full mt-5 bg-[#071B33] text-white py-3 rounded-md font-semibold hover:bg-[#B58A37] transition"
        >
          Ver detalhes
        </button>

      </div>
    </article>
  );
}

export default ImovelCard;
