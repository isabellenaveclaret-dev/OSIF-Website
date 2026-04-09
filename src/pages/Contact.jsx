import React, { useState } from 'react';
import { submitContact } from '../lib/api';
import { useTranslation } from 'react-i18next';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', honeypot: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return; // honeypot validation
    
    setStatus(t('contact.sending'));
    const result = await submitContact(formData);
    if (result.success) {
      setStatus(result.mock ? t('contact.success_mock') : t('contact.success'));
      setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } else {
      setStatus(t('contact.error'));
    }
  };

  return (
    <div className="container section-padding" style={{ maxWidth: '800px' }}>
      <h1 className="serif-font" style={{ textAlign: 'center' }}>{t('contact.title')}</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-light)', marginBottom: '3rem' }}>
        {t('contact.subtitle')}
      </p>

      {status && <div style={{ padding: '1rem', backgroundColor: '#e6f7ef', color: '#137547', borderRadius: '4px', marginBottom: '2rem', textAlign: 'center' }}>{status}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: '#fff', padding: '3rem', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('contact.name')}</label>
          <input 
            type="text" 
            required 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem' }} 
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('contact.email')}</label>
          <input 
            type="email" 
            required 
            value={formData.email} 
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
            style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem', boxSizing: 'border-box' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Asunto (Opcional)</label>
          <input 
            type="text" 
            value={formData.subject} 
            onChange={(e) => setFormData({...formData, subject: e.target.value})} 
            style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem', boxSizing: 'border-box' }}
          />
        </div>
        <input 
          type="text" 
          value={formData.honeypot} 
          onChange={(e) => setFormData({...formData, honeypot: e.target.value})} 
          style={{ display: 'none' }}
          tabIndex="-1"
          autoComplete="off"
        />
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('contact.message')}</label>
          <textarea 
            required 
            rows="5"
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem', fontFamily: 'inherit' }} 
          ></textarea>
        </div>
        <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
          {t('contact.send')}
        </button>
      </form>
    </div>
  );
};

export default Contact;
