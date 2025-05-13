const mongoose = require('mongoose');

const contatoSchema = new mongoose.Schema({
  nome: { type: String },
  telefone: { type: String, required: true},
  CPF: { type: String, required: true}
});

module.exports = mongoose.model('Contato', contatoSchema);
