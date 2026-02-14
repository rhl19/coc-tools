import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './styles/animations.css';
import './styles/clashTheme.css';

// Remove pre-loader when React mounts
const preLoader = document.getElementById('preLoader');
if (preLoader) {
  preLoader.style.transition = 'opacity 0.5s ease';
  preLoader.style.opacity = '0';
  setTimeout(() => preLoader.remove(), 500);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
