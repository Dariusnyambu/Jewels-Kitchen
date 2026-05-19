import React, { useState, useEffect } from 'react';
import { X, ZoomIn, Users } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';

const allGallery = [
  // Weddings
  { id:1, label:'Wedding Buffet Spread', category:'Weddings', image:'/images/buffet-spread.jpg' },
  { id:2, label:'Elegant Buffet Setup', category:'Weddings', image:'/images/outdoor-buffet.jpg' },
  { id:3, label:'Chafing Dishes Setup', category:'Weddings', image:'/images/chafing-setup.jpg' },
  { id:4, label:'Full Wedding Display', category:'Weddings', image:'/images/buffet-food.jpg' },

  // Kenyan Dishes
  { id:5, label:'Chapati & Beef Stew', category:'Kenyan Dishes', image:'/images/chapati-beef.jpg' },
  { id:6, label:'Fries & Beef Stir Fry', category:'Kenyan Dishes', image:'/images/fries-beef.jpg' },
  { id:7, label:'Beef Stew & Rice', category:'Kenyan Dishes', image:'/images/beef-rice.jpg' },
  { id:8, label:'Full Kenyan Plate', category:'Kenyan Dishes', image:'/images/full-plate.jpg' },
  { id:9, label:'Biryani', category:'Kenyan Dishes', image:'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700&q=80' },
  { id:10, label:'Pilau Rice', category:'Kenyan Dishes', image:'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=700&q=80' },
  { id:11, label:'Fried Chicken', category:'Kenyan Dishes', image:'https://images.unsplash.com/photo-1562967914-608f82629710?w=700&q=80' },
  { id:12, label:'Samosas', category:'Kenyan Dishes', image:'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700&q=80' },

  // Corporate
  { id:13, label:'Corporate Event Setup', category:'Corporate', image:'/images/staff-setup.jpg' },
  { id:14, label:'Professional Buffet Service', category:'Corporate', image:'https://images.unsplash.com/photo-1555244162-803834f70033?w=700&q=80' },
  { id:15, label:'Conference Catering', category:'Corporate', image:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80' },
  { id:16, label:'Team Lunch Service', category:'Corporate', image:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80' },

  // Outdoor
  { id:17, label:'Outdoor Buffet Line', category:'Outdoor', image:'/images/outdoor-buffet.jpg' },
  { id:18, label:'Garden Event Catering', category:'Outdoor', image:'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80' },
  { id:19, label:'Open Air Setup', category:'Outdoor', image:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&q=80' },
];

const cats = ['All', 'Weddings', 'Kenyan Dishes', 'Corporate', 'Outdoor', 'Our Team'];

// Placeholder card for "Our Team"
function TeamPlaceholder({ label }) {
  return (
    <div style={{
      borderRadius: '12px', overflow: 'hidden',
      border: '2px dashed #E8E8E8', aspectRatio: '4/3',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#FAFAFA', gap: '10px',
    }}>
      <div style={{
        width: '52px', height: '52px', borderRadius: '50%',
        background: 'rgba(232,57,46,0.08)', border: '2px dashed rgba(232,57,46,0.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Users size={22} style={{ color: 'rgba(232,57,46,0.4)' }} />
      </div>
      <div style={{ textAlign: 'center', padding: '0 20px' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>{label}</div>
        <div style={{ fontSize: '11px', color: '#CCC', fontWeight: 300 }}>Photo coming soon</div>
      </div>
    </div>
  );
}

const teamPlaceholders = [
  'Team Member', 'Team Member', 'Team Member', 'Team Member',
];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const filtered = active === 'All' ? allGallery : allGallery.filter(g => g.category === active);

  const openLightbox = (img, idx) => { setLightbox(img); setLightboxIdx(idx); };
  const prev = () => { const i = (lightboxIdx - 1 + filtered.length) % filtered.length; setLightbox(filtered[i]); setLightboxIdx(i); };
  const next = () => { const i = (lightboxIdx + 1) % filtered.length; setLightbox(filtered[i]); setLightboxIdx(i); };

  useEffect(() => {
    const fn = e => {
      if (!lightbox) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [lightbox, lightboxIdx, filtered]);

  return (
    <MainLayout>
      <div className="page-hero">
        <div className="page-hero-inner" style={{ textAlign: 'center', width: '100%' }}>
          <span className="section-tag" style={{ display: 'block', color: '#E8392E' }}>Gallery</span>
          <h1 style={{ fontSize: 'clamp(34px,5vw,58px)', fontWeight: 900, lineHeight: 1.05, color: 'white', marginBottom: '14px' }}>
            Moments of <span style={{ color: '#E8392E' }}>Excellence</span>
          </h1>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, fontWeight: 300, maxWidth: '480px', margin: '12px auto 0' }}>
            A visual journey through our events, dishes, and celebrations.
          </p>
        </div>
      </div>

      {/* Filter */}
      <div style={{
        background: '#FFFFFF', borderBottom: '1.5px solid #E8E8E8',
        padding: '14px 64px', position: 'sticky', top: '68px', zIndex: 50,
        display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
      }}>
        {cats.map(cat => (
          <button key={cat} onClick={() => setActive(cat)} style={{
            padding: '6px 16px',
            background: active === cat ? '#E8392E' : '#F5F5F5',
            color: active === cat ? 'white' : '#555',
            border: active === cat ? '1.5px solid #E8392E' : '1.5px solid #E8E8E8',
            borderRadius: '20px', cursor: 'pointer',
            fontSize: '12px', fontWeight: 600, transition: 'all 0.2s',
            fontFamily: "'DM Sans',sans-serif",
          }}>{cat}</button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#AAA' }}>
          {active === 'Our Team' ? `${teamPlaceholders.length} placeholders` : `${filtered.length} photos`}
        </span>
      </div>

      {/* Grid */}
      <section style={{ padding: '36px 64px 90px', background: '#FAFAFA' }}>

        {/* Our Team — placeholder only */}
        {active === 'Our Team' ? (
          <div>
            <div style={{ textAlign: 'center', padding: '24px 20px 36px', background: 'white', borderRadius: '14px', border: '1.5px solid #E8E8E8', marginBottom: '24px' }}>
              <div style={{ width: '56px', height: '56px', background: 'rgba(232,57,46,0.07)', border: '2px dashed rgba(232,57,46,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                <Users size={24} style={{ color: '#E8392E' }} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '20px', fontWeight: 700, color: '#0A0A0A', marginBottom: '8px' }}>Our Team Photos</h3>
              <p style={{ fontSize: '14px', color: '#888', fontWeight: 300, maxWidth: '400px', margin: '0 auto' }}>
                Team photos are coming soon. Placeholder cards are shown below. Content will be updated by the team.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '14px' }}>
              {teamPlaceholders.map((label, i) => (
                <TeamPlaceholder key={i} label={label} />
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: '14px' }}>
            {filtered.map((img, i) => (
              <div key={img.id} onClick={() => openLightbox(img, i)}
                className="reveal"
                style={{
                  overflow: 'hidden', borderRadius: '12px',
                  cursor: 'pointer', position: 'relative',
                  aspectRatio: '4/3', border: '1.5px solid #E8E8E8',
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                <img src={img.image} alt={img.label}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', display: 'block' }}
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=70'; }}
                  loading="lazy"
                />
                <div className="gallery-overlay" style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(10,10,10,0)',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.3s',
                }}>
                  <ZoomIn size={26} style={{ color: 'white', opacity: 0, transition: 'opacity 0.25s', marginBottom: '6px' }} className="gallery-zoom" />
                  <div className="gallery-label-text" style={{ opacity: 0, transition: 'opacity 0.25s', textAlign: 'center', padding: '0 12px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: 'white' }}>{img.label}</div>
                    <div style={{ fontSize: '11px', color: '#E8392E', marginTop: '2px', fontWeight: 600 }}>{img.category}</div>
                  </div>
                </div>
                <div style={{ position: 'absolute', bottom: '8px', right: '8px', background: 'rgba(255,255,255,0.9)', fontSize: '10px', fontWeight: 600, color: '#555', padding: '3px 9px', borderRadius: '20px' }}>
                  {img.category}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div onClick={() => setLightbox(null)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.94)',
          zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px',
        }}>
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(232,57,46,0.85)', border: 'none', color: 'white', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 1001 }}><X size={18} /></button>
          <button onClick={e => { e.stopPropagation(); prev(); }} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '22px' }}>‹</button>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: '860px', width: '100%' }}>
            <img src={lightbox.image} alt={lightbox.label} style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '8px', display: 'block' }} />
            <div style={{ textAlign: 'center', marginTop: '14px' }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '20px', fontWeight: 700, color: 'white' }}>{lightbox.label}</div>
              <div style={{ fontSize: '12px', color: '#E8392E', marginTop: '4px', fontWeight: 600 }}>{lightbox.category}</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>{lightboxIdx + 1} / {filtered.length}</div>
            </div>
          </div>
          <button onClick={e => { e.stopPropagation(); next(); }} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '22px' }}>›</button>
        </div>
      )}

      <style>{`
        .gallery-overlay:hover { background: rgba(10,10,10,0.55) !important; }
        .gallery-overlay:hover .gallery-zoom { opacity: 1 !important; }
        .gallery-overlay:hover .gallery-label-text { opacity: 1 !important; }
        .gallery-overlay:hover + img, .gallery-overlay:hover ~ img { transform: scale(1.07); }
        @media(max-width:768px){
          section{padding:24px 16px 60px !important}
          div[style*="padding: '14px 64px'"]{padding:12px 16px !important}
        }
      `}</style>
    </MainLayout>
  );
}
