import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer style={{
      backgroundColor: 'var(--primary-color)',
      color: '#fff',
      padding: '4rem 0',
      marginTop: 'auto'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
        <div style={{ maxWidth: '400px' }}>
          <h3 style={{ margin: 0, marginBottom: '1rem', color: 'var(--secondary-color)', fontSize: '1.5rem' }}>{t('footer.title')}</h3>
          <p style={{ margin: 0, color: '#aaa', fontSize: '0.95rem', lineHeight: 1.6 }}>
            {t('footer.subtitle')}<br/>
            {t('footer.tagline')}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="https://www.instagram.com/osif.barcelona/" target="_blank" rel="noreferrer" style={{ color: '#fff', opacity: 0.8 }}>
            {t('footer.instagram')}
          </a>
          <a href="/contact" style={{ color: '#fff', opacity: 0.8 }}>
            {t('footer.contact')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
