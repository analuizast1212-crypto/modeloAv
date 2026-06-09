import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "#F5F5F5",
    padding: 12,
  },

  container: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    overflow: "hidden",
    width: "100%",
  },

  // COLUNA ESQUERDA
  sidebar: {
    width: "35%",
    backgroundColor: "#0F4A46",
    padding: 20,
  },

  sidebarTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 15,
  },

  sidebarText: {
    color: "#D1D5DB",
    fontSize: 10,
    marginBottom: 3,
  },

  // COLUNA DIREITA
  content: {
    width: "65%",
    padding: 25,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2F4F4F",
  },

  role: {
    fontSize: 12,
    color: "#D97706",
    marginBottom: 18,
    fontWeight: "bold",
  },

  sectionTitle: {
    color: "#0F766E",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 6,
    marginTop: 10,
  },

  text: {
    fontSize: 11,
    color: "#4B5563",
    lineHeight: 1.5,
    marginBottom: 10,
  },

  itemTitle: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#374151",
  },

  itemSub: {
    fontSize: 10,
    color: "#9CA3AF",
    marginBottom: 8,
  },
});

export default function ModeloPDF2() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>

          {/* LADO ESQUERDO */}
          <View style={styles.sidebar}>

            <Text style={styles.sidebarTitle}>Daniel Oliveira</Text>

            <Text style={styles.sidebarText}>
              daniel@email.com
            </Text>

            <Text style={styles.sidebarText}>
              (35) 98765-4321
            </Text>

            <Text style={styles.sidebarText}>
              Lavras - MG
            </Text>

            <Text style={styles.sidebarTitle}>Habilidades</Text>

            <Text style={styles.sidebarText}>
              Pacote Office
            </Text>

            <Text style={styles.sidebarText}>
              Comunicação
            </Text>

            <Text style={styles.sidebarText}>
              Organização
            </Text>

            <Text style={styles.sidebarText}>
              Trabalho em equipe
            </Text>
            
            <Text style={styles.sidebarText}>
           Habilidade com ferramentas de design gráfico 
            </Text>

            <Text style={styles.sidebarText}>
              React
            </Text>

          </View>

          {/* LADO DIREITO */}
          <View style={styles.content}>

            <Text style={styles.name}>
              Daniel Oliveira
            </Text>

            <Text style={styles.role}>
              Designer Gráfico
            </Text>

            <Text style={styles.sectionTitle}>
              Resumo
            </Text>

            <Text style={styles.text}>
             Formado em Design Gráfico, sou uma pessoa comprometida,
              dedicado, organizado e comunicativo.
              Busco minha primeira oportunidade para
              desenvolver habilidades profissionais e
              adquirir experiência no mercado de trabalho.
            </Text>

            <Text style={styles.sectionTitle}>
              Formação Acadêmica
            </Text>

            <Text style={styles.itemTitle}>
                Técnico em Design Gráfico
            </Text>

            <Text style={styles.itemTitle}>
              Ensino Médio Completo
            </Text>

            <Text style={styles.itemSub}>
              Concluído
            </Text>

            <Text style={styles.sectionTitle}>
              Informações Complementares
            </Text>

            <Text style={styles.text}>
              Interesse em tecnologia, desenvolvimento
              web e aprendizado contínuo. Facilidade
              para trabalhar em equipe e aprender novas
              ferramentas e processos.
            </Text>

          </View>

        </View>
      </Page>
    </Document>
  );
}