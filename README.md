# Movie App

A modern React application for discovering and managing your favorite movies. Built with React, Vite, and Tailwind CSS for a fast and responsive user experience.

## Features

- 🎬 Browse movies with detailed information
- ❤️ Add/remove movies to your favorites list
- 🎨 Clean and responsive UI with Tailwind CSS
- ⚡ Lightning-fast development and build with Vite
- 🔄 Context API for state management
- 📱 Fully responsive design

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **ESLint** - Code linting

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd movie-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server with HMR
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
src/
├── components/
│   ├── MovieCard.jsx      # Individual movie card component
│   └── NavBar.jsx         # Navigation bar component
├── pages/
│   ├── Home.jsx           # Home page with movie browsing
│   └── Favorites.jsx      # Favorites page
├── context/
│   └── MovieContext.jsx   # Global state management
├── services/
│   └── api.js             # API calls for movie data
├── css/
│   ├── App.css
│   ├── Home.css
│   ├── Favorites.css
│   ├── MovieCard.css
│   ├── Navbar.css
│   └── index.css
├── App.jsx                # Main app component
└── main.jsx               # Entry point
```

## Usage

1. Open the app in your browser
2. Browse movies on the Home page
3. Click on a movie card to view details
4. Add movies to your favorites by clicking the heart icon
5. View all your favorite movies on the Favorites page

## Development

The app uses:
- **React Context API** for state management across components
- **React Router** for navigation between pages
- **Tailwind CSS** for styling
- **Vite** for hot module replacement during development

## Building for Production

```bash
npm run build
npm run preview
```

The build output will be in the `dist/` directory.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
