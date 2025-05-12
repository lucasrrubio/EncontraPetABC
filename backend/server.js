const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const animaisRoutes = require('./routes/animais');
const donosRoutes = require('./routes/donos');
const encontradoresRoutes = require('./routes/encontradores');
const publicacoesRoutes = require('./routes/publicacoes');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/animais', animaisRoutes);
app.use('/api/donos', donosRoutes);
app.use('/api/encontradores', encontradoresRoutes);
app.use('/api/publicacoes', publicacoesRoutes);

const PORT = process.env.PORT || 5000;

// Conexão com MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Conectado ao MongoDB'))
.catch(err => console.error('Erro na conexão:', err));

// Rotas
const animaisRoutes = require('./routes/animais');
app.use('/api/animais', animaisRoutes);

// TODO: adicionar outras rotas (donos, encontradores, publicações)

app.get('/', (req, res) => {
  res.send('API Encontra Pet ABC funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
