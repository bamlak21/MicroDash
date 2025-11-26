# MicroDash Client

The frontend application for MicroDash, a customizable dashboard platform built with React, TypeScript, and Vite.

## Features

- Create and manage multiple dashboards
- Add various widgets: Todo lists, Notes, Links, Analytics
- Drag and resize widgets
- Dark/Light theme support
- Responsive design
- Real-time collaboration (public dashboards)

## Tech Stack

- React 18
- TypeScript
- Vite
- Styled Components
- React Router
- Lucide Icons
- Axios

## Setup

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Create environment file `.env`:
   ```
   VITE_BASE_URL=http://localhost:4040/api
   ```

3. Start development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
pnpm build
```

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Project Structure

```
src/
├── api/          # API calls
├── components/   # Reusable components
│   ├── layout/   # Layout components (Navbar, Sidebar)
│   ├── modal/    # Modal components
│   └── widgets/  # Widget components
├── dashboard/    # Dashboard page
├── hooks/        # Custom hooks
├── pages/        # Page components
├── styles/       # Global styles and themes
└── types/        # TypeScript types
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
