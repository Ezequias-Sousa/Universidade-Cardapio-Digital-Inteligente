import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';

export const OrderSuccess = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const mesa = params.get('mesa') || '?';

  return (
    <div style={{
      fontFamily: "'Inter', sans-serif",
      background: 'linear-gradient(135deg, #FFA000, #FF6F00)',
      minHeight: '100vh', maxWidth: '480px', margin: '0 auto',
      display: 'flex', flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 16px', color: '#fff' }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '24px', cursor: 'pointer' }}>‹</button>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: '900', letterSpacing: '1px' }}>MESA {mesa}</h1>
        <span style={{ fontSize: '24px' }}>🔔</span>
      </div>

      {/* Content */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '30px 24px', textAlign: 'center', color: '#fff', gap: '20px'
      }}>
        <div style={{ fontSize: '90px', filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.25))' }}>✅</div>

        <div>
          <h2 style={{ margin: '0 0 8px', fontSize: '28px', fontWeight: '900', textTransform: 'uppercase', lineHeight: 1.2 }}>
            PEDIDO DA MESA {mesa}<br />EFETUADO COM SUCESSO!
          </h2>
          <p style={{ margin: 0, fontSize: '13px', opacity: 0.85 }}>Aguarde enquanto preparamos seu pedido.</p>
        </div>

        <div style={{ fontSize: '52px', margin: '10px 0' }}>⏳</div>
      </div>

      {/* Buttons */}
      <div style={{ padding: '0 24px 40px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button
          onClick={() => navigate(`/mesa/${mesa}`)}
          style={{
            width: '100%', padding: '16px', background: '#fff', color: '#FF6F00',
            border: 'none', borderRadius: '14px', fontWeight: '800', fontSize: '15px', cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
          }}
        >
          🏠 Ir para o Início
        </button>
        <button
          onClick={() => navigate('/checkout')}
          style={{
            width: '100%', padding: '16px', background: 'transparent', color: '#fff',
            border: '2px solid rgba(255,255,255,0.6)', borderRadius: '14px', fontWeight: '700', fontSize: '15px', cursor: 'pointer'
          }}
        >
          🛒 Minha Bandeja
        </button>
      </div>
    </div>
  );
};
