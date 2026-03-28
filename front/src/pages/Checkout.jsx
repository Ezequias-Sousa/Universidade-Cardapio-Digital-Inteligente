import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { OrderService, TableService } from '../api';

export const Checkout = () => {
  const { cart, totalPrice, clearCart, addToCart, removeFromCart } = useCartContext();
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    TableService.getAll().then(res => {
      setTables(res.data);
      if (res.data.length > 0) setSelectedTable(res.data[0].id);
    });
  }, []);

  const tableNumber = tables.find(t => t.id === selectedTable)?.number;

  const handleOrder = async () => {
    if (!selectedTable) return alert('Selecione uma mesa');
    setLoading(true);
    try {
      const orderData = {
        tableId: selectedTable,
        items: cart.map(item => ({ itemId: item.id, quantity: item.quantity, notes: '' }))
      };
      await OrderService.create(orderData);
      clearCart();
      navigate(`/sucesso?mesa=${tableNumber}`);
    } catch (err) {
      alert('Erro ao enviar pedido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#f5f5f5', minHeight: '100vh', maxWidth: '480px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #FFA000, #FF6F00)', padding: '20px 16px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '24px', cursor: 'pointer', padding: 0 }}>‹</button>
        <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '800' }}>Sua Bandeja</h1>
        <span style={{ fontSize: '24px' }}>🔔</span>
      </div>

      {/* Mesa info */}
      <div style={{ background: '#fff', padding: '14px 16px', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '20px' }}>🪑</span>
        <div>
          <p style={{ margin: 0, fontWeight: '700', color: '#222' }}>Seu Pedido {tableNumber ? `- Mesa ${tableNumber}` : ''}</p>
          <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>{cart.reduce((s, i) => s + i.quantity, 0)} itens</p>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <select
            value={selectedTable}
            onChange={e => setSelectedTable(e.target.value)}
            style={{ padding: '6px 10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '13px', color: '#444' }}
          >
            {tables.map(t => <option key={t.id} value={t.id}>Mesa {t.number}</option>)}
          </select>
        </div>
      </div>

      {/* Cart Items */}
      <div style={{ padding: '0 16px' }}>
        {cart.map(item => (
          <div key={item.id} style={{ background: '#fff', borderRadius: '14px', margin: '12px 0', padding: '12px', display: 'flex', gap: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', alignItems: 'center' }}>
            <img
              src={item.imageUrl || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80'}
              alt={item.name}
              style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: '10px', flexShrink: 0 }}
            />
            <div style={{ flex: 1 }}>
              <p style={{ margin: '0 0 3px', fontWeight: '700', fontSize: '14px', color: '#222' }}>{item.name}</p>
              {item.description && <p style={{ margin: '0 0 6px', fontSize: '11px', color: '#888', lineHeight: '1.3' }}>{item.description}</p>}
              <span style={{ fontWeight: '800', fontSize: '14px', color: '#333' }}>R$ {item.price.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button onClick={() => addToCart(item)} style={{ background: '#FFA000', border: 'none', borderRadius: '6px', color: '#fff', fontWeight: '800', width: '28px', height: '28px', cursor: 'pointer', fontSize: '16px' }}>+</button>
              <span style={{ fontWeight: '700', fontSize: '15px', minWidth: '16px', textAlign: 'center' }}>{item.quantity}</span>
              <button onClick={() => removeFromCart(item.id)} style={{ background: '#eee', border: 'none', borderRadius: '6px', color: '#555', fontWeight: '800', width: '28px', height: '28px', cursor: 'pointer', fontSize: '16px' }}>−</button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div style={{ margin: '8px 16px 16px', background: '#fff', borderRadius: '14px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '15px', color: '#333' }}>
          <span>VALOR PEDIDO</span>
          <span>R$ {totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ padding: '0 16px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button
          onClick={handleOrder}
          disabled={loading || cart.length === 0}
          style={{ width: '100%', padding: '16px', background: '#FFA000', color: '#fff', border: 'none', borderRadius: '14px', fontWeight: '800', fontSize: '16px', cursor: 'pointer', letterSpacing: '0.5px', boxShadow: '0 4px 15px rgba(255,160,0,0.4)' }}
        >
          {loading ? 'ENVIANDO...' : '✅ FINALIZAR PEDIDO'}
        </button>
        <button
          onClick={() => navigate(-1)}
          style={{ width: '100%', padding: '16px', background: '#fff', color: '#333', border: '2px solid #ddd', borderRadius: '14px', fontWeight: '700', fontSize: '15px', cursor: 'pointer' }}
        >
          ← ADICIONAR MAIS ITENS
        </button>
      </div>
    </div>
  );
};
