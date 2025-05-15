const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const Animal = require('../models/Animal');
const Contato = require('../models/Contato');
const Publicacao = require('../models/Publicacao');

// Configuração do multer para salvar imagens na pasta /imagens
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../imagens'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});
const upload = multer({ storage });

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

// GET para retornar nomes das imagens do animal
router.get('/:id/imagens', async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) {
      return res.status(404).json({ error: 'Animal não encontrado' });
    }
    res.json({ fotografias: animal.fotografias });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar imagens' });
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

// POST - criar novo animal com upload de imagens
router.post('/', upload.array('fotografias', 5), async (req, res) => {
  try {
    const {
      contato,
      publicacao,
      ...dadosAnimal
    } = req.body;

    // Cria o contato
    const novoContato = new Contato(JSON.parse(contato));
    const contatoSalvo = await novoContato.save();

    // Cria a publicação
    const novaPublicacao = new Publicacao(JSON.parse(publicacao));
    const publicacaoSalva = await novaPublicacao.save();

    // Pega os nomes dos arquivos enviados
    const fotografias = req.files.map(file => file.filename);

    // Cria o animal com as referências e fotos
    const novoAnimal = new Animal({
      ...JSON.parse(dadosAnimal),
      contato: contatoSalvo._id,
      publicacao: publicacaoSalva._id,
      fotografias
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

// DELETE para deletar imagens de um animal
router.delete('/:id/imagens/:nomeImagem', async (req, res) => {
  try {
    const { id, nomeImagem } = req.params;

    // Encontra o animal
    const animal = await Animal.findById(id);
    if (!animal) {
      return res.status(404).json({ error: 'Animal não encontrado' });
    }

    // Verifica se a imagem está associada ao animal
    const imagemIndex = animal.fotografias.indexOf(nomeImagem); // Aqui verificamos o índice corretamente
    if (imagemIndex === -1) {
      return res.status(404).json({ error: 'Imagem não encontrada no animal' });
    }

    // Remove a imagem do array de fotografias do animal
    animal.fotografias.splice(imagemIndex, 1); // Remove a imagem do array

    // Salva as alterações no banco de dados
    await animal.save();

    // Deleta o arquivo físico da pasta 'imagens'
    const caminhoImagem = path.join(__dirname, '../imagens', nomeImagem);
    fs.unlink(caminhoImagem, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Erro ao deletar imagem do servidor' });
      }

      res.json({ message: 'Imagem deletada com sucesso' });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao processar a exclusão da imagem' });
  }
});

module.exports = router;
