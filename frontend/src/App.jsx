import React, { useState, useEffect } from 'react';
import { Plus, Home } from 'lucide-react';
import HomePage from './pages/HomePage';
import BooksListPage from './pages/BooksListPage';
import AddBookPage from './pages/AddBookPage';
import { API_URL } from './config';
import './index.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/books/`);
      const data = await response.json();
      setBooks(data.results || data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = (newBook) => {
    setBooks([newBook, ...books]);
    setCurrentPage('home');
  };

  const handleDeleteBook = (bookId) => {
    setBooks(books.filter(book => book.id !== bookId));
  };

  const handleUpdateBook = (updatedBook) => {
    setBooks(books.map(book => book.id === updatedBook.id ? updatedBook : book));
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">📚</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Reader's Hub
              </h1>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentPage('home')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  currentPage === 'home'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:bg-slate-700'
                }`}
              >
                <Home size={18} />
                Home
              </button>
              <button
                onClick={() => setCurrentPage('books')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  currentPage === 'books'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-300 hover:bg-slate-700'
                }`}
              >
                All Books
              </button>
              <button
                onClick={() => setCurrentPage('add')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white transition-all"
              >
                <Plus size={18} />
                Add Book
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && (
          <div className="flex justify-center items-center h-screen">
            <div className="animate-spin">
              <div className="w-12 h-12 border-4 border-purple-600 border-t-indigo-600 rounded-full"></div>
            </div>
          </div>
        )}

        {!loading && currentPage === 'home' && (
          <HomePage books={books} onNavigate={setCurrentPage} />
        )}
        {!loading && currentPage === 'books' && (
          <BooksListPage
            books={books}
            onEdit={(book) => console.log('Edit:', book)}
            onDelete={handleDeleteBook}
            onNavigate={setCurrentPage}
          />
        )}
        {!loading && currentPage === 'add' && (
          <AddBookPage
            onAdd={handleAddBook}
            onUpdate={handleUpdateBook}
            onNavigate={setCurrentPage}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 border-t border-slate-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p>📚 Reader's Hub - Your Personal Book Collection</p>
            <p className="text-sm mt-2">Track, rate, and organize your reading journey</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
