import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App'; // App contains the routes and layout
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <App /> // Directly render the App component
);

reportWebVitals();
