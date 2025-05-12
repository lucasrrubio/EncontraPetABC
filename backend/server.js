const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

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
const donosRoutes = require('./routes/donos');
app.use('/api/donos', donosRoutes);
const encontradoresRoutes = require('./routes/encontradores');
app.use('/api/encontradores', encontradoresRoutes);
const publicacoesRoutes = require('./routes/publicacoes');
app.use('/api/publicacoes', publicacoesRoutes);


app.get('/', (req, res) => {
  res.send('API Encontra Pet ABC funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
