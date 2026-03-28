import React, { useState, useEffect } from 'react';
import { TableService } from '../api';
import QRCode from 'qrcode';

export const TablesQR = () => {
  const [tables, setTables] = useState([]);
  const [newTableNumber, setNewTableNumber] = useState('');
  const [qrCodes, setQrCodes] = useState({});

  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    const res = await TableService.getAll();
    setTables(res.data);
    
    // Gerar QRCodes localmente para exibição
    const codes = {};
    for (const table of res.data) {
      const url = `${window.location.origin}/mesa/${table.number}`;
      codes[table.id] = await QRCode.toDataURL(url);
    }
    setQrCodes(codes);
  };

  const handleAddTable = async (e) => {
    e.preventDefault();
    if (!newTableNumber) return;
    await TableService.create({ number: parseInt(newTableNumber) });
    setNewTableNumber('');
    loadTables();
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Inter, sans-serif' }}>
      <h2>Gerenciar Mesas e QR Codes</h2>
      
      <form onSubmit={handleAddTable} style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
        <input 
          type="number" 
          placeholder="Número da Mesa" 
          value={newTableNumber} 
          onChange={e => setNewTableNumber(e.target.value)}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button type="submit" style={{ padding: '10px 20px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Adicionar Mesa
        </button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {tables.map(table => (
          <div key={table.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h3>Mesa {table.number}</h3>
            {qrCodes[table.id] && (
              <>
                <img src={qrCodes[table.id]} alt={`QR Mesa ${table.number}`} style={{ width: '150px', marginBottom: '10px' }} />
                <br />
                <a href={qrCodes[table.id]} download={`mesa_${table.number}.png`} style={{ fontSize: '12px', color: '#4CAF50', textDecoration: 'none' }}>Baixar QR Code</a>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
