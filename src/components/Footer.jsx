import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, Youtube, Instagram, Facebook } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const Footer = () => {
  const { t } = useTranslation();
  
  const sectors = [
    { name: t('home.sectors.tourisme.name'), path: '/tourisme' },
    { name: t('home.sectors.viticulture.name'), path: '/viticulture' },
    { name: t('home.sectors.restaurants.name'), path: '/restaurants' },
    { name: t('home.sectors.boulangerie.name'), path: '/boulangerie' },
    { name: t('home.sectors.immobilier.name'), path: '/immobilier' },
    { name: t('home.sectors.hebergements.name'), path: '/hebergements' }
  ];

  const quickLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.demo'), path: '/demo' },
    { name: t('nav.contact'), path: '/contact' },
    { name: t('footer.legal.terms'), path: '/mentions-legales' },
    { name: t('footer.legal.privacy'), path: '/politique-confidentialite' }
  ];

return (
    <footer className="bg-[#030259] text-white mt-20 pt-16">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 overflow-hidden rounded-full bg-white">
                <img 
                  src="/BG.png" 
                  alt="Botler Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-2xl font-bold text-white">Botler™</span>
            </div>
            <p className="text-white text-base leading-relaxed font-semibold">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.linkedin.com/company/botler-le-chatbot-pour-tous/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#030259]" />
              </a>
              <a 
                href="https://www.youtube.com/channel/UCXGBmM4ea5JYCFvbUJMk6Fw"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Youtube className="w-4 h-4 text-[#030259]" />
              </a>
              <a
                href="https://www.instagram.com/lebotler?igsh=MTRtdXN4NnNyMm5lOQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#030259]" />
              </a>
              <a
                href="https://www.facebook.com/share/1AMvhK8X8L/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#030259]" />
              </a>
            </div>
          </div>

          {/* Nos Secteurs */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">{t('nav.sectors')}</h3>
            <ul className="space-y-2">
              {sectors.map((sector) => (
                <li key={sector.path}>
                  <Link
                    to={sector.path}
                    className="text-white font-semibold transition-colors text-base"
                  >
                    {sector.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white hover:text-white font-medium transition-colors text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">{t('nav.contact')}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-white flex-shrink-0" />
                <span className="text-base text-white font-medium">{t('footer.contact.phone')}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-white flex-shrink-0" />
                <span className="text-base text-white font-medium">{t('footer.contact.email')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white text-sm">
            {t('footer.copyright')}
          </p>
          <p className="text-white text-sm mt-4 md:mt-0">
            {t('footer.tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

