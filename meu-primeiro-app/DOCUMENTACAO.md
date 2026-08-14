# Documentacao do Meu Primeiro App

## O que e este projeto?

Este e um app simples feito com **React Native** e **Expo**. O app mostra cartoes com informacoes sobre como funciona o desenvolvimento mobile.

---

## Estrutura do Projeto

```
meu-primeiro-app/
├── app/
│   ├── _layout.tsx    # Define o layout do app (pilha de telas)
│   └── index.tsx      # Tela principal do app
├── assets/            # Imagens e icones
├── app.json           # Configuracoes do Expo
├── package.json       # Lista de dependencias
└── DOCUMENTACAO.md    # Este arquivo
```

---

## Como rodar o app

### 1. Instale as dependencias
```bash
npm install
```

### 2. Rode o app
```bash
npm start
```

### 3. Veja no celular
- Instale o **Expo Go** na Play Store ou App Store
- Escaneie o QR Code que aparece no terminal

---

## Explicacao do Codigo

### Arquivo: `app/index.tsx`

#### Componente: MeuCard
```tsx
const MeuCard = ({ titulo, descricao, cor }) => {
  return (
    <View style={[styles.card, { backgroundColor: cor }]}>
      <Text style={styles.cardTitulo}>{titulo}</Text>
      <Text style={styles.cardDescricao}>{descricao}</Text>
    </View>
  );
};
```

**O que faz:**
- E um "bloco reutilizavel" que mostra um titulo, descricao e tem uma cor de fundo
- Voce pode criar varios cards so mudando as informacoes
- `{titulo}` e `{descricao}` sao "variaveis" que voce passa para o componente

#### Componente: App (Tela Principal)
```tsx
const App = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Meu Primeiro App</Text>
      ...
      <MeuCard titulo="..." descricao="..." cor="..." />
      ...
    </ScrollView>
  );
};
```

**O que faz:**
- E a tela principal que aparece quando voce abre o app
- Usa `ScrollView` para poder rolar a tela
- Mostra um titulo e varios cards

#### Estilos: StyleSheet
```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,              // Ocupa toda a tela
    backgroundColor: '#F5F5F5',  // Cor de fundo cinza claro
    padding: 20,          // Espacamento nas bordas
  },
  titulo: {
    fontSize: 28,         // Tamanho da fonte
    fontWeight: 'bold',   // Negrito
    color: '#333',        // Cor do texto
  },
  ...
});
```

**O que e:**
- Um objeto que guarda todos os estilos visuais
- Parece CSS do web, mas com nomes em camelCase (ex: `backgroundColor` em vez de `background-color`)

---

## Conceitos Basicos

### Componentes
Em React Native, tudo e um **componente**. Pense como pecas de LEGO:
- `<View>` = uma "caixa" para agrupar coisas (div no web)
- `<Text>` = para mostrar textos
- `<ScrollView>` = uma caixa que pode ser rolada

### Props (Propriedades)
Sao informacoes que voce passa para um componente:
```tsx
<MeuCard titulo="Meu Titulo" descricao="Minha Descricao" cor="#FFF" />
```
Aqui, `titulo`, `descricao` e `cor` sao props.

### StyleSheet
Forma de estilizar os componentes. E quase igual ao CSS do web.

---

## Como modificar o app

### Mudar o titulo
```tsx
<Text style={styles.titulo}>Novo Titulo Aqui</Text>
```

### Mudar a cor de fundo
```tsx
container: {
  backgroundColor: '#FF0000',  // Vermelho
}
```

### Adicionar um novo card
```tsx
<MeuCard
  titulo="Meu Novo Card"
  descricao="Este e um card novo!"
  cor="#E0F7FA"
/>
```

### Mudar o tamanho da fonte
```tsx
titulo: {
  fontSize: 32,  // Maior
}
```

---

## Comandos Uteis

| Comando | O que faz |
|---------|-----------|
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm run android` | Abre no Android |
| `npm run ios` | Abre no iOS |
| `npm run web` | Abre no navegador |
| `npm run lint` | Verifica erros no codigo |

---

## Links Uteis

- [Documentacao do Expo](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Expo Go (para celular)](https://expo.dev/go)

---

## Proximos Passos

1. **Mude os textos** dos cards para praticar
2. **Adicione novos cards** com informacoes que voce quiser
3. **Mude as cores** para personalizar
4. **Adicione botoes** (pesquise "Button" no React Native)
5. **Crie uma segunda tela** (pesquise "navegacao" no Expo)

---

*Documentacao criada para o projeto "Meu Primeiro App" com Expo SDK 54*
