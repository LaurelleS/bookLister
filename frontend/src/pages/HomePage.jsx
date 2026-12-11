import React from 'react';
import { ChevronRight, Zap } from 'lucide-react';
import BookCard from '../components/BookCard';

export default function HomePage({ books = [], onNavigate }) {
  const bookArray = Array.isArray(books) ? books : [];
  const recentBooks = bookArray.slice(0, 5);

  const stats = [
    { label: 'Total Books', value: bookArray.length },
    { label: 'Reading', value: bookArray.filter(b => b.status === 'Reading').length },
    { label: 'Completed', value: bookArray.filter(b => b.status === 'Done').length },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Welcome to Reader's Hub
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Track your reading journey, rate your favorite books, and discover what you love to read.
        </p>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg p-6 border border-slate-600 hover:border-purple-500 transition-all"
          >
            <div className="text-3xl font-bold text-purple-400">{stat.value}</div>
            <div className="text-gray-400 mt-2">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Recently Added Books */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="section-title">Recently Added</h3>
          <button
            onClick={() => onNavigate('books')}
            className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-all"
          >
            View All <ChevronRight size={20} />
          </button>
        </div>

        {recentBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Zap className="mx-auto mb-4 text-purple-400" size={48} />
            <p className="text-gray-400 mb-4">No books yet. Start by adding your first book!</p>
            <button
              onClick={() => onNavigate('add')}
              className="btn-primary"
            >
              Add Your First Book
            </button>
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold mb-4">Want to add more books?</h3>
        <p className="text-indigo-100 mb-6">Build your collection and track your reading progress</p>
        <button
          onClick={() => onNavigate('add')}
          className="bg-white text-purple-600 hover:bg-gray-100 font-semibold py-2 px-8 rounded-lg transition-all"
        >
          Start Adding Books
        </button>
      </section>
    </div>
  );
}
