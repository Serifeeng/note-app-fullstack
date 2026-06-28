import React from 'react';

const NoteCard = ({ note, onDelete, onEdit, onToggleFavorite }) => {
  const { _id, title, content, category, isFavorite, updatedAt } = note;

  // Format the date/time beautifully
  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {
      return '';
    }
  };

  // Get a category class for styling
  const getCategoryClass = (cat) => {
    if (!cat) return 'cat-general';
    const lower = cat.toLowerCase();
    if (lower === 'kişisel' || lower === 'personal') return 'cat-personal';
    if (lower === 'iş' || lower === 'work') return 'cat-work';
    if (lower === 'fikir' || lower === 'ideas' || lower === 'idea') return 'cat-ideas';
    if (lower === 'yapılacaklar' || lower === 'todo' || lower === 'tasks') return 'cat-tasks';
    return 'cat-other';
  };

  return (
    <li className={`note-card retro-window ${isFavorite ? 'favorite' : ''}`} id={`note-${_id}`}>
      {/* Retro Titlebar */}
      <div className="window-titlebar">
        <div className="window-title-content">
          <span className="window-icon">📂</span>
          <span>not_{_id.substring(0, 5)}.txt</span>
        </div>
        <div className="window-controls">
          <button 
            onClick={() => onToggleFavorite(note)} 
            className="win-btn fav-btn" 
            title={isFavorite ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
            id={`fav-btn-${_id}`}
            style={{ color: isFavorite ? '#f59e0b' : 'inherit' }}
          >
            ★
          </button>
          <button 
            onClick={() => onDelete(_id)} 
            className="win-btn close" 
            title="Kapat / Sil"
            id={`close-btn-${_id}`}
          >
            ×
          </button>
        </div>
      </div>

      <div className="note-card-body window-body">
        <div style={{ marginBottom: '8px' }}>
          <span className={`category-badge ${getCategoryClass(category)}`}>
            {category || 'Genel'}
          </span>
        </div>
        <h3 className="note-title">{title}</h3>
        <p className="note-content">{content}</p>
      </div>

      <div className="note-card-footer">
        <span className="note-date">{formatDate(updatedAt)}</span>
        <div className="note-actions">
          <button 
            onClick={() => onEdit(note)} 
            className="edit-btn" 
            aria-label="Düzenle"
            id={`edit-btn-${_id}`}
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            <span>Düzenle</span>
          </button>
          <button 
            onClick={() => onDelete(_id)} 
            className="delete-btn" 
            aria-label="Sil"
            id={`delete-btn-${_id}`}
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            <span>Sil</span>
          </button>
        </div>
      </div>
    </li>
  );
};

export default NoteCard;
