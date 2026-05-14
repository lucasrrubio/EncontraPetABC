#  EncontraPetABC

> Plataforma web desenvolvida para auxiliar na localização de pets perdidos e promover a adoção na região do ABC Paulista.

## Sobre o Projeto
O EncontraPetABC é um sistema web integrado (Frontend em React e Backend em Node.js com MongoDB) que visa conectar tutores a animais perdidos e facilitar processos de adoção.

Este projeto foi desenvolvido de forma colaborativa como requisito acadêmico para a disciplina de **Programação Web** (2025.Q1) na **Universidade Federal do ABC (UFABC)**.

### Colaboradores
Projeto desenvolvido em equipe por:
* [Lucas Rubio](https://github.com/lucasrrubio)
* [Amanda Magalhães](https://github.com/amandamaga)
* [Felipe Moya](https://github.com/mOwOya)
* [Lucas Pelic](https://github.com/lopelic)
* [Lucas Chiang](https://github.com/lpchiang)

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Guia de Instalação

## Pré-requisitos
- Node.js (versão 18 ou superior)
- npm (versão 9 ou superior)
- MongoDB (instalação local ou via Docker)
- Git (opcional para clonar o repositório)

## Como Rodar o Projeto

### 1. Baixar o Projeto

#### Opção 1: Via Git
```
git clone https://github.com/seu-usuario/EncontraPetABC.git
cd EncontraPetABC
```

#### Opção 2: Via Download ZIP
1. Acesse o repositório no GitHub
2. Clique no botão "Code" e selecione "Download ZIP"
3. Extraia o arquivo baixado
4. Navegue até a pasta extraída no terminal

### 2. Instalar e Configurar o MongoDB

#### Usando Docker (recomendado)
```
docker run --name mongodb -d -p 27017:27017 mongo
```

#### Instalação Nativa (Linux Ubuntu/Debian)
```
sudo apt update && sudo apt install -y mongodb-org
sudo systemctl start mongod
```

### 3. Configurar o Backend
```
cd backend
npm install
npm run dev
```
O backend estará disponível em: http://localhost:5000

### 4. Configurar o Frontend
```
cd ..
npm install
npm run dev
```
O frontend estará disponível em: http://localhost:5173

## Verificação da Instalação

1. Backend: Acesse http://localhost:5000/animais/perdidos no navegador
   - Deve retornar um JSON com animais perdidos (ou array vazio se não houver dados)

2. Frontend: Acesse http://localhost:5173 para visualizar a aplicação


## Estrutura do Projeto
```
EncontraPetABC/
├── backend/          # API Node.js + MongoDB
├── frontend/         # Aplicação React
├── .gitignore
├── README.md
└── ...

Dica: Para desenvolvimento, mantenha dois terminais abertos:
- Um para o backend (npm run dev no diretório backend)
- Outro para o frontend (npm run dev no diretório raiz)
