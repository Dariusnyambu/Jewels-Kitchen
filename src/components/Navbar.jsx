import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/catering', label: 'Services' },
  { to: '/delivery', label: 'Delivery' },
  { to: '/packages', label: 'Packages' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setOpen(false);
    document.body.style.overflow = '';
  }, [location]);

  const toggle = () => setOpen(o => {
    document.body.style.overflow = !o ? 'hidden' : '';
    return !o;
  });
  const active = p => location.pathname === p;

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: '68px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px',
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(16px)',
        boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.09)' : '0 1px 0 #E8E8E8',
        transition: 'box-shadow 0.3s',
      }}>
        {/* Logo + Brand */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <img
            src="/images/logo.png"
            alt="Jewels Kitchen Logo"
            style={{ width: '46px', height: '46px', objectFit: 'contain', borderRadius: '50%', background: 'white' }}
          />
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: '16px', fontWeight: 700, color: '#0A0A0A', lineHeight: 1.1 }}>
              The Jewels <span style={{ color: '#E8392E' }}>Kitchen</span>
            </div>
            <div style={{ fontSize: '9px', color: '#AAA', letterSpacing: '1.2px', fontStyle: 'italic' }}>
              A Taste To Remember
            </div>
          </div>
        </Link>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '2px', listStyle: 'none', alignItems: 'center' }} className="hide-mobile">
          {navLinks.map(l => (
            <li key={l.to}>
              <Link to={l.to} style={{
                padding: '6px 11px', display: 'block',
                color: active(l.to) ? '#E8392E' : '#444',
                textDecoration: 'none', fontSize: '13px',
                fontWeight: active(l.to) ? 700 : 500,
                borderRadius: '5px',
                background: active(l.to) ? 'rgba(232,57,46,0.07)' : 'transparent',
                transition: 'color 0.18s, background 0.18s',
              }}>{l.label}</Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a href="tel:0717569672" className="hide-mobile" style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: '#F5F5F5', border: '1px solid #E8E8E8',
            borderRadius: '7px', padding: '7px 12px',
            color: '#0A0A0A', fontSize: '12px', fontWeight: 600, textDecoration: 'none',
          }}>
            <Phone size={12} style={{ color: '#E8392E' }} /> 0717 569672
          </a>

          {/* Cart icon */}
          <Link to="/cart" style={{
            position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '40px', height: '40px', borderRadius: '8px',
            background: totalItems > 0 ? 'rgba(232,57,46,0.08)' : '#F5F5F5',
            border: `1.5px solid ${totalItems > 0 ? 'rgba(232,57,46,0.25)' : '#E8E8E8'}`,
            color: '#0A0A0A', textDecoration: 'none', transition: 'all 0.2s',
          }}>
            <ShoppingCart size={17} style={{ color: totalItems > 0 ? '#E8392E' : '#555' }} />
            {totalItems > 0 && (
              <span style={{
                position: 'absolute', top: '-6px', right: '-6px',
                background: '#E8392E', color: 'white',
                width: '18px', height: '18px', borderRadius: '50%',
                fontSize: '10px', fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 6px rgba(232,57,46,0.4)',
              }}>{totalItems}</span>
            )}
          </Link>

          <Link to="/contact" className="btn-primary hide-mobile" style={{ padding: '8px 16px', fontSize: '12px', textDecoration: 'none' }}>
            Book Now
          </Link>

          {/* Hamburger */}
          <button onClick={toggle} style={{
            display: 'none', width: '40px', height: '40px',
            background: open ? 'rgba(232,57,46,0.08)' : '#F5F5F5',
            border: `1.5px solid ${open ? 'rgba(232,57,46,0.3)' : '#E8E8E8'}`,
            borderRadius: '8px', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: open ? '#E8392E' : '#0A0A0A',
            transition: 'all 0.2s', flexShrink: 0,
          }} className="hamburger-btn">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div onClick={toggle} style={{
          position: 'fixed', top: '68px', left: 0, right: 0, bottom: 0,
          zIndex: 198, background: 'rgba(0,0,0,0.35)',
        }} />
      )}

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', top: '68px', left: 0, right: 0, zIndex: 199,
        background: '#FFFFFF',
        boxShadow: '0 16px 50px rgba(0,0,0,0.14)',
        borderRadius: '0 0 16px 16px',
        transform: open ? 'translateY(0)' : 'translateY(-12px)',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'all' : 'none',
        transition: 'transform 0.3s cubic-bezier(.4,0,.2,1), opacity 0.25s',
        overflow: 'hidden',
      }}>
        <div style={{ padding: '8px 20px 4px' }}>
          {navLinks.map((l, i) => (
            <Link key={l.to} to={l.to} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 2px',
              borderBottom: i < navLinks.length - 1 ? '1px solid #F3F3F3' : 'none',
              color: active(l.to) ? '#E8392E' : '#0A0A0A',
              textDecoration: 'none',
              fontFamily: "'Playfair Display',serif",
              fontSize: '17px', fontWeight: 700,
            }}>
              {l.label}
              {active(l.to) && <div style={{ width: '7px', height: '7px', background: '#E8392E', borderRadius: '50%' }} />}
            </Link>
          ))}
          {/* Cart link in mobile */}
          <Link to="/cart" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '14px 2px',
            color: active('/cart') ? '#E8392E' : '#0A0A0A',
            textDecoration: 'none',
            fontFamily: "'Playfair Display',serif",
            fontSize: '17px', fontWeight: 700,
          }}>
            Cart {totalItems > 0 && <span style={{ background: '#E8392E', color: 'white', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '20px' }}>{totalItems} items</span>}
          </Link>
        </div>
        <div style={{
          padding: '14px 20px 20px',
          background: '#FAFAFA', borderTop: '1px solid #F0F0F0',
          display: 'flex', gap: '10px',
        }}>
          <a href="tel:0717569672" style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '7px', padding: '12px',
            background: '#F5F5F5', border: '1.5px solid #E8E8E8',
            borderRadius: '8px', color: '#0A0A0A', textDecoration: 'none', fontSize: '13px', fontWeight: 600,
          }}>
            <Phone size={14} style={{ color: '#E8392E' }} /> Call Us
          </a>
          <Link to="/contact" style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '12px', borderRadius: '8px',
            background: 'linear-gradient(135deg,#E8392E,#BF2219)',
            color: 'white', textDecoration: 'none', fontSize: '13px', fontWeight: 600,
          }}>
            Book Catering
          </Link>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          nav{padding:0 16px !important}
          .hide-mobile{display:none !important}
          .hamburger-btn{display:flex !important}
        }
      `}</style>
    </>
  );
}
