import { supabase } from './supabase';
import bcrypt from 'bcryptjs';

export const getLocalField = (item, field, lang) => {
  const currentLang = typeof lang === 'string' ? lang.split('-')[0] : 'es';
  return item[`${field}_${currentLang}`] || item[`${field}_es`] || item[field] || '';
};

const mockMusicians = [
  { id: 1, name: 'Elena García', instrument_es: 'Violín', bio_es: 'Concertmaster', photo_url: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400&q=80' },
  { id: 2, name: 'David Smith', instrument_es: 'Cello', bio_es: 'Principal Cello', photo_url: 'https://images.unsplash.com/photo-1549491136-1188339c9f0a?w=400&q=80' },
  { id: 3, name: 'Maria Lopez', instrument_es: 'Flauta', bio_es: 'Principal Flute', photo_url: 'https://images.unsplash.com/photo-1573871666457-7c7329118fc9?w=400&q=80' },
  { id: 4, name: 'John Doe', instrument_es: 'Trompeta', bio_es: 'Principal Trumpet', photo_url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&q=80' }
];

const mockEvents = [
  { id: 1, title_es: 'Concierto de Primavera', date: '2026-05-15T20:00:00Z', description_es: 'Nuestro concierto anual de primavera con obras de Mozart y Beethoven.', description_en: 'Our annual spring concert with works by Mozart and Beethoven.', image_url: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&q=80', is_past: false },
  { id: 2, title_es: 'Gala de Invierno', date: '2025-12-10T19:30:00Z', description_es: 'Clásicos navideños y favoritos festivos.', image_url: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80', is_past: true }
];

const mockRecruitment = [
  { id: 1, instrument_es: 'Violín', count: 2, description_es: 'Buscamos músicos nivel avanzado para la sección de primeros violines.' },
  { id: 2, instrument_es: 'Viola', count: 1, description_es: 'Nivel intermedio a avanzado.' }
];

const mockSponsors = [
  { 
    id: 1, 
    name: 'Institut français de Barcelone', 
    description_es: 'Soporte genial, la verdad', 
    logo_url: 'https://content-hub-assets.imgix.net/SktK593roXcJz5bZh3NofZPsG/media/institut-francais-de-barcelone.png-65b9f8f4f742e450', 
    website_url: 'https://www.institutfrancais.es/barcelona/',
    display_order: 1 
  }
];

const mockBanners = [
  {
    id: 1,
    title_es: '¡Audiciones 2026 Abiertas!',
    message_es: 'Estamos buscando violines y violas para la próxima temporada.',
    button_label_es: 'Únete a nosotros',
    button_url: '/join',
    is_active: true,
    priority: 1,
    background_style: 'primary'
  }
];

export let mockAdmins = [
  {
    id: 'admin_1',
    name: 'Isabelle Claret',
    email: 'isabelle.naveclaret@gmail.com',
    password_hash: '$2b$10$5NEqUe6VOtPIgwqEwZNmPetU5tP/0Ppy8hHhtQ8GvCRr1QDyhKoL.',
    role: 'admin',
    created_at: new Date().toISOString()
  }
];

export const loginAdmin = async (email, password) => {
  if (supabase) {
    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .single();
    if (data && bcrypt.compareSync(password, data.password_hash)) {
      const { password_hash, ...user } = data;
      return user;
    }
  }
  const admin = mockAdmins.find(a => a.email === email);
  if (admin && bcrypt.compareSync(password, admin.password_hash)) {
    const { password_hash, ...user } = admin;
    return user;
  }
  return null;
};

export const getAdmins = async () => {
  if (supabase) {
    const { data, error } = await supabase.from('admin_users').select('id, name, email, role, created_at').order('created_at', { ascending: true });
    if (!error && data && data.length > 0) return data;
  }
  return mockAdmins.map(({ password_hash, ...rest }) => rest);
};

export const saveAdmin = async (admin) => {
  if (supabase) {
    if (admin.id && typeof admin.id === 'string' && admin.id.includes('-')) {
      const { data, error } = await supabase.from('admin_users').update(admin).eq('id', admin.id).select('id, name, email, role, created_at');
      if (error) throw error;
      return data[0];
    } else {
      const newAdmin = { ...admin };
      delete newAdmin.id;
      const { data, error } = await supabase.from('admin_users').insert([newAdmin]).select('id, name, email, role, created_at');
      if (error) throw error;
      return data[0];
    }
  }
  return { ...admin, id: Date.now().toString(), created_at: new Date().toISOString() };
};

export const deleteAdmin = async (id) => {
  if (supabase) {
    const { error } = await supabase.from('admin_users').delete().eq('id', id);
    if (error) throw error;
  }
};

export const getMusicians = async () => {
  if (supabase) {
    const { data, error } = await supabase.from('musicians').select('*').order('created_at', { ascending: true });
    if (!error && data && data.length > 0) return data;
  }
  return mockMusicians;
};

export const saveMusician = async (musician) => {
  if (supabase) {
    if (musician.id && typeof musician.id === 'string' && musician.id.includes('-')) {
      // Update
      const { data, error } = await supabase.from('musicians').update(musician).eq('id', musician.id).select();
      if (error) throw error;
      return data[0];
    } else {
      // Insert
      const newMusician = { ...musician };
      delete newMusician.id;
      const { data, error } = await supabase.from('musicians').insert([newMusician]).select();
      if (error) throw error;
      return data[0];
    }
  }
  return { ...musician, id: Date.now().toString() };
};

export const deleteMusician = async (id) => {
  if (supabase) {
    const { error } = await supabase.from('musicians').delete().eq('id', id);
    if (error) throw error;
  }
};

export const getEvents = async () => {
  if (supabase) {
    const { data, error } = await supabase.from('events').select('*').order('date', { ascending: true });
    if (!error && data && data.length > 0) return data;
  }
  return mockEvents;
};

export const saveEvent = async (event) => {
  if (supabase) {
    if (event.id && typeof event.id === 'string' && event.id.includes('-')) {
      const { data, error } = await supabase.from('events').update(event).eq('id', event.id).select();
      if (error) throw error;
      return data[0];
    } else {
      const newEvent = { ...event };
      delete newEvent.id;
      const { data, error } = await supabase.from('events').insert([newEvent]).select();
      if (error) throw error;
      return data[0];
    }
  }
  return { ...event, id: Date.now().toString() };
};

export const deleteEvent = async (id) => {
  if (supabase) {
    const { error } = await supabase.from('events').delete().eq('id', id);
    if (error) throw error;
  }
};

export const getRecruitment = async () => {
  if (supabase) {
    const { data, error } = await supabase.from('recruitment').select('*');
    if (!error && data && data.length > 0) return data;
  }
  return mockRecruitment;
};

export const saveRecruitment = async (recruitment) => {
  if (supabase) {
    if (recruitment.id && typeof recruitment.id === 'string' && recruitment.id.includes('-')) {
      const { data, error } = await supabase.from('recruitment').update(recruitment).eq('id', recruitment.id).select();
      if (error) throw error;
      return data[0];
    } else {
      const newRecruitment = { ...recruitment };
      delete newRecruitment.id;
      const { data, error } = await supabase.from('recruitment').insert([newRecruitment]).select();
      if (error) throw error;
      return data[0];
    }
  }
  return { ...recruitment, id: Date.now().toString() };
};

export const deleteRecruitment = async (id) => {
  if (supabase) {
    const { error } = await supabase.from('recruitment').delete().eq('id', id);
    if (error) throw error;
  }
};

export const getSponsors = async () => {
  if (supabase) {
    const { data, error } = await supabase.from('sponsors').select('*').order('display_order', { ascending: true });
    if (!error && data && data.length > 0) return data;
  }
  return [...mockSponsors].sort((a, b) => a.display_order - b.display_order);
};

export const saveSponsor = async (sponsor) => {
  if (supabase) {
    if (sponsor.id && typeof sponsor.id === 'string' && sponsor.id.includes('-')) {
      const { data, error } = await supabase.from('sponsors').update(sponsor).eq('id', sponsor.id).select();
      if (error) throw error;
      return data[0];
    } else {
      const newSponsor = { ...sponsor };
      delete newSponsor.id;
      const { data, error } = await supabase.from('sponsors').insert([newSponsor]).select();
      if (error) throw error;
      return data[0];
    }
  }
  return { ...sponsor, id: Date.now().toString() };
};

export const deleteSponsor = async (id) => {
  if (supabase) {
    const { error } = await supabase.from('sponsors').delete().eq('id', id);
    if (error) throw error;
  }
};

export const getBanners = async () => {
  if (supabase) {
    const { data, error } = await supabase.from('banners').select('*').order('priority', { ascending: false });
    if (!error && data && data.length > 0) return data;
  }
  return [...mockBanners].sort((a, b) => b.priority - a.priority);
};

export const saveBanner = async (banner) => {
  if (supabase) {
    if (banner.id && typeof banner.id === 'string' && banner.id.includes('-')) {
      const { data, error } = await supabase.from('banners').update(banner).eq('id', banner.id).select();
      if (error) throw error;
      return data[0];
    } else {
      const newBanner = { ...banner };
      delete newBanner.id;
      const { data, error } = await supabase.from('banners').insert([newBanner]).select();
      if (error) throw error;
      return data[0];
    }
  }
  return { ...banner, id: Date.now().toString() };
};

export const deleteBanner = async (id) => {
  if (supabase) {
    const { error } = await supabase.from('banners').delete().eq('id', id);
    if (error) throw error;
  }
};

export const submitContact = async (messageData) => {
  if (supabase) {
    const { error } = await supabase.from('contact_messages').insert([{ name: messageData.name, email: messageData.email, message: messageData.message }]);
    if (error) console.error("Database insert error", error);
  }

  try {
    const admins = await getAdmins();
    const adminEmails = admins.map(a => a.email);
    
    const response = await fetch('http://localhost:3001/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...messageData,
        adminEmails
      })
    });
    
    if (response.ok) {
      const data = await response.json();
      return { success: true, mock: false };
    } else {
      console.error('Server format exception');
      return { success: false };
    }
  } catch (error) {
    console.error('Email dispatch error', error);
    return { success: true, mock: true }; // Fallback logically resolving to UI if server is totally dead
  }
};
