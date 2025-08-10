import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Croissant, Clock, Users, Star } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

// Import required images
import botlerBoulangerie from '/accueil_Boulangerie.png';

const Boulangerie = () => {
  const { t } = useTranslation();
  // Digital Hawk chatbot integration
  useEffect(() => {
    // Loading the Digital Hawk chatbot for Bakery
    const loadChatbot = () => {
      try {
        // Cleaning existing chatbots
        const existingChatbot = document.getElementById('digitalhawk-chatbot-container');
        if (existingChatbot) {
          existingChatbot.remove();
        }

        // Loading CSS
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
        link.onerror = (e) => {
          console.error('Error loading chatbot CSS:', e);
        };
        document.head.appendChild(link);

        // Loading the script
        const script = document.createElement('script');
        script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
        script.onload = () => {
          try {
            if (typeof window.DigitalHawkChatbot === 'function') {
              window.DigitalHawkChatbot_id = 'lNaP0CDlFJ2n4ImElZrC';
              window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';
              
              // Creating container
              let container = document.getElementById('digitalhawk-chatbot-container');
              if (!container) {
                container = document.createElement('div');
                container.id = 'digitalhawk-chatbot-container';
                document.body.appendChild(container);
              }
              
              // Chatbot initialization
              window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
            }
          } catch (error) {
            console.error('Error initializing chatbot:', error);
          }
        };
        script.onerror = (e) => {
          console.error('Error loading chatbot script:', e);
        };
        document.head.appendChild(script);
      } catch (error) {
        console.error('Error loading chatbot:', error);
      }
    };

    // Delay to ensure the page is loaded
    const timer = setTimeout(loadChatbot, 1000);

    return () => {
      clearTimeout(timer);
      // Cleanup when unmounting the component
      const chatbotContainer = document.getElementById('digitalhawk-chatbot-container');
      if (chatbotContainer) {
        chatbotContainer.remove();
      }
    };
  }, []);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold botler-text-navy leading-tight">
                  {t('bakery.hero.title')}
                </h1>
                <p className="text-xl text-gray-700 leading-relaxed">
                  {t('bakery.hero.subtitle')}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('bakery.hero.features.advice')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('bakery.hero.features.available')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('bakery.hero.features.orders')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('bakery.hero.features.allergens')}</span>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  // Open the chatbot if it exists
                  const chatbotButton = document.querySelector('#digitalhawk-chatbot-container button, .chatbot-toggle, [data-chatbot-toggle]');
                  if (chatbotButton) {
                    chatbotButton.click();
                  } else {
                    // Fallback: try to trigger the chatbot opening
                    setTimeout(() => {
                      const fallbackButton = document.querySelector('button[aria-label*="chat"], button[title*="chat"], .chat-button');
                      if (fallbackButton) fallbackButton.click();
                    }, 500);
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
              >
                {t('bakery.hero.cta')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
            
            <div className="relative">
              <img 
                src={botlerBoulangerie}
                alt="Botler™ for bakery" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('bakery.why.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('bakery.why.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <Croissant className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('bakery.why.features.expertise.title')}</h3>
              <p className="text-gray-600">{t('bakery.why.features.expertise.description')}</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <Users className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('bakery.why.features.allergens.title')}</h3>
              <p className="text-gray-600">{t('bakery.why.features.allergens.description')}</p>
            </div>
            
            <div className="text-center p-6 bg-yellow-50 rounded-lg">
              <Clock className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('bakery.why.features.orders.title')}</h3>
              <p className="text-gray-600">{t('bakery.why.features.orders.description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('bakery.video.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('bakery.video.subtitle')}
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video
                className="w-full h-full object-cover"
                controls
                preload="metadata"
              >
                <source src="/Botler - Demo Video (Boulangeries_Maison Emile).mp4" type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {t('bakery.video.caption')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('bakery.results.title')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('bakery.results.sales.value')}</div>
              <div className="text-gray-600">{t('bakery.results.sales.label')}</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('bakery.results.satisfaction.value')}</div>
              <div className="text-gray-600">{t('bakery.results.satisfaction.label')}</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('bakery.results.availability.value')}</div>
              <div className="text-gray-600">{t('bakery.results.availability.label')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding botler-bg-navy text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('bakery.cta.title')}
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            {t('bakery.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              {t('bakery.cta.button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Boulangerie;

