const mongoose = require('mongoose');

const donoSchema = new mongoose.Schema({
  nome: String,
  telefone: String,
  email: String,
  endereco: String
});

module.exports = mongoose.model('Dono', donoSchema);
