
const regioes = [
  "Jundiaí",
  "Várzea Paulista",
  "Campo Limpo Paulista",
  "Louveira",
  "Vinhedo",
];

function Regioes() {
  return (
    <section id="regioes" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <span className="text-[#B58A37] font-bold uppercase tracking-[2px] text-sm">
            Onde atuo
          </span>

          <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#071B33] mt-3">
            Presença em Jundiaí e região
          </h2>

          <div className="w-20 h-1 bg-[#D8AD55] mx-auto mt-5 rounded-full" />

          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
            Atendimento imobiliário em cidades estratégicas da região,
            conectando pessoas às melhores oportunidades de compra,
            venda e locação.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {regioes.map((regiao) => (
            <div
              key={regiao}
              className="bg-[#071B33] rounded-xl p-7 text-center border-b-4 border-[#D8AD55] shadow-md hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-[#D8AD55] text-3xl mb-3">
                <span>⌖</span>
              </div>

              <h3 className="text-white font-semibold text-lg">
                {regiao}
              </h3>

              <p className="text-gray-300 text-sm mt-2">
                Atendimento imobiliário
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-[#071B33] font-medium mb-5">
            Seu imóvel está em outra cidade da região?
          </p>

          <a
            href={`https://wa.me/5511996108920?text=${encodeURIComponent(
                "Olá, Aleksandro! Vi seu site e gostaria de saber se você atende imóveis na minha cidade. Podemos conversar sobre essa possibilidade?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#F0CE7E] to-[#D8AD55] text-[#071B33] font-bold px-7 py-3 rounded-full hover:scale-105 transition-all duration-300"
            >
            <span>◉</span>
            Consulte a disponibilidade de atendimento
            </a>
        </div>

      </div>
    </section>
  );
}

export default Regioes;
