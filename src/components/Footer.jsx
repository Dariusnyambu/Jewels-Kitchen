import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background:'#0A0A0A', color:'white', padding:'64px 64px 28px' }}>
      <div className="footer-grid">

        {/* Brand with LOGO */}
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:'11px', marginBottom:'10px' }}>
            <img src="/images/logo.png" alt="Jewels Kitchen Logo"
              style={{ width:'50px', height:'50px', objectFit:'contain', borderRadius:'50%', background:'white', padding:'2px' }}
            />
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'18px', fontWeight:700, color:'white', lineHeight:1.1 }}>
                The Jewels <span style={{ color:'#E8392E' }}>Kitchen</span>
              </div>
              <div style={{ fontSize:'9px', color:'#888', letterSpacing:'1.2px', fontStyle:'italic' }}>A Taste To Remember</div>
            </div>
          </div>

          <div style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', color:'#C9A84C', fontSize:'13px', marginBottom:'14px' }}>
            "Food is our love language."
          </div>
          <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.4)', lineHeight:1.75, fontWeight:300, maxWidth:'240px', marginBottom:'20px' }}>
            Nairobi's premier catering and food delivery. Excellence on every plate, warmth at every event.
          </p>

          <div style={{ display:'flex', gap:'8px', marginBottom:'18px' }}>
            {[
              { icon:<Instagram size={15}/>, href:'https://instagram.com' },
              { icon:<Facebook size={15}/>, href:'https://facebook.com' },
              { icon:'🎵', href:'https://tiktok.com' },
              { icon:<MessageCircle size={15}/>, href:'https://wa.me/254717569672' },
            ].map((s,i) => (
              <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{
                width:'34px', height:'34px',
                background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)',
                borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center',
                color:'white', textDecoration:'none', fontSize:'14px', transition:'all 0.2s',
              }}
                onMouseEnter={e=>{e.currentTarget.style.background='#E8392E';e.currentTarget.style.borderColor='#E8392E';}}
                onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.07)';e.currentTarget.style.borderColor='rgba(255,255,255,0.12)';}}
              >{s.icon}</a>
            ))}
          </div>

          <a href="tel:0717569672" style={{ fontFamily:"'Playfair Display',serif", fontSize:'22px', fontWeight:700, color:'#E8392E', textDecoration:'none' }}>
            0717 569672
          </a>
        </div>

        {/* Services */}
        <div>
          <h4 style={{ fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.3)',marginBottom:'18px',fontWeight:600,fontFamily:"'DM Sans',sans-serif" }}>
            Services
          </h4>
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
            {['Wedding Catering','Corporate Events','Birthday Parties','Private Chef','Graduation','Baby Showers'].map(s=>(
              <Link key={s} to="/catering" style={{ fontSize:'13px',color:'rgba(255,255,255,0.45)',textDecoration:'none',fontWeight:300,transition:'color 0.2s' }}
                onMouseEnter={e=>{e.target.style.color='#E8392E';}}
                onMouseLeave={e=>{e.target.style.color='rgba(255,255,255,0.45)';}}>
                {s}
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.3)',marginBottom:'18px',fontWeight:600,fontFamily:"'DM Sans',sans-serif" }}>
            Quick Links
          </h4>
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
            {[
              {label:'Menu', to:'/menu'},
              {label:'Packages', to:'/packages'},
              {label:'Gallery', to:'/gallery'},
              {label:'About Us', to:'/about'},
              {label:'Contact', to:'/contact'},
              {label:'Cart', to:'/cart'},
            ].map(l=>(
              <Link key={l.label} to={l.to} style={{ fontSize:'13px',color:'rgba(255,255,255,0.45)',textDecoration:'none',fontWeight:300,transition:'color 0.2s' }}
                onMouseEnter={e=>{e.target.style.color='#E8392E';}}
                onMouseLeave={e=>{e.target.style.color='rgba(255,255,255,0.45)';}}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontSize:'11px',letterSpacing:'2px',textTransform:'uppercase',color:'rgba(255,255,255,0.3)',marginBottom:'18px',fontWeight:600,fontFamily:"'DM Sans',sans-serif" }}>
            Contact
          </h4>
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {[
              { icon:<Phone size={13}/>, text:'0717 569672' },
              { icon:<Mail size={13}/>, text:'info@jewelskitchen.co.ke' },
              { icon:<MapPin size={13}/>, text:'Nairobi, Kenya' },
              { icon:<Clock size={13}/>, text:'Mon–Sun: 7AM – 9PM' },
            ].map((c,i)=>(
              <div key={i} style={{ display:'flex',gap:'8px',alignItems:'flex-start',fontSize:'13px',color:'rgba(255,255,255,0.4)',fontWeight:300 }}>
                <span style={{ color:'#E8392E',marginTop:'1px',flexShrink:0 }}>{c.icon}</span>
                {c.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)', marginTop:'48px', paddingTop:'24px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'10px' }}>
        <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.22)' }}>
          © {new Date().getFullYear()} The Jewels Kitchen. All rights reserved. Nairobi, Kenya.
        </p>
        <span style={{ fontSize:'12px', color:'#E8392E', fontStyle:'italic', fontFamily:"'Playfair Display',serif" }}>
          "A Taste To Remember"
        </span>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
          margin-bottom: 0;
        }
        @media(max-width:900px){
          .footer-grid{grid-template-columns:1fr 1fr !important;gap:32px !important}
          footer{padding:48px 24px 24px !important}
        }
        @media(max-width:500px){
          .footer-grid{grid-template-columns:1fr !important;gap:28px !important}
        }
      `}</style>
    </footer>
  );
}
