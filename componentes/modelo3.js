import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
 
const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    padding: 20,
    backgroundColor: "#fff",
  },
 
  content: {
    width: "75%",
    padding: 20,
  },
 
  sidebar: {
    width: "25%",
    backgroundColor: "#16A39B",
    color: "#fff",
    padding: 15,
  },
 
  nome: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#214B4B",
  },
 
  cargo: {
    color: "#F5A623",
    marginBottom: 15,
  },
 
  titulo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#16A39B",
    marginTop: 10,
  },
 
  texto: {
    fontSize: 10,
    marginTop: 4,
  },
});
 
export default function Curriculo3() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.content}>
          <Text style={styles.nome}>Maria Silva</Text>
          <Text style={styles.cargo}>Analista de dados </Text>
 
          <Text style={styles.titulo}>Resumo</Text>
          <Text style={styles.texto}>
            Estudante organizada e comunicativa em busca da primeira
            oportunidade profissional.
          </Text>
 
          <Text style={styles.titulo}>Experiências</Text>
          <Text style={styles.texto}>
   
          </Text>
          <Text style={styles.texto}>
           
          </Text>
        </View>
 
        <View style={styles.sidebar}>
          <Text>Contato</Text>
          <Text style={styles.texto}>maria.silva@email.com</Text>
          <Text style={styles.texto}>(35) 998180414</Text>
          <Text style={styles.texto}>Lavras, MG</Text>
 
          <Text style={[styles.titulo, { color: "#fff" }]}>
            Habilidades
          </Text>
 
          <Text style={styles.texto}>Pacote Office</Text>
          <Text style={styles.texto}>Comunicação</Text>
          <Text style={styles.texto}>Organização</Text>
          <Text style={styles.texto}>Trabalho em equipe</Text>
        </View>
      </Page>
    </Document>
  );
}
 