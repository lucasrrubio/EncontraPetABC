const mongoose = require('mongoose');

const publicacaoSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['perdido', 'encontrado'],
    required: true
  }
}, { timestamps: true }); // cria 'createdAt' e 'updatedAt'

module.exports = mongoose.model('Publicacao', publicacaoSchema);
