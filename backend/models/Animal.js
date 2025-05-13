const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  especie: String, 
  raca: String,
  genero: String,
  nome: String,
  cor: String,
  corDosOlhos: String,
  porte: String,
  descricao: String,
  dataDesaparecimento: Date,
  localDesaparecimento: String,
  pontoDeReferencia: String,
  idade: Number,
  fotografias: String,
  
  contato: { type: mongoose.Schema.Types.ObjectId, ref: 'Contato' },
  publicacao: { type: mongoose.Schema.Types.ObjectId, ref: 'Publicacao' }
});

module.exports = mongoose.model('Animal', animalSchema);
