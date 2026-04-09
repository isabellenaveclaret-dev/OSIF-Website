import React, { useEffect, useState } from 'react';
import { getMusicians, getLocalField } from '../lib/api';
import { useTranslation } from 'react-i18next';

const Musicians = () => {
  const { t, i18n } = useTranslation();
  const [musicians, setMusicians] = useState([]);

  useEffect(() => {
    getMusicians().then(setMusicians);
  }, []);

  return (
    <div className="container section-padding">
      <section style={{ marginTop: '2rem' }}>
        <h2 className="serif-font" style={{ textAlign: 'center', color: 'var(--primary-color)' }}>{t('musicians.title')}</h2>
        <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--secondary-color)', margin: '1rem auto 3rem' }}></div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {musicians.map((m) => (
            <div key={m.id} style={{ backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', transition: 'transform 0.3s ease' }}>
              <div style={{ 
                height: '280px', 
                backgroundColor: '#eaeaea',
                backgroundImage: `url(${m.photo_url || 'https://via.placeholder.com/400?text=Foto+' + m.name.replace(' ', '+')})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}></div>
              <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem', color: 'var(--primary-color)' }}>{m.name}</h3>
                <p style={{ margin: '0 0 0.5rem', color: 'var(--secondary-color)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>{getLocalField(m, 'instrument', i18n.language)}</p>
                <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '0.95rem' }}>{getLocalField(m, 'bio', i18n.language)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Musicians;
