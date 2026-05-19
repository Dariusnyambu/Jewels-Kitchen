import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChefHat, Truck, Calendar, ShoppingCart } from 'lucide-react';
import { testimonials, kenyanMeals } from '../data';
import { useCart } from '../context/CartContext';
import MainLayout from '../layouts/MainLayout';

export default function Home() {
  const { addItem, totalItems } = useCart();

  return (
    <MainLayout>

      {/* ── HERO ── */}
      <section style={{
        paddingTop:'68px', minHeight:'100vh',
        display:'flex', alignItems:'stretch',
        background:'#FFFFFF', overflow:'hidden',
      }}>
        {/* Left — text */}
        <div style={{ flex:1, display:'flex', alignItems:'center', padding:'80px 60px 80px 64px' }}>
          <div style={{ maxWidth:'560px' }}>

            <div className="live-badge anim-fade-in" style={{ marginBottom:'22px' }}>
              <div className="live-dot"/>
              🇰🇪 Nairobi's Premier Catering
            </div>

            <div className="anim-fade-up d1" style={{
              fontFamily:"'Playfair Display',serif", fontStyle:'italic',
              fontSize:'18px', color:'#E8392E', marginBottom:'14px', fontWeight:600,
            }}>
              "Food is our love language."
            </div>

            <h1 className="anim-fade-up d2" style={{
              fontSize:'clamp(40px,5.5vw,68px)',
              fontWeight:900, lineHeight:1.05,
              color:'#0A0A0A', marginBottom:'20px', letterSpacing:'-1.5px',
            }}>
              Exceptional<br/>
              Catering for<br/>
              <span style={{ color:'#E8392E' }}>Every</span> Occasion
            </h1>

            <p className="anim-fade-up d3" style={{
              fontSize:'16px', color:'#555', lineHeight:1.8,
              marginBottom:'34px', fontWeight:300,
            }}>
              From weddings to office lunches, Jewels Kitchen delivers unforgettable meals across Kenya. Authentic flavours, professional service, delivered with love.
            </p>

            <div className="anim-fade-up d4" style={{ display:'flex', gap:'12px', flexWrap:'wrap', marginBottom:'40px' }}>
              <Link to="/contact" className="btn-primary" style={{ display:'inline-flex', alignItems:'center', gap:'7px', textDecoration:'none' }}>
                Book Catering <ArrowRight size={15}/>
              </Link>
              <Link to="/packages" className="btn-outline" style={{ textDecoration:'none' }}>View Packages</Link>
              <Link to="/menu" className="btn-ghost" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', gap:'6px' }}>
                <ShoppingCart size={14}/> Order Food
              </Link>
            </div>

            <div className="anim-fade-up d5" style={{
              display:'flex', gap:'32px', flexWrap:'wrap',
              paddingTop:'28px', borderTop:'1.5px solid #F0F0F0',
            }}>
              {[
                { num:'500+', label:'Events Catered' },
                { num:'10K+', label:'Meals Delivered' },
                { num:'4.9★', label:'Client Rating' },
              ].map(s=>(
                <div key={s.label}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'26px', fontWeight:900, color:'#E8392E' }}>{s.num}</div>
                  <div style={{ fontSize:'11px', color:'#888', letterSpacing:'0.5px', textTransform:'uppercase', fontWeight:500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — team photo */}
        <div className="anim-slide-l" style={{ flex:1, position:'relative', overflow:'hidden', minHeight:'100%' }}>
          <img src="/images/hero-team.jpg" alt="Jewels Kitchen Team"
            style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top' }}
          />
          {/* Blend left edge */}
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.2) 30%, transparent 55%)' }}/>

          {/* Logo watermark overlay */}
          <div style={{ position:'absolute', top:'20px', right:'20px', opacity:0.12 }}>
            <img src="/images/logo.png" alt="" style={{ width:'80px', height:'80px', objectFit:'contain' }}/>
          </div>

          {/* Floating delivery card */}
          <div className="anim-float" style={{
            position:'absolute', bottom:'80px', left:'24px',
            background:'white', borderRadius:'12px', padding:'14px 18px',
            boxShadow:'0 12px 40px rgba(0,0,0,0.13)',
            border:'1px solid #F0F0F0', minWidth:'200px',
          }}>
            <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'6px' }}>
              <div style={{
                width:'32px', height:'32px',
                background:'linear-gradient(135deg,#E8392E,#BF2219)',
                borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px',
              }}>🍽</div>
              <div>
                <div style={{ fontSize:'12px', fontWeight:700, color:'#0A0A0A' }}>Order Ready</div>
                <div style={{ fontSize:'11px', color:'#888' }}>Pilau + Nyama Choma</div>
              </div>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={{ fontSize:'11.5px', color:'#555' }}>Est. delivery: 25 min</span>
              <span style={{ fontSize:'11px', fontWeight:700, color:'#25D366', background:'rgba(37,211,102,0.1)', padding:'2px 8px', borderRadius:'4px' }}>
                On Way 🛵
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUE STRIP ── */}
      <section style={{ background:'#0A0A0A', padding:'0' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)' }}>
          {[
            { icon:<ChefHat size={22}/>, title:'Authentic Kenyan Cuisine', desc:'Traditional recipes crafted with the finest locally-sourced ingredients.' },
            { icon:<Truck size={22}/>, title:'Same-Day Delivery', desc:'Hot, fresh meals delivered to homes, offices and events across Nairobi.' },
            { icon:<Calendar size={22}/>, title:'Seamless Event Catering', desc:'End-to-end management — from menu design to full setup and service.' },
          ].map((v,i)=>(
            <div key={v.title} className="reveal" style={{
              padding:'40px 36px',
              borderRight: i<2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              transition:'background 0.2s',
            }}
              onMouseEnter={e=>{e.currentTarget.style.background='rgba(232,57,46,0.06)';}}
              onMouseLeave={e=>{e.currentTarget.style.background='transparent';}}
            >
              <div style={{ width:'46px', height:'46px', background:'rgba(232,57,46,0.12)', border:'1px solid rgba(232,57,46,0.2)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', color:'#E8392E', marginBottom:'16px' }}>
                {v.icon}
              </div>
              <h3 style={{ fontSize:'17px', fontWeight:700, marginBottom:'8px', color:'white' }}>{v.title}</h3>
              <p style={{ fontSize:'13.5px', color:'rgba(255,255,255,0.45)', lineHeight:1.65, fontWeight:300 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── POPULAR MEALS ── */}
      <section style={{ padding:'88px 64px', background:'#FFFFFF' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'50px', flexWrap:'wrap', gap:'14px' }}>
          <div>
            <span className="section-tag reveal">Popular Dishes</span>
            <h2 className="reveal" style={{ fontSize:'clamp(28px,4vw,46px)', fontWeight:700, lineHeight:1.1, color:'#0A0A0A' }}>
              Our <span style={{ color:'#E8392E' }}>Signature</span> Meals
            </h2>
          </div>
          <Link to="/menu" className="btn-outline reveal" style={{ fontSize:'13px', padding:'10px 20px', textDecoration:'none' }}>
            Full Menu <ArrowRight size={14} style={{ display:'inline', marginLeft:'4px', verticalAlign:'middle' }}/>
          </Link>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:'18px' }}>
          {kenyanMeals.slice(0,6).map((meal,i)=>(
            <div key={meal.id} className="card reveal" style={{ animationDelay:`${i*0.08}s` }}>
              <div style={{ height:'180px', overflow:'hidden' }}>
                <img src={meal.image} alt={meal.name}
                  style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.45s', display:'block' }}
                  onMouseEnter={e=>e.target.style.transform='scale(1.07)'}
                  onMouseLeave={e=>e.target.style.transform='scale(1)'}
                  onError={e=>{e.target.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=70';}}
                  loading="lazy"
                />
              </div>
              <div style={{ padding:'16px' }}>
                <h4 style={{ fontSize:'15px', fontWeight:700, color:'#0A0A0A', marginBottom:'5px' }}>{meal.name}</h4>
                <p style={{ fontSize:'12.5px', color:'#777', lineHeight:1.55, marginBottom:'12px', fontWeight:300 }}>
                  {meal.description.slice(0,68)}...
                </p>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ color:'#E8392E', fontWeight:800, fontSize:'15px' }}>KSh {meal.price}/-</span>
                  <Link to="/menu" style={{
                    fontSize:'12px', color:'#E8392E', textDecoration:'none',
                    fontWeight:600, display:'flex', alignItems:'center', gap:'4px',
                    padding:'5px 10px', background:'rgba(232,57,46,0.07)', borderRadius:'5px',
                  }}>
                    <ShoppingCart size={12}/> Order
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BRAND STATEMENT ── */}
      <section style={{ background:'linear-gradient(135deg,#E8392E 0%,#BF2219 100%)', padding:'88px 64px', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-60px', right:'-60px', width:'300px', height:'300px', background:'rgba(255,255,255,0.04)', borderRadius:'50%', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'-40px', left:'-40px', width:'200px', height:'200px', background:'rgba(255,255,255,0.04)', borderRadius:'50%', pointerEvents:'none' }}/>
        {/* Logo in brand strip */}
        <div style={{ position:'absolute', top:'50%', right:'80px', transform:'translateY(-50%)', opacity:0.1 }}>
          <img src="/images/logo.png" alt="" style={{ width:'120px', height:'120px', objectFit:'contain', filter:'brightness(10)' }}/>
        </div>
        <div style={{ position:'relative', zIndex:2 }}>
          <h2 className="reveal" style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(28px,5vw,54px)', fontWeight:900, color:'white', marginBottom:'16px', lineHeight:1.15 }}>
            "Food is our love language."
          </h2>
          <p className="reveal" style={{ fontSize:'16px', color:'rgba(255,255,255,0.78)', maxWidth:'560px', margin:'0 auto 32px', fontWeight:300, lineHeight:1.8 }}>
            At Jewels Kitchen, every dish we prepare carries warmth, care, and a deep passion for authentic Kenyan cuisine. We don't just cater events — we create memories.
          </p>
          <div className="reveal" style={{ display:'flex', justifyContent:'center', gap:'12px', flexWrap:'wrap' }}>
            <Link to="/about" style={{ background:'white', color:'#E8392E', padding:'13px 28px', borderRadius:'6px', fontSize:'14px', fontWeight:700, textDecoration:'none' }}>Our Story</Link>
            <Link to="/contact" style={{ border:'2px solid rgba(255,255,255,0.5)', color:'white', padding:'12px 26px', borderRadius:'6px', fontSize:'14px', fontWeight:600, textDecoration:'none' }}>Book Now</Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section style={{ padding:'88px 64px', background:'#FAFAFA' }}>
        <div style={{ textAlign:'center', marginBottom:'50px' }}>
          <span className="section-tag reveal" style={{ display:'block' }}>What We Do</span>
          <h2 className="reveal" style={{ fontSize:'clamp(28px,4vw,46px)', fontWeight:700, color:'#0A0A0A' }}>
            Catering for <span style={{ color:'#E8392E' }}>Every Celebration</span>
          </h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:'20px' }}>
          {[
            { emoji:'💒', title:'Wedding Catering', desc:'Magical wedding feasts from intimate ceremonies to grand receptions.', price:'From KSh 1,200/-' },
            { emoji:'🏢', title:'Corporate Events', desc:'Professional catering for boardroom lunches, conferences, and galas.', price:'From KSh 800/-' },
            { emoji:'🎂', title:'Birthday Parties', desc:'Vibrant, celebration-ready menus for parties of all sizes.', price:'From KSh 750/-' },
            { emoji:'🌿', title:'Outdoor Events', desc:'Full mobile kitchen setup for garden parties and outdoor venues.', price:'Custom Quote' },
          ].map(s=>(
            <div key={s.title} className="card reveal" style={{ padding:'28px', cursor:'pointer' }}>
              <div style={{ fontSize:'32px', marginBottom:'14px' }}>{s.emoji}</div>
              <h3 style={{ fontSize:'17px', fontWeight:700, color:'#0A0A0A', marginBottom:'8px' }}>{s.title}</h3>
              <p style={{ fontSize:'13.5px', color:'#777', lineHeight:1.65, marginBottom:'14px', fontWeight:300 }}>{s.desc}</p>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:'13px', color:'#E8392E', fontWeight:700 }}>{s.price}</span>
                <Link to="/catering" style={{ fontSize:'12px', color:'#E8392E', fontWeight:600, textDecoration:'none', display:'flex', alignItems:'center', gap:'4px' }}>
                  Details <ArrowRight size={12}/>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:'center', marginTop:'32px' }}>
          <Link to="/catering" className="btn-outline" style={{ textDecoration:'none' }}>View All Services</Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding:'88px 64px', background:'#FFFFFF' }}>
        <div style={{ textAlign:'center', marginBottom:'50px' }}>
          <span className="section-tag reveal" style={{ display:'block' }}>Reviews</span>
          <h2 className="reveal" style={{ fontSize:'clamp(28px,4vw,46px)', fontWeight:700, color:'#0A0A0A' }}>
            What <span style={{ color:'#E8392E' }}>Clients</span> Say
          </h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))', gap:'20px' }}>
          {testimonials.slice(0,3).map((t,i)=>(
            <div key={t.id} className="card reveal" style={{ padding:'28px', animationDelay:`${i*0.1}s` }}>
              <div className="stars" style={{ marginBottom:'12px', fontSize:'14px' }}>{'★'.repeat(t.rating)}</div>
              <p style={{ fontFamily:"'Playfair Display',serif", fontSize:'15px', color:'#333', lineHeight:1.75, fontStyle:'italic', marginBottom:'20px' }}>
                "{t.text.slice(0,130)}..."
              </p>
              <div style={{ display:'flex', alignItems:'center', gap:'11px', paddingTop:'16px', borderTop:'1px solid #F0F0F0' }}>
                <div style={{ width:'38px', height:'38px', background:'linear-gradient(135deg,#E8392E,#BF2219)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'13px', color:'white', flexShrink:0 }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize:'14px', fontWeight:700, color:'#0A0A0A' }}>{t.name}</div>
                  <div style={{ fontSize:'11.5px', color:'#E8392E', fontWeight:500 }}>{t.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media(max-width:900px){
          section:first-of-type{flex-direction:column !important}
          section:first-of-type>div:last-child{min-height:360px !important;flex:none !important;width:100% !important}
          section:first-of-type>div:first-child{padding:60px 24px !important}
        }
        @media(max-width:768px){
          section{padding:56px 20px !important}
          div[style*="grid-template-columns: repeat(3"]{grid-template-columns:1fr !important}
        }
      `}</style>
    </MainLayout>
  );
}
