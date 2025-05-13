const express = require('express');
const router = express.Router();
const Animal = require('../models/Animal');

// GET perdidos
router.get('/perdidos', async (req, res) => {
  try {
    const animais = await Animal.find()
      .populate('contato')
      .populate('publicacao')
      .sort({ createdAt: -1 });

    const filtrado = animais.filter(a =>
      a.publicacao.some(p => p.status === 'perdido')
    );
    
    res.json(filtrado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET encontrados
router.get('/encontrados', async (req, res) => {
  try {
    const animais = await Animal.find()
      .populate('contato')
      .populate('publicacao')
      .sort({ createdAt: -1 });

    const filtrado = animais.filter(a =>
      a.publicacao.some(p => p.status === 'encontrado')
    );

    res.json(filtrado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST - criar novo animal
router.post('/', async (req, res) => {
  try {
    const animal = new Animal(req.body);
    await animal.save();
    res.status(201).json(animal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET por ID
router.get('/:id', async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id)
      .populate('contato')
      .populate('publicacao');
    if (!animal) return res.status(404).json({ error: 'Animal não encontrado' });
    res.json(animal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT - atualizar
router.put('/:id', async (req, res) => {
  try {
    const animal = await Animal.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(animal);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await Animal.findByIdAndDelete(req.params.id);
    res.json({ message: 'Animal removido com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
