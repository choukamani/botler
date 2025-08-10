import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSectorsOpen, setIsSectorsOpen] = useState(false);
  const { t } = useTranslation();

  const sectors = [
    { name: t('home.sectors.tourisme.name'), path: '/tourisme' },
    { name: t('home.sectors.viticulture.name'), path: '/viticulture' },
    { name: t('home.sectors.restaurants.name'), path: '/restaurants' },
    { name: t('home.sectors.boulangerie.name'), path: '/boulangerie' },
    { name: t('home.sectors.immobilier.name'), path: '/immobilier' },
    { name: t('home.sectors.hebergements.name'), path: '/hebergements' }
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-max">
        <div className="flex items-center justify-between h-20 md:h-24 relative" style={{zIndex: 100, minHeight: 72}}>
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 relative" style={{zIndex: 101}}>
            <img 
              src="/BG.png" 
              alt="Botler Logo" 
              className="w-20 h-20 object-contain"
              style={{ minWidth: 72, minHeight: 72 }}
            />
            <span className="text-2xl font-bold text-blue-800 font-medium transition-colors" style={{zIndex: 104}}>Botler™</span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
              {t('nav.home')}
            </Link>
            
            {/* Dropdown Secteurs */}
            <div className="relative">
              <button
                onClick={() => setIsSectorsOpen(!isSectorsOpen)}
                className="flex items-center space-x-1 text-blue-800 font-medium transition-colors"
              >
                <span>{t('nav.sectors')}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isSectorsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isSectorsOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                  {sectors.map((sector) => (
                    <Link
                      key={sector.path}
                      to={sector.path}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-800 transition-colors"
                      onClick={() => setIsSectorsOpen(false)}
                    >
                      {sector.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/solutions" className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
              {t('nav.solutions')}
            </Link>
            <Link to="/demo" className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
              {t('nav.demo')}
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-800 font-medium transition-colors">
              {t('nav.contact')}
            </Link>
            
            {/* Sélecteur de langue temporairement masqué */}
            {/* <LanguageSelector /> */}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-blue-800 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </Link>
              
              {/* Mobile Sectors */}
              <div>
                <button
                  onClick={() => setIsSectorsOpen(!isSectorsOpen)}
                  className="flex items-center justify-between w-full text-gray-700 hover:text-blue-800 font-medium"
                >
                  <span>{t('nav.sectors')}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isSectorsOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isSectorsOpen && (
                  <div className="mt-2 ml-4 space-y-2">
                    {sectors.map((sector) => (
                      <Link
                        key={sector.path}
                        to={sector.path}
                        className="block text-gray-600 hover:text-blue-800"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsSectorsOpen(false);
                        }}
                      >
                        {sector.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/solutions"
                className="text-gray-700 hover:text-blue-800 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.solutions')}
              </Link>
              
              <Link
                to="/demo"
                className="text-gray-700 hover:text-blue-800 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.demo')}
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-blue-800 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.contact')}
              </Link>
              
              <div className="pt-4 mt-2 border-t">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{t('nav.language')}:</span>
                  <div className="flex space-x-2">
                    {/* Sélecteur de langue temporairement masqué */}
                    {/* <LanguageSelector /> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

