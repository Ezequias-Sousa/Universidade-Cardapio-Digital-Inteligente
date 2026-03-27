import { useState, useEffect } from 'react';
import { TableService } from '../api';

export const TablesQR = () => {
  const [tables, setTables] = useState([]);
  const [newTableNumber, setNewTableNumber] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    try {
      const res = await TableService.getAll();
      setTables(res.data);
    } catch (err) {
      console.error('Erro ao carregar mesas', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTable = async (e) => {
    e.preventDefault();
    if (!newTableNumber) return;
    try {
      await TableService.create({ number: parseInt(newTableNumber) });
      setNewTableNumber('');
      loadTables();
    } catch (err) {
      alert('Erro ao criar mesa. Verifique se o número já existe.');
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Inter, sans-serif' }}>
      <h2>Gerenciar Mesas e QR Codes</h2>

      <form onSubmit={handleAddTable} style={{ display: 'flex', gap: '10px', marginBottom: '30px', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
        <input 
          type="number" 
          placeholder="Número da Nova Mesa" 
          value={newTableNumber}
          onChange={(e) => setNewTableNumber(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ddd', flex: 1 }}
        />
        <button type="submit" style={{ padding: '10px 20px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Gerar Mesa
        </button>
      </form>

      {loading ? <p>Carregando mesas...</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
          {tables.map(table => (
            <div key={table.id} style={{ border: '1px solid #ddd', borderRadius: '12px', padding: '20px', textAlign: 'center', background: '#fff' }}>
              <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>Mesa {table.number}</div>
              <div style={{ 
                background: '#eee', width: '150px', height: '150px', margin: '0 auto 15px', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' 
              }}>
                {/* Em um sistema real, aqui estaria a imagem do QR Code real */}
                <div style={{ textAlign: 'center' }}>
                   <span style={{ fontSize: '40px' }}>📱</span><br/>
                   <span style={{ fontSize: '10px' }}>{table.qrCodeUrl}</span>
                </div>
              </div>
              <button 
                onClick={() => window.open(`/mesa/${table.number}`, '_blank')}
                style={{ width: '100%', padding: '8px', background: '#2196F3', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Abrir Link da Mesa
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
