import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/dm-sans/wght-italic.css';
import '@fontsource-variable/caveat/wght.css';
import './styles/index.css';

import App from './App';

const container = document.getElementById('root');

if (!container) {
  throw new Error('No se encontró el elemento #root para montar la invitación.');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
