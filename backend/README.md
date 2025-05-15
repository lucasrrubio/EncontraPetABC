# Encontra Pet ABC - Backend

Este é o backend da plataforma **Encontra Pet ABC**, uma API RESTful que permite o registro e busca de animais perdidos e encontrados na região do ABC. A API foi construída utilizando **Node.js**, **Express**, **MongoDB** e **Multer** para o upload de imagens.

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript no servidor.
- **Express**: Framework para criar APIs RESTful.
- **MongoDB**: Banco de dados NoSQL utilizado para armazenar informações sobre animais, contatos e publicações.
- **Mongoose**: Biblioteca para modelar dados no MongoDB.
- **Multer**: Middleware para upload de arquivos (imagens dos animais).
- **CORS**: Middleware para permitir requisições entre diferentes origens (útil para desenvolvimento local).
- **dotenv**: Para carregar variáveis de ambiente do arquivo `.env`.

## Instalação

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd encontra-pet-backend
```

### 2. Instale as dependências

Execute o seguinte comando para instalar todas as dependências necessárias:

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e adicione a variável de ambiente para conectar ao MongoDB. Exemplo de configuração para o MongoDB local:

```bash
MONGO_URI=mongodb://localhost:27017/encontra-pet-abc
```

Se estiver utilizando o MongoDB Atlas, substitua a URL do MongoDB para o seu cluster.

### 4. Inicie o servidor

Para rodar o servidor, você pode usar os seguintes comandos:

- **Modo de desenvolvimento (com nodemon)**:
  
  ```bash
  npm run dev
  ```

- **Modo normal (sem nodemon)**:
  
  ```bash
  npm start
  ```

O servidor será iniciado na porta `3000` por padrão. Se quiser mudar a porta, basta configurar a variável de ambiente `PORT`.

## Endpoints da API

A API oferece diversos endpoints para interagir com os dados de animais, contatos e publicações.

### 1. **Animais Perdidos**
   - **GET** `/animais/perdidos`: Retorna todos os animais com o status "perdido".
   - **GET** `/animais/encontrados`: Retorna todos os animais com o status "encontrado".
   - **GET** `/animais/:id`: Retorna um animal específico pelo seu ID.

### 2. **Contatos**
   - **POST** `/contatos`: Cria um novo contato.
   - **PUT** `/contatos/:id`: Atualiza um contato existente pelo ID.
   - **DELETE** `/contatos/:id`: Deleta um contato pelo ID e também apaga os animais e publicações associadas.

### 3. **Publicações**
   - **GET** `/publicacoes`: Retorna todas as publicações.
   - **POST** `/publicacoes`: Cria uma nova publicação.

## Testando a API

Você pode testar os endpoints utilizando ferramentas como **Postman** ou **cURL**. Aqui estão alguns exemplos de como testar os endpoints:

### Exemplo de requisição para obter animais perdidos:
```bash
curl http://localhost:3000/animais/perdidos
```

### Exemplo de requisição para criar um novo contato:
```bash
curl -X POST http://localhost:3000/contatos -H "Content-Type: application/json" -d '{"nome": "João", "telefone": "123456789"}'
```

### Exemplo de requisição para excluir um contato:
```bash
curl -X DELETE http://localhost:3000/contatos/ID_DO_CONTATO
```

## Estrutura do Projeto

A estrutura do projeto é organizada da seguinte maneira:

```
/meu-projeto
├── /models
│   ├── Animal.js        # Modelo para os animais
│   ├── Contato.js       # Modelo para os contatos
│   └── Publicacao.js    # Modelo para as publicações
├── /routes
│   ├── animais.js       # Rotas relacionadas aos animais
│   ├── contatos.js      # Rotas relacionadas aos contatos
│   └── publicacoes.js   # Rotas relacionadas às publicações
├── /imagens             # Pasta para armazenar imagens enviadas
├── server.js            # Arquivo principal do servidor
├── .env                 # Arquivo de variáveis de ambiente
└── package.json         # Arquivo de dependências do projeto
```

## Contribuindo

Se você deseja contribuir para este projeto, siga os seguintes passos:

1. Faça um fork deste repositório.
2. Crie uma branch para sua feature (`git checkout -b minha-feature`).
3. Faça as modificações e commit suas alterações (`git commit -am 'Adicionando minha feature'`).
4. Envie a branch para o repositório (`git push origin minha-feature`).
5. Abra um pull request para revisão.
