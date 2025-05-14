const express = require('express');
const router = express.Router();
const Contato = require('../models/Contato');
const Animal = require('../models/Animal');
const Publicacao = require('../models/Publicacao')

// GET todos
router.get('/', async (req, res) => {
  const contatos = await Contato.find();
  res.json(contatos);
});

// GET por ID
router.get('/:id', async (req, res) => {
  const contato = await Contato.findById(req.params.id);
  if (!contato) return res.status(404).json({ error: 'Contato não encontrado' });
  res.json(contato);
});

// GET /contatos/:id/animais-perdidos
router.get('/:id/animais-perdidos', async (req, res) => {
  try {
    const contatoId = req.params.id;

    // 1. Busca animais desse contato e popula as publicações
    const animais = await Animal.find({ contato: contatoId })
      .populate('contato')
      .populate('publicacao');

    // 2. Filtra os que possuem publicação com status 'perdido'
    const perdidos = animais.filter(animal =>
      animal.publicacao.some(pub => pub.status === 'perdido')
    );

    res.json(perdidos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /contatos/:id/animais-encontrados
router.get('/:id/animais-encontrados', async (req, res) => {
  try {
    const contatoId = req.params.id;

    // 1. Busca animais desse contato e popula as publicações
    const animais = await Animal.find({ contato: contatoId })
      .populate('contato')
      .populate('publicacao');

    // 2. Filtra os que possuem publicação com status 'perdido'
    const encontrados = animais.filter(animal =>
      animal.publicacao.some(pub => pub.status === 'encontrado')
    );

    res.json(encontrados);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST // Nem sei se precisa dessa parte // Endpoint nao testado
router.post('/', async (req, res) => {
  const contato = new Contato(req.body);
  await contato.save();
  res.status(201).json(contato);
});

// PUT
router.put('/:id', async (req, res) => {
  const contato = await Contato.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(contato);
});

// DELETE /contatos/:id
router.delete('/:id', async (req, res) => {
  try {
    // 1) Busca todos os animais ligados a este contato
    const animais = await Animal.find({ contato: req.params.id });

    // 2) Para cada animal, apaga publicação e depois o animal
    for (const animal of animais) {
      await Publicacao.findOneAndDelete({ animal: animal._id });
      await Animal.findByIdAndDelete(animal._id);
    }

    // 3) Por fim, apaga o contato
    const contato = await Contato.findByIdAndDelete(req.params.id);
    if (!contato) return res.status(404).json({ error: 'Contato não encontrado' });

    res.json({ message: 'Contato, animais e publicações deletados com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
