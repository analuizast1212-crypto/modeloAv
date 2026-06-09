import Botao1 from "../componentes/botao1";
import BotaoBaixar2 from "../componentes/botao2";
import BotaoBaixar3 from "../componentes/botao3";
import GerarPDF from "../componentes/frmGerar";
import BotaoAvaliativo from "../componentes/botaoAvaliativo";

export default function Home() {
  const curriculos = [
    {
      nome: "Ana Luiza Souza Tomaz",
      cargo: "Desenvolvedora Front-End",
      descricao:
        "Apaixonada por tecnologia, desenvolvimento web e criação de interfaces modernas e responsivas.",
      botao: <Botao1 />,
    },
    {
      nome: "Daniel Oliveira",
      cargo: "Designer Gráfico",
      descricao:
        "Apaixonado por tecnologia, criação de interfaces modernas e responsivas.",
      botao: <BotaoBaixar2 />,
    },
    {
      nome: "Mariana Karla",
      cargo: "Analista de Dados",
      descricao: "Apaixonada por dados e tecnologia.",
      botao: <BotaoBaixar3 />,
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-700 to-green-500 p-8">
      
      {/* Título */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white">
          Gerador de Currículos
        </h1>
        <p className="text-green-100 mt-3 text-lg">
          Escolha um modelo pronto ou crie o seu próprio currículo.
        </p>
      </div>

      {/* Cards dos currículos */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {curriculos.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-8 flex flex-col justify-between hover:scale-105 transition duration-300"
          >
            <div>
              <h2 className="text-2xl font-bold text-white text-center">
                {item.nome}
              </h2>

              <p className="text-green-100 text-center mt-2 font-medium">
                {item.cargo}
              </p>

              <p className="text-white/80 text-center mt-4 leading-relaxed">
                {item.descricao}
              </p>
            </div>

            <div className="mt-6 flex justify-center">
              {item.botao}
            </div>
          </div>
        ))}
      </section>

      {/* Área dos formulários */}
      <section className="max-w-7xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Criar Currículo Personalizado
          </h2>

          <GerarPDF />
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Avaliação
          </h2>

          <div className="flex justify-center">
            <BotaoAvaliativo />
          </div>
        </div>

      </section>
    </main>
  );
}