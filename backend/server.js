const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const animaisRoutes = require('./routes/animais');
const contatosRoutes = require('./routes/contatos');
const publicacoesRoutes = require('./routes/publicacoes')
const cors = require('cors'); // Para que serve isso???
require('dotenv').config();

const app = express();
///////////////////////////////////////////
app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware adicional para garantir headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  next();
});

//////////////////////////////////////////////
app.use(express.json());

// TESTES 
// IMPORTAÇÃO DE SCHEMAS

const Contato = require('./models/Contato');
const Publicacao = require('./models/Publicacao');
const Animal = require('./models/Animal');

// CONECTAR-SE AO MONGODB POPULANDO COM EXEMPLOS TESTES
// REMOVER ESTA PARTE PARA O CODIGO FINAL

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('Conectado ao MongoDB para povoamento')

  // Limpa o banco antes de popular
  await Animal.deleteMany({});
  await Contato.deleteMany({});
  await Publicacao.deleteMany({});

    // Criação de contatos
  const contato1 = await Contato.create({
    nome: "Fulana da Silva",
    telefone: "11922223333",
    CPF: "111.222.333-00"
  });

  const contato2 = await Contato.create({
    nome: "João Souza",
    telefone: "11888887777",
    CPF: "987.654.321-00"
  });

  // Criação de publicações
  const pub1 = await Publicacao.create({
    status: "perdido"
  });

  const pub2 = await Publicacao.create({
    status: "encontrado"
  });

  // Criação de animais
  const animal1 = await Animal.create({
    especie: "cachorro",
    raca: "Labrador",
    genero: "macho",
    nome: "Thor",
    cor: "preto",
    corDosOlhos: "castanho",
    porte: "grande",
    descricao: "Muito amigável, atende por 'Thor'",
    idade: "Adulto",
    dataDesaparecimento: new Date("2025-05-01"),
    localDesaparecimento: "Parque Ibirapuera, São Paulo",
    pontoDeReferencia: "Próximo ao lago",
    fotografias: ["https://exemplo.com/foto1.jpg"],
    contato: contato1._id,
    publicacao: pub1._id
  });

  const animal2 = await Animal.create({
    especie: "gato",
    raca: "Siamês",
    genero: "fêmea",
    nome: "Luna",
    cor: "bege",
    corDosOlhos: "azul",
    porte: "pequeno",
    descricao: "Usa coleira azul com pingente de estrela",
    idade: "Jovem",
    dataDesaparecimento: new Date("2025-04-25"),
    localDesaparecimento: "Rua Gaivota, Moema",
    pontoDeReferencia: "Perto da padaria Bella Paulista",
    fotografias: ["https://exemplo.com/foto2.jpg"],
    contato: contato2._id,
    publicacao: pub2._id
  });

  console.log("Banco de dados populado com sucesso!");

})
.catch(err => {
  console.error("Erro ao conectar ao MongoDB:", err);
})



const PORT = process.env.PORT || 5000;

// Conexão com MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Conectado ao MongoDB'))
.catch(err => console.error('Erro na conexão:', err));


// Rotas
app.use('/animais', animaisRoutes);
app.use('/contatos', contatosRoutes);
app.use('/publicacoes', publicacoesRoutes);

// HANDLE IMAGES UPLOADING
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './imagens');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix);
  }
});

const upload = multer({ storage: storage });

app.post('/animais/:id/foto', upload.single("image"), async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) return res.status(404).json({ error: 'Animal não encontrado' });

    const imageUrl = `${req.protocol}://${req.get('host')}/imagens/${req.file.filename}`;
    animal.fotografias.push(imageUrl);
    await animal.save();

    res.status(200).json({ message: 'Imagem salva', url: imageUrl });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao enviar imagem' });
  }
});

// ENTRADA PADRÃO
app.get('/', (req, res) => {
  res.send('API Encontra Pet ABC funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`); //5000
});