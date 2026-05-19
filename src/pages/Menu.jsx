import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Check } from 'lucide-react';
import { kenyanMeals, mealCategories } from '../data';
import { useCart } from '../context/CartContext';
import MainLayout from '../layouts/MainLayout';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [added, setAdded] = useState({});
  const { addItem } = useCart();
  const navigate = useNavigate();

  const filtered = kenyanMeals.filter(m => {
    const matchCat = activeCategory === 'All' || m.category === activeCategory;
    const matchQ = m.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const handleOrder = (meal) => {
    addItem(meal);
    // Flash "Added" state for 1.2s then navigate to cart
    setAdded(prev => ({ ...prev, [meal.id]: true }));
    setTimeout(() => {
      navigate('/cart');
    }, 500);
  };

  return (
    <MainLayout>
      {/* Hero */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <span className="section-tag" style={{ color: '#E8392E' }}>Our Menu</span>
          <h1 style={{ fontSize: 'clamp(34px,5vw,58px)', fontWeight: 900, lineHeight: 1.05, color: 'white', marginBottom: '14px' }}>
            Authentic <span style={{ color: '#E8392E' }}>Kenyan</span> Flavours
          </h1>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, fontWeight: 300, marginTop: '12px', maxWidth: '520px' }}>
            Click "Add to Cart" on any dish — then head to your cart to place your order.
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div style={{
        background: '#FFFFFF', borderBottom: '1.5px solid #E8E8E8',
        padding: '14px 64px', position: 'sticky', top: '68px', zIndex: 50,
        display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap',
        boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
      }}>
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)', color: '#AAA' }} />
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search dishes..."
            className="form-input"
            style={{ paddingLeft: '34px', width: '170px', height: '36px', fontSize: '13px', borderRadius: '20px' }}
          />
        </div>
        {mealCategories.map(cat => (
          <button key={cat} onClick={() => setActiveCategory(cat)} style={{
            padding: '6px 14px',
            background: activeCategory === cat ? '#E8392E' : '#F5F5F5',
            color: activeCategory === cat ? 'white' : '#555',
            border: activeCategory === cat ? '1.5px solid #E8392E' : '1.5px solid #E8E8E8',
            borderRadius: '20px', cursor: 'pointer', fontSize: '12px', fontWeight: 600,
            transition: 'all 0.2s', fontFamily: "'DM Sans',sans-serif",
          }}>{cat}</button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#AAA' }}>
          {filtered.length} dish{filtered.length !== 1 ? 'es' : ''}
        </span>
      </div>

      {/* Grid */}
      <section style={{ padding: '40px 64px 90px', background: '#FAFAFA' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>🍽</div>
            <p>No dishes found. Try a different search or category.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: '18px' }}>
            {filtered.map((meal, i) => (
              <div key={meal.id} className="card reveal" style={{ animationDelay: `${i * 0.04}s` }}>
                <div style={{ height: '190px', overflow: 'hidden' }}>
                  <img src={meal.image} alt={meal.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.45s', display: 'block' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.07)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                    onError={e => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=70'; }}
                    loading="lazy"
                  />
                </div>
                <div style={{ padding: '16px' }}>
                  <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#0A0A0A', marginBottom: '5px' }}>{meal.name}</h4>
                  <p style={{ fontSize: '12.5px', color: '#777', lineHeight: 1.6, marginBottom: '14px', fontWeight: 300 }}>
                    {meal.description}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#E8392E', fontWeight: 800, fontSize: '16px' }}>KSh {meal.price}/-</span>
                    <button
                      onClick={() => handleOrder(meal)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '5px',
                        background: added[meal.id] ? '#22c55e' : '#E8392E',
                        color: 'white', padding: '8px 14px', borderRadius: '6px',
                        fontSize: '12px', fontWeight: 600, border: 'none',
                        cursor: 'pointer', transition: 'all 0.25s',
                        fontFamily: "'DM Sans',sans-serif",
                      }}
                    >
                      {added[meal.id]
                        ? <><Check size={12} /> Added!</>
                        : <><ShoppingCart size={12} /> Add to Cart</>
                      }
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <style>{`
        @media(max-width:768px){
          div[style*="padding: '14px 64px'"]{padding:12px 16px !important}
          section{padding:24px 16px 60px !important}
        }
      `}</style>
    </MainLayout>
  );
}
