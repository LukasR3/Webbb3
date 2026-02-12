# Webbb3 - Smart Contract (Backend) ⛓️

[![Solidity](https://img.shields.io/badge/Solidity-363636?style=for-the-badge&logo=solidity&logoColor=white)](https://soliditylang.org/)
[![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=ethereum&logoColor=white)](https://ethereum.org/)
[![License MIT](https://img.shields.io/badge/License-MIT-4caf50?style=for-the-badge)](https://opensource.org/licenses/MIT)

Este diretório contém o coração descentralizado do projeto **Webbb3**: o Smart Contract responsável por gerenciar as votações, garantir a integridade dos votos e armazenar os resultados na blockchain de forma imutável.

## 📝 Sobre o Contrato

O contrato `Webbb3.sol` foi desenvolvido em **Solidity (v0.8.21)** e oferece uma infraestrutura robusta para a criação e gestão de votações temáticas (Paredões).

### Principais Estruturas:

- **Voting**: Armazena as opções de voto, contagem de votos para cada opção e a data limite para encerramento.
- **Vote**: Registra a escolha do usuário (1 ou 2) e o timestamp de quando o voto foi realizado.

## ⚙️ Funcionalidades

- **Gestão de Votações**: O proprietário (`owner`) pode iniciar novas sessões de votação definindo as opções e o tempo de duração.
- **Votação Segura**: 
  - Verificação de escolha válida (apenas opções 1 ou 2).
  - Bloqueio de votos após o prazo de expiração.
  - Impedimento de votos duplicados por endereço (Wallet).
- **Transparência Total**: Funções públicas para consulta do estado atual da votação e resultados parciais em tempo real.

## 🚀 Como Utilizar

### Compilação

Você pode utilizar ferramentas como **Hardhat**, **Foundry** ou o **Remix IDE** para compilar o contrato:

1. Use o compilador Solidity versão `0.8.21` ou superior.
2. Ative as otimizações se necessário.

### Deploy

1. Realize o deploy na rede de sua escolha (Ethereum Mainnet, Sepolia, Polygon, etc).
2. O endereço de quem realizar o deploy será automaticamente definido como `owner` (proprietário), permitindo a criação de votações via `addVoting`.

### Interação (ABI)

Após o deploy, a ABI gerada deve ser utilizada no frontend (DApp) para realizar chamadas às funções:
- `addVote(uint choice)`: Envia um voto.
- `getCurrentVoting()`: Busca detalhes da votação ativa.

## 🛠️ Tecnologias

- **Linguagem**: [Solidity](https://soliditylang.org/)
- **Licença**: MIT
- **EVM Compatible**: Funciona em qualquer rede compatível com a Ethereum Virtual Machine.

## 📄 Licença
Este subprojeto está sob a licença [MIT](LICENSE).

---
*Backend imutável para um reality show 100% On-Chain.*
