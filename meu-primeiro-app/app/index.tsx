import { Text, View, StyleSheet, ScrollView } from 'react-native';

const MeuCard = ({ titulo, descricao, cor }: { titulo: string; descricao: string; cor: string }) => {
  return (
    <View style={[styles.card, { backgroundColor: cor }]}>
      <Text style={styles.cardTitulo}>{titulo}</Text>
      <Text style={styles.cardDescricao}>{descricao}</Text>
    </View>
  );
};

const App = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Meu Primeiro App</Text>
      <Text style={styles.subtitulo}>Bem-vindo ao React Native com Expo!</Text>

      <MeuCard
        titulo="O que e React Native?"
        descricao="Um framework para criar apps mobile usando React."
        cor="#E3F2FD"
      />

      <MeuCard
        titulo="Por que Expo?"
        descricao="Facilita muito o desenvolvimento. Nao precisa configurar tudo manualmente."
        cor="#E8F5E9"
      />

      <MeuCard
        titulo="Como funciona?"
        descricao="Voce escreve em React e o Expo transforma em um app nativo."
        cor="#FFF3E0"
      />

      <MeuCard
        titulo="Proximo passo"
        descricao="Experimente modificar os textos e cores deste app!"
        cor="#F3E5F5"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 40,
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  card: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  cardDescricao: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});

export default App;