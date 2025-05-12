const mongoose = require('mongoose');

const encontradorSchema = new mongoose.Schema({
  nome: String,
  telefone: String,
  email: String,
  localEncontrado: String
});

module.exports = mongoose.model('Encontrador', encontradorSchema);
