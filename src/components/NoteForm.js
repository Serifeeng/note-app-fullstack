import React, { useState, useEffect } from 'react';

const CATEGORY_PRESETS = ['Kişisel', 'İş', 'Fikirler', 'Yapılacaklar'];

const NoteForm = ({ onSubmit, editingNote, onCancelEdit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Kişisel');
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  // Sync with editingNote prop
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || '');
      setContent(editingNote.content || '');
      
      const isPreset = CATEGORY_PRESETS.includes(editingNote.category);
      if (isPreset || !editingNote.category) {
        setCategory(editingNote.category || 'Kişisel');
        setShowCustomInput(false);
      } else {
        setCategory('custom');
        setCustomCategory(editingNote.category);
        setShowCustomInput(true);
      }
    } else {
      // Reset form
      setTitle('');
      setContent('');
      setCategory('Kişisel');
      setCustomCategory('');
      setShowCustomInput(false);
    }
  }, [editingNote]);

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    setCategory(val);
    if (val === 'custom') {
      setShowCustomInput(true);
    } else {
      setShowCustomInput(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const finalCategory = showCustomInput 
      ? (customCategory.trim() || 'Özel') 
      : category;

    const noteData = {
      title: title.trim(),
      content: content.trim(),
      category: finalCategory,
    };

    onSubmit(noteData);

    // Reset if we are adding
    if (!editingNote) {
      setTitle('');
      setContent('');
      setCategory('Kişisel');
      setCustomCategory('');
      setShowCustomInput(false);
    }
  };

  return (
    <div className="retro-window" id="note-form">
      <div className="window-titlebar">
        <div className="window-title-content">
          <span className="window-icon">📝</span>
          <span>{editingNote ? 'not_editoru.exe' : 'not_olustur.exe'}</span>
        </div>
        <div className="window-controls">
          <div className="win-btn" title="Yardım">?</div>
          {editingNote && (
            <button 
              type="button" 
              onClick={onCancelEdit} 
              className="win-btn close" 
              title="Kapat"
              id="cancel-edit-top-btn"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="window-body">
        <form onSubmit={handleSubmit} className="note-form">
          <div className="form-group">
            <label htmlFor="form-title">📌 Başlık</label>
            <input
              id="form-title"
              className="baslık"
              type="text"
              placeholder="Not başlığı girin..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="form-category">🌸 Kategori</label>
            <select
              id="form-category"
              value={category}
              onChange={handleCategoryChange}
              className="category-select"
            >
              {CATEGORY_PRESETS.map((preset) => (
                <option key={preset} value={preset}>
                  {preset}
                </option>
              ))}
              <option value="custom">Özel Kategori Ekle...</option>
            </select>

            {showCustomInput && (
              <input
                id="custom-category-input"
                className="baslık custom-cat-input animate-fade-in"
                type="text"
                placeholder="Kategori adı..."
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                required
              />
            )}
          </div>

          <div className="form-group">
            <label htmlFor="form-content">💬 Not İçeriği</label>
            <textarea
              id="form-content"
              placeholder="Buraya yazmaya başlayın..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn" id="submit-form-btn">
              {editingNote ? 'Güncelle' : 'Ekle'}
            </button>
            {editingNote && (
              <button 
                type="button" 
                onClick={onCancelEdit} 
                className="cancel-btn"
                id="cancel-edit-btn"
              >
                Vazgeç
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteForm;
