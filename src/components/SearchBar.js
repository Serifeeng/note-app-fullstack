import React from 'react';

const SearchBar = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  showFavoritesOnly,
  onFavoritesToggle,
  categories = [],
}) => {
  // Combine default categories with any custom ones loaded from notes
  const presetCategories = ['Kişisel', 'İş', 'Fikirler', 'Yapılacaklar'];
  const allCategories = ['All', ...new Set([...presetCategories, ...categories])];

  return (
    <div className="retro-window search-bar-container">
      {/* Retro Window Titlebar */}
      <div className="window-titlebar">
        <div className="window-title-content">
          <span className="window-icon">🔍</span>
          <span>arama_ve_filtreleme.exe</span>
        </div>
        <div className="window-controls">
          <div className="win-btn" title="Yardım">?</div>
        </div>
      </div>

      <div className="window-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="search-row">
          <div className="search-input-wrapper">
            <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="search-input"
              type="text"
              placeholder="Notlarda ara (başlık veya içerik)..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')} 
                className="clear-search-btn"
                aria-label="Aramayı Temizle"
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>

          <button
            id="toggle-favorites-filter"
            onClick={onFavoritesToggle}
            className={`filter-fav-btn ${showFavoritesOnly ? 'active' : ''}`}
          >
            <span style={{ fontSize: '1.2rem', lineHeight: '1' }}>★</span>
            <span>Favoriler</span>
          </button>
        </div>

        <div className="category-filter-row">
          <span className="filter-label">Kategoriler:</span>
          <div className="category-pills">
            {allCategories.map((cat) => (
              <button
                key={cat}
                id={`cat-pill-${cat === 'All' ? 'all' : cat.toLowerCase()}`}
                onClick={() => onCategoryChange(cat)}
                className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat === 'All' ? 'Tümü' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
