import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

const estilos = StyleSheet.create({
  pagina: {
    padding: 35,
    fontFamily: "Helvetica",
    backgroundColor: "#FFFFFF",
  },

  cabecalho: {
    backgroundColor: "#166534",
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
    alignItems: "center",
  },

  nome: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  cargo: {
    fontSize: 11,
    color: "#D1FAE5",
    marginTop: 5,
  },

  linha: {
    flexDirection: "row",
    marginBottom: 12,
  },

  card: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
  },

  cardEsquerda: {
    marginRight: 6,
  },

  cardDireita: {
    marginLeft: 6,
  },

  blocoPrincipal: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 15,
    minHeight: 100,
    marginBottom: 12,
  },

  faixa: {
    backgroundColor: "#F0FDF4",
    borderWidth: 1,
    borderColor: "#166534",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  rodape: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
  },

  titulo: {
    fontSize: 12,
    color: "#166534",
    fontWeight: "bold",
    marginBottom: 6,
  },

  texto: {
    fontSize: 10,
    color: "#374151",
    lineHeight: 1.5,
  },

  destaque: {
    fontSize: 10,
    textAlign: "center",
    color: "#166534",
    fontWeight: "bold",
  },

  formasLinha: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  quadrado: {
    width: 60,
    height: 60,
  },

  circulo: {
    width: 65,
    height: 65,
    borderRadius: 33,
  },
});

export default function RelatorioPDF() {
  return (
    <Document>
      <Page size="A4" style={estilos.pagina}>

        {/* CABEÇALHO */}
        <View style={estilos.cabecalho}>
          <Text style={estilos.nome}>Ana Luiza</Text>
          <Text style={estilos.cargo}>
            Desenvolvedora Front-End • React • Next.js
          </Text>
        </View>

        {/* PRIMEIRA LINHA */}
        <View style={estilos.linha}>

          {/* CARD QUADRADOS */}
          <View style={[estilos.card, estilos.cardEsquerda]}>

            {/* Primeira linha */}
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <View
                style={[
                  estilos.quadrado,
                  { backgroundColor: "#0d9488" }
                ]}
              />

              <View
                style={[
                  estilos.quadrado,
                  { backgroundColor: "#18181B" }
                ]}
              />
            </View>

            {/* Segunda linha */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <View
                style={[
                  estilos.quadrado,
                  { backgroundColor: "#18181B" }
                ]}
              />

              <View
                style={[
                  estilos.quadrado,
                  {
                    borderWidth: 3,
                    borderColor: "#f59e0b",
                    backgroundColor: "#FFFFFF",
                  }
                ]}
              />
            </View>

          </View>

          {/* CARD CÍRCULOS */}
          <View style={[estilos.card, estilos.cardDireita]}>
            <View style={estilos.formasLinha}>

              <View
                style={[
                  estilos.circulo,
                  { backgroundColor: "#f59e0b" }
                ]}
              />

              <View
                style={[
                  estilos.circulo,
                  {
                    borderWidth: 5,
                    borderColor: "#0d9488",
                  }
                ]}
              />

              <View
                style={[
                  estilos.circulo,
                  { backgroundColor: "#f59e0b" }
                ]}
              />

            </View>
          </View>

        </View>

        {/* BLOCO PRINCIPAL Linhas */}
        <View style={estilos.blocoPrincipal}>
          <View
            style={{
              height: 9,
              backgroundColor: "#E4E4E7",
              borderRadius: 5,
              marginTop: 12,
            }}
          >
            <View
              style={{
                height: "100%",
                width: "70%",
                backgroundColor: "#0d9488",
                borderRadius: 5,
              }}
            />
          </View>

          <View
            style={{
              height: 9,
              backgroundColor: "#E4E4E7",
              borderRadius: 5,
              marginTop: 12,
            }}
          >
            <View
              style={{
                height: "100%",
                width: "45%",
                backgroundColor: "#0d9488",
                borderRadius: 5,
              }}
            />
          </View>

          <View
            style={{
              height: 9,
              backgroundColor: "#E4E4E7",
              borderRadius: 5,
              marginTop: 12,
            }}
          >
            <View
              style={{
                height: "100%",
                width: "20%",
                backgroundColor: "#0d9488",
                borderRadius: 5,
              }}
            />
          </View>
        </View>

        {/* FORMAÇÃO E EXPERIÊNCIA */}
        <View style={estilos.linha}>

          <View style={[estilos.card, estilos.cardEsquerda]}>
            <Text style={estilos.titulo}>
              Formação Acadêmica
            </Text>

            <Text style={estilos.texto}>
              Sistemas de Informação
            </Text>

            <Text style={estilos.texto}>
              Universidade Federal de Lavras (UFLA)
            </Text>
          </View>

          <View style={[estilos.card, estilos.cardDireita]}>
            <Text style={estilos.titulo}>
              Experiência e Projetos
            </Text>

            <Text style={estilos.texto}>
              Projetos pessoais utilizando React, Next.js, JavaScript e Tailwind CSS.
            </Text>
          </View>

        </View>

        {/* FAIXA */}
        <View style={estilos.faixa}>
          <Text style={estilos.destaque}>
            HTML • CSS • JavaScript • React • Next.js • Tailwind CSS • Git • GitHub • UX/UI
          </Text>
        </View>

        {/* RODAPÉ */}
        <View style={estilos.blocoPrincipal}>
          <View
            style={{
              height: 9,
              width: "100%",
              backgroundColor: "#0d9488", // verde
              borderRadius: 5,
              marginTop: 12,
            }}
          />

          <View
            style={{
              height: 9,
              width: "100%",
              backgroundColor: "#3b82f6", // azul
              borderRadius: 5,
              marginTop: 12,
            }}
          />

          <View
            style={{
              height: 9,
              width: "100%",
              backgroundColor: "#f59e0b", // amarelo
              borderRadius: 5,
              marginTop: 12,
            }}
          />
        </View>

      </Page>
    </Document>
  );
}