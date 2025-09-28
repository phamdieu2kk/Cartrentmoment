import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext.jsx';
import { MotionConfig } from 'framer-motion'; // ✅ import chuẩn

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Router phải bao quanh AppProvider */}
    <BrowserRouter>
      <AppProvider>
        {/* Tất cả animation chỉ chạy 1 lần */}
        <MotionConfig viewport={{ once: true }}>
          <App />
        </MotionConfig>
      </AppProvider>
    </BrowserRouter>
  </React.StrictMode>
);
