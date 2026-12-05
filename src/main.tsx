import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// Inter from the site's font link (index.html), system fonts as fallback.
import './index.css';
import App from './App';

const rootEl = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// Боевая сборка пререндерена (SEO) — оживляем готовый HTML;
// предпросмотр и dev-режим рендерятся с нуля как раньше
if (rootEl.hasChildNodes()) hydrateRoot(rootEl, app);
else createRoot(rootEl).render(app);
