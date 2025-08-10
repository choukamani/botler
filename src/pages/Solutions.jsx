import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Smartphone, Globe, Zap, Shield, Headphones } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const Solutions = () => {
  const { t } = useTranslation();

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold botler-text-navy mb-6">
              {t('solutions.title').charAt(0).toUpperCase() + t('solutions.title').slice(1).toLowerCase()}
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              {t('solutions.subtitle').charAt(0).toUpperCase() + t('solutions.subtitle').slice(1).toLowerCase()}
            </p>
          </div>
        </div>
      </section>

      {/* Offre Principale */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                  🚀 {t('solutions.offer.badge')}
                </span>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold botler-text-navy">
                  {t('solutions.offer.title').charAt(0).toUpperCase() + t('solutions.offer.title').slice(1).toLowerCase()}
                </h2>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    <span className="text-green-800 font-semibold">{t('solutions.offer.highlights.delivery')}</span>
                  </div>
                </div>
                
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-bold text-blue-600">{t('solutions.offer.price')}</span>
                </div>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  {t('solutions.offer.description')}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {/* inclus supprimés ici, gardés uniquement dans la section dédiée plus bas */}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-botler-primary inline-flex items-center justify-center">
                  {t('solutions.offer.buttons.order')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/contact" className="btn-botler-secondary inline-flex items-center justify-center">
                  {t('solutions.offer.buttons.demo', 'Demander une démo')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gray-100 rounded-2xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                    <Globe className="w-10 h-10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto"></div>
                    <div className="h-8 bg-blue-600 rounded w-1/3 mx-auto"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('solutions.features.title').charAt(0).toUpperCase() + t('solutions.features.title').slice(1).toLowerCase()}
            </h2>
            <p className="text-xl text-gray-700">
              {t('solutions.features.subtitle').charAt(0).toUpperCase() + t('solutions.features.subtitle').slice(1).toLowerCase()}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm flex flex-col items-center justify-between h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Headphones className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">Support technique inclus</h3>
              <p className="text-gray-600">Assistance après la mise en ligne</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm flex flex-col items-center justify-between h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">Développement de site clé en main</h3>
              <p className="text-gray-600">Site professionnel prêt à l'emploi</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm flex flex-col items-center justify-between h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">Mises à jour faciles</h3>
              <p className="text-gray-600">Gérez votre contenu simplement</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm flex flex-col items-center justify-between h-full">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">Interface intuitive</h3>
              <p className="text-gray-600">Prise en main rapide et facile</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions futures */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('solutions.future.title').charAt(0).toUpperCase() + t('solutions.future.title').slice(1).toLowerCase()}
            </h2>
            <p className="text-xl text-gray-700 mb-12">
              {t('solutions.future.subtitle').charAt(0).toUpperCase() + t('solutions.future.subtitle').slice(1).toLowerCase()}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {/* Application mobile */}
            <div className="bg-white rounded-xl p-8 text-center shadow-sm opacity-75">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">
                Application Mobile
              </h3>
              <p className="text-gray-600 mb-4">
                App iOS et Android
              </p>
              <span className="text-sm text-gray-500">
                À partir de 249€
              </span>
            </div>
            
            {/* Études & rapports personnalisés */}
            <div className="bg-white rounded-xl p-8 text-center shadow-sm opacity-75">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">
                Études & rapports personnalisés
              </h3>
              <p className="text-gray-600 mb-4">
                Étude de marché, analyse de clientèle, recommandations stratégiques
              </p>
              <span className="text-sm text-gray-500">
                Sur devis
              </span>
            </div>
            
            {/* Identité de marque & contenus créatifs */}
            <div className="bg-white rounded-xl p-8 text-center shadow-sm opacity-75">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">
                Identité de marque & contenus créatifs
              </h3>
              <p className="text-gray-600 mb-4">
                Logos, podcasts, jingles, vidéos 360°, visites virtuelles, contenus réseaux sociaux
              </p>
              <span className="text-sm text-gray-500">
                Sur devis
              </span>
            </div>
            
            {/* Outils & pilotage marketing */}
            <div className="bg-white rounded-xl p-8 text-center shadow-sm opacity-75">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">
                Outils & pilotage marketing
              </h3>
              <p className="text-gray-600 mb-4">
                Dashboards, reporting, audits de performance, plan d'actions opérationnel
              </p>
              <span className="text-sm text-gray-500">
                Sur devis
              </span>
            </div>
            
            {/* Projets atypiques */}
            <div className="bg-white rounded-xl p-8 text-center shadow-sm opacity-75">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Headphones className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold botler-text-navy mb-2">
                Projets atypiques & formats originaux
              </h3>
              <p className="text-gray-600 mb-4">
                Storytelling, supports interactifs, campagnes décalées
              </p>
              <span className="text-sm text-gray-500">
                Sur devis
              </span>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-lg font-semibold botler-text-navy">
              👉 Une idée, un besoin, un projet ? On vous le construit à la carte, en version humaine… ou augmentée.
            </p>
            <Link to="/contact" className="btn-botler-secondary inline-flex items-center justify-center mt-6 mx-auto">
              Demander un devis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding">
        <div className="container-max">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('solutions.cta.title').charAt(0).toUpperCase() + t('solutions.cta.title').slice(1).toLowerCase()}
            </h2>
            <p className="text-xl mb-8 opacity-90">
              {t('solutions.cta.subtitle').charAt(0).toUpperCase() + t('solutions.cta.subtitle').slice(1).toLowerCase()}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact" className="btn-botler-secondary inline-flex items-center justify-center mx-auto">
                {t('solutions.offer.buttons.quote', 'Demandez un devis gratuit')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;

