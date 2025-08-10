import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, MapPin, Users, Clock, Star } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

// Import des images obligatoires
import botlerTourisme from '/Botler  pour vos voyageurs. (4).png';

const Tourisme = () => {
  const { t } = useTranslation();
  
  useEffect(() => {
    // Chargement du chatbot Digital Hawk pour Tourisme
    const loadChatbot = () => {
      // Ajout du CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
      document.head.appendChild(link);

      // Ajout du script
      const script = document.createElement('script');
      script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
      script.onload = () => {
        // Configuration du chatbot Tourisme
        if (typeof window.DigitalHawkChatbot === 'function') {
          window.DigitalHawkChatbot_id = 'JEpBBaGAJt2LUW17AO58';
          window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';
          
          // Création du conteneur
          let container = document.getElementById('digitalhawk-chatbot-container');
          if (!container) {
            container = document.createElement('div');
            container.id = 'digitalhawk-chatbot-container';
            document.body.appendChild(container);
          }
          
          // Initialisation du chatbot
          window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
        }
      };
      document.head.appendChild(script);
    };

    // Délai pour s'assurer que la page est chargée
    const timer = setTimeout(loadChatbot, 1000);

    return () => {
      clearTimeout(timer);
      // Nettoyage si nécessaire
      const container = document.getElementById('digitalhawk-chatbot-container');
      if (container) {
        container.remove();
      }
    };
  }, []);
  const challenges = [
    {
      title: t('tourism.challenges.repetitive.title'),
      description: t('tourism.challenges.repetitive.description')
    },
    {
      title: t('tourism.challenges.overload.title'),
      description: t('tourism.challenges.overload.description')
    },
    {
      title: t('tourism.challenges.availability.title'),
      description: t('tourism.challenges.availability.description')
    },
    {
      title: t('tourism.challenges.languages.title'),
      description: t('tourism.challenges.languages.description')
    }
  ];

  const solutions = [
    {
      title: t('tourism.solutions.instant.title'),
      description: t('tourism.solutions.instant.description')
    },
    {
      title: t('tourism.solutions.personalized.title'),
      description: t('tourism.solutions.personalized.description')
    },
    {
      title: t('tourism.solutions.multilingual.title'),
      description: t('tourism.solutions.multilingual.description')
    },
    {
      title: t('tourism.solutions.qualification.title'),
      description: t('tourism.solutions.qualification.description')
    }
  ];

  const stats = [
    { value: '73%', label: t('tourism.stats.smartphone') },
    { value: '68%', label: t('tourism.stats.recommendations') },
    { value: '< 2s', label: t('tourism.stats.responseTime') },
    { value: '92%', label: t('tourism.stats.resolution') },
    { value: '99.9%', label: t('tourism.stats.availability') },
    { value: '4.7/5', label: t('tourism.stats.satisfaction') }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding relative overflow-hidden">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold botler-text-navy leading-tight">
                  {t('tourism.hero.title')}
                </h1>
                <p className="text-xl text-gray-700 leading-relaxed">
                  {t('tourism.hero.subtitle')}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>{t('tourism.hero.features.personalized')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>{t('tourism.hero.features.available')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>{t('tourism.hero.features.multilingual')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span>{t('tourism.hero.features.instant')}</span>
                </div>
              </div>

              <button 
                onClick={() => {
                  // Ouvrir le chatbot s'il existe
                  const chatbotButton = document.querySelector('#digitalhawk-chatbot-container button, .chatbot-toggle, [data-chatbot-toggle]');
                  if (chatbotButton) {
                    chatbotButton.click();
                  } else {
                    // Fallback: essayer de déclencher l'ouverture du chatbot
                    setTimeout(() => {
                      const fallbackButton = document.querySelector('button[aria-label*="chat"], button[title*="chat"], .chat-button');
                      if (fallbackButton) fallbackButton.click();
                    }, 500);
                  }
                }}
                className="btn-botler-primary inline-flex items-center"
              >
                {t('tourism.hero.button')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>

            <div className="relative">
              <div className="floating-animation">
                <img 
                  src={botlerTourisme} 
                  alt="Botler™ pour vos voyageurs" 
                  className="w-full max-w-md mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('tourism.challenges.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('tourism.challenges.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {challenges.map((challenge, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-red-50 rounded-lg">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">!</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red-800 mb-2">{challenge.title}</h3>
                  <p className="text-red-700">{challenge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('tourism.solutions.title')}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              {t('tourism.solutions.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="flex items-start space-x-4 p-6 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-green-800 mb-2">{solution.title}</h3>
                  <p className="text-green-700">{solution.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('tourism.use_cases.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="botler-card">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold botler-text-navy mb-3 text-center">{t('tourism.use_cases.practical.title')}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• {t('tourism.use_cases.practical.bullets.0')}</p>
                <p>• {t('tourism.use_cases.practical.bullets.1')}</p>
                <p>• {t('tourism.use_cases.practical.bullets.2')}</p>
                <p>• {t('tourism.use_cases.practical.bullets.3')}</p>
              </div>
            </div>

            <div className="botler-card">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold botler-text-navy mb-3 text-center">{t('tourism.use_cases.recommendations.title')}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• {t('tourism.use_cases.recommendations.bullets.0')}</p>
                <p>• {t('tourism.use_cases.recommendations.bullets.1')}</p>
                <p>• {t('tourism.use_cases.recommendations.bullets.2')}</p>
                <p>• {t('tourism.use_cases.recommendations.bullets.3')}</p>
              </div>
            </div>

            <div className="botler-card">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold botler-text-navy mb-3 text-center">{t('tourism.use_cases.assistance.title')}</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• {t('tourism.use_cases.assistance.bullets.0')}</p>
                <p>• {t('tourism.use_cases.assistance.bullets.1')}</p>
                <p>• {t('tourism.use_cases.assistance.bullets.2')}</p>
                <p>• {t('tourism.use_cases.assistance.bullets.3')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('tourism.stats.title')}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold botler-text-navy">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gray-100 rounded-lg p-6">
            <h3 className="text-lg font-semibold botler-text-navy mb-4">{t('tourism.stats.metrics.title')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">&lt; 2s</div>
                <div className="text-sm text-gray-600">{t('tourism.stats.responseTime')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">92%</div>
                <div className="text-sm text-gray-600">{t('tourism.stats.resolution')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">99.9%</div>
                <div className="text-sm text-gray-600">{t('tourism.stats.availability')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">4.7/5</div>
                <div className="text-sm text-gray-600">{t('tourism.stats.satisfaction')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('tourism.video.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('tourism.video.subtitle')}
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video
                className="w-full h-full object-cover"
                controls
                preload="metadata"
              >
                <source src="/botler-tourisme-video.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {t('tourism.video.caption')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <blockquote className="text-2xl text-gray-700 mb-6 italic">
              "{t('tourism.testimonial.text')}"
            </blockquote>
            <cite className="text-lg font-semibold botler-text-navy">
              {t('tourism.testimonial.source')}
            </cite>
            <p className="text-green-600 font-semibold mt-2">{t('tourism.testimonial.result')}</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding botler-bg-navy text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('tourism.cta.title')}
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            {t('tourism.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              {t('tourism.cta.button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tourisme;

