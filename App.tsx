import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './pages/About';
import Marketplace from './pages/Marketplace';
import Analysis from './pages/Analysis';

const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-400 py-8 mt-auto">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <p className="font-semibold text-white mb-2">Автори проєкту:</p>
      <p className="mb-4">Команда "Код Нації" (Ваше ПІБ тут)</p>
      <div className="text-sm">
        &copy; {new Date().getFullYear()} МозкоМаркет. Всі права захищені знаннями.
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/analysis" element={<Analysis />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;