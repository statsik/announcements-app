import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from '../../pages/HomePage/HomePage.tsx';
import { EditPage } from '../../pages/EditPage/EditPage.tsx';
import React from 'react';

export default function RouteApp() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900 font-sans">
        <div className="max-w-4xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            
            <Route path="/edit/:id" element={<EditPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}