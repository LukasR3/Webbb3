# Webbb3 - O Reality da Blockchain 👁️

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Wagmi](https://img.shields.io/badge/Wagmi-38B2AC?style=for-the-badge&logo=web3.js&logoColor=white)](https://wagmi.sh/)

O **Webbb3** é uma DApp (Decentralized Application) de votação temática baseada no universo de reality shows (BBB), construída com tecnologias de ponta no ecossistema Web3. O projeto permite que usuários se conectem via MetaMask para votar em participantes de forma descentralizada e segura via Smart Contracts.

## ✨ Funcionalidades

- 🦊 **Conexão MetaMask**: Autenticação segura via carteiras digitais.
- 🗳️ **Votação em Tempo Real**: Interface interativa para votação entre dois participantes.
- ⛓️ **Interação com Smart Contracts**: Votos registrados diretamente na blockchain.
- 🎨 **Estética Reality Show**: Design moderno com glassmorphism, efeitos de neon e assets temáticos (bonecos BBB).
- ⚡ **Performance Ultra-Rápida**: Construído com Vite e React.

## 🚀 Tecnologias Utilizadas

- **Frontend**: React + TypeScript
- **Estilização**: Tailwind CSS v4
- **Web3 Stack**: Wagmi, Viem, TanStack Query
- **Build Tool**: Vite

## 🛠️ Configuração e Instalação

### Pré-requisitos

- Node.js (versão 18 ou superior)
- MetaMask instalada no navegador

### Passo a Passo

1. **Clone o repositório**

```bash
git clone https://github.com/seu-usuario/webbb3.git
cd webbb3/dapp
```

2. **Instale as dependências**

```bash
npm install
```

3. **Inicie o servidor de desenvolvimento**

```bash
npm run dev
```

4. **Configuração de Smart Contract**
   Certifique-se de configurar o endereço do contrato e a ABI corretos no arquivo `src/Vote.tsx`.

## 📂 Estrutura do Projeto

- `src/App.tsx`: Gerenciador de estado de conexão e layout principal.
- `src/Login.tsx`: Tela de autenticação MetaMask com estética de estúdio.
- `src/Vote.tsx`: Lógica de votação e integração com a blockchain.
- `src/wagmi.ts`: Configuração dos conectores e provedores Web3.
- `public/`: Contém os assets visuais (bonecos BBB e logos).

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---

_Criado com 💙 para o ecossistema Web3._
