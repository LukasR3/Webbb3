# 👁️ Webbb3 - O Reality da Blockchain

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Solidity](https://img.shields.io/badge/Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white)](https://soliditylang.org/)
[![Wagmi](https://img.shields.io/badge/Wagmi-38B2AC?style=for-the-badge&logo=web3.js&logoColor=white)](https://wagmi.sh/)
[![BSC Testnet](https://img.shields.io/badge/BSC_Testnet-F0B90B?style=for-the-badge&logo=binance&logoColor=white)](https://testnet.bscscan.com/)

> **Uma aplicação descentralizada (DApp) de votação temática inspirada no universo dos reality shows, onde cada voto é registrado de forma imutável na blockchain.**

O **Webbb3** é um projeto fullstack Web3 que combina o melhor do desenvolvimento frontend moderno com a segurança e transparência dos Smart Contracts. Construído para proporcionar uma experiência de votação descentralizada, o projeto permite que usuários participem de "paredões" através de suas carteiras MetaMask, com todos os votos sendo registrados na Binance Smart Chain Testnet.

---

## 🌟 Visão Geral

O projeto está dividido em duas partes principais:

### 🎨 **Frontend (DApp)**
- Interface moderna e responsiva desenvolvida com **React** + **TypeScript**
- Estilização avançada com **Tailwind CSS v4** (glassmorphism e efeitos neon)
- Integração Web3 através do **Wagmi** e **Viem**
- Conexão segura via **MetaMask**
- Deploy na rede **BSC Testnet**

### ⛓️ **Backend (Smart Contract)**
- Smart Contract desenvolvido em **Solidity v0.8.21+**
- Gerenciamento completo de votações (criação, validação, contagem)
- Sistema anti-fraude (um voto por carteira)
- Armazenamento imutável na blockchain
- Compatível com qualquer rede EVM

---

## ✨ Funcionalidades Principais

### 🗳️ **Sistema de Votação**
- Votação em tempo real entre dois participantes
- Visualização dinâmica dos resultados parciais
- Validação de prazo de votação
- Bloqueio contra votos duplicados

### 🦊 **Autenticação Web3**
- Conexão segura via MetaMask
- Suporte à BSC Testnet
- Gerenciamento automático de sessão

### 🎭 **Interface Temática**
- Design inspirado em reality shows
- Animações e efeitos visuais modernos
- Assets personalizados (bonecos BBB)
- Responsivo para todos os dispositivos

### 🔒 **Segurança**
- Smart Contract auditável e de código aberto
- Verificações on-chain contra fraudes
- Transparência total dos votos

---

## 🏗️ Arquitetura do Projeto

```
Webbb3/
├── dapp/                      # Frontend - Aplicação Web3
│   ├── public/                # Assets estáticos
│   │   ├── bbb-boneco-*.png  # Imagens temáticas
│   │   └── MetaMask_Fox.png  # Logo MetaMask
│   ├── src/
│   │   ├── App.tsx           # Componente principal e roteamento
│   │   ├── Login.tsx         # Tela de autenticação MetaMask
│   │   ├── Vote.tsx          # Interface de votação e lógica blockchain
│   │   ├── Loading.tsx       # Componente de loading
│   │   ├── wagmi.ts          # Configuração Web3 (BSC Testnet)
│   │   ├── ABI.json          # Interface do Smart Contract
│   │   ├── main.tsx          # Entry point
│   │   └── index.css         # Estilos globais
│   ├── package.json          # Dependências do frontend
│   └── README.md             # Documentação do DApp
│
└── smart-contract/            # Backend - Smart Contract
    ├── Webbb3.sol            # Contrato Solidity
    └── README.md             # Documentação do contrato

```

---

## 🚀 Começando

### 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (v18 ou superior)
- **npm** ou **yarn**
- **MetaMask** (extensão de navegador)
- Tokens BNB Testnet (para transações)

### 🔧 Instalação

#### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/webbb3.git
cd webbb3
```

#### 2. Configure o Frontend

```bash
cd dapp
npm install
```

#### 3. Configure as variáveis de ambiente (opcional)

Se necessário, ajuste o endereço do contrato em `dapp/src/Vote.tsx`:

```typescript
const CONTRACT_ADDRESS = '0xSeuEnderecoDoContrato' as `0x${string}`;
```

#### 4. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

---

## 🔌 Configuração da MetaMask

### Adicionar BSC Testnet

1. Abra a MetaMask
2. Clique em "Adicionar rede"
3. Preencha os dados:
   - **Nome da Rede**: BSC Testnet
   - **RPC URL**: `https://data-seed-prebsc-1-s1.binance.org:8545/`
   - **Chain ID**: `97`
   - **Símbolo**: `tBNB`
   - **Block Explorer**: `https://testnet.bscscan.com`

### Obter Tokens de Teste

Solicite tBNB gratuitos no faucet oficial:
- [BSC Testnet Faucet](https://testnet.bnbchain.org/faucet-smart)

---

## 📖 Como Usar

### Para Usuários

1. **Conecte sua Carteira**
   - Clique em "Conectar MetaMask"
   - Aprove a conexão na extensão
   - Certifique-se de estar na BSC Testnet

2. **Vote no Participante**
   - Escolha entre as duas opções disponíveis
   - Clique no botão "Votar"
   - Confirme a transação na MetaMask
   - Aguarde a confirmação na blockchain

3. **Visualize os Resultados**
   - Os votos são atualizados em tempo real
   - Cada carteira pode votar apenas uma vez

### Para Desenvolvedores

#### Deploy do Smart Contract

1. Compile o contrato `Webbb3.sol` usando Hardhat, Foundry ou Remix
2. Faça o deploy na rede desejada
3. Copie o endereço do contrato e a ABI
4. Atualize os arquivos do frontend:
   - Endereço em `Vote.tsx`
   - ABI em `ABI.json`

#### Criar uma Nova Votação

Como proprietário do contrato, chame a função `addVoting`:

```solidity
addVoting("Participante A", "Participante B", daysToVote)
```

---

## 🛠️ Stack Tecnológica

### Frontend
| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| React | Latest | Biblioteca UI |
| TypeScript | Latest | Tipagem estática |
| Vite | Latest | Build tool |
| Tailwind CSS | v4.1.18 | Framework CSS |
| Wagmi | Latest | Hooks React para Web3 |
| Viem | Latest | Cliente Ethereum |
| TanStack Query | Latest | State management |

### Backend
| Tecnologia | Versão | Descrição |
|-----------|--------|-----------|
| Solidity | ^0.8.21 | Linguagem de Smart Contracts |
| BSC Testnet | - | Blockchain de teste |

---

## 📊 Smart Contract - Principais Funções

### Para Usuários

```solidity
// Votar em um participante (1 ou 2)
function addVote(uint choice) external

// Consultar votação atual
function getCurrentVoting() external view returns (
    string memory option1,
    string memory option2,
    uint votes1,
    uint votes2,
    uint maxDate
)
```

### Para o Owner

```solidity
// Criar nova votação
function addVoting(
    string memory option1,
    string memory option2,
    uint daysToVote
) external onlyOwner
```

---

## 🎨 Design e UX

O projeto utiliza uma identidade visual inspirada nos reality shows da TV, com:

- **Cores Vibrantes**: Azul neon (#00A3FF), Rosa (#FF00FF) e Amarelo (#FFD700)
- **Glassmorphism**: Efeitos de vidro fosco nos cards
- **Animações Suaves**: Transições e hover effects
- **Grid Animado**: Background com padrão de pontos
- **Assets Temáticos**: Bonecos decorativos do BBB

---

## 📱 Responsividade

A aplicação é totalmente responsiva, adaptando-se a:
- 📱 Smartphones (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Telas grandes (1920px+)

---

## 🔐 Segurança

### Smart Contract
- ✅ Validação de inputs
- ✅ Verificação de prazos
- ✅ Sistema anti-voto duplicado
- ✅ Funções administrativas protegidas
- ✅ Código auditável

### Frontend
- ✅ Conexão segura via MetaMask
- ✅ Validação de rede
- ✅ Tratamento de erros robusto
- ✅ Feedback visual de transações

---

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma Branch para sua Feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a Branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📝 Roadmap

- [ ] Implementar sistema de múltiplas votações simultâneas
- [ ] Adicionar histórico de votações passadas
- [ ] Criar painel administrativo completo
- [ ] Deploy na mainnet (BSC/Ethereum/Polygon)
- [ ] Sistema de recompensas para votantes
- [ ] Integração com outras carteiras (WalletConnect, Coinbase Wallet)
- [ ] Modo escuro/claro
- [ ] Internacionalização (i18n)

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

Desenvolvido com 💙 para o ecossistema Web3.

---

## 📞 Contato e Suporte

- 📧 Email: [seu-email@exemplo.com]
- 🐛 Issues: [GitHub Issues](https://github.com/seu-usuario/webbb3/issues)
- 💬 Discussões: [GitHub Discussions](https://github.com/seu-usuario/webbb3/discussions)

---

## 🙏 Agradecimentos

- Comunidade **Wagmi** pelos excelentes hooks React
- **Viem** pela biblioteca Ethereum de alta performance
- **Tailwind CSS** pelo framework CSS incrível
- Comunidade **Web3** pelo conhecimento compartilhado

---

## 📚 Documentação Adicional

- [Documentação do Frontend](./dapp/README.md) - Detalhes sobre o DApp
- [Documentação do Smart Contract](./smart-contract/README.md) - Detalhes sobre o contrato Solidity

---

<div align="center">
  
**⭐ Se este projeto foi útil para você, considere dar uma estrela!**

Made with ❤️ and ⛓️ Blockchain Technology

</div>