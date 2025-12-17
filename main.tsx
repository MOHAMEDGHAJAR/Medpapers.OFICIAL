import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  const fallback = document.createElement('div');
  fallback.style.padding = '12px';
  fallback.style.border = '1px solid #fca5a5';
  fallback.style.background = '#fee2e2';
  fallback.style.color = '#7f1d1d';
  fallback.style.fontFamily = 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';
  fallback.textContent = 'Erro: elemento raiz #root não encontrado.';
  document.body.appendChild(fallback);
} else {
  try {
    createRoot(rootElement).render(<App />);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Falha ao montar a aplicação:', error);
    const boot = document.getElementById('boot-check');
    if (boot) {
      boot.textContent = `Erro ao renderizar: ${error instanceof Error ? error.message : String(error)}`;
      boot.setAttribute('data-error', '1');
    }
  }
}
