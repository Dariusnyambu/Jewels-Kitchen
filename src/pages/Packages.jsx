import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Star } from 'lucide-react';
import { packages } from '../data';
import MainLayout from '../layouts/MainLayout';

export default function Packages() {
  return (
    <MainLayout>
      <div className="page-hero">
        <div className="page-hero-inner" style={{ textAlign: 'center', width: '100%' }}>
          <span className="section-tag" style={{ display: 'block', textAlign: 'center', color: '#E8392E' }}>Meal Packages</span>
          <h1 style={{ fontSize: 'clamp(34px,5vw,58px)', fontWeight: 900, lineHeight: 1.05, color: 'white', marginBottom: '14px' }}>
            Choose Your <span style={{ color: '#E8392E' }}>Perfect Package</span>
          </h1>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, fontWeight: 300, maxWidth: '520px', margin: '12px auto 0' }}>
            Authentic Kenyan cuisine, thoughtfully curated. Every package includes professional serving staff.
          </p>
        </div>
      </div>

      {/* Package cards */}
      <section style={{ padding: '70px 64px 90px', background: '#FAFAFA' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '24px', maxWidth: '1080px', margin: '0 auto' }}>
          {packages.map((pkg, i) => (
            <div key={pkg.id} className="reveal" style={{
              background: '#fff',
              border: pkg.popular ? '2px solid #E8392E' : '1.5px solid #E8E8E8',
              borderRadius: '14px', overflow: 'hidden',
              boxShadow: pkg.popular ? '0 16px 50px rgba(232,57,46,0.14)' : '0 4px 16px rgba(0,0,0,0.04)',
              position: 'relative',
              transition: 'all 0.3s',
              animationDelay: `${i * 0.12}s`,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = pkg.popular ? '0 24px 60px rgba(232,57,46,0.2)' : '0 16px 48px rgba(0,0,0,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = pkg.popular ? '0 16px 50px rgba(232,57,46,0.14)' : '0 4px 16px rgba(0,0,0,0.04)'; }}
            >
              {pkg.popular && (
                <div style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: '#C9A84C', color: '#0A0A0A',
                  fontSize: '10px', fontWeight: 800, padding: '4px 12px',
                  borderRadius: '20px', letterSpacing: '1px', textTransform: 'uppercase',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}>
                  <Star size={9} fill="#0A0A0A"/> Most Popular
                </div>
              )}

              {/* Photo */}
              <div style={{ height: '190px', overflow: 'hidden', position: 'relative' }}>
                <img src={pkg.image} alt={pkg.tier}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  onError={e => { e.target.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=70'; }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,10,10,0.75),transparent 60%)' }}/>
                <div style={{ position: 'absolute', bottom: '14px', left: '18px' }}>
                  <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: pkg.color, fontWeight: 700, marginBottom: '2px' }}>
                    {pkg.tier} Tier
                  </div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', fontWeight: 700, color: 'white' }}>
                    {pkg.tier} Package
                  </div>
                </div>
              </div>

              {/* Price */}
              <div style={{
                padding: '18px 22px 14px',
                background: pkg.popular ? 'rgba(232,57,46,0.04)' : '#FAFAFA',
                borderBottom: '1px solid #F0F0F0',
                display: 'flex', alignItems: 'baseline', gap: '4px',
              }}>
                <span style={{ fontSize: '13px', color: '#888' }}>KSh</span>
                <strong style={{ fontFamily: "'Playfair Display',serif", fontSize: '40px', fontWeight: 900, color: '#E8392E', lineHeight: 1 }}>
                  {pkg.price}
                </strong>
                <span style={{ fontSize: '13px', color: '#888' }}>/- per person</span>
                <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#888', background: '#F0F0F0', padding: '3px 10px', borderRadius: '20px' }}>
                  👥 {pkg.capacity}
                </span>
              </div>

              {/* Meals */}
              <div style={{ padding: '18px 22px' }}>
                <div style={{ fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: '#999', marginBottom: '12px', fontWeight: 700 }}>Meals Included</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 10px', marginBottom: '16px' }}>
                  {pkg.meals.map(m => (
                    <div key={m} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', color: '#444', fontWeight: 300 }}>
                      <div style={{ width: '4px', height: '4px', background: '#E8392E', borderRadius: '50%', flexShrink: 0 }}/>
                      {m}
                    </div>
                  ))}
                </div>

                <div style={{ borderTop: '1px solid #F0F0F0', paddingTop: '14px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: '#999', marginBottom: '10px', fontWeight: 700 }}>Also Includes</div>
                  {pkg.includes.map(inc => (
                    <div key={inc} style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '6px' }}>
                      <Check size={12} style={{ color: '#E8392E', flexShrink: 0 }}/>
                      <span style={{ fontSize: '12.5px', color: '#555', fontWeight: 300 }}>{inc}</span>
                    </div>
                  ))}
                </div>

                <Link to="/contact" className="btn-primary" style={{
                  display: 'block', width: '100%', textAlign: 'center',
                  textDecoration: 'none', borderRadius: '8px', padding: '13px',
                }}>
                  Book {pkg.tier} Package
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Custom CTA */}
        <div style={{
          maxWidth: '1080px', margin: '36px auto 0',
          padding: '32px 40px', background: '#fff',
          border: '1.5px solid #E8E8E8', borderRadius: '14px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '20px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
        }}>
          <div>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '20px', fontWeight: 700, color: '#0A0A0A', marginBottom: '6px' }}>
              Need a <span style={{ color: '#E8392E' }}>Custom Package?</span>
            </h3>
            <p style={{ fontSize: '13.5px', color: '#777', fontWeight: 300 }}>
              Large events, special dietary needs, or a unique theme — we'll design it for you.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href="tel:0717569672" className="btn-primary" style={{ textDecoration: 'none', fontSize: '13px', padding: '11px 22px' }}>
              📞 0717 569672
            </a>
            <a href="https://wa.me/254717569672" className="btn-outline" style={{ textDecoration: 'none', fontSize: '13px', padding: '10px 20px' }}>
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>

      <style>{`@media(max-width:768px){section{padding:40px 20px 60px !important}}`}</style>
    </MainLayout>
  );
}
