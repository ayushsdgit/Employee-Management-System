# Copilot Instructions for AI Agents

## Project Overview
This is a React + Vite project using Tailwind CSS for styling and ESLint for linting. The codebase is minimal, focused on rapid prototyping and HMR (Hot Module Replacement) via Vite. All source code is in `src/`, with components in `src/component/`.

## Architecture & Structure
- **Entry Point:** `src/main.jsx` renders `App` into `#root` in `index.html`.
- **Main App:** `src/App.jsx` imports global styles and renders the `Navbar` component.
- **Components:** Place new UI components in `src/component/`. Example: `Navbar.jsx` uses Tailwind classes for layout and styling.
- **Assets:** Static assets (SVGs, images) are in `src/assets/` and `public/`.
- **Styling:** Tailwind CSS is imported in `src/index.css` and used via class names in JSX.

## Developer Workflows
- **Start Dev Server:** `npm run dev` (or `yarn dev`) launches Vite with HMR.
- **Build for Production:** `npm run build` outputs to `dist/`.
- **Preview Build:** `npm run preview` serves the production build locally.
- **Linting:** `npm run lint` runs ESLint with custom config (`eslint.config.js`).

## Conventions & Patterns
- **Component Naming:** Use PascalCase for React components. Place each in its own file under `src/component/`.
- **Imports:** Use relative imports for local files. Example: `import Navbar from './component/Navbar'`.
- **Tailwind Usage:** Apply Tailwind classes directly in JSX. Example: `<div className='bg-gray-800'>`.
- **ESLint Rules:** Unused variables starting with uppercase or underscore are ignored (`varsIgnorePattern: '^[A-Z_]'`).
- **React StrictMode:** Enabled in `main.jsx` for highlighting potential problems.
- **No TypeScript:** This template is JS-only. For TS, see Vite's official TS template.

## Integration Points
- **Vite Plugins:** Uses `@vitejs/plugin-react` and `@tailwindcss/vite` for React and Tailwind integration.
- **ESLint Plugins:** Includes `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` for best practices and HMR compatibility.

## Key Files & Directories
- `src/main.jsx` – App entry point
- `src/App.jsx` – Main app component
- `src/component/` – All React components
- `src/index.css` – Tailwind CSS import
- `vite.config.js` – Vite and plugin configuration
- `eslint.config.js` – ESLint configuration
- `package.json` – Scripts and dependencies

## Example Patterns
- **Component Example:**
  ```jsx
  // src/component/Navbar.jsx
  const Navbar = () => (
    <div className='bg-gray-800'>...</div>
  );
  ```
- **App Usage:**
  ```jsx
  // src/App.jsx
  import Navbar from './component/Navbar';
  function App() { return <Navbar />; }
  ```

## Notes
- No backend/API integration is present in this template.
- For new features, follow the existing file and folder structure.
- Use Tailwind for all styling; avoid custom CSS unless necessary.

---

**Feedback Requested:**
If any section is unclear or missing important project-specific details, please specify so it can be improved for future AI agent productivity.
