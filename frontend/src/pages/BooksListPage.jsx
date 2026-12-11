import React, { useState } from 'react';
import { Search, Trash2, Edit } from 'lucide-react';
import BookCard from '../components/BookCard';

export default function BooksListPage({ books, onDelete, onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterGenre, setFilterGenre] = useState('all');

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || book.status === filterStatus;
    const matchesGenre = filterGenre === 'all' || book.genre === filterGenre;
    return matchesSearch && matchesStatus && matchesGenre;
  });

  const genres = [...new Set(books.map((b) => b.genre))].sort();

  const handleDeleteBook = (bookId) => {
    if (confirm('Are you sure you want to delete this book?')) {
      onDelete(bookId);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="section-title text-4xl mb-2">All Books</h2>
        <p className="text-gray-400">You have {books.length} books in your collection</p>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search by title or author..."
            className="input-field pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field"
            >
              <option value="all">All Statuses</option>
              <option value="Not Started">Not Started</option>
              <option value="Reading">Reading</option>
              <option value="Done">Done</option>
              <option value="Did Not Finish">Did Not Finish</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
            <select
              value={filterGenre}
              onChange={(e) => setFilterGenre(e.target.value)}
              className="input-field"
            >
              <option value="all">All Genres</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Books Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <div key={book.id} className="relative">
              <BookCard book={book} />
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleDeleteBook(book.id)}
                  className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-all"
                  title="Delete book"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-gray-400 mb-4">No books found matching your filters.</p>
          <button
            onClick={() => onNavigate('add')}
            className="btn-primary"
          >
            Add a Book
          </button>
        </div>
      )}
    </div>
  );
}
