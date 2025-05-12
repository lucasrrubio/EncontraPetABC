const express = require('express');
const router = express.Router();
const Animal = require('../models/Animal');

// GET todos os animais
router.get('/', async (req, res) => {
  const animais = await Animal.find().populate('dono encontrador publicacao');
  res.json(animais);
});

// POST novo animal
router.post('/', async (req, res) => {
  const novoAnimal = new Animal(req.body);
  await novoAnimal.save();
  res.status(201).json(novoAnimal);
});

module.exports = router;
