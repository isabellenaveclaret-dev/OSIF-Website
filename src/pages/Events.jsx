import React, { useEffect, useState } from 'react';
import { getEvents, getLocalField } from '../lib/api';
import { useTranslation } from 'react-i18next';

const Events = () => {
  const { t, i18n } = useTranslation();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  const upcomingEvents = events.filter(e => !e.is_past);
  const pastEvents = events.filter(e => e.is_past);

  const EventCard = ({ event }) => (
    <div style={{ display: 'flex', gap: '2rem', backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
      {event.image_url && <img src={event.image_url} alt={event.title} style={{ width: '200px', height: '140px', objectFit: 'cover', borderRadius: '4px' }} />}
      <div style={{ flex: 1, minWidth: '300px' }}>
        <p style={{ color: 'var(--secondary-color)', fontWeight: 600, margin: '0 0 0.5rem', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>
          {new Date(event.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
        </p>
        <h3 className="serif-font" style={{ margin: '0 0 1rem', fontSize: '1.6rem', color: 'var(--primary-color)' }}>{getLocalField(event, 'title', i18n.language)}</h3>
        <p style={{ color: 'var(--text-light)', margin: 0, lineHeight: 1.6 }}>{getLocalField(event, 'description', i18n.language)}</p>
      </div>
    </div>
  );

  return (
    <div className="container section-padding">
      <h1 className="serif-font" style={{ color: 'var(--primary-color)', textAlign: 'center', marginBottom: '4rem', fontSize: '3rem' }}>{t('events.title')}</h1>
      
      <section style={{ marginBottom: '5rem' }}>
        <h2 className="serif-font" style={{ fontSize: '2rem', borderBottom: '2px solid var(--secondary-color)', paddingBottom: '0.5rem', display: 'inline-block', color: 'var(--primary-color)' }}>{t('events.upcoming')}</h2>
        <div style={{ marginTop: '2.5rem' }}>
          {upcomingEvents.length > 0 ? upcomingEvents.map(e => <EventCard key={e.id} event={e} />) : <p style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>{t('events.no_upcoming')}</p>}
        </div>
      </section>

      <section>
        <h2 className="serif-font" style={{ fontSize: '2rem', borderBottom: '2px solid #eaeaea', paddingBottom: '0.5rem', display: 'inline-block', color: 'var(--text-light)' }}>{t('events.past')}</h2>
        <div style={{ marginTop: '2.5rem', opacity: 0.8 }}>
          {pastEvents.length > 0 ? pastEvents.map(e => <EventCard key={e.id} event={e} />) : <p style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>{t('events.no_past')}</p>}
        </div>
      </section>
    </div>
  );
};

export default Events;
