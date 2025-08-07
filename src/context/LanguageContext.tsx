import React, { createContext, useContext, useState } from 'react';

interface LanguageContextType {
  language: 'en' | 'es';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.booking': 'Book Now',
    'nav.gallery': 'Gallery',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.dashboard': 'Dashboard',
    'nav.login': 'Login',
    
    // Home Page
    'home.hero.title': 'Discover Your Beauty at MENTHA SALÓN',
    'home.hero.subtitle': 'Premium beauty services with personalized care in a luxurious environment',
    'home.hero.cta': 'Book Your Appointment',
    'home.featured.title': 'Featured Services',
    'home.testimonials.title': 'What Our Clients Say',
    
    // Services
    'services.title': 'Our Services',
    'services.facial': 'Facial Treatments',
    'services.haircut': 'Hair Cutting',
    'services.coloring': 'Hair Coloring',
    'services.highlights': 'Highlights',
    'services.balayage': 'Balayage',
    'services.extensions': 'Hair Extensions',
    'services.blowout': 'Blowouts',
    'services.keratin': 'Keratin Treatments',
    'services.waxing': 'Hair Removal',
    'services.eyebrows': 'Eyebrow Threading',
    'services.lashes': 'Eyelash Extensions',
    'services.makeup': 'Makeup Application',
    
    // Common
    'common.book': 'Book Now',
    'common.learnMore': 'Learn More',
    'common.price': 'Price',
    'common.duration': 'Duration',
    'common.contact': 'Contact Us',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.booking': 'Reservar',
    'nav.gallery': 'Galería',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',
    'nav.dashboard': 'Panel',
    'nav.login': 'Iniciar Sesión',
    
    // Home Page
    'home.hero.title': 'Descubre Tu Belleza en MENTHA SALÓN',
    'home.hero.subtitle': 'Servicios de belleza premium con cuidado personalizado en un ambiente lujoso',
    'home.hero.cta': 'Reserva Tu Cita',
    'home.featured.title': 'Servicios Destacados',
    'home.testimonials.title': 'Lo Que Dicen Nuestros Clientes',
    
    // Services
    'services.title': 'Nuestros Servicios',
    'services.facial': 'Tratamientos Faciales',
    'services.haircut': 'Corte de Pelo',
    'services.coloring': 'Color de Cabello',
    'services.highlights': 'Reflejos',
    'services.balayage': 'Balayage',
    'services.extensions': 'Extensiones de Cabello',
    'services.blowout': 'Peinados/Brushing',
    'services.keratin': 'Tratamiento de Queratina',
    'services.waxing': 'Depilación',
    'services.eyebrows': 'Depilación de Cejas con Hilo',
    'services.lashes': 'Extensiones de Pestañas',
    'services.makeup': 'Aplicación de Maquillaje',
    
    // Common
    'common.book': 'Reservar',
    'common.learnMore': 'Saber Más',
    'common.price': 'Precio',
    'common.duration': 'Duración',
    'common.contact': 'Contáctanos',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'es'>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'es' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};