import React, { useEffect, useState } from 'react';
import { OrderService } from '../api';

export const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await OrderService.getAll();
        setOrders(res.data);
      } catch (err) {
        console.error('Erro ao carregar pedidos', err);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
    const interval = setInterval(loadOrders, 5000); // Polling simples para tempo real
    return () => clearInterval(interval);
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await OrderService.updateStatus(id, status);
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    } catch (err) { alert('Erro ao atualizar status'); }
  };

  const statusMap = {
    pending: { label: 'Pendente', color: '#FFC107' },
    preparing: { label: 'Em Preparo', color: '#2196F3' },
    delivered: { label: 'Entregue', color: '#4CAF50' },
    paid: { label: 'Pago', color: '#9E9E9E' },
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Inter, sans-serif' }}>
      <h2>Painel de Pedidos</h2>
      {loading && <p>Carregando...</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {orders.map(order => (
          <div key={order.id} style={{ border: '1px solid #ddd', borderRadius: '12px', padding: '20px', background: '#fff', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Mesa {order.table.number}</span>
              <span style={{ padding: '4px 10px', borderRadius: '20px', background: statusMap[order.status].color, color: '#fff', fontSize: '12px' }}>
                {statusMap[order.status].label}
              </span>
            </div>
            <div style={{ marginBottom: '15px' }}>
              {order.items.map(item => (
                <div key={item.id} style={{ fontSize: '14px', marginBottom: '5px' }}>
                  {item.quantity}x {item.item.name} {item.notes && <span style={{ color: '#888', fontStyle: 'italic' }}>({item.notes})</span>}
                </div>
              ))}
            </div>
            <p style={{ fontWeight: 'bold' }}>Total: R$ {order.total.toFixed(2)}</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              {order.status === 'pending' && <button onClick={() => handleUpdateStatus(order.id, 'preparing')} style={{ flex: 1, padding: '8px', background: '#2196F3', color: '#fff', border: 'none', borderRadius: '4px' }}>Preparar</button>}
              {order.status === 'preparing' && <button onClick={() => handleUpdateStatus(order.id, 'delivered')} style={{ flex: 1, padding: '8px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px' }}>Entregar</button>}
              {order.status === 'delivered' && <button onClick={() => handleUpdateStatus(order.id, 'paid')} style={{ flex: 1, padding: '8px', background: '#9E9E9E', color: '#fff', border: 'none', borderRadius: '4px' }}>Finalizar</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
