const mongoose = require('mongoose');

const contatoSchema = new mongoose.Schema({
  nome: String,
  telefone: String,
  CPF: String
});

module.exports = mongoose.model('Contato', contatoSchema);
