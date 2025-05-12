const express = require('express');
const router = express.Router();
const Dono = require('../models/Dono');

// GET todos os donos
router.get('/', async (req, res) => {
  const donos = await Dono.find();
  res.json(donos);
});

// POST novo dono
router.post('/', async (req, res) => {
  const novoDono = new Dono(req.body);
  await novoDono.save();
  res.status(201).json(novoDono);
});

module.exports = router;
