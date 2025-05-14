const express = require('express');
const router = express.Router();
const Publicacao = require('../models/Publicacao');

// GET todas as publicações // Está inutlizada
router.get('/', async (req, res) => {
  const publicacoes = await Publicacao.find();
  res.json(publicacoes);
});

// POST nova publicação
router.post('/', async (req, res) => {
  const novaPublicacao = new Publicacao(req.body);
  await novaPublicacao.save();
  res.status(201).json(novaPublicacao);
});

module.exports = router;