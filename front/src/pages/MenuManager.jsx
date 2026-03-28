import React, { useState, useEffect } from 'react';
import { ItemService, CategoryService } from '../api';

export const MenuManager = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', price: 0, categoryId: '', description: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [iRes, cRes] = await Promise.all([ItemService.getAll(), CategoryService.getAll()]);
    setItems(iRes.data);
    setCategories(cRes.data);
  };

  const handleCreateItem = async (e) => {
    e.preventDefault();
    try {
      await ItemService.create(newItem);
      loadData();
      setNewItem({ name: '', price: 0, categoryId: '', description: '' });
    } catch (err) { alert('Erro ao criar item'); }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Inter, sans-serif' }}>
      <h2>Gerenciar Cardápio</h2>
      
      <form onSubmit={handleCreateItem} style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3>Novo Prato / Bebida</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <input placeholder="Nome" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} required style={{ padding: '10px' }} />
          <input type="number" placeholder="Preço" value={newItem.price} onChange={e => setNewItem({...newItem, price: parseFloat(e.target.value)})} required style={{ padding: '10px' }} />
          <select value={newItem.categoryId} onChange={e => setNewItem({...newItem, categoryId: e.target.value})} required style={{ padding: '10px' }}>
            <option value="">Selecione a Categoria</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input placeholder="Descrição" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} style={{ padding: '10px' }} />
        </div>
        <button type="submit" style={{ marginTop: '15px', padding: '10px 20px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Salvar Item</button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
            <th style={{ padding: '12px' }}>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{item.name}</td>
              <td>{categories.find(c => c.id === item.categoryId)?.name}</td>
              <td>R$ {item.price.toFixed(2)}</td>
              <td>
                <button onClick={async () => { if(confirm('Excluir?')) { await ItemService.delete(item.id); loadData(); } }} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
