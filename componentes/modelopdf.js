import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

const estilos = StyleSheet.create({
  pagina: {
    padding: 0,
    fontFamily: "Helvetica",
    backgroundColor: "#FFFFFF",
  },

  cabecalho: {
    backgroundColor: "#166534",
    padding: 30,
    color: "#FFFFFF",
  },

  nome: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 6,
  },

  cargo: {
    fontSize: 14,
    color: "#D1FAE5",
  },

  conteudo: {
    padding: 30,
    paddingLeft: 40,
  },

  quadrado: {
    backgroundColor: "#F3F4F6",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },

  contato: {
    fontSize: 11,
    color: "#374151",
    marginBottom: 4,
  },

  tituloSecao: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#166534",
    marginTop: 12,
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
  },

  texto: {
    fontSize: 11,
    color: "#374151",
    lineHeight: 1.7,
    textAlign: "justify",
  },

  item: {
    fontSize: 11,
    color: "#374151",
    marginBottom: 4,
    lineHeight: 1.5,
  },

});

export default function CurriculoAnaLuiza() {
  return (
    <Document>
      <Page size="A4" style={estilos.pagina}>

        {/* CABEÇALHO */}
        <View style={estilos.cabecalho}>
          <Text style={estilos.nome}>
            Ana Luiza Souza Tomaz
          </Text>

          <Text style={estilos.cargo}>
            Jovem Aprendiz | Técnica em Informática
          </Text>
        </View>

        {/* CONTEÚDO */}
        <View style={estilos.conteudo}>

          {/* CONTATO */}
          <View style={estilos.quadrado}>
            <Text style={estilos.contato}>
              Email: analuizast1212@email.com
            </Text>

            <Text style={estilos.contato}>
              (35) 98721-3711
            </Text>

            <Text style={estilos.contato}>
              Lavras - MG
            </Text>

            <Text style={estilos.contato}>
              Formação: Técnico em Informática (em andamento)
            </Text>

          </View>

          {/* OBJETIVO */}
          <Text style={estilos.tituloSecao}>OBJETIVO</Text>

          <Text style={estilos.texto}>
            Busco uma oportunidade como Jovem Aprendiz para desenvolver
            minhas habilidades profissionais, adquirir experiência no
            mercado de trabalho e contribuir de forma responsável,
            comprometida e dedicada para o crescimento da empresa.
          </Text>

          {/* FORMAÇÃO */}
          <Text style={estilos.tituloSecao}>
            FORMAÇÃO ACADÊMICA
          </Text>

          <Text style={estilos.item}>
            • Ensino Médio Completo
          </Text>

          <Text style={estilos.item}>
            • Técnico em Informática (em andamento)
          </Text>

          {/* HABILIDADES */}
          <Text style={estilos.tituloSecao}>
            HABILIDADES
          </Text>

          <Text style={estilos.item}>
            • Boa comunicação interpessoal
          </Text>

          <Text style={estilos.item}>
            • Facilidade para aprender
          </Text>

          <Text style={estilos.item}>
            • Organização e responsabilidade
          </Text>

          <Text style={estilos.item}>
            • Trabalho em equipe
          </Text>

          <Text style={estilos.item}>
            • Conhecimentos em informática
          </Text>

          <Text style={estilos.item}>
            • Desenvolvimento Web (HTML, CSS, JavaScript e React)
          </Text>

          {/* INFORMAÇÕES COMPLEMENTARES */}
          <Text style={estilos.tituloSecao}>
            INFORMAÇÕES COMPLEMENTARES
          </Text>

          <Text style={estilos.texto}>
            Tenho interesse em tecnologia e desenvolvimento de sistemas,
            facilidade para aprender novas atividades e disposição para
            enfrentar desafios profissionais. Busco constantemente
            aprimorar meus conhecimentos e contribuir positivamente para
            o ambiente de trabalho.
          </Text>
        </View>
      </Page>
    </Document>
  );
}