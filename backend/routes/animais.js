const express = require('express');
const router = express.Router();
const Animal = require('../models/Animal');
const Contato = require('../models/Contato');
const Publicacao = require('../models/Publicacao');

// GET perdidos
router.get('/perdidos', async (req, res) => {
  const page = req.query.p || 0;
  const animaisPerPage = 8;

  try {
    const animais = await Animal.find()
      .populate('contato')
      .populate('publicacao')
      .sort({ createdAt: -1 })
      .skip(page * animaisPerPage)
      .limit(animaisPerPage);

    const filtrado = animais.filter(a =>
      a.publicacao && a.publicacao.status === 'perdido'
    );
    
    res.json(filtrado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET encontrados
router.get('/encontrados', async (req, res) => {
  const page = req.query.p || 0;
  const animaisPerPage = 8;

  try {
    const animais = await Animal.find()
      .populate('contato')
      .populate('publicacao')
      .sort({ createdAt: -1 })
      .skip(page * animaisPerPage)
      .limit(animaisPerPage);

    const filtrado = animais.filter(a =>
      a.publicacao && a.publicacao.status === 'encontrado'
    );

    res.json(filtrado);
  } catch (err) {
    res.status(500).json({ error: err.message });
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

// POST - criar novo animal
router.post('/', async (req, res) => {
  try {
    const {
      contato,
      publicacao,
      ...dadosAnimal
    } = req.body;

    // Cria o contato
    const novoContato = new Contato(contato);
    const contatoSalvo = await novoContato.save();

    // Cria a publicação
    const novaPublicacao = new Publicacao(publicacao);
    const publicacaoSalva = await novaPublicacao.save();

    // Cria o animal com as referências
    const novoAnimal = new Animal({
      ...dadosAnimal,
      contato: contatoSalvo._id,
      publicacao: publicacaoSalva._id
    });

    const animalSalvo = await novoAnimal.save();

    res.status(201).json(animalSalvo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao cadastrar animal.' });
  }
});

// PUT - atualizar
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { contato, publicacao, ...dadosAtualizados } = req.body;

    const animal = await Animal.findById(id);
    if (!animal) {
      return res.status(404).json({ erro: 'Animal não encontrado.' });
    }

    // Atualiza o contato
    if (contato) {
      await Contato.findByIdAndUpdate(animal.contato, contato, { new: true });
    }

    // Atualiza a publicação
    if (publicacao && animal.publicacao.length > 0) {
      // Supondo apenas uma publicação. Para várias, pode usar loop.
      await Publicacao.findByIdAndUpdate(animal.publicacao[0], publicacao, { new: true });
    }

    // Atualiza o próprio animal
    const animalAtualizado = await Animal.findByIdAndUpdate(id, dadosAtualizados, { new: true });

    res.status(200).json(animalAtualizado);
  } catch (err) {
    console.error('Erro ao atualizar:', err);
    res.status(500).json({ erro: err.message });
  }
});

// DELETE /animals/:id
router.delete('/:id', async (req, res) => {
  try {
    // 1) Apaga o animal
    const animal = await Animal.findByIdAndDelete(req.params.id);
    if (!animal) return res.status(404).json({ error: 'Animal não encontrado' });

    // 2) Apaga a publicação relacionada
    await Publicacao.findOneAndDelete({ animal: animal._id });

    res.json({ message: 'Animal e publicação deletados com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar animal' });
  }
});

module.exports = router;
