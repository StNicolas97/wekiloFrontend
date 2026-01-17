# MyKilos Frontend

Vue 3 frontend application for the MyKilos luggage sharing platform.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Features

- **Authentication**: Login and registration pages
- **Create Offers**: Protected page to create luggage offers
- **Search Offers**: Public page to search for available luggage space
- **Responsive Design**: Clean UI built with TailwindCSS

## Project Structure

- `src/api/` - API client functions (Axios)
- `src/stores/` - Pinia stores (auth state)
- `src/views/` - Page components
- `src/router/` - Vue Router configuration
- `src/App.vue` - Root component

## Authentication Flow

1. User registers/logs in
2. Tokens stored in localStorage
3. Axios interceptor adds token to requests
4. On 401, automatically refreshes token
5. On refresh failure, redirects to login

## Environment

The frontend proxies API requests to `http://localhost:3000` via Vite proxy configuration.
