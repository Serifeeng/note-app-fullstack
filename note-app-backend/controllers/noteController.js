const Note = require('../models/Note');

// Notları listele (Arama, kategori ve favori filtreleme desteği)
exports.getNotes = async (req, res) => {
  try {
    const { search, category, favorite } = req.query;
    let query = {};

    // Arama filtresi (başlık veya içerik)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    // Kategori filtresi
    if (category && category !== 'All') {
      query.category = category;
    }

    // Favori filtresi
    if (favorite === 'true') {
      query.isFavorite = true;
    }

    const notes = await Note.find(query).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Yeni not ekle
exports.createNote = async (req, res) => {
  const { title, content, category, isFavorite } = req.body;
  const note = new Note({
    title,
    content,
    category: category || 'General',
    isFavorite: isFavorite || false
  });

  try {
    const newNote = await note.save();
    res.status(201).json(newNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Notu güncelle
exports.updateNote = async (req, res) => {
  try {
    const { title, content, category, isFavorite } = req.body;
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Not bulunamadı' });
    }

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    if (category !== undefined) note.category = category;
    if (isFavorite !== undefined) note.isFavorite = isFavorite;

    const updatedNote = await note.save();
    res.json(updatedNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Notu sil
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'Not bulunamadı' });
    }

    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: 'Not silindi' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
