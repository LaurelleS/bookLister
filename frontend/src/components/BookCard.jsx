import React from 'react';
import { Book, Calendar, User } from 'lucide-react';

export default function BookCard({ book }) {
  const statusColors = {
    'Not Started': 'bg-gray-500',
    'Reading': 'bg-blue-500',
    'Done': 'bg-green-500',
    'Did Not Finish': 'bg-orange-500',
  };

  const mediaTypeLabels = {
    'P': '📖 Physical',
    'E': '📱 E-Book',
    'A': '🎧 Audiobook',
  };

  return (
    <div className="book-card overflow-hidden h-full flex flex-col">
      {/* Cover Area */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 h-48 flex items-center justify-center relative overflow-hidden">
        {book.cover_photo ? (
          <img
            src={book.cover_photo}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-6xl">📚</div>
        )}
        {/* Status Badge */}
        <div className={`absolute top-3 right-3 ${statusColors[book.status] || 'bg-gray-500'} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
          {book.status}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col space-y-3">
        {/* Title */}
        <div>
          <h3 className="text-lg font-bold text-white truncate">{book.title}</h3>
          <div className="flex items-center gap-1 text-sm text-gray-400 mt-1">
            <User size={14} />
            <span className="truncate">{book.author}</span>
          </div>
        </div>

        {/* Genre & Media Type */}
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="bg-purple-500 bg-opacity-30 text-purple-300 px-2 py-1 rounded">
            {book.genre}
          </span>
          <span className="text-gray-400">{mediaTypeLabels[book.media_type]}</span>
        </div>

        {/* Rating */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-lg ${i < book.rating ? 'text-yellow-400' : 'text-gray-500'}`}
            >
              ★
            </span>
          ))}
        </div>

        {/* Dates */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mt-auto">
          <Calendar size={14} />
          <span>
            {new Date(book.date_started).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            })}
            {book.date_ended &&
              ` - ${new Date(book.date_ended).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}`}
          </span>
        </div>

        {/* Notes Preview */}
        {book.notes && (
          <p className="text-sm text-gray-300 line-clamp-2 italic">"{book.notes}"</p>
        )}
      </div>
    </div>
  );
}
