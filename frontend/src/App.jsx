import { Route, Routes, Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import ReviewFormPage from './pages/ReviewFormPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-6 flex items-center justify-between glass rounded-2xl px-6 py-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-blue-700 dark:text-blue-300">UPTTI Mess Review System</h1>
          <p className="text-sm opacity-80">Rate your dining experience instantly</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/" className="px-3 py-2 rounded-lg bg-blue-600 text-white">Review Form</Link>
          <Link to="/admin" className="px-3 py-2 rounded-lg border border-blue-500 text-blue-700 dark:text-blue-300">Admin</Link>
          <button onClick={() => setDark((d) => !d)} className="p-2 rounded-full border border-blue-300">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<ReviewFormPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </div>
  );
}
