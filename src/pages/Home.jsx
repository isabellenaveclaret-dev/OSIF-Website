import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBanners, getLocalField } from '../lib/api';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t, i18n } = useTranslation();
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    getBanners().then(data => {
      const active = data.find(b => b.is_active);
      if (active) setBanner(active);
    });
  }, []);

  const getBannerStyles = (style) => {
    switch(style) {
      case 'secondary':
        return { backgroundColor: 'var(--secondary-color)', color: '#fff' };
      case 'light':
        return { backgroundColor: '#f0f4f8', color: 'var(--primary-color)' };
      case 'primary':
      default:
        return { backgroundColor: 'var(--primary-color)', color: '#fff' };
    }
  };

  return (
    <div>
      <div style={{
        backgroundImage: 'linear-gradient(rgba(11, 26, 46, 0.7), rgba(11, 26, 46, 0.7)), url("https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1600&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '8rem 2rem',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 className="serif-font" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
            {t('home.title')}
          </h1>
          <p style={{ fontSize: '1.3rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9, lineHeight: 1.6 }}>
            {t('home.subtitle')}
          </p>
        </div>
      </div>

      {banner && (
        <div style={{
          ...getBannerStyles(banner.background_style),
          padding: '2rem',
          textAlign: 'center',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
        }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <div>
              <h3 className="serif-font" style={{ margin: '0 0 0.5rem', fontSize: '1.5rem' }}>{getLocalField(banner, 'title', i18n.language)}</h3>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '1.05rem' }}>{getLocalField(banner, 'message', i18n.language)}</p>
            </div>
            {banner.button_url && getLocalField(banner, 'button_label', i18n.language) && (
              banner.button_url.startsWith('http') ? (
                <a href={banner.button_url} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ backgroundColor: banner.background_style === 'secondary' ? 'var(--primary-color)' : 'var(--secondary-color)', marginTop: '0.5rem', border: 'none', color: '#fff' }}>
                  {getLocalField(banner, 'button_label', i18n.language)}
                </a>
              ) : (
                <Link to={banner.button_url} className="btn-primary" style={{ backgroundColor: banner.background_style === 'secondary' ? 'var(--primary-color)' : 'var(--secondary-color)', marginTop: '0.5rem', border: 'none', color: '#fff' }}>
                  {getLocalField(banner, 'button_label', i18n.language)}
                </Link>
              )
            )}
          </div>
        </div>
      )}
      
      <div className="container section-padding">
        <section style={{ textAlign: 'center' }}>
          <h2 className="serif-font" style={{ color: 'var(--primary-color)' }}>{t('home.our_orchestra')}</h2>
          <div style={{ width: '60px', height: '3px', backgroundColor: 'var(--secondary-color)', margin: '1rem auto 3rem' }}></div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            <img 
              src="https://content-hub-assets.imgix.net/SktK593roXcJz5bZh3NofZPsG/media/osif.barcelona_1761316977_3750521100963682233_72342173534.jpg-a0518241da1277a3?w=800&q=80" 
              alt="OSIF orchestra performing" 
              loading="lazy"
              style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }} 
            />
            <img 
              src="https://content-hub-assets.imgix.net/SktK593roXcJz5bZh3NofZPsG/media/osif.barcelona_1766241739_3791832997029490645_72342173534.jpg-b04a9d4d41a8516a?w=800&q=80" 
              alt="OSIF orchestra musicians in concert" 
              loading="lazy"
              style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }} 
            />
            <img 
              src="https://content-hub-assets.imgix.net/SktK593roXcJz5bZh3NofZPsG/media/osif.barcelona_1766241739_3791832997021110200_72342173534.jpg-aed37212eb4b3c71?w=800&q=80" 
              alt="OSIF orchestra playing classical music" 
              loading="lazy"
              style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }} 
            />
          </div>
        </section>
      </div>


    </div>
  );
};

export default Home;
