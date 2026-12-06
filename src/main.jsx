import React, { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { initAnalytics } from './analytics.js';
import './styles.css';
import { ProductDetail } from './Catalog.jsx';
import { popularProducts } from './products.js';

const CoolingFilm = lazy(() => import('./CoolingFilm.jsx').then((m) => ({ default: m.CoolingFilm })));
const film = new URLSearchParams(location.search).has('film');
const slug = window.location.pathname.split('/').filter(Boolean).pop();
const product = popularProducts.find((p) => p.slug === slug);

initAnalytics();

const rootEl = document.getElementById('root');
if (film) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <Suspense fallback={null}>
        <CoolingFilm />
      </Suspense>
    </React.StrictMode>,
  );
} else if (product) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <ProductDetail product={product} />
    </React.StrictMode>,
  );
} else {
  import('./App.jsx').then(({ App }) => {
    createRoot(rootEl).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
  });
}
