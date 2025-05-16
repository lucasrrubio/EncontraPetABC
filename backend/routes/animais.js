const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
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


// GET para visualizar uma imagem específica do animal
router.get('/:id/imagens/:nomeImagem', async (req, res) => {
  try {
    const { id, nomeImagem } = req.params;

    // Encontra o animal pelo ID
    const animal = await Animal.findById(id);
    if (!animal) {
      return res.status(404).json({ error: 'Animal não encontrado' });
    }

    // Verifica se a imagem está associada ao animal
    if (!animal.fotografias.includes(nomeImagem)) {
      return res.status(404).json({ error: 'Imagem não encontrada no animal' });
    }

    // Envia a imagem diretamente do servidor
    const caminhoImagem = path.join(__dirname, '../imagens', nomeImagem);
    res.sendFile(caminhoImagem);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao visualizar imagem' });
  }
});

// POST - criar novo animal com URLs de imagens
router.post('/', async (req, res) => {
  try {
    const { contato, publicacao, fotografias, ...dadosAnimal } = req.body;

    // Validação básica das URLs (opcional)
    const isValidUrl = (url) => {
      try {
        new URL(url);
        return true;
      } catch {
        return false;
      }
    };

    if (fotografias.some(url => !isValidUrl(url))) {
      return res.status(400).json({ erro: 'Uma ou mais URLs de imagem são inválidas' });
    }

    // Cria o contato
    const novoContato = new Contato(contato); // Não precisa mais de JSON.parse
    const contatoSalvo = await novoContato.save();

    // Cria a publicação
    const novaPublicacao = new Publicacao(publicacao);
    const publicacaoSalva = await novaPublicacao.save();

    // Cria o animal com as URLs das imagens
    const novoAnimal = new Animal({
      ...dadosAnimal, // Não precisa mais de JSON.parse
      contato: contatoSalvo._id,
      publicacao: publicacaoSalva._id,
      fotografias // Array de URLs
    });

    const animalSalvo = await novoAnimal.save();

    res.status(201).json(animalSalvo);
  } catch (err) {
    console.error('Erro detalhado:', err);
    
    // Tratamento melhorado de erros
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        erro: 'Erro de validação',
        detalhes: errors 
      });
    }
    
    res.status(500).json({ 
      erro: 'Erro ao cadastrar animal',
      detalhes: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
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
    const animal = await Animal.findById(req.params.id);
    if (!animal) return res.status(404).json({ error: 'Animal não encontrado' });

    // Deleta todas as imagens associadas ao animal
    for (const imagem of animal.fotografias) {
      const caminhoImagem = path.join(__dirname, '../imagens', imagem);
      fs.unlink(caminhoImagem, (err) => {
        if (err) {
          console.error('Erro ao deletar a imagem:', err);
          return res.status(500).json({ error: 'Erro ao deletar imagem do servidor' });
        }
      });
    }

    // Deleta a publicação associada
    await Publicacao.findOneAndDelete({ animal: animal._id });
    
    // Deleta o animal
    await Animal.findByIdAndDelete(req.params.id);

    res.json({ message: 'Animal e suas imagens deletados com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar animal' });
  }
});


module.exports = router;