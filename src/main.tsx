import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root')!;
const app = <React.StrictMode><App /></React.StrictMode>;
// El HTML viene prerenderizado con la portada. Las páginas de servicio (#/soluciones/...)
// se dibujan de cero porque su contenido es distinto al prerenderizado.
if (root.hasChildNodes() && !window.location.hash.startsWith('#/')) ReactDOM.hydrateRoot(root, app);
else { root.textContent = ''; ReactDOM.createRoot(root).render(app); }
