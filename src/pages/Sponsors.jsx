import React, { useEffect, useState } from 'react';
import { getSponsors, getLocalField } from '../lib/api';
import { useTranslation } from 'react-i18next';

const Sponsors = () => {
  const { t, i18n } = useTranslation();
  const [sponsors, setSponsors] = useState([]);

  useEffect(() => {
    getSponsors().then(setSponsors);
  }, []);

  return (
    <div className="container section-padding">
      <section style={{ marginTop: '2rem' }}>
        <h2 className="serif-font" style={{ textAlign: 'center', color: 'var(--primary-color)' }}>{t('sponsors.title')}</h2>
        <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--secondary-color)', margin: '1rem auto 3rem' }}></div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {sponsors.map((s) => (
            <div key={s.id} style={{ backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', transition: 'transform 0.3s ease', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '2.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', borderBottom: '1px solid #eaeaea', backgroundColor: '#fcfcfc' }}>
                <img src={s.logo_url} alt={s.name} style={{ maxWidth: '100%', maxHeight: '100px', objectFit: 'contain' }} />
              </div>
              <div style={{ padding: '1.5rem', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 1rem', fontSize: '1.3rem', color: 'var(--primary-color)' }}>{s.name}</h3>
                <p style={{ margin: '0 0 1.5rem', color: 'var(--text-light)', fontSize: '0.95rem', flex: 1 }}>{getLocalField(s, 'description', i18n.language)}</p>
                {s.website_url && (
                  <div>
                    <a href={s.website_url} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}>
                      {t('sponsors.visit_web')}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Sponsors;
