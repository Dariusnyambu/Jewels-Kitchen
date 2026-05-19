import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, ArrowRight, Check } from 'lucide-react';
import { cateringServices } from '../data';
import MainLayout from '../layouts/MainLayout';

function ServiceCard({ service, index }) {
  const [open, setOpen] = useState(index < 2);

  return (
    <div className="reveal" style={{
      background: '#fff',
      border: '1.5px solid #E8E8E8',
      borderRadius: '12px',
      overflow: 'hidden',
      transition: 'all 0.3s cubic-bezier(.4,0,.2,1)',
      boxShadow: open ? '0 8px 32px rgba(232,57,46,0.08)' : 'none',
      borderColor: open ? 'rgba(232,57,46,0.25)' : '#E8E8E8',
    }}>
      {/* Header — always visible */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center',
          gap: '16px', padding: '20px 24px',
          background: 'none', border: 'none', cursor: 'pointer',
          textAlign: 'left',
          borderBottom: open ? '1.5px solid #F0F0F0' : 'none',
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
        onMouseLeave={e => e.currentTarget.style.background = 'none'}
      >
        <div style={{
          width: '50px', height: '50px', flexShrink: 0,
          background: open ? 'linear-gradient(135deg,#E8392E,#BF2219)' : '#F5F5F5',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '22px', transition: 'all 0.3s',
        }}>{service.emoji}</div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#0A0A0A', marginBottom: '3px' }}>
            {service.title}
          </h3>
          <span style={{ fontSize: '12px', color: '#E8392E', fontWeight: 600 }}>
            From KSh {service.startingPrice}{service.priceNote ? `/${service.priceNote}` : '/-/person'}
          </span>
        </div>
        <div style={{
          width: '32px', height: '32px',
          background: open ? 'rgba(232,57,46,0.08)' : '#F5F5F5',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: open ? '#E8392E' : '#888', flexShrink: 0, transition: 'all 0.25s',
        }}>
          {open ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
        </div>
      </button>

      {/* Expandable body */}
      <div style={{
        maxHeight: open ? '600px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.4s cubic-bezier(.4,0,.2,1)',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0' }}>
          {/* Image */}
          <div style={{ height: '240px', overflow: 'hidden' }}>
            <img src={service.image} alt={service.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
              onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              onError={e => { e.target.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=70'; }}
            />
          </div>

          {/* Content */}
          <div style={{ padding: '24px 28px' }}>
            <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.75, marginBottom: '18px', fontWeight: 300 }}>
              {service.description}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
              {service.features.map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Check size={14} style={{ color: '#E8392E', flexShrink: 0 }} />
                  <span style={{ fontSize: '13.5px', color: '#555', fontWeight: 300 }}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/contact" className="btn-primary" style={{ fontSize: '13px', padding: '10px 20px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                Book Now <ArrowRight size={13}/>
              </Link>
              <a href="https://wa.me/254717569672" className="btn-ghost" style={{ fontSize: '13px', padding: '10px 16px', textDecoration: 'none' }}>
                Get Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Catering() {
  return (
    <MainLayout>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <span className="section-tag" style={{ color: '#E8392E' }}>Catering Services</span>
          <h1 style={{ fontSize: 'clamp(34px,5vw,58px)', fontWeight: 900, lineHeight: 1.05, marginBottom: '14px', color: 'white' }}>
            Catering for Every <span style={{ color: '#E8392E' }}>Celebration</span>
          </h1>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, fontWeight: 300, marginTop: '12px', maxWidth: '580px' }}>
            From intimate family gatherings to grand wedding receptions — we craft extraordinary culinary experiences for every occasion.
          </p>
        </div>
      </div>

      {/* Intro stats */}
      <div style={{ background: '#FAFAFA', borderBottom: '1px solid #E8E8E8', padding: '28px 64px' }}>
        <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '14px', color: '#777', maxWidth: '440px', fontWeight: 300, lineHeight: 1.7 }}>
            Click any service below to explore the full details, pricing, and features. 
            <strong style={{ color: '#0A0A0A' }}> All packages include professional serving staff and chafing equipment.</strong>
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            {[{ n:'8', l:'Services' }, { n:'500+', l:'Events Done' }, { n:'4.9★', l:'Rating' }].map(s => (
              <div key={s.l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '28px', fontWeight: 900, color: '#E8392E' }}>{s.n}</div>
                <div style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services list — collapsible */}
      <section style={{ padding: '60px 64px 90px', background: '#FFFFFF' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '900px', margin: '0 auto' }}>
          {cateringServices.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{
          maxWidth: '900px', margin: '40px auto 0',
          padding: '36px 40px',
          background: 'linear-gradient(135deg,#E8392E,#BF2219)',
          borderRadius: '14px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '20px',
        }}>
          <div>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize: '22px', fontWeight: 700, color: 'white', marginBottom: '6px' }}>
              Not sure which service fits?
            </h3>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)', fontWeight: 300 }}>
              Call us and we'll design the perfect package for your event.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href="tel:0717569672" style={{
              background: 'white', color: '#E8392E', padding: '12px 24px',
              borderRadius: '6px', fontSize: '14px', fontWeight: 700,
              textDecoration: 'none',
            }}>📞 0717 569672</a>
            <a href="https://wa.me/254717569672" style={{
              background: 'rgba(255,255,255,0.15)', color: 'white',
              border: '1.5px solid rgba(255,255,255,0.4)',
              padding: '12px 24px', borderRadius: '6px', fontSize: '14px',
              fontWeight: 600, textDecoration: 'none',
            }}>💬 WhatsApp</a>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){
          section{padding:40px 20px 60px !important}
          div[style*="padding: '28px 64px'"]{padding:20px !important}
          div[style*="gridTemplateColumns: '1fr 1fr'"]{grid-template-columns:1fr !important}
        }
      `}</style>
    </MainLayout>
  );
}
