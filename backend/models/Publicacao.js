const mongoose = require('mongoose');

const publicacaoSchema = new mongoose.Schema({
  dataPublicacao: Date,
  status: {
    type: String,
    enum: ['perdido', 'encontrado'],
    required: true
  }
});

module.exports = mongoose.model('Publicacao', publicacaoSchema);
