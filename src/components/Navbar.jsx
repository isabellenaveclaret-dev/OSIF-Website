import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav style={{
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      backgroundColor: 'var(--surface-color)',
      borderBottom: '1px solid #eaeaea',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="logo" style={{ display: 'flex', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img 
            src="https://content-hub-assets.imgix.net/SktK593roXcJz5bZh3NofZPsG/media/osif.jpg-681b4cca79f2ee60?w=200&q=80" 
            alt="OSIF Logo" 
            style={{ maxHeight: '50px', width: 'auto' }} 
          />
        </Link>
      </div>
      <div className="nav-links" style={{ display: 'flex', gap: '2rem', fontWeight: 500, alignItems: 'center' }}>
        <Link to="/events">{t('nav.events')}</Link>
        <Link to="/musicians">{t('nav.musicians')}</Link>
        <Link to="/sponsors">{t('nav.sponsors')}</Link>
        <Link to="/join">{t('nav.join')}</Link>
        <Link to="/contact">{t('nav.contact')}</Link>
        <Link to="/admin" style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{t('nav.admin')}</Link>
        <div style={{ display: 'flex', gap: '0.6rem', borderLeft: '1px solid #ccc', paddingLeft: '1rem', fontSize: '0.85rem' }}>
          {['es', 'fr', 'ca', 'en'].map(lang => {
            const currentLang = i18n.language?.split('-')[0] || 'es';
            const isActive = currentLang === lang;
            return (
              <span 
                key={lang} 
                onClick={() => changeLanguage(lang)}
                style={{ 
                  cursor: 'pointer', 
                  fontWeight: isActive ? 700 : 400,
                  color: isActive ? 'var(--primary-color)' : 'var(--text-light)',
                  transition: 'all 0.2s'
                }}
              >
                {lang.toUpperCase()}
              </span>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
