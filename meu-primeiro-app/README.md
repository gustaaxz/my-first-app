# 🚀 Como Criar e Executar uma Aplicação Android com Expo

Este guia passo a passo ensina como criar, executar e testar uma aplicação mobile Android do zero utilizando **React Native** e **Expo**.

---

## 📋 1. Pré-requisitos

Antes de iniciar, certifique-se de ter instalado em sua máquina:

1. **[Node.js](https://nodejs.org/)** (Versão LTS recomendada).
2. **[Git](https://git-scm.com/)** (opcional, mas recomendado).
3. **Dispositivo Físico ou Emulador Android**:
   - **Dispositivo Físico (Mais simples)**: Baixe e instale o aplicativo **[Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent)** no seu celular Android através da Google Play Store.
   - **Emulador Android**: Instale o **[Android Studio](https://developer.android.com/studio)** e configure um dispositivo virtual (AVD) com suporte a Android.

---

## 🛠️ 2. Passo a Passo para Criar o Projeto

### Passo 1: Criar o projeto Expo

Abra o seu terminal na pasta onde deseja salvar o projeto e execute o comando:

```bash
npx create-expo-app@latest
```

*Durante a execução:*
1. Confirme a instalação do pacote `create-expo-app` (pressione `y`).
2. Digite o nome do seu aplicativo (exemplo: `meu-primeiro-app`).
3. Escolha o modelo/versão da SDK (ex: *For learning with Expo Go*).

---

### Passo 2: Acessar o diretório do projeto

Após a conclusão da criação do projeto, acesse a pasta criada:

```bash
cd meu-primeiro-app
```

---

### Passo 3: Iniciar o servidor de desenvolvimento (Metro Bundler)

Para iniciar o servidor local do Expo, rode o seguinte comando:

```bash
npx expo start
```

Isso abrirá o **Metro Bundler** no terminal e exibirá um **QR Code**.

---

## 📱 3. Como Executar o App no Android

### Opção A: No celular físico (usando Expo Go) — *Recomendado*

1. Garanta que o seu celular e o seu computador estejam conectados à **mesma rede Wi-Fi**.
2. Abra o aplicativo **Expo Go** no seu celular Android.
3. Toque em **"Scan QR Code"**.
4. Escaneie o QR Code exibido no terminal do seu computador.
5. O aplicativo será carregado automaticamente no celular.

---

### Opção B: No Emulador Android (Android Studio)

1. Inicie o seu emulador Android via Android Studio.
2. Com o servidor do Expo rodando (`npx expo start`), pressione a tecla `a` no terminal **ou** execute:

```bash
npm run android
```

O Expo instalará e abrirá automaticamente o projeto no seu emulador.

---

## 🧹 4. Limpando o Código Inicial (Resetar Projeto)

Quando estiver pronto para iniciar seu próprio código em uma tela limpa, você pode mover o código de modelo para a pasta `/app-example`:

```bash
npm run reset-project
```

> ⚠️ **Importante:** Certifique-se de parar o servidor `npx expo start` (`Ctrl + C`) antes de rodar o `npm run reset-project` para evitar travamentos de arquivo no Windows.

---

## 📁 5. Estrutura Padrão do Projeto

```text
meu-primeiro-app/
├── app/                  # Telas e rotas (Expo Router - baseado em arquivos)
│   ├── _layout.tsx       # Layout principal das telas
│   └── index.tsx         # Tela inicial da aplicação
├── assets/               # Imagens, fontes e ícones do aplicativo
├── components/           # Componentes reutilizáveis de UI
├── app.json              # Configurações do Expo (nome, ícone, splash screen, etc.)
└── package.json          # Dependências do projeto e scripts npm
```

---

## 💡 6. Comandos Úteis

| Comando | Descrição |
| :--- | :--- |
| `npx expo start` | Inicia o servidor de desenvolvimento Expo. |
| `npx expo start -c` | Limpa o cache do Metro Bundler e inicia o servidor. |
| `npm run android` | Abre o projeto direto no emulador Android conectado. |
| `npm run reset-project` | Limpa o código de exemplo e cria uma pasta `/app` com tela em branco. |
| `npx expo install <package>` | Instala bibliotecas compatíveis com a versão atual do Expo SDK. |

---

## 📦 7. Gerando o APK/AAB para Produção (EAS Build)

Quando seu app estiver pronto para ser instalado no celular como um aplicativo independente (APK) ou publicado na Google Play Store:

1. Instale a CLI do Expo Application Services (EAS):
   ```bash
   npm install -g eas-cli
   ```
2. Faça login na sua conta Expo:
   ```bash
   eas login
   ```
3. Configure e gere o build do Android:
   ```bash
   eas build --platform android
   ```
