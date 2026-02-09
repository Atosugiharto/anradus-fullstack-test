# Frontend - Task Management UI

React + Vite frontend application for Task Management with Axios for API integration.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Frontend will run on `http://localhost:3000`

Make sure backend is running on `http://localhost:3001`

## Available Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Features

✨ **Task Management**
- Create new tasks
- Edit existing tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Set priority levels (Low, Medium, High)
- Add descriptions

✨ **UI/UX**
- Responsive design
- Real-time updates
- Color-coded priorities
- Timestamps
- Loading states
- Error handling
- Empty state message

## Project Structure

```
src/
├── App.jsx                   # Main component with state management
├── App.css                   # Main styles
├── index.css                 # Global styles
├── main.jsx                  # Entry point
├── components/
│   └── TaskItem.jsx         # Task item component
└── services/
    └── taskService.js       # API communication layer

vite.config.js               # Vite configuration
index.html                   # HTML template
```

## API Integration

Frontend communicates with backend via REST API:

Base URL: `http://localhost:3001/api`

See [SETUP.md](../SETUP.md#-api-endpoints) for complete API documentation

## Environment

- Node.js 18+
- React 18
- Vite 5
- Axios 1.6

## Technologies

- **React** - UI library
- **Vite** - Build tool & dev server
- **Axios** - HTTP client
- **CSS3** - Styling with gradients & animations

## Styling

Uses CSS variables and modern CSS features:
- CSS Grid & Flexbox
- Gradient backgrounds
- Smooth transitions
- Responsive design with media queries

---

More details: See [SETUP.md](../SETUP.md) in root folder
