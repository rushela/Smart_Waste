// Import global styles
import './index.css';
// Although React import is not strictly required with the new JSX transform,
// bringing it in can improve tooling support and make linting happy.
import React from 'react';
import { createRoot } from 'react-dom/client';
// Use the app router as the top‑level component; it encapsulates App and routing.
import { AppRouter } from './AppRouter';

// Mount the application to the DOM using React 18's createRoot API. If the
// container element exists, initialise a root and render the application router.
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<AppRouter />);
}