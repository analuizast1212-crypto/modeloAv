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

  contatoContainer: {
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

export default function ModeloPDFDinamico({ dados }) {
  return (
    <Document>
      <Page size="A4" style={estilos.pagina}>

        {/* CABEÇALHO */}
        <View style={estilos.cabecalho}>
          <Text style={estilos.nome}>
            {dados.nome}
          </Text>

          <Text style={estilos.cargo}>
            {dados.cargo}
          </Text>
        </View>

        <View style={estilos.contatoContainer}>
          <Text style={estilos.contato}>
            Email: {dados.email}
          </Text>

          <Text style={estilos.contato}>
            Contato: {dados.contato}
          </Text>
        </View>

        {/* OBJETIVO */}
        <Text style={estilos.tituloSecao}>OBJETIVO</Text>
        <Text style={estilos.texto}>
          {dados.objetivo}
        </Text>

        <Text style={estilos.texto}>
          {dados.informacoesComplementares}
        </Text>

    </Page>
    </Document >  
  );
}