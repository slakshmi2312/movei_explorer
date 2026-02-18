# Movie Explorer - Netflix Style Landing Page

A beautiful Netflix-inspired movie landing page that fetches data from The Movie Database (TMDB) API.

## Features

- 🎬 Netflix-style UI with dark theme
- 🎭 Hero section with featured movie
- 📺 Multiple movie rows (Trending, Top Rated, Popular, etc.)
- 🖱️ Smooth hover effects and transitions
- 📱 Responsive design
- ⚡ Fast and modern React + Vite setup

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## API Configuration

The TMDB API key is configured in `src/config/api.js`. The app uses the following endpoints:
- Trending movies
- Top rated movies
- Popular movies
- Now playing movies
- Upcoming movies
- Movies by genre (Action, Comedy)

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Axios
- TMDB API

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Navigation bar
│   ├── Hero.jsx        # Hero section with featured movie
│   └── MovieRow.jsx    # Horizontal scrolling movie row
├── services/
│   └── tmdb.js         # TMDB API integration
├── config/
│   └── api.js          # API configuration
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```
