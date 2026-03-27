import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../context/CartContext';
import { OrderService, TableService } from '../api';

export const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCartContext();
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

  const handleOrder = async () => {
    if (!selectedTable) return alert('Selecione uma mesa');
    setLoading(true);
    try {
      const orderData = {
        tableId: selectedTable,
        items: cart.map(item => ({
          itemId: item.id,
          quantity: item.quantity,
          notes: ''
        }))
      };
      await OrderService.create(orderData);
      clearCart();
      navigate('/sucesso');
    } catch (err) {
      alert('Erro ao enviar pedido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      <h1>Sua Bandeja</h1>
      <div style={{ marginBottom: '30px' }}>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
            <span>{item.quantity}x {item.name}</span>
            <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 0', fontWeight: 'bold', fontSize: '20px' }}>
          <span>Total</span>
          <span>R$ {totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <label style={{ display: 'block', marginBottom: '10px' }}>Confirme sua mesa:</label>
        <select 
          value={selectedTable} 
          onChange={(e) => setSelectedTable(e.target.value)}
          style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }}
        >
          {tables.map(t => <option key={t.id} value={t.id}>Mesa {t.number}</option>)}
        </select>
      </div>

      <button
        onClick={handleOrder}
        disabled={loading || cart.length === 0}
        style={{ width: '100%', padding: '15px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '18px', cursor: 'pointer' }}
      >
        {loading ? 'Enviando...' : 'Confirmar Pedido'}
      </button>
    </div>
  );
};
