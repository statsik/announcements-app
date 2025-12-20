import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from '../../pages/HomePage/HomePage.tsx';
import { EditPage } from '../../pages/EditPage/EditPage.tsx';

export default function RouteApp() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900 font-sans">
        <div className="max-w-4xl mx-auto p-6">
          <Routes>
            <Route path="/announcements" element={<HomePage />} />
            <Route path="/announcements/:id" element={<EditPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}