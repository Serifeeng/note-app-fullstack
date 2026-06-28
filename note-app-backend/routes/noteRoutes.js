const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');

// Notları listele (Arama, kategori ve favori filtreleriyle)
router.get('/', noteController.getNotes);

// Yeni not ekle
router.post('/', noteController.createNote);

// Notu güncelle (Kategori, favori, başlık ve içerik güncellemeleri için)
router.put('/:id', noteController.updateNote);

// Notu sil
router.delete('/:id', noteController.deleteNote);

module.exports = router;
