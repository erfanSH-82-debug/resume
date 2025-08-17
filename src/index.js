import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeProvier } from './Context/ThemeContext';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick.css";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvier>
      <App />
    </ThemeProvier>
  </React.StrictMode>
);