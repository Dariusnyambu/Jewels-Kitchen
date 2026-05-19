import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CheckCircle, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { createOrder } from '../supabase/api';
import MainLayout from '../layouts/MainLayout';

const DELIVERY_FEE = 200;

export default function Cart() {
  const { items, removeItem, updateQty, clearCart, subtotal, totalItems } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const grand = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);
  const handleForm = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handlePlaceOrder = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await createOrder({
        customer_name: form.name,
        phone: form.phone,
        email: form.email,
        delivery_address: form.address,
        total_amount: grand,
        order_status: 'pending',
      }, items);
    } catch (err) {
      console.warn('Supabase not configured yet:', err.message);
    }
    clearCart();
    setLoading(false);
    setSuccess(true);
  };

  // ── Success screen ──
  if (success) return (
    <MainLayout>
      <div style={{ paddingTop: '68px', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FAFAFA', padding: '100px 20px' }}>
        <div style={{ textAlign: 'center', padding: '48px 28px', background: 'white', borderRadius: '20px', border: '1.5px solid #E8E8E8', maxWidth: '440px', width: '100%', boxShadow: '0 8px 40px rgba(0,0,0,0.06)' }}>
          <div style={{ width: '72px', height: '72px', background: 'rgba(232,57,46,0.08)', border: '2px solid rgba(232,57,46,0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <CheckCircle size={36} style={{ color: '#E8392E' }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: '24px', fontWeight: 700, color: '#0A0A0A', marginBottom: '10px' }}>Order Placed! 🎉</h2>
          <p style={{ color: '#777', lineHeight: 1.75, fontWeight: 300, fontSize: '14px', marginBottom: '8px' }}>
            Thank you <strong style={{ color: '#0A0A0A' }}>{form.name}</strong>! We'll call you on{' '}
            <a href="tel:0717569672" style={{ color: '#E8392E', fontWeight: 700, textDecoration: 'none' }}>0717 569672</a>{' '}
            to confirm your order.
          </p>
          <p style={{ fontSize: '12px', color: '#BBB', marginBottom: '28px' }}>Expected delivery: 30–60 mins across Nairobi.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/menu" className="btn-primary" style={{ textDecoration: 'none', fontSize: '13px' }}>Order More</Link>
            <Link to="/" className="btn-ghost" style={{ textDecoration: 'none', fontSize: '13px' }}>Back to Home</Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );

  return (
    <MainLayout>
      {/* ── Page Header ── */}
      <div className="cart-header">
        <Link to="/menu" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', fontSize: '13px', fontWeight: 500, marginBottom: '14px' }}>
          <ArrowLeft size={14} /> Back to Menu
        </Link>
        <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(26px,5vw,42px)', fontWeight: 900, color: 'white', marginBottom: '4px' }}>
          Your <span style={{ color: '#E8392E' }}>Cart</span>
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', fontWeight: 300 }}>
          {totalItems > 0 ? `${totalItems} item${totalItems > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
        </p>
      </div>

      {/* ── Main Section ── */}
      <div className="cart-section">

        {/* Empty state */}
        {items.length === 0 && !checkout && (
          <div style={{ textAlign: 'center', padding: '64px 24px', background: 'white', borderRadius: '16px', border: '1.5px solid #E8E8E8' }}>
            <div style={{ fontSize: '56px', marginBottom: '16px' }}>🛒</div>
            <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', fontWeight: 700, color: '#0A0A0A', marginBottom: '8px' }}>Your cart is empty</h3>
            <p style={{ color: '#777', marginBottom: '24px', fontWeight: 300, fontSize: '14px' }}>Browse our menu and add some delicious Kenyan meals!</p>
            <Link to="/menu" className="btn-primary" style={{ textDecoration: 'none' }}>
              <ShoppingCart size={15} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              Browse Menu
            </Link>
          </div>
        )}

        {/* ── Cart Items + Summary ── */}
        {items.length > 0 && !checkout && (
          <div className="cart-layout">

            {/* LEFT — Items list */}
            <div className="cart-items-col">
              <div style={{ background: 'white', border: '1.5px solid #E8E8E8', borderRadius: '14px', overflow: 'hidden' }}>

                {/* Header */}
                <div style={{ padding: '18px 20px', borderBottom: '1px solid #F0F0F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0A0A0A' }}>
                    Order Items <span style={{ color: '#AAA', fontWeight: 400, fontSize: '13px' }}>({totalItems})</span>
                  </h3>
                  <button onClick={clearCart} style={{
                    background: 'none', border: 'none', color: '#CCC', fontSize: '12px',
                    cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", fontWeight: 500,
                    display: 'flex', alignItems: 'center', gap: '4px', transition: 'color 0.2s', padding: '4px',
                  }}
                    onMouseEnter={e => e.currentTarget.style.color = '#E8392E'}
                    onMouseLeave={e => e.currentTarget.style.color = '#CCC'}
                  >
                    <Trash2 size={13} /> Clear all
                  </button>
                </div>

                {/* Items */}
                {items.map((item, idx) => (
                  <div key={item.id} className="cart-item-row" style={{
                    borderBottom: idx < items.length - 1 ? '1px solid #F8F8F8' : 'none',
                  }}>
                    {/* Image */}
                    <div className="cart-item-img">
                      <img src={item.image} alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=70'; }}
                      />
                    </div>

                    {/* Info + controls stacked */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#0A0A0A', lineHeight: 1.3, margin: 0 }}>
                          {item.name}
                        </h4>
                        {/* Remove — top right */}
                        <button onClick={() => removeItem(item.id)} style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          color: '#DDD', padding: '2px', transition: 'color 0.2s', flexShrink: 0,
                        }}
                          onMouseEnter={e => e.currentTarget.style.color = '#E8392E'}
                          onMouseLeave={e => e.currentTarget.style.color = '#DDD'}
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div style={{ fontSize: '11.5px', color: '#AAA', fontWeight: 300, marginBottom: '10px' }}>
                        {item.category}
                      </div>

                      {/* Price row + qty controls */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                        {/* Unit price */}
                        <span style={{ fontSize: '13px', color: '#E8392E', fontWeight: 700 }}>
                          KSh {Number(item.price).toLocaleString()}/-
                        </span>

                        {/* Qty stepper */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid #E8E8E8', borderRadius: '8px', overflow: 'hidden' }}>
                          <button
                            onClick={() => item.quantity > 1 ? updateQty(item.id, item.quantity - 1) : removeItem(item.id)}
                            style={{
                              width: '32px', height: '32px', border: 'none', borderRight: '1px solid #E8E8E8',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              cursor: 'pointer', background: '#FAFAFA', color: '#555', transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#E8392E'; e.currentTarget.style.color = 'white'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = '#FAFAFA'; e.currentTarget.style.color = '#555'; }}
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{
                            minWidth: '36px', textAlign: 'center',
                            fontSize: '14px', fontWeight: 700, color: '#0A0A0A',
                            padding: '0 4px', userSelect: 'none',
                          }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            style={{
                              width: '32px', height: '32px', border: 'none', borderLeft: '1px solid #E8E8E8',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              cursor: 'pointer', background: '#FAFAFA', color: '#555', transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#E8392E'; e.currentTarget.style.color = 'white'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = '#FAFAFA'; e.currentTarget.style.color = '#555'; }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Line total */}
                        <span style={{ fontSize: '14px', fontWeight: 800, color: '#0A0A0A', minWidth: '80px', textAlign: 'right' }}>
                          KSh {(Number(item.price) * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue shopping link */}
              <div style={{ marginTop: '14px', textAlign: 'center' }}>
                <Link to="/menu" style={{ fontSize: '13px', color: '#888', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 500 }}>
                  <ArrowLeft size={13} /> Continue Shopping
                </Link>
              </div>
            </div>

            {/* RIGHT — Order Summary */}
            <div className="cart-summary-col">
              <div className="summary-card">
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0A0A0A', marginBottom: '18px', paddingBottom: '14px', borderBottom: '1px solid #F0F0F0' }}>
                  Order Summary
                </h3>

                {/* Line items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                  {items.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                      <span style={{ fontSize: '13px', color: '#666', fontWeight: 300, flex: 1, lineHeight: 1.4 }}>
                        {item.name}
                        <span style={{ color: '#AAA' }}> × {item.quantity}</span>
                      </span>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#0A0A0A', flexShrink: 0 }}>
                        KSh {(Number(item.price) * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div style={{ borderTop: '1px solid #F0F0F0', paddingTop: '14px', marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: '#777' }}>Subtotal</span>
                    <span style={{ fontWeight: 600, color: '#0A0A0A' }}>KSh {subtotal.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: '#777' }}>Delivery (Nairobi)</span>
                    <span style={{ fontWeight: 600, color: '#0A0A0A' }}>KSh {DELIVERY_FEE.toLocaleString()}</span>
                  </div>
                </div>

                {/* Grand total */}
                <div style={{
                  background: 'rgba(232,57,46,0.05)', border: '1.5px solid rgba(232,57,46,0.15)',
                  borderRadius: '10px', padding: '14px 16px', marginBottom: '18px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <span style={{ fontSize: '15px', fontWeight: 700, color: '#0A0A0A' }}>Total</span>
                  <span style={{ fontFamily: "'Playfair Display',serif", fontSize: '22px', fontWeight: 900, color: '#E8392E' }}>
                    KSh {grand.toLocaleString()}
                  </span>
                </div>

                {/* Checkout button */}
                <button onClick={() => setCheckout(true)} className="btn-primary" style={{
                  width: '100%', border: 'none', cursor: 'pointer',
                  fontFamily: "'DM Sans',sans-serif", fontSize: '15px', padding: '14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  borderRadius: '8px',
                }}>
                  <ShoppingBag size={16} /> Proceed to Checkout
                </button>

                <p style={{ textAlign: 'center', fontSize: '11.5px', color: '#BBB', marginTop: '10px', fontWeight: 300 }}>
                  We'll call to confirm your delivery
                </p>

                {/* Trust badges */}
                <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #F5F5F5', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                  {['🔒 Secure', '🛵 Fast Delivery', '📞 We Call You'].map(b => (
                    <span key={b} style={{ fontSize: '11px', color: '#AAA', fontWeight: 500 }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ── Checkout Form ── */}
        {checkout && (
          <div style={{ maxWidth: '540px', margin: '0 auto', width: '100%' }}>
            <button onClick={() => setCheckout(false)} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'none', border: 'none', color: '#777', cursor: 'pointer',
              fontSize: '13px', fontFamily: "'DM Sans',sans-serif", marginBottom: '20px', padding: '0',
            }}>
              <ArrowLeft size={14} /> Back to cart
            </button>

            <div style={{ background: 'white', border: '1.5px solid #E8E8E8', borderRadius: '14px', padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: '20px', fontWeight: 700, color: '#0A0A0A', marginBottom: '4px' }}>
                Delivery Details
              </h3>
              <p style={{ fontSize: '13px', color: '#AAA', marginBottom: '22px', fontWeight: 300 }}>
                We'll call to confirm within 10 minutes.
              </p>

              <form onSubmit={handlePlaceOrder}>
                <div className="checkout-row">
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input name="name" required value={form.name} onChange={handleForm} placeholder="Your name" className="form-input" />
                  </div>
                  <div>
                    <label className="form-label">Phone *</label>
                    <input name="phone" required value={form.phone} onChange={handleForm} placeholder="0717 XXX XXX" type="tel" className="form-input" />
                  </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label className="form-label">Email</label>
                  <input name="email" value={form.email} onChange={handleForm} placeholder="your@email.com" type="email" className="form-input" />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label className="form-label">Delivery Address *</label>
                  <input name="address" required value={form.address} onChange={handleForm} placeholder="e.g. Kilimani, Nairobi" className="form-input" />
                </div>

                {/* Mini summary */}
                <div style={{ background: '#FAFAFA', border: '1px solid #EBEBEB', borderRadius: '10px', padding: '14px 16px', marginBottom: '18px' }}>
                  <div style={{ fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase', color: '#BBB', marginBottom: '8px', fontWeight: 600 }}>Order Total</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: '#777' }}>{totalItems} item{totalItems > 1 ? 's' : ''} + delivery</span>
                    <span style={{ fontFamily: "'Playfair Display',serif", fontSize: '20px', fontWeight: 900, color: '#E8392E' }}>
                      KSh {grand.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{
                  width: '100%', border: 'none', cursor: 'pointer',
                  fontFamily: "'DM Sans',sans-serif", fontSize: '15px', padding: '14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  borderRadius: '8px', opacity: loading ? 0.8 : 1,
                }} disabled={loading}>
                  {loading
                    ? <><span style={{ width: '16px', height: '16px', border: '2.5px solid rgba(255,255,255,0.4)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} /> Placing Order...</>
                    : '🍽 Place Order'
                  }
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`
        /* ── Page header ── */
        .cart-header {
          margin-top: 68px;
          background: #0A0A0A;
          padding: 36px 64px 32px;
        }

        /* ── Section wrapper ── */
        .cart-section {
          padding: 32px 64px 80px;
          background: #FAFAFA;
          min-height: 60vh;
        }

        /* ── Two-column desktop layout ── */
        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 24px;
          align-items: start;
        }

        /* ── Sticky summary card ── */
        .summary-card {
          background: white;
          border: 1.5px solid #E8E8E8;
          border-radius: 14px;
          padding: 22px;
          position: sticky;
          top: 88px;
        }

        /* ── Each cart item row ── */
        .cart-item-row {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px 20px;
        }

        /* ── Item thumbnail ── */
        .cart-item-img {
          width: 72px;
          height: 72px;
          flex-shrink: 0;
          border-radius: 10px;
          overflow: hidden;
          border: 1px solid #F0F0F0;
        }

        /* ── Checkout form row ── */
        .checkout-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 12px;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── TABLET (≤ 900px) ── */
        @media (max-width: 900px) {
          .cart-header { padding: 28px 24px 24px; }
          .cart-section { padding: 24px 24px 64px; }
          .cart-layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          /* On tablet/mobile: summary moves BELOW items */
          .cart-items-col { order: 1; }
          .cart-summary-col { order: 2; }
          .summary-card { position: static; top: auto; }
        }

        /* ── MOBILE (≤ 600px) ── */
        @media (max-width: 600px) {
          .cart-header { padding: 24px 16px 20px; }
          .cart-section { padding: 16px 16px 56px; }

          .cart-item-row {
            padding: 14px 14px;
            gap: 12px;
          }
          .cart-item-img {
            width: 60px;
            height: 60px;
          }
          .summary-card { padding: 18px 16px; }
          .checkout-row { grid-template-columns: 1fr; }
        }

        /* ── EXTRA SMALL (≤ 380px) ── */
        @media (max-width: 380px) {
          .cart-item-img {
            width: 52px;
            height: 52px;
          }
        }
      `}</style>
    </MainLayout>
  );
}
