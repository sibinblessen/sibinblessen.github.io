import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App, { getInitialTheme } from './App';
import { getInitialLanguage } from './i18n';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The production build ships HTML prerendered in English and dark mode (see
// scripts/prerender.js). Reuse it when it matches the visitor's saved settings,
// otherwise render from scratch.
const matchesPrerenderedHtml =
  container.hasChildNodes() && getInitialLanguage() === 'en' && getInitialTheme() === 'dark';

if (matchesPrerenderedHtml) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
