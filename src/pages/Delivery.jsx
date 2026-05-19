import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Building2, CalendarDays, Users, MapPin, Clock } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';

const options = [
  { icon:<Home size={22}/>, title:'Home Delivery', desc:'Fresh hot meals delivered to your doorstep. Same-day delivery available across Nairobi.', badge:'Same Day' },
  { icon:<Building2 size={22}/>, title:'Office Lunch Catering', desc:'Daily office lunch delivery for teams of any size. Recurring orders and bulk discounts available.', badge:'Daily' },
  { icon:<CalendarDays size={22}/>, title:'Weekly Meal Plans', desc:'Subscribe and enjoy 5–7 freshly prepared meals every week. Consistent, affordable, delicious.', badge:'Save 15%' },
  { icon:<CalendarDays size={22}/>, title:'Monthly Subscriptions', desc:'Pre-plan your meals for the entire month. Our most popular delivery plan for busy households.', badge:'Best Value' },
  { icon:<Users size={22}/>, title:'Family Meal Packages', desc:'Large-portion family meals in traditional Kenyan recipes — enough to feed the whole family.', badge:'Family Size' },
  { icon:<Users size={22}/>, title:'Event & Meeting Delivery', desc:'Full meal delivery for corporate meetings, family gatherings, and social events.', badge:'Groups' },
];

const steps = [
  { step:'01', emoji:'📞', title:'Contact Us', desc:'Call or WhatsApp 0717 569672, or submit our online booking form with your order.' },
  { step:'02', emoji:'🍳', title:'We Prepare', desc:'Our chefs cook your meals fresh with the finest locally-sourced Kenyan ingredients.' },
  { step:'03', emoji:'🛵', title:'We Deliver', desc:'Your order arrives hot and fresh at your location, right on time — every time.' },
];

const areas = [
  'Westlands','Karen','Kilimani','Lavington','CBD','Kasarani',
  'Ruiru','Thika Road','Lang\'ata','Embakasi','South C','South B',
  'Kiambu','Kikuyu','Limuru','Rongai','Ngong','Syokimau',
];

const orderItems = [
  { emoji:'🍛', name:'Pilau (3 portions)', price:'1,050' },
  { emoji:'🥩', name:'Nyama Choma', price:'500' },
  { emoji:'🫓', name:'Chapati (6 pcs)', price:'300' },
  { emoji:'🥗', name:'Kachumbari', price:'80' },
  { emoji:'🍗', name:'Wet Fry Chicken', price:'450' },
];

export default function Delivery() {
  return (
    <MainLayout>
      <div className="page-hero">
        <div className="page-hero-inner">
          <span className="section-tag" style={{ color:'#E8392E' }}>Food Delivery</span>
          <h1 style={{ fontSize:'clamp(34px,5vw,58px)', fontWeight:900, lineHeight:1.05, color:'white', marginBottom:'14px' }}>
            Delivered <span style={{ color:'#E8392E' }}>Fresh</span> to Your Door
          </h1>
          <p style={{ fontSize:'15px', color:'rgba(255,255,255,0.6)', lineHeight:1.75, fontWeight:300, marginTop:'12px', maxWidth:'520px' }}>
            Authentic Kenyan cuisine delivered to homes, offices, and events across Nairobi. Hot, fresh, and always on time.
          </p>
        </div>
      </div>

      {/* Delivery options */}
      <section style={{ padding:'72px 64px', background:'#FFFFFF' }}>
        <div style={{ marginBottom:'48px' }}>
          <span className="section-tag reveal">Delivery Options</span>
          <h2 className="reveal" style={{ fontSize:'clamp(26px,3.5vw,42px)', fontWeight:700, color:'#0A0A0A' }}>
            We Deliver <span style={{ color:'#E8392E' }}>Anywhere</span> in Nairobi
          </h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:'18px' }}>
          {options.map((opt, i) => (
            <div key={opt.title} className="card reveal" style={{ padding:'26px', animationDelay:`${i*0.08}s` }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'14px' }}>
                <div style={{
                  width:'48px', height:'48px',
                  background:'rgba(232,57,46,0.08)', border:'1px solid rgba(232,57,46,0.15)',
                  borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center',
                  color:'#E8392E',
                }}>{opt.icon}</div>
                <span style={{
                  background:'rgba(232,57,46,0.08)', border:'1px solid rgba(232,57,46,0.18)',
                  color:'#E8392E', fontSize:'10px', fontWeight:700,
                  padding:'3px 10px', borderRadius:'20px', letterSpacing:'0.4px',
                }}>{opt.badge}</span>
              </div>
              <h3 style={{ fontSize:'16px', fontWeight:700, color:'#0A0A0A', marginBottom:'8px' }}>{opt.title}</h3>
              <p style={{ fontSize:'13.5px', color:'#777', lineHeight:1.7, fontWeight:300 }}>{opt.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding:'72px 64px', background:'#FAFAFA', borderTop:'1px solid #E8E8E8', borderBottom:'1px solid #E8E8E8' }}>
        <div style={{ textAlign:'center', marginBottom:'50px' }}>
          <span className="section-tag reveal" style={{ display:'block' }}>How It Works</span>
          <h2 className="reveal" style={{ fontSize:'clamp(26px,3.5vw,42px)', fontWeight:700, color:'#0A0A0A' }}>
            Order in <span style={{ color:'#E8392E' }}>3 Simple Steps</span>
          </h2>
        </div>
        <div className="steps-grid" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'32px', maxWidth:'820px', margin:'0 auto' }}>
          {steps.map((s, i) => (
            <div key={s.step} className="reveal" style={{ textAlign:'center', animationDelay:`${i*0.12}s` }}>
              <div style={{
                width:'68px', height:'68px', margin:'0 auto 16px',
                background:'linear-gradient(135deg,#E8392E,#BF2219)',
                borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'26px', boxShadow:'0 8px 24px rgba(232,57,46,0.28)',
              }}>{s.emoji}</div>
              <div style={{ fontSize:'10px', letterSpacing:'2px', color:'#E8392E', fontWeight:700, marginBottom:'6px' }}>STEP {s.step}</div>
              <h3 style={{ fontSize:'17px', fontWeight:700, color:'#0A0A0A', marginBottom:'8px' }}>{s.title}</h3>
              <p style={{ fontSize:'13.5px', color:'#777', lineHeight:1.7, fontWeight:300 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Areas + Sample Order — FULLY RESPONSIVE */}
      <section style={{ padding:'72px 64px', background:'#FFFFFF' }}>
        {/* On desktop: 2 columns. On mobile: stacked, areas FIRST then order card */}
        <div className="delivery-bottom-grid">

          {/* Coverage Areas */}
          <div>
            <span className="section-tag reveal">Coverage Areas</span>
            <h2 className="reveal" style={{ fontSize:'clamp(24px,3vw,38px)', fontWeight:700, color:'#0A0A0A', marginBottom:'12px' }}>
              We Cover <span style={{ color:'#E8392E' }}>All Nairobi</span>
            </h2>
            <p className="reveal" style={{ fontSize:'14px', color:'#777', lineHeight:1.75, fontWeight:300, margin:'14px 0 22px' }}>
              Delivery charges vary by distance. Call us for an accurate quote for your area.
            </p>
            <div className="reveal" style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'24px' }}>
              {areas.map(a => (
                <span key={a} style={{
                  background:'rgba(232,57,46,0.06)', border:'1px solid rgba(232,57,46,0.15)',
                  color:'#555', padding:'5px 12px', borderRadius:'20px', fontSize:'12.5px',
                }}>{a}</span>
              ))}
            </div>
            <div className="reveal" style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
              {[
                { icon:<Clock size={14}/>, text:'Same-day delivery available in Nairobi' },
                { icon:<MapPin size={14}/>, text:'Outside Nairobi by prior arrangement' },
              ].map((c, i) => (
                <div key={i} style={{
                  display:'flex', alignItems:'center', gap:'9px', fontSize:'13.5px', color:'#555',
                  padding:'10px 14px', background:'rgba(232,57,46,0.04)',
                  borderRadius:'8px', border:'1px solid rgba(232,57,46,0.1)',
                }}>
                  <span style={{ color:'#E8392E' }}>{c.icon}</span>{c.text}
                </div>
              ))}
            </div>
          </div>

          {/* Sample Order Card */}
          <div className="reveal" style={{
            background:'#fff', border:'1.5px solid #E8E8E8',
            borderRadius:'14px', padding:'28px', position:'relative',
            boxShadow:'0 8px 32px rgba(0,0,0,0.06)',
          }}>
            <div style={{
              position:'absolute', top:'-11px', left:'20px',
              background:'#E8392E', color:'white', fontSize:'10px',
              fontWeight:700, letterSpacing:'1.5px', padding:'4px 14px', borderRadius:'20px',
            }}>SAMPLE ORDER</div>

            <div style={{ display:'flex', alignItems:'center', gap:'7px', marginBottom:'16px', paddingTop:'4px' }}>
              <div style={{ width:'7px', height:'7px', background:'#25D366', borderRadius:'50%' }}/>
              <span style={{ fontSize:'13px', color:'#777' }}>Delivering to: Westlands Office</span>
            </div>

            {orderItems.map(item => (
              <div key={item.name} style={{
                display:'flex', alignItems:'center', gap:'11px',
                padding:'10px 0', borderBottom:'1px solid #F5F5F5',
              }}>
                <div style={{
                  width:'38px', height:'38px', background:'rgba(232,57,46,0.07)',
                  borderRadius:'8px', display:'flex', alignItems:'center',
                  justifyContent:'center', fontSize:'18px', flexShrink:0,
                }}>{item.emoji}</div>
                <span style={{ fontSize:'13.5px', fontWeight:500, flex:1, color:'#0A0A0A' }}>{item.name}</span>
                <span style={{ fontSize:'13.5px', color:'#E8392E', fontWeight:700, flexShrink:0 }}>KSh {item.price}</span>
              </div>
            ))}

            <div style={{
              borderTop:'1.5px solid #E8E8E8', marginTop:'12px', paddingTop:'12px',
              display:'flex', justifyContent:'space-between', alignItems:'center',
            }}>
              <span style={{ fontSize:'12px', color:'#AAA' }}>+ Delivery fee</span>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'20px', fontWeight:900, color:'#E8392E' }}>KSh 2,380</span>
            </div>

            <div style={{ display:'flex', gap:'8px', marginTop:'16px', flexWrap:'wrap' }}>
              <a href="tel:0717569672" className="btn-primary" style={{ flex:'1 1 120px', textAlign:'center', textDecoration:'none', padding:'12px', fontSize:'13px' }}>
                📞 Order Now
              </a>
              <a href="https://wa.me/254717569672" style={{
                flex:'1 1 120px', textAlign:'center',
                background:'#25D366', color:'white', padding:'12px',
                borderRadius:'6px', textDecoration:'none', fontSize:'13px', fontWeight:600,
              }}>💬 WhatsApp</a>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        .delivery-bottom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }
        .steps-grid { grid-template-columns: repeat(3,1fr); }

        @media(max-width:900px){
          .delivery-bottom-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media(max-width:768px){
          section{padding:50px 20px !important}
          .steps-grid{grid-template-columns:1fr !important}
        }
      `}</style>
    </MainLayout>
  );
}
