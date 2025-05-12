const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  especie: String,
  raca: String,
  nome: String,
  cor: String,
  tamanho: String,
  pelagem: String,
  caracteristicas: String,
  dataDesaparecimento: Date,
  localDesaparecimento: String,
  fotografias: [String],
  dono: { type: mongoose.Schema.Types.ObjectId, ref: 'Dono' },
  encontrador: { type: mongoose.Schema.Types.ObjectId, ref: 'Encontrador', default: null },
  publicacao: { type: mongoose.Schema.Types.ObjectId, ref: 'Publicacao' }
});

module.exports = mongoose.model('Animal', animalSchema);
