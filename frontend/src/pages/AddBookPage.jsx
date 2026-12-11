import React, { useState } from 'react';
import { Save, X } from 'lucide-react';
import { API_URL } from '../config';

export default function AddBookPage({ onAdd, onNavigate }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: 'Fantasy',
    status: 'Not Started',
    media_type: 'P',
    date_started: new Date().toISOString().split('T')[0],
    date_ended: '',
    rating: 1,
    notes: '',
  });

  const genres = [
    'Fantasy',
    'Science Fiction',
    'Dystopian',
    'Adventure',
    'Romance',
    'Mystery',
    'Horror',
    'Thriller',
    'LGBTQ',
    'Historical Fiction',
    'Young Adult',
    "Children's Fiction",
    'Autobiography',
    'Biography',
    'Self-Help',
    'History',
    'Hobbies and Crafts',
    'True Crime',
  ];

  const statuses = ['Not Started', 'Reading', 'Did Not Finish', 'Done'];
  const mediaTypes = [
    { value: 'P', label: 'Physical Book' },
    { value: 'E', label: 'E-Book' },
    { value: 'A', label: 'Audiobook' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/books/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newBook = await response.json();
        onAdd(newBook);
      }
    } catch (error) {
      console.error('Error adding book:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="section-title text-4xl mb-2">Add a New Book</h2>
        <p className="text-gray-400">Share a book you're reading or have read</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-slate-800 rounded-lg p-8 border border-slate-700 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
            <input
              type="text"
              name="title"
              required
              className="input-field"
              placeholder="Enter book title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Author *</label>
            <input
              type="text"
              name="author"
              required
              className="input-field"
              placeholder="Enter author name"
              value={formData.author}
              onChange={handleChange}
            />
          </div>

          {/* Genre */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
            <select
              name="genre"
              className="input-field"
              value={formData.genre}
              onChange={handleChange}
            >
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
            <select
              name="status"
              className="input-field"
              value={formData.status}
              onChange={handleChange}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Media Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Media Type</label>
            <select
              name="media_type"
              className="input-field"
              value={formData.media_type}
              onChange={handleChange}
            >
              {mediaTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Date Started</label>
              <input
                type="date"
                name="date_started"
                className="input-field"
                value={formData.date_started}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Date Ended</label>
              <input
                type="date"
                name="date_ended"
                className="input-field"
                value={formData.date_ended}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-4">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
                  className={`text-3xl transition-all ${
                    star <= formData.rating ? 'text-yellow-400' : 'text-gray-500'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Notes</label>
            <textarea
              name="notes"
              className="input-field resize-none"
              placeholder="Add your thoughts, quotes, or notes about this book..."
              rows="4"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 flex items-center justify-center gap-2 btn-primary"
          >
            <Save size={20} />
            Add Book
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex-1 flex items-center justify-center gap-2 btn-secondary"
          >
            <X size={20} />
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
