import React, { useEffect, useState, useMemo, useCallback } from 'react';
import './App.css';
import { noteService } from './services/noteService';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';
import SearchBar from './components/SearchBar';
import { ToastProvider, useToast } from './components/ToastContext';

function NoteAppContent() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);

  const { showToast } = useToast();

  // Fetch all notes on mount
  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await noteService.getAllNotes();
      setNotes(data);
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Notlar yüklenirken bir hata oluştu.', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Handle creating a new note or updating an existing one
  const handleFormSubmit = async (noteData) => {
    try {
      if (editingNote) {
        // Update Note
        const updated = await noteService.updateNote(editingNote._id, noteData);
        setNotes((prevNotes) =>
          prevNotes.map((note) => (note._id === editingNote._id ? updated : note))
        );
        setEditingNote(null);
        showToast('Not başarıyla güncellendi!', 'success');
      } else {
        // Create Note
        const newNote = await noteService.createNote(noteData);
        setNotes((prevNotes) => [newNote, ...prevNotes]);
        showToast('Not başarıyla eklendi!', 'success');
      }
    } catch (err) {
      console.error(err);
      showToast(err.message || 'İşlem gerçekleştirilirken hata oluştu.', 'error');
    }
  };

  // Toggle favorite status
  const handleToggleFavorite = async (note) => {
    try {
      const updated = await noteService.updateNote(note._id, {
        isFavorite: !note.isFavorite,
      });
      setNotes((prevNotes) =>
        prevNotes.map((n) => (n._id === note._id ? updated : n))
      );
      
      if (updated.isFavorite) {
        showToast('Favorilere eklendi!', 'success');
      } else {
        showToast('Favorilerden çıkarıldı!', 'info');
      }
    } catch (err) {
      console.error(err);
      showToast('Favori durumu güncellenemedi.', 'error');
    }
  };

  // Delete note
  const handleDeleteNote = async (id) => {
    if (!window.confirm('Bu notu silmek istediğinize emin misiniz?')) return;
    try {
      await noteService.deleteNote(id);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
      if (editingNote && editingNote._id === id) {
        setEditingNote(null);
      }
      showToast('Not başarıyla silindi.', 'success');
    } catch (err) {
      console.error(err);
      showToast('Not silinirken bir hata oluştu.', 'error');
    }
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    // Scroll form into view for mobile users
    const formElement = document.getElementById('note-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  // Extract unique categories from notes
  const uniqueCategories = useMemo(() => {
    const categories = notes.map((note) => note.category).filter(Boolean);
    return [...new Set(categories)];
  }, [notes]);

  // Local filtering based on query, category and favorite
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || note.category === selectedCategory;

      const matchesFavorite = !showFavoritesOnly || note.isFavorite;

      return matchesSearch && matchesCategory && matchesFavorite;
    });
  }, [notes, searchQuery, selectedCategory, showFavoritesOnly]);

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-brand">
          <div className="mascot-container">
            <img src="/retro_pixel_cat.png" alt="Mascot Cat" className="mascot-img" />
          </div>
          <h1>Noteify</h1>
        </div>
        <p className="header-tagline">🌸 Düşüncelerinizi organize edin, favorilerinizi belirleyin! 🌸</p>
      </header>

      <main className="container">
        <section className="form-section">
          <NoteForm
            onSubmit={handleFormSubmit}
            editingNote={editingNote}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        <section className="notes-section">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            showFavoritesOnly={showFavoritesOnly}
            onFavoritesToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
            categories={uniqueCategories}
          />

          <div className="notes-header-row">
            <h2>
              {selectedCategory === 'All' ? 'Tüm Notlar' : selectedCategory}
              {showFavoritesOnly && ' (Favoriler)'}
              <span className="notes-count">({filteredNotes.length})</span>
            </h2>
          </div>

          {loading ? (
            <div className="loading-spinner-container">
              <div className="spinner"></div>
              <p>Notlar yükleniyor...</p>
            </div>
          ) : filteredNotes.length > 0 ? (
            <ul className="notes-grid">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note._id}
                  note={note}
                  onDelete={handleDeleteNote}
                  onEdit={handleEditNote}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </ul>
          ) : (
            <div className="empty-state">
              <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <line x1="8" y1="14" x2="8" y2="14.01" />
                <line x1="12" y1="14" x2="12" y2="14.01" />
                <line x1="16" y1="14" x2="16" y2="14.01" />
                <line x1="8" y1="18" x2="8" y2="18.01" />
                <line x1="12" y1="18" x2="12" y2="18.01" />
                <line x1="16" y1="18" x2="16" y2="18.01" />
              </svg>
              <h3>Eşleşen not bulunamadı</h3>
              <p>Arama kelimesini değiştirmeyi veya filtreleri temizlemeyi deneyin.</p>
              {(searchQuery || selectedCategory !== 'All' || showFavoritesOnly) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setShowFavoritesOnly(false);
                  }}
                  className="reset-filters-btn"
                >
                  Filtreleri Sıfırla
                </button>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <NoteAppContent />
    </ToastProvider>
  );
}

export default App;
