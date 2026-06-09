'use client';

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import ModeloPDFDinamico from "./modelopdfdinamico";

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

export default function FrmGerar() {
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [email, setEmail] = useState("");
  const [habilidades, setHabilidades] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");

  const dados = {
    nome,
    cargo,
    email,
    habilidades,
    telefone,
    cidade
  };

  return (
    <div className="bg-gray-300 w-full max-w-5xl p-8 rounded-xl shadow-lg">
      <h1 className="text-2xl font-bold mb-6">
        Dados do currículo
      </h1>

      <form >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Nome</label>
            <input
              type="text"
              name="nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ana Beatriz Oliveira"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Cargo</label>
            <input
              type="text"
              name="cargo"
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              placeholder="Jovem Aprendiz"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ana@email.com"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Telefone</label>
            <input
              type="text"
              name="telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              placeholder="(35) 99999-9999"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Habilidades</label>
            <textarea
              name="habilidades"
              value={habilidades}
              onChange={(e) => setHabilidades(e.target.value)}
              placeholder="Pacote Office, Comunicação"
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Cidade</label>
            <input
              type="text"
              name="cidade"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              placeholder="Lavras - MG"
              className="w-full border rounded-lg p-3"
            />
          </div>
        </div>
      </form>

      <h2 className="text-xl font-semibold mt-8 mb-4">
        Escolha o modelo e baixe
      </h2>
      
      <PDFDownloadLink
                document={<ModeloPDFDinamico dados={dados} />}
                fileName="curriculo.pdf"
                className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                Baixar currículo
 
            </PDFDownloadLink>
 
            <Link href="/" className="ml-4 bg-green-700 text-white py-2 px-4 rounded-md text-center transition-colors">
                Voltar
            </Link>
    </div>
  );
}