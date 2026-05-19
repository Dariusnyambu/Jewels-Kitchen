import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Award, Users, Star } from 'lucide-react';
import { testimonials } from '../data';
import MainLayout from '../layouts/MainLayout';

export default function About() {
  return (
    <MainLayout>
      <div className="page-hero">
        <div className="page-hero-inner">
          <span className="section-tag" style={{ color:'#E8392E' }}>Our Story</span>
          <h1 style={{ fontSize:'clamp(34px,5vw,58px)', fontWeight:900, lineHeight:1.05, color:'white', marginBottom:'14px' }}>
            About <span style={{ color:'#E8392E' }}>Jewels Kitchen</span>
          </h1>
          <div style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:'20px', color:'#C9A84C', margin:'14px 0 10px' }}>
            "Food is our love language."
          </div>
          <p style={{ fontSize:'15px', color:'rgba(255,255,255,0.6)', lineHeight:1.75, fontWeight:300, maxWidth:'520px' }}>
            Nairobi's premier catering and food delivery company. Passion on every plate.
          </p>
        </div>
      </div>

      {/* Story */}
      <section style={{ padding:'80px 64px', background:'#FFFFFF' }}>
        <div className="about-story-grid">
          <div>
            <span className="section-tag reveal">Who We Are</span>
            <h2 className="reveal" style={{ fontSize:'clamp(26px,3.5vw,42px)', fontWeight:700, lineHeight:1.15, color:'#0A0A0A', marginBottom:'14px' }}>
              Passion for Food,<br/>Born in <span style={{ color:'#E8392E' }}>Nairobi</span>
            </h2>
            <p className="reveal" style={{ fontSize:'15px', color:'#555', lineHeight:1.85, fontWeight:300, margin:'18px 0 16px' }}>
              Jewels Kitchen was founded on one simple belief — food has the power to bring people together, create joy, and make any occasion truly unforgettable. Starting from humble beginnings in Nairobi, we've grown into one of the city's most trusted catering and food delivery services.
            </p>
            <p className="reveal" style={{ fontSize:'15px', color:'#555', lineHeight:1.85, fontWeight:300, marginBottom:'28px' }}>
              Our chefs combine traditional Kenyan recipes — passed down through generations — with modern culinary techniques to create dishes that are both authentic and exceptional. Every meal is an act of love.
            </p>
            <div className="reveal" style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
              <Link to="/contact" className="btn-primary" style={{ textDecoration:'none' }}>Book With Us</Link>
              <Link to="/catering" className="btn-outline" style={{ textDecoration:'none' }}>Our Services</Link>
            </div>
          </div>

          <div className="reveal" style={{ position:'relative' }}>
            <img src="/images/hero-team.jpg" alt="Jewels Kitchen Team"
              style={{ width:'100%', height:'460px', objectFit:'cover', objectPosition:'center top', borderRadius:'14px', display:'block' }}
              onError={e=>{e.target.src='/images/team.jpg';}}
            />
            <div style={{
              position:'absolute', bottom:'-20px', right:'-20px',
              background:'linear-gradient(135deg,#E8392E,#BF2219)',
              padding:'20px 24px', borderRadius:'12px',
              boxShadow:'0 12px 32px rgba(232,57,46,0.35)',
            }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'34px', fontWeight:900, color:'white', lineHeight:1 }}>500+</div>
              <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.8)', letterSpacing:'0.5px', textTransform:'uppercase', marginTop:'4px' }}>Events Catered</div>
            </div>
            <div style={{
              position:'absolute', top:'20px', left:'-16px',
              background:'white', borderRadius:'10px', padding:'12px 16px',
              boxShadow:'0 8px 28px rgba(0,0,0,0.1)',
              border:'1.5px solid #E8E8E8',
            }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:'13px', color:'#E8392E', fontWeight:600 }}>
                "A Taste To Remember"
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding:'72px 64px', background:'#FAFAFA', borderTop:'1px solid #E8E8E8' }}>
        <div style={{ textAlign:'center', marginBottom:'48px' }}>
          <span className="section-tag reveal" style={{ display:'block' }}>Our Values</span>
          <h2 className="reveal" style={{ fontSize:'clamp(26px,3.5vw,42px)', fontWeight:700, color:'#0A0A0A' }}>
            What Drives <span style={{ color:'#E8392E' }}>Us</span>
          </h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'20px' }}>
          {[
            { icon:<Heart size={24}/>, title:'Made with Love', desc:'Every dish prepared with genuine care, warmth, and passion. Food is never just food to us.' },
            { icon:<Award size={24}/>, title:'Quality First', desc:'Only the finest local ingredients. The highest culinary standards maintained at every event.' },
            { icon:<Users size={24}/>, title:'Community Rooted', desc:'We support local farmers and celebrate Kenyan food culture in everything we do.' },
            { icon:<Star size={24}/>, title:'Client Excellence', desc:'Your satisfaction is our priority. We go above and beyond for every client, every time.' },
          ].map((v, i) => (
            <div key={v.title} className="card reveal" style={{ padding:'28px', animationDelay:`${i*0.1}s` }}>
              <div style={{
                width:'50px', height:'50px',
                background:'rgba(232,57,46,0.08)', border:'1px solid rgba(232,57,46,0.15)',
                borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center',
                color:'#E8392E', marginBottom:'16px',
              }}>{v.icon}</div>
              <h3 style={{ fontSize:'16px', fontWeight:700, color:'#0A0A0A', marginBottom:'8px' }}>{v.title}</h3>
              <p style={{ fontSize:'13.5px', color:'#777', lineHeight:1.7, fontWeight:300 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team photo strip */}
      <section style={{ padding:'0', overflow:'hidden', position:'relative', height:'360px' }}>
        <img src="/images/team.jpg" alt="Jewels Kitchen Staff"
          style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center 30%', display:'block' }}
        />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.5) 55%, rgba(10,10,10,0.2) 100%)' }}/>
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', padding:'0 64px' }}>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:'18px', color:'#C9A84C', marginBottom:'10px' }}>Our Promise</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(24px,4vw,42px)', fontWeight:900, color:'white', marginBottom:'14px', lineHeight:1.15 }}>
              "Every meal we cook<br/>is an act of love."
            </h2>
            <p style={{ fontSize:'15px', color:'rgba(255,255,255,0.65)', fontWeight:300, maxWidth:'420px', lineHeight:1.75 }}>
              Dressed in our brand colours, our team shows up with professionalism, pride, and passion at every event.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background:'#E8392E', padding:'56px 64px' }}>
        <div className="stats-grid">
          {[
            { n:'500+', l:'Events Catered' },
            { n:'10,000+', l:'Meals Delivered' },
            { n:'4.9/5', l:'Average Rating' },
            { n:'100%', l:'Satisfied Clients' },
          ].map(s => (
            <div key={s.l} className="reveal" style={{ textAlign:'center' }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'42px', fontWeight:900, color:'white' }}>{s.n}</div>
              <div style={{ fontSize:'12px', color:'rgba(255,255,255,0.7)', textTransform:'uppercase', letterSpacing:'1px', marginTop:'4px' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT CLIENTS SAY ── */}
      <section style={{ padding:'72px 64px', background:'#FAFAFA' }}>
        <div style={{ textAlign:'center', marginBottom:'48px' }}>
          <span className="section-tag reveal" style={{ display:'block' }}>Client Reviews</span>
          <h2 className="reveal" style={{ fontSize:'clamp(26px,3.5vw,42px)', fontWeight:700, color:'#0A0A0A' }}>
            What <span style={{ color:'#E8392E' }}>Clients</span> Say
          </h2>
          <p className="reveal" style={{ fontSize:'15px', color:'#777', maxWidth:'520px', margin:'12px auto 0', fontWeight:300, lineHeight:1.75 }}>
            Real stories from real clients — weddings, office catering, family events, and everyday deliveries.
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:'20px' }}>
          {testimonials.map((t, i) => (
            <div key={t.id} className="card reveal" style={{
              padding:'26px', animationDelay:`${i*0.08}s`,
              border: t.id === 6 ? '2px solid rgba(232,57,46,0.25)' : '1.5px solid #E8E8E8',
              boxShadow: t.id === 6 ? '0 8px 32px rgba(232,57,46,0.08)' : undefined,
            }}>
              <div className="stars" style={{ fontSize:'13px', marginBottom:'10px' }}>{'★'.repeat(t.rating)}</div>
              <p style={{ fontFamily:"'Playfair Display',serif", fontSize:'14.5px', color:'#333', lineHeight:1.8, fontStyle:'italic', marginBottom:'18px' }}>
                "{t.text}"
              </p>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', paddingTop:'14px', borderTop:'1px solid #F0F0F0' }}>
                <div style={{
                  width:'40px', height:'40px',
                  background: t.id === 6 ? 'linear-gradient(135deg,#E8392E,#BF2219)' : '#F0F0F0',
                  borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                  fontWeight:700, fontSize:'13px',
                  color: t.id === 6 ? 'white' : '#555',
                  flexShrink:0,
                }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize:'14px', fontWeight:700, color:'#0A0A0A' }}>{t.name}</div>
                  <div style={{ fontSize:'11.5px', color:'#E8392E', fontWeight:600 }}>{t.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .about-story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 72px;
          align-items: center;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 24px;
        }
        @media(max-width:900px){
          .about-story-grid{grid-template-columns:1fr !important;gap:40px !important}
          .stats-grid{grid-template-columns:repeat(2,1fr) !important}
        }
        @media(max-width:768px){
          section{padding:50px 20px !important}
          div[style*="padding: '0 64px'"]{padding:0 24px !important}
          div[style*="height: '460px'"]{height:280px !important}
          div[style*="height: '360px'"]{height:280px !important}
        }
      `}</style>
    </MainLayout>
  );
}
