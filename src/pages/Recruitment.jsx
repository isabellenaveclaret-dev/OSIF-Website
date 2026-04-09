import React, { useEffect, useState } from 'react';
import { getRecruitment, getLocalField } from '../lib/api';
import { useTranslation } from 'react-i18next';

const Recruitment = () => {
  const { t, i18n } = useTranslation();
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    getRecruitment().then(setPositions);
  }, []);

  return (
    <div className="container section-padding" style={{ maxWidth: '900px' }}>
      <h1 className="serif-font" style={{ color: 'var(--primary-color)', textAlign: 'center', fontSize: '3rem' }}>{t('recruitment.title')}</h1>
      <p style={{ color: 'var(--text-light)', marginBottom: '4rem', fontSize: '1.2rem', textAlign: 'center', lineHeight: 1.6 }}>
        {t('recruitment.subtitle')}
      </p>
      
      <div style={{ backgroundColor: '#fff', padding: '3.5rem', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.06)' }}>
        <h2 className="serif-font" style={{ fontSize: '2rem', borderBottom: '1px solid #eaeaea', paddingBottom: '1.5rem', color: 'var(--primary-color)' }}>{t('recruitment.open_positions')}</h2>
        <ul style={{ listStyleType: 'none', padding: 0, margin: '2.5rem 0 0' }}>
          {positions.map(p => (
            <li key={p.id} style={{ padding: '2rem 0', borderBottom: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: '1.4rem', color: 'var(--primary-color)' }}>{getLocalField(p, 'instrument', i18n.language)}</span>
                <span style={{ color: '#fff', backgroundColor: 'var(--secondary-color)', padding: '0.4rem 1.2rem', borderRadius: '20px', fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.5px' }}>
                  {p.count} {p.count === 1 ? t('recruitment.position') : t('recruitment.positions')}
                </span>
              </div>
              {getLocalField(p, 'description', i18n.language) && <p style={{ color: 'var(--text-light)', margin: 0, fontSize: '1.05rem', lineHeight: 1.5 }}>{getLocalField(p, 'description', i18n.language)}</p>}
            </li>
          ))}
          {positions.length === 0 && <p style={{ color: 'var(--text-light)', fontStyle: 'italic', padding: '2rem 0' }}>{t('recruitment.no_positions')}</p>}
        </ul>
        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <a href="/contact" className="btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>{t('recruitment.apply')}</a>
        </div>
      </div>
    </div>
  );
};

export default Recruitment;
