const API_BASE_URL = 'http://localhost:5000/api/notes';

/**
 * Service layer for backend API operations on notes.
 */
export const noteService = {
  /**
   * Fetches all notes, optionally filtered by search query, category, or favorite status.
   * @param {Object} filters
   * @param {string} filters.search
   * @param {string} filters.category
   * @param {boolean} filters.favorite
   */
  async getAllNotes(filters = {}) {
    const params = new URLSearchParams();
    if (filters.search) {
      params.append('search', filters.search);
    }
    if (filters.category && filters.category !== 'All') {
      params.append('category', filters.category);
    }
    if (filters.favorite) {
      params.append('favorite', 'true');
    }

    const queryString = params.toString() ? `?${params.toString()}` : '';
    const response = await fetch(`${API_BASE_URL}${queryString}`);
    if (!response.ok) {
      throw new Error('Notlar yüklenirken bir hata oluştu.');
    }
    return response.json();
  },

  /**
   * Creates a new note.
   * @param {Object} noteData
   * @param {string} noteData.title
   * @param {string} noteData.content
   * @param {string} noteData.category
   * @param {boolean} noteData.isFavorite
   */
  async createNote(noteData) {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noteData),
    });
    if (!response.ok) {
      throw new Error('Not eklenirken bir hata oluştu.');
    }
    return response.json();
  },

  /**
   * Updates an existing note.
   * @param {string} id
   * @param {Object} noteData
   */
  async updateNote(id, noteData) {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noteData),
    });
    if (!response.ok) {
      throw new Error('Not güncellenirken bir hata oluştu.');
    }
    return response.json();
  },

  /**
   * Deletes a note.
   * @param {string} id
   */
  async deleteNote(id) {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Not silinirken bir hata oluştu.');
    }
    return response.json();
  },
};
