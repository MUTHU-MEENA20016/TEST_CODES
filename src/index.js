import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import LazyLoading from './test/LazyLoading';
import ThemeManagement from './test/ThemeManagement';
import Home from './test/Home';
import Contact from './test/Contact';
import About from './test/About';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <LazyLoading/>
    <Home/>
    <Contact/>
    <About/>
    <ThemeManagement/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
