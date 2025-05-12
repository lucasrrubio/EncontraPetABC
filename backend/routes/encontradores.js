const express = require('express');
const router = express.Router();
const Encontrador = require('../models/Encontrador');

// GET todos os encontradores
router.get('/', async (req, res) => {
  const encontradores = await Encontrador.find();
  res.json(encontradores);
});

// POST novo encontrador
router.post('/', async (req, res) => {
  const novoEncontrador = new Encontrador(req.body);
  await novoEncontrador.save();
  res.status(201).json(novoEncontrador);
});

module.exports = router;
