import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';

// Components
import ErrorBoundary from './components/ErrorBoundary';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Tourisme from './pages/Tourisme';
import Viticulture from './pages/Viticulture';
import Restaurants from './pages/Restaurants';
import Boulangerie from './pages/Boulangerie';
import Immobilier from './pages/Immobilier';
import Hebergements from './pages/Hebergements';
import Demo from './pages/Demo';
import Contact from './pages/Contact';
import Solutions from './pages/Solutions';

// Styles
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <ErrorBoundary>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/tourisme" element={<Tourisme />} />
                <Route path="/viticulture" element={<Viticulture />} />
                <Route path="/restaurants" element={<Restaurants />} />
                <Route path="/boulangerie" element={<Boulangerie />} />
                <Route path="/immobilier" element={<Immobilier />} />
                <Route path="/hebergements" element={<Hebergements />} />
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/demo" element={<Demo />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </ErrorBoundary>
      </Router>
    </LanguageProvider>
  );
}

export default App;

