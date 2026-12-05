import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { initPi } from './pi/pi-config';

// Initialize Pi SDK
initPi();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);