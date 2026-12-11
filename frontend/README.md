# Reader's Hub - React Frontend

A modern, beautiful React frontend for the Reader's Hub book tracking application.

## Features

✨ **Beautiful UI** - Modern dark theme with gradient backgrounds and smooth animations
📚 **Book Management** - Add, view, edit, and delete books from your collection
🔍 **Smart Filtering** - Search books by title/author and filter by status and genre
⭐ **Rating System** - Rate books from 1-5 stars
📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
🎨 **Tailwind CSS** - Built with utility-first CSS framework
⚡ **Vite** - Lightning-fast build tool and dev server
🎯 **React 18** - Latest React features and patterns

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Python Django backend running on `http://localhost:8000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx              # Main app component
│   ├── index.css            # Tailwind styles
│   ├── main.jsx             # React entry point
│   ├── pages/
│   │   ├── HomePage.jsx     # Home page with recent books
│   │   ├── BooksListPage.jsx # All books with filtering
│   │   └── AddBookPage.jsx   # Add/edit book form
│   └── components/
│       └── BookCard.jsx     # Reusable book card component
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── index.html               # HTML entry point
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Fetch API** - HTTP requests

## API Integration

The app connects to Django REST endpoints:

- `GET /api/books/` - Get all books
- `POST /api/books/` - Create a new book
- `PUT /api/books/{id}/` - Update a book
- `DELETE /api/books/{id}/` - Delete a book

Ensure your Django backend has CORS enabled for `http://localhost:5173`.

## Styling

The app uses Tailwind CSS with custom components and a dark theme. Key design elements:

- Gradient backgrounds (slate to indigo)
- Purple/indigo accent colors
- Smooth transitions and hover effects
- Responsive grid layouts
- Star rating system

## Development Tips

- Hot reload enabled - changes appear instantly
- CSS utilities available via Tailwind classes
- Use `.btn-primary`, `.btn-secondary`, `.btn-danger` for buttons
- Use `.input-field` for form inputs
- Use `.book-card` for book display cards

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Part of the Reader's Hub project
