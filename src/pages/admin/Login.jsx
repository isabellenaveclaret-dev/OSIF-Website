import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../../lib/api';
import { useTranslation } from 'react-i18next';

const Login = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const user = await loginAdmin(email, password);
      if (user) {
        localStorage.setItem('adminToken', user.id);
        localStorage.setItem('adminUser', JSON.stringify(user));
        navigate('/admin');
      } else {
        setError(t('admin.error_creds'));
      }
    } catch (err) {
      setError(t('admin.error_general'));
    }
  };

  return (
    <div className="container section-padding" style={{ maxWidth: '400px', marginTop: '4rem', marginBottom: '8rem' }}>
      <h1 className="serif-font" style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--primary-color)' }}>{t('admin.login_title')}</h1>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', backgroundColor: '#fff', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}>
        {error && <div style={{ color: '#d9534f', backgroundColor: '#fdf0f0', padding: '0.8rem', borderRadius: '4px', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>{t('admin.email')}</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>{t('admin.password')}</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: '0.8rem', border: '1px solid #ccc', borderRadius: '4px', fontSize: '1rem', boxSizing: 'border-box' }} />
        </div>
        <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '1rem' }}>{t('admin.enter')}</button>
      </form>
    </div>
  );
};

export default Login;
