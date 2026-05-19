import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Facebook, CheckCircle } from 'lucide-react';
import { submitCateringBooking, submitContactMessage } from '../supabase/api';
import MainLayout from '../layouts/MainLayout';

const eventTypes = ['Wedding','Corporate Event','Birthday Party','Graduation','Baby Shower','Funeral Service','Outdoor Event','Private Chef','Office Lunch Delivery','Other'];
const packageOpts = ['Bronze — KSh 750/-','Silver — KSh 1,200/-','Gold — KSh 1,600/-','Custom Package'];

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', eventType:'', package:'', date:'', guests:'', location:'', requests:'' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitCateringBooking({
        full_name: form.name,
        phone: form.phone,
        email: form.email,
        event_type: form.eventType,
        guests: parseInt(form.guests) || 0,
        event_date: form.date,
        message: `Package: ${form.package}. Location: ${form.location}. Requests: ${form.requests}`,
      });
    } catch (err) {
      console.warn('Supabase not configured yet:', err.message);
    }
    setLoading(false);
    setSubmitted(true);
  };

  const contactItems = [
    { icon:<Phone size={16}/>, label:'Phone / WhatsApp', value:'0717 569672', href:'tel:0717569672' },
    { icon:<MessageCircle size={16}/>, label:'WhatsApp Chat', value:'Chat with us instantly', href:'https://wa.me/254717569672' },
    { icon:<Mail size={16}/>, label:'Email', value:'info@jewelskitchen.co.ke', href:'mailto:info@jewelskitchen.co.ke' },
    { icon:<MapPin size={16}/>, label:'Coverage Area', value:'Nairobi & Surrounding Areas', href:null },
    { icon:<Clock size={16}/>, label:'Business Hours', value:'Mon–Sun: 7:00 AM – 9:00 PM', href:null },
  ];

  return (
    <MainLayout>
      <div className="page-hero">
        <div className="page-hero-inner" style={{ textAlign:'center', width:'100%' }}>
          <span className="section-tag" style={{ display:'block', color:'#E8392E' }}>Get In Touch</span>
          <h1 style={{ fontSize:'clamp(34px,5vw,56px)', fontWeight:900, lineHeight:1.05, color:'white', marginBottom:'14px' }}>
            Book Your <span style={{ color:'#E8392E' }}>Catering</span>
          </h1>
          <p style={{ fontSize:'15px', color:'rgba(255,255,255,0.6)', lineHeight:1.75, fontWeight:300, maxWidth:'480px', margin:'12px auto 0' }}>
            Ready to create an unforgettable dining experience? We respond within 1 hour.
          </p>
        </div>
      </div>

      <section style={{ padding:'60px 64px 90px', background:'#FAFAFA' }}>
        {/* Responsive grid: contact info LEFT, form RIGHT. Stacks on mobile */}
        <div className="contact-grid">

          {/* ── Contact Info ── */}
          <div>
            <span className="section-tag reveal">Contact Details</span>
            <h2 className="reveal" style={{ fontSize:'clamp(22px,3vw,32px)', fontWeight:700, color:'#0A0A0A', marginBottom:'12px', lineHeight:1.2 }}>
              Reach <span style={{ color:'#E8392E' }}>Jewels Kitchen</span>
            </h2>
            <p className="reveal" style={{ fontSize:'13.5px', color:'#777', lineHeight:1.8, fontWeight:300, margin:'14px 0 24px' }}>
              Contact us for bookings, enquiries, or a free custom quote. We're available 7 days a week.
            </p>

            <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'28px' }}>
              {contactItems.map((item, i) => (
                <a key={i} href={item.href || undefined}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="reveal"
                  style={{
                    display:'flex', alignItems:'center', gap:'12px',
                    padding:'13px 16px',
                    background:'#fff', border:'1.5px solid #E8E8E8', borderRadius:'10px',
                    textDecoration:'none', color:'inherit',
                    transition:'all 0.2s', cursor:item.href ? 'pointer' : 'default',
                    animationDelay:`${i*0.07}s`,
                    boxShadow:'0 2px 8px rgba(0,0,0,0.03)',
                  }}
                  onMouseEnter={e => { if(item.href){ e.currentTarget.style.borderColor='rgba(232,57,46,0.4)'; e.currentTarget.style.boxShadow='0 4px 16px rgba(232,57,46,0.08)'; } }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='#E8E8E8'; e.currentTarget.style.boxShadow='0 2px 8px rgba(0,0,0,0.03)'; }}
                >
                  <div style={{ width:'36px', height:'36px', background:'#E8392E', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', color:'white', flexShrink:0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize:'10px', color:'#AAA', letterSpacing:'0.5px', textTransform:'uppercase', marginBottom:'1px', fontWeight:600 }}>{item.label}</div>
                    <div style={{ fontSize:'13.5px', fontWeight:600, color:'#0A0A0A' }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Socials */}
            <div className="reveal">
              <div style={{ fontSize:'10.5px', letterSpacing:'1px', textTransform:'uppercase', color:'#AAA', marginBottom:'12px', fontWeight:600 }}>Follow Us</div>
              <div style={{ display:'flex', gap:'8px' }}>
                {[
                  { icon:<Instagram size={16}/>, href:'https://instagram.com' },
                  { icon:<Facebook size={16}/>, href:'https://facebook.com' },
                  { icon:'🎵', href:'https://tiktok.com' },
                  { icon:<MessageCircle size={16}/>, href:'https://wa.me/254717569672' },
                ].map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{
                    width:'40px', height:'40px',
                    background:'rgba(232,57,46,0.07)', border:'1.5px solid rgba(232,57,46,0.15)',
                    borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center',
                    color:'#E8392E', textDecoration:'none', fontSize:'15px', transition:'all 0.2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background='#E8392E'; e.currentTarget.style.color='white'; }}
                    onMouseLeave={e => { e.currentTarget.style.background='rgba(232,57,46,0.07)'; e.currentTarget.style.color='#E8392E'; }}
                  >{s.icon}</a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Booking Form ── */}
          <div className="reveal" style={{
            background:'#fff', padding:'32px', border:'1.5px solid #E8E8E8',
            borderRadius:'14px', boxShadow:'0 8px 32px rgba(0,0,0,0.06)',
          }}>
            {submitted ? (
              <div style={{ textAlign:'center', padding:'40px 20px' }}>
                <div style={{ width:'72px', height:'72px', background:'rgba(232,57,46,0.08)', border:'2px solid rgba(232,57,46,0.2)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
                  <CheckCircle size={36} style={{ color:'#E8392E' }}/>
                </div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'22px', fontWeight:700, color:'#0A0A0A', marginBottom:'10px' }}>
                  Booking Request Sent!
                </h3>
                <p style={{ color:'#777', lineHeight:1.75, fontWeight:300, marginBottom:'8px', fontSize:'14px' }}>
                  We'll call you within <strong style={{ color:'#E8392E' }}>1 hour</strong> on{' '}
                  <a href="tel:0717569672" style={{ color:'#E8392E', fontWeight:700, textDecoration:'none' }}>0717 569672</a>.
                </p>
                <p style={{ fontSize:'13px', color:'#AAA', marginBottom:'24px' }}>You can also WhatsApp us for a faster response.</p>
                <div style={{ display:'flex', gap:'10px', justifyContent:'center', flexWrap:'wrap' }}>
                  <a href="https://wa.me/254717569672" className="btn-primary" style={{ textDecoration:'none', fontSize:'13px' }}>💬 WhatsApp Us</a>
                  <button onClick={() => setSubmitted(false)} className="btn-ghost" style={{ fontSize:'13px' }}>Submit Another</button>
                </div>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'20px', fontWeight:700, color:'#0A0A0A', marginBottom:'4px' }}>
                  Book a Catering Service
                </h3>
                <p style={{ fontSize:'12.5px', color:'#AAA', marginBottom:'22px', fontWeight:300 }}>
                  Fill in the form and we'll contact you within 1 hour.
                </p>

                <form onSubmit={submit}>
                  <div className="form-row-2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'12px' }}>
                    <div>
                      <label className="form-label">Full Name *</label>
                      <input name="name" required value={form.name} onChange={handle} placeholder="Darius Nyambu" className="form-input"/>
                    </div>
                    <div>
                      <label className="form-label">Phone *</label>
                      <input name="phone" required value={form.phone} onChange={handle} placeholder="0717 XXX XXX" type="tel" className="form-input"/>
                    </div>
                  </div>

                  <div style={{ marginBottom:'12px' }}>
                    <label className="form-label">Email Address</label>
                    <input name="email" value={form.email} onChange={handle} placeholder="darius@example.com" type="email" className="form-input"/>
                  </div>

                  <div className="form-row-2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'12px' }}>
                    <div>
                      <label className="form-label">Event Type *</label>
                      <select name="eventType" required value={form.eventType} onChange={handle} className="form-input">
                        <option value="">Select Event</option>
                        {eventTypes.map(e => <option key={e} value={e}>{e}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Package</label>
                      <select name="package" value={form.package} onChange={handle} className="form-input">
                        <option value="">Select Package</option>
                        {packageOpts.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="form-row-2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'12px' }}>
                    <div>
                      <label className="form-label">Event Date *</label>
                      <input name="date" required value={form.date} onChange={handle} type="date" className="form-input"/>
                    </div>
                    <div>
                      <label className="form-label">No. of Guests *</label>
                      <input name="guests" required value={form.guests} onChange={handle} placeholder="e.g. 150" type="number" min="1" className="form-input"/>
                    </div>
                  </div>

                  <div style={{ marginBottom:'12px' }}>
                    <label className="form-label">Event Location *</label>
                    <input name="location" required value={form.location} onChange={handle} placeholder="e.g. Karen, Nairobi" className="form-input"/>
                  </div>

                  <div style={{ marginBottom:'20px' }}>
                    <label className="form-label">Special Requests</label>
                    <textarea name="requests" value={form.requests} onChange={handle} rows={3} placeholder="Dietary requirements, special dishes, setup preferences..." className="form-input" style={{ resize:'vertical' }}/>
                  </div>

                  <button type="submit" className="btn-primary" style={{
                    width:'100%', border:'none', cursor:'pointer',
                    fontFamily:"'DM Sans',sans-serif", fontSize:'14px',
                    padding:'13px', display:'flex', alignItems:'center',
                    justifyContent:'center', gap:'8px',
                    opacity: loading ? 0.8 : 1,
                  }} disabled={loading}>
                    {loading ? (
                      <><span style={{ width:'15px', height:'15px', border:'2.5px solid rgba(255,255,255,0.4)', borderTopColor:'white', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }}/>Sending...</>
                    ) : '🍽 Submit Booking Request'}
                  </button>
                </form>
              </>
            )}
          </div>

        </div>
      </section>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.55fr;
          gap: 48px;
          max-width: 1080px;
          margin: 0 auto;
          align-items: start;
        }
        @keyframes spin { to { transform:rotate(360deg); } }
        select.form-input option { background:#fff; color:#0A0A0A; }

        /* Tablet */
        @media(max-width:900px){
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          section { padding: 40px 24px 60px !important; }
        }

        /* Mobile */
        @media(max-width:600px){
          section { padding: 32px 16px 60px !important; }
          .form-row-2 { grid-template-columns: 1fr !important; }
          .page-hero-inner { padding: 40px 20px !important; }
        }
      `}</style>
    </MainLayout>
  );
}
