import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import bcrypt from 'bcryptjs';
import { getMusicians, getEvents, getRecruitment, getSponsors, getBanners, getAdmins, saveMusician, deleteMusician, saveEvent, deleteEvent, saveRecruitment, deleteRecruitment, saveSponsor, deleteSponsor, saveBanner, deleteBanner, saveAdmin, deleteAdmin } from '../../lib/api';
import { useTranslation } from 'react-i18next';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('musicians');
  const [data, setData] = useState({ musicians: [], events: [], recruitment: [], sponsors: [], banners: [], admins: [] });

  const [formLang, setFormLang] = useState('es');

  const [editingSponsor, setEditingSponsor] = useState(null);
  const [editingBanner, setEditingBanner] = useState(null);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [editingMusician, setEditingMusician] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [editingRecruitment, setEditingRecruitment] = useState(null);

  useEffect(() => {
    Promise.all([getMusicians(), getEvents(), getRecruitment(), getSponsors(), getBanners(), getAdmins()]).then(
      ([m, e, r, s, b, a]) => setData({ musicians: m, events: e, recruitment: r, sponsors: s, banners: b, admins: a })
    );
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };


  const handleDeleteSponsor = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar este patrocinador?")) {
      try {
        await deleteSponsor(id);
        setData(prev => ({...prev, sponsors: prev.sponsors.filter(s => s.id !== id)}));
      } catch (e) {
        console.error(e);
        alert('Error deleting sponsor');
      }
    }
  };

  const handleSaveMusician = async (e) => {
    e.preventDefault();
    try {
      const saved = await saveMusician(editingMusician);
      setData(prev => {
        let newItems = [...prev.musicians];
        if (editingMusician.id) newItems = newItems.map(i => i.id === editingMusician.id ? saved : i);
        else newItems.push(saved);
        return { ...prev, musicians: newItems };
      });
      setEditingMusician(null);
    } catch (err) {
      console.error(err);
      alert('Error saving musician');
    }
  };

  const handleDeleteMusician = async (id) => {
    if (window.confirm("¿Eliminar músico?")) {
      try {
        await deleteMusician(id);
        setData(prev => ({...prev, musicians: prev.musicians.filter(i => i.id !== id)}));
      } catch (e) { console.error(e); alert('Error'); }
    }
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    try {
      const saved = await saveEvent(editingEvent);
      setData(prev => {
        let newItems = [...prev.events];
        if (editingEvent.id) newItems = newItems.map(i => i.id === editingEvent.id ? saved : i);
        else newItems.push(saved);
        return { ...prev, events: newItems };
      });
      setEditingEvent(null);
    } catch (err) { console.error(err); alert('Error'); }
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm("¿Eliminar evento?")) {
      try {
        await deleteEvent(id);
        setData(prev => ({...prev, events: prev.events.filter(i => i.id !== id)}));
      } catch (e) { console.error(e); alert('Error'); }
    }
  };

  const handleSaveRecruitment = async (e) => {
    e.preventDefault();
    try {
      const saved = await saveRecruitment(editingRecruitment);
      setData(prev => {
        let newItems = [...prev.recruitment];
        if (editingRecruitment.id) newItems = newItems.map(i => i.id === editingRecruitment.id ? saved : i);
        else newItems.push(saved);
        return { ...prev, recruitment: newItems };
      });
      setEditingRecruitment(null);
    } catch (err) { console.error(err); alert('Error'); }
  };

  const handleDeleteRecruitment = async (id) => {
    if (window.confirm("¿Eliminar plaza?")) {
      try {
        await deleteRecruitment(id);
        setData(prev => ({...prev, recruitment: prev.recruitment.filter(i => i.id !== id)}));
      } catch (e) { console.error(e); alert('Error'); }
    }
  };

  const handleSaveSponsor = async (e) => {
    e.preventDefault();
    try {
      const saved = await saveSponsor(editingSponsor);
      setData(prev => {
        let newSponsors = [...prev.sponsors];
        if (editingSponsor.id) newSponsors = newSponsors.map(s => s.id === editingSponsor.id ? saved : s);
        else newSponsors.push(saved);
        newSponsors.sort((a, b) => (Number(a.display_order) || 0) - (Number(b.display_order) || 0));
        return { ...prev, sponsors: newSponsors };
      });
      setEditingSponsor(null);
    } catch (err) { console.error(err); alert('Error'); }
  };

  const moveSponsor = async (index, direction) => {
    let newSponsors = [...data.sponsors];
    if (direction === 'up' && index > 0) {
      const temp = newSponsors[index];
      newSponsors[index] = newSponsors[index - 1];
      newSponsors[index - 1] = temp;
    } else if (direction === 'down' && index < newSponsors.length - 1) {
      const temp = newSponsors[index];
      newSponsors[index] = newSponsors[index + 1];
      newSponsors[index + 1] = temp;
    }
    newSponsors = newSponsors.map((s, i) => ({ ...s, display_order: i + 1 }));
    setData(prev => ({ ...prev, sponsors: newSponsors }));
    try {
      await Promise.all(newSponsors.map(s => saveSponsor(s)));
    } catch (e) { console.error("Error updating sponsor orders", e); }
  };

  const handleDeleteBanner = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar este banner?")) {
      try {
        await deleteBanner(id);
        setData(prev => ({...prev, banners: prev.banners.filter(b => b.id !== id)}));
      } catch (e) { console.error(e); alert('Error'); }
    }
  };

  const handleSaveBanner = async (e) => {
    e.preventDefault();
    try {
      const saved = await saveBanner(editingBanner);
      setData(prev => {
        let newBanners = [...prev.banners];
        if (editingBanner.id) newBanners = newBanners.map(b => b.id === editingBanner.id ? saved : b);
        else newBanners.push(saved);
        newBanners.sort((a, b) => (Number(b.priority) || 0) - (Number(a.priority) || 0));
        return { ...prev, banners: newBanners };
      });
      setEditingBanner(null);
    } catch (err) { console.error(err); alert('Error'); }
  };

  const toggleBannerActive = async (id) => {
    const banner = data.banners.find(b => b.id === id);
    if (!banner) return;
    try {
      const saved = await saveBanner({ ...banner, is_active: !banner.is_active });
      setData(prev => ({
        ...prev,
        banners: prev.banners.map(b => b.id === id ? saved : b)
      }));
    } catch (err) { console.error(err); alert('Error toggling banner'); }
  };

  const handleDeleteAdmin = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar este administrador?")) {
      try {
        await deleteAdmin(id);
        setData(prev => ({...prev, admins: prev.admins.filter(a => a.id !== id)}));
      } catch (e) { console.error(e); alert('Error'); }
    }
  };

  const handleSaveAdmin = async (e) => {
    e.preventDefault();
    try {
      let userToSave = { ...editingAdmin };
      if (userToSave.password) {
        userToSave.password_hash = bcrypt.hashSync(userToSave.password, 10);
        delete userToSave.password;
      }
      const saved = await saveAdmin(userToSave);
      setData(prev => {
        let newAdmins = [...prev.admins];
        if (userToSave.id) newAdmins = newAdmins.map(a => a.id === userToSave.id ? saved : a);
        else newAdmins.push(saved);
        return { ...prev, admins: newAdmins };
      });
      setEditingAdmin(null);
    } catch (err) { console.error(err); alert('Error saving admin'); }
  };

  const LanguageTabs = () => (
    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #ccc' }}>
      {['es', 'en', 'fr', 'ca'].map(lang => (
        <button 
          key={lang} 
          type="button" 
          onClick={() => setFormLang(lang)}
          style={{ padding: '0.5rem 1rem', borderBottom: formLang === lang ? '2px solid var(--primary-color)' : 'none', fontWeight: formLang === lang ? 600 : 400, background: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', fontSize: '1rem', cursor: 'pointer', textTransform: 'uppercase', color: formLang === lang ? 'var(--primary-color)' : 'var(--text-light)' }}
        >
          {lang}
        </button>
      ))}
    </div>
  );

  const renderTable = (items, columns, tab) => (
    <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--primary-color)', color: '#fff' }}>
            {columns.map(c => <th key={c.key} style={{ padding: '1rem' }}>{c.label}</th>)}
            <th style={{ padding: '1rem' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
              {columns.map(c => <td key={c.key} style={{ padding: '1rem' }}>{c.render ? c.render(item) : String(item[c.key] || '')}</td>)}
              <td style={{ padding: '1rem', whiteSpace: 'nowrap' }}>
                {tab === 'sponsors' ? (
                  <>
                    <button onClick={() => moveSponsor(index, 'up')} disabled={index === 0} style={{ marginRight: '0.5rem', color: 'var(--text-main)', background: 'none', border: 'none', fontSize: '1.2rem', opacity: index === 0 ? 0.3 : 1, cursor: index === 0 ? 'default' : 'pointer' }}>↑</button>
                    <button onClick={() => moveSponsor(index, 'down')} disabled={index === items.length - 1} style={{ marginRight: '1rem', color: 'var(--text-main)', background: 'none', border: 'none', fontSize: '1.2rem', opacity: index === items.length - 1 ? 0.3 : 1, cursor: index === items.length - 1 ? 'default' : 'pointer' }}>↓</button>
                    <button onClick={() => setEditingSponsor(item)} style={{ marginRight: '1rem', color: 'var(--secondary-color)', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Editar</button>
                    <button onClick={() => handleDeleteSponsor(item.id)} style={{ color: '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Eliminar</button>
                  </>
                ) : tab === 'banners' ? (
                  <>
                    <button onClick={() => toggleBannerActive(item.id)} style={{ marginRight: '1rem', color: item.is_active ? 'var(--secondary-color)' : '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>{item.is_active ? 'Desactivar' : 'Activar'}</button>
                    <button onClick={() => setEditingBanner(item)} style={{ marginRight: '1rem', color: 'var(--primary-color)', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Editar</button>
                    <button onClick={() => handleDeleteBanner(item.id)} style={{ color: '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Eliminar</button>
                  </>
                ) : tab === 'admins' ? (
                  <>
                    <button onClick={() => setEditingAdmin(item)} style={{ marginRight: '1rem', color: 'var(--primary-color)', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Editar</button>
                    <button onClick={() => handleDeleteAdmin(item.id)} style={{ color: '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Eliminar</button>
                  </>
                ) : tab === 'musicians' ? (
                  <>
                    <button onClick={() => setEditingMusician(item)} style={{ marginRight: '1rem', color: 'var(--primary-color)', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Editar</button>
                    <button onClick={() => handleDeleteMusician(item.id)} style={{ color: '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Eliminar</button>
                  </>
                ) : tab === 'events' ? (
                  <>
                    <button onClick={() => setEditingEvent(item)} style={{ marginRight: '1rem', color: 'var(--primary-color)', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Editar</button>
                    <button onClick={() => handleDeleteEvent(item.id)} style={{ color: '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Eliminar</button>
                  </>
                ) : tab === 'recruitment' ? (
                  <>
                    <button onClick={() => setEditingRecruitment(item)} style={{ marginRight: '1rem', color: 'var(--primary-color)', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Editar</button>
                    <button onClick={() => handleDeleteRecruitment(item.id)} style={{ color: '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Eliminar</button>
                  </>
                ) : (
                  <>
                    <button style={{ marginRight: '1rem', color: 'var(--secondary-color)', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Editar</button>
                    <button style={{ color: '#d9534f', background: 'none', border: 'none', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>Eliminar</button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {items.length === 0 && <tr><td colSpan={columns.length + 1} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-light)' }}>No hay datos disponibles</td></tr>}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="container section-padding">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 className="serif-font" style={{ margin: 0, color: 'var(--primary-color)' }}>{t('admin.dashboard_title')}</h1>
        <button onClick={handleLogout} className="btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>{t('admin.logout')}</button>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {[
          { id: 'musicians', label: t('admin.tabs.musicians') },
          { id: 'events', label: t('admin.tabs.events') },
          { id: 'recruitment', label: t('admin.tabs.recruitment') },
          { id: 'sponsors', label: t('admin.tabs.sponsors') },
          { id: 'banners', label: t('admin.tabs.banners') },
          { id: 'admins', label: t('admin.tabs.admins') }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setEditingSponsor(null); setEditingBanner(null); setEditingAdmin(null); }}
            style={{ 
              padding: '0.8rem 2rem', 
              backgroundColor: activeTab === tab.id ? 'var(--primary-color)' : '#fff',
              color: activeTab === tab.id ? '#fff' : 'var(--primary-color)',
              border: '1px solid',
              borderColor: activeTab === tab.id ? 'var(--primary-color)' : '#eaeaea',
              borderRadius: '4px',
              textTransform: 'capitalize',
              fontWeight: 500,
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        {activeTab === 'sponsors' && !editingSponsor && (
          <button onClick={() => setEditingSponsor({ name: '', description_es: '', description_en: '', description_fr: '', description_ca: '', logo_url: '', website_url: '', display_order: data.sponsors.length + 1 })} className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>{t('admin.add_sponsor')}</button>
        )}
        {activeTab === 'banners' && !editingBanner && (
          <button onClick={() => setEditingBanner({ title_es: '', title_en: '', title_fr: '', title_ca: '', message_es: '', button_label_es: '', button_url: '', is_active: false, priority: 1, background_style: 'primary' })} className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>{t('admin.add_banner')}</button>
        )}
        {activeTab === 'admins' && !editingAdmin && (
          <button onClick={() => setEditingAdmin({ name: '', email: '', role: 'admin' })} className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>{t('admin.add_admin')}</button>
        )}
        {activeTab === 'musicians' && !editingMusician && (
          <button onClick={() => setEditingMusician({ name: '', instrument_es: '', bio_es: '', photo_url: '' })} className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>{t('admin.add_musician')}</button>
        )}
        {activeTab === 'events' && !editingEvent && (
          <button onClick={() => setEditingEvent({ title_es: '', description_es: '', date: '', is_past: false, image_url: '' })} className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>{t('admin.add_event')}</button>
        )}
        {activeTab === 'recruitment' && !editingRecruitment && (
          <button onClick={() => setEditingRecruitment({ instrument_es: '', description_es: '', count: 1 })} className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>{t('admin.add_recruitment')}</button>
        )}
      </div>

      {activeTab === 'sponsors' && editingSponsor && (
        <form onSubmit={handleSaveSponsor} style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #eaeaea' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{editingSponsor.id ? 'Editar' : 'Añadir'} Patrocinador</h2>
          <LanguageTabs />
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <input required placeholder="Nombre" value={editingSponsor.name || ''} onChange={e => setEditingSponsor({...editingSponsor, name: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input placeholder="URL del logo" value={editingSponsor.logo_url || ''} onChange={e => setEditingSponsor({...editingSponsor, logo_url: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input placeholder="Sitio Web (Opcional)" value={editingSponsor.website_url || ''} onChange={e => setEditingSponsor({...editingSponsor, website_url: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input type="number" placeholder="Orden" value={editingSponsor.display_order || ''} onChange={e => setEditingSponsor({...editingSponsor, display_order: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <textarea required={formLang === 'es'} placeholder={`Descripción breve (${formLang.toUpperCase()})`} value={editingSponsor[`description_${formLang}`] || ''} onChange={e => setEditingSponsor({...editingSponsor, [`description_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc', gridColumn: '1 / -1', minHeight: '60px' }} />
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn-primary">Guardar</button>
            <button type="button" onClick={() => setEditingSponsor(null)} className="btn-outline">Cancelar</button>
          </div>
        </form>
      )}

      {activeTab === 'musicians' && editingMusician && (
        <form onSubmit={handleSaveMusician} style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #eaeaea' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{editingMusician.id ? 'Editar' : 'Añadir'} Músico</h2>
          <LanguageTabs />
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <input required placeholder="Nombre" value={editingMusician.name || ''} onChange={e => setEditingMusician({...editingMusician, name: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input placeholder="URL foto" value={editingMusician.photo_url || ''} onChange={e => setEditingMusician({...editingMusician, photo_url: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input required={formLang === 'es'} placeholder={`Instrumento (${formLang.toUpperCase()})`} value={editingMusician[`instrument_${formLang}`] || ''} onChange={e => setEditingMusician({...editingMusician, [`instrument_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <textarea placeholder={`Biografía (${formLang.toUpperCase()})`} value={editingMusician[`bio_${formLang}`] || ''} onChange={e => setEditingMusician({...editingMusician, [`bio_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc', gridColumn: '1 / -1', minHeight: '60px' }} />
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn-primary">Guardar</button>
            <button type="button" onClick={() => setEditingMusician(null)} className="btn-outline">Cancelar</button>
          </div>
        </form>
      )}

      {activeTab === 'events' && editingEvent && (
        <form onSubmit={handleSaveEvent} style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #eaeaea' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{editingEvent.id ? 'Editar' : 'Añadir'} Evento</h2>
          <LanguageTabs />
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <input required={formLang === 'es'} placeholder={`Título (${formLang.toUpperCase()})`} value={editingEvent[`title_${formLang}`] || ''} onChange={e => setEditingEvent({...editingEvent, [`title_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input type="datetime-local" value={editingEvent.date || ''} onChange={e => setEditingEvent({...editingEvent, date: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input placeholder="URL imagen" value={editingEvent.image_url || ''} onChange={e => setEditingEvent({...editingEvent, image_url: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem' }}>
              <input type="checkbox" checked={editingEvent.is_past || false} onChange={e => setEditingEvent({...editingEvent, is_past: e.target.checked})} />
              ¿Evento pasado?
            </label>
            <textarea required={formLang === 'es'} placeholder={`Descripción (${formLang.toUpperCase()})`} value={editingEvent[`description_${formLang}`] || ''} onChange={e => setEditingEvent({...editingEvent, [`description_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc', gridColumn: '1 / -1', minHeight: '60px' }} />
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn-primary">Guardar</button>
            <button type="button" onClick={() => setEditingEvent(null)} className="btn-outline">Cancelar</button>
          </div>
        </form>
      )}

      {activeTab === 'recruitment' && editingRecruitment && (
        <form onSubmit={handleSaveRecruitment} style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #eaeaea' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{editingRecruitment.id ? 'Editar' : 'Añadir'} Plaza</h2>
          <LanguageTabs />
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <input required={formLang === 'es'} placeholder={`Instrumento (${formLang.toUpperCase()})`} value={editingRecruitment[`instrument_${formLang}`] || ''} onChange={e => setEditingRecruitment({...editingRecruitment, [`instrument_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input required type="number" placeholder="Cantidad de Plazas" value={editingRecruitment.count || ''} onChange={e => setEditingRecruitment({...editingRecruitment, count: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <textarea required={formLang === 'es'} placeholder={`Descripción (${formLang.toUpperCase()})`} value={editingRecruitment[`description_${formLang}`] || ''} onChange={e => setEditingRecruitment({...editingRecruitment, [`description_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc', gridColumn: '1 / -1', minHeight: '60px' }} />
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn-primary">Guardar</button>
            <button type="button" onClick={() => setEditingRecruitment(null)} className="btn-outline">Cancelar</button>
          </div>
        </form>
      )}

      {activeTab === 'musicians' && renderTable(data.musicians, [
        { key: 'name', label: 'Nombre' },
        { key: 'instrument', label: 'Instrumento', render: item => item.instrument_es || item.instrument || '' }
      ], activeTab)}
      {activeTab === 'events' && renderTable(data.events, [
        { key: 'title', label: 'Título', render: item => item.title_es || item.title || '' },
        { key: 'date', label: 'Fecha' },
        { key: 'is_past', label: 'Pasado' }
      ], activeTab)}
      {activeTab === 'recruitment' && renderTable(data.recruitment, [
        { key: 'instrument', label: 'Instrumento', render: item => item.instrument_es || item.instrument || '' },
        { key: 'count', label: 'Plazas' }
      ], activeTab)}
      {activeTab === 'sponsors' && renderTable(data.sponsors, [
        { key: 'logo', label: 'Logo', render: (item) => <img src={item.logo_url} alt="logo" style={{height: '30px', objectFit: 'contain'}} /> },
        { key: 'name', label: 'Nombre' },
        { key: 'description', label: 'Descripción', render: item => (item.description_es || item.description || '').length > 40 ? (item.description_es || item.description).substring(0, 40) + '...' : (item.description_es || item.description) }
      ], activeTab)}

      {activeTab === 'banners' && editingBanner && (
        <form onSubmit={handleSaveBanner} style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #eaeaea' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{editingBanner.id ? 'Editar' : 'Añadir'} Banner</h2>
          <LanguageTabs />
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <input required={formLang === 'es'} placeholder={`Título (${formLang.toUpperCase()})`} value={editingBanner[`title_${formLang}`] || ''} onChange={e => setEditingBanner({...editingBanner, [`title_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input required={formLang === 'es'} placeholder={`Texto botón (${formLang.toUpperCase()})`} value={editingBanner[`button_label_${formLang}`] || ''} onChange={e => setEditingBanner({...editingBanner, [`button_label_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            
            <input required placeholder="URL del botón" value={editingBanner.button_url || ''} onChange={e => setEditingBanner({...editingBanner, button_url: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input type="number" placeholder="Prioridad" value={editingBanner.priority || ''} onChange={e => setEditingBanner({...editingBanner, priority: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <select value={editingBanner.background_style || 'primary'} onChange={e => setEditingBanner({...editingBanner, background_style: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc', gridColumn: '1 / -1' }}>
              <option value="primary">Primario (Azul Marino)</option>
              <option value="secondary">Secundario (Dorado)</option>
              <option value="light">Claro (Gris)</option>
            </select>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem', gridColumn: '1 / -1' }}>
              <input type="checkbox" checked={editingBanner.is_active || false} onChange={e => setEditingBanner({...editingBanner, is_active: e.target.checked})} />
              ¿Activo?
            </label>
            <textarea required={formLang === 'es'} placeholder={`Mensaje (${formLang.toUpperCase()})`} value={editingBanner[`message_${formLang}`] || ''} onChange={e => setEditingBanner({...editingBanner, [`message_${formLang}`]: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc', gridColumn: '1 / -1', minHeight: '60px' }} />
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn-primary">Guardar</button>
            <button type="button" onClick={() => setEditingBanner(null)} className="btn-outline">Cancelar</button>
          </div>
        </form>
      )}

      {activeTab === 'banners' && renderTable(data.banners, [
        { key: 'title', label: 'Título', render: item => item.title_es || item.title || '' },
        { key: 'is_active', label: 'Estado', render: item => <span style={{ color: item.is_active ? 'green' : 'red', fontWeight: 600 }}>{item.is_active ? 'Activo' : 'Inactivo'}</span> },
        { key: 'priority', label: 'Prioridad' }
      ], activeTab)}

      {activeTab === 'admins' && editingAdmin && (
        <form onSubmit={handleSaveAdmin} style={{ backgroundColor: '#f9f9f9', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid #eaeaea' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '1.5rem' }}>{editingAdmin.id ? 'Editar' : 'Añadir'} Administrador</h2>
          <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <input required placeholder="Nombre Completo" value={editingAdmin.name} onChange={e => setEditingAdmin({...editingAdmin, name: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input required type="email" placeholder="Email" value={editingAdmin.email} onChange={e => setEditingAdmin({...editingAdmin, email: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input type="password" placeholder={editingAdmin.id ? "Nueva Contraseña (vacío=no cambiar)" : "Contraseña"} value={editingAdmin.password || ''} onChange={e => setEditingAdmin({...editingAdmin, password: e.target.value})} required={!editingAdmin.id} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
            <select value={editingAdmin.role || 'admin'} onChange={e => setEditingAdmin({...editingAdmin, role: e.target.value})} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }}>
              <option value="admin">Administrador</option>
              <option value="editor">Editor</option>
            </select>
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn-primary">Guardar</button>
            <button type="button" onClick={() => setEditingAdmin(null)} className="btn-outline">Cancelar</button>
          </div>
        </form>
      )}

      {activeTab === 'admins' && renderTable(data.admins, [
        { key: 'name', label: 'Nombre' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Rol', render: item => <span style={{ textTransform: 'capitalize' }}>{item.role || 'admin'}</span> }
      ], activeTab)}

    </div>
  );
};

export default AdminDashboard;
