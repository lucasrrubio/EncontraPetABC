const mongoose = require('mongoose');
const Publicacao = require('./Publicacao');

const animalSchema = new mongoose.Schema({

  especie: { type: String, required: true},
  raca: { type: String},
  genero: { type: String, enum: ['macho', 'fêmea', 'desconhecido']},
  nome: { type: String},
  cor: { type: String },
  corDosOlhos: { type: String },
  porte: { type: String, enum: ['pequeno', 'médio', 'grande'], required: true },
  descricao: { type: String },
  idade: { type: String },
  dataDesaparecimento: { type: Date },
  localDesaparecimento: { type: String },
  pontoDeReferencia: { type: String },
  fotografias: [{ type: String }], // URL das fotos
  
  contato: { type: mongoose.Schema.Types.ObjectId, ref: 'Contato', required: true },
  publicacao: { type: mongoose.Schema.Types.ObjectId, ref: 'Publicacao', required: true }
  //alterei a obrigatoriedade de publicacao
});

module.exports = mongoose.model('Animal', animalSchema);
