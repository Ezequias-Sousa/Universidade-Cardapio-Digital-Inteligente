import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ItemService, CategoryService, TableService } from '../api';
import { useCartContext } from '../context/CartContext';

const CATEGORY_ICONS = {
  'Entradas': '🥗',
  'Pratos Principais': '🍽️',
  'Bebidas': '🥤',
  'Sobremesas': '🍮',
};

export const CustomerMenu = () => {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [table, setTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  const { addToCart, totalItems, totalPrice } = useCartContext();
  const { number } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catsRes, itemsRes] = await Promise.all([
          CategoryService.getAll(),
          ItemService.getAll()
        ]);
        setCategories(catsRes.data);
        setItems(itemsRes.data);
        if (number) {
          const tableRes = await TableService.getByNumber(number);
          setTable(tableRes.data);
        }
      } catch (err) {
        console.error('Erro ao carregar dados', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [number]);

  const activeCategoryName = categories.find(c => c.id === activeCategory)?.name || 'Cardápio';
  const filteredItems = activeCategory === 'all'
    ? items
    : items.filter(item => item.categoryId === activeCategory);

  // Feature Flag para barra de pesquisa (Bônus: Configuração Dinâmica)
  const SHOW_SEARCH_BAR = import.meta.env.VITE_ENABLE_SEARCH === 'true';
  const [searchTerm, setSearchTerm] = useState('');

  const finalItems = filteredItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#f5f5f5', minHeight: '100vh', maxWidth: '480px', margin: '0 auto', position: 'relative', paddingBottom: totalItems > 0 ? '90px' : '20px' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #FFA000, #FF6F00)', padding: '20px 16px 16px', color: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '28px' }}>≡</span>
          <h1 style={{ margin: 0, fontSize: '22px', fontWeight: '800', letterSpacing: '0.5px' }}>Cardápio</h1>
          <span style={{ fontSize: '24px' }}>🔔</span>
        </div>
        <div style={{ background: 'rgba(0,0,0,0.15)', borderRadius: '10px', padding: '10px 14px', fontSize: '15px', fontWeight: '600' }}>
          {table ? `Bem-vindo à mesa ${table.number} 🙌` : 'Bem-vindo! Escolha seus itens'}
        </div>
      </div>

      {/* Category Tabs */}
      <div style={{ display: 'flex', gap: '8px', padding: '14px 16px', overflowX: 'auto', backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', scrollbarWidth: 'none' }}>
        <button
          onClick={() => setActiveCategory('all')}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            padding: '10px 14px', borderRadius: '12px', border: 'none', cursor: 'pointer', minWidth: '64px',
            background: activeCategory === 'all' ? '#FFA000' : '#f5f5f5',
            color: activeCategory === 'all' ? '#fff' : '#444',
            fontWeight: activeCategory === 'all' ? '700' : '500',
            fontSize: '11px', gap: '4px', transition: 'all 0.2s'
          }}
        >
          <span style={{ fontSize: '22px' }}>🍴</span>
          Todos
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '10px 14px', borderRadius: '12px', border: 'none', cursor: 'pointer', minWidth: '64px',
              background: activeCategory === cat.id ? '#FFA000' : '#f5f5f5',
              color: activeCategory === cat.id ? '#fff' : '#444',
              fontWeight: activeCategory === cat.id ? '700' : '500',
              fontSize: '11px', gap: '4px', transition: 'all 0.2s', whiteSpace: 'nowrap'
            }}
          >
            <span style={{ fontSize: '22px' }}>{CATEGORY_ICONS[cat.name] || '🍽️'}</span>
            {cat.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Section title */}
      <div style={{ padding: '16px 16px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '800', color: '#222' }}>
          {activeCategory === 'all' ? 'Cardápio Completo' : activeCategoryName}
        </h2>
      </div>

      {/* Search Bar Feature Flag */}
      {SHOW_SEARCH_BAR && (
        <div style={{ padding: '0 16px 12px' }}>
          <input 
            type="text" 
            placeholder="Pesquisar no cardápio..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box' }}
          />
        </div>
      )}

      {/* Items Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '0 16px 16px' }}>
        {loading ? (
          <p style={{ color: '#888', gridColumn: '1/-1', textAlign: 'center', padding: '40px' }}>Carregando...</p>
        ) : finalItems.length === 0 ? (
          <p style={{ color: '#888', gridColumn: '1/-1', textAlign: 'center', padding: '40px' }}>Nenhum item aqui.</p>
        ) : finalItems.map(item => (
          <div key={item.id} style={{ background: '#fff', borderRadius: '14px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.07)' }}>
            <img
              src={item.imageUrl || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80'}
              alt={item.name}
              style={{ width: '100%', height: '120px', objectFit: 'cover' }}
            />
            <div style={{ padding: '10px' }}>
              <p style={{ margin: '0 0 4px', fontWeight: '700', fontSize: '13px', color: '#222', lineHeight: '1.3' }}>{item.name}</p>
              {item.description && (
                <p style={{ margin: '0 0 8px', fontSize: '11px', color: '#888', lineHeight: '1.3', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {item.description}
                </p>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '800', fontSize: '14px', color: '#222' }}>R$ {item.price.toFixed(2)}</span>
                <button
                  onClick={() => addToCart(item)}
                  style={{
                    background: '#4CAF50', border: 'none', borderRadius: '8px',
                    color: '#fff', fontWeight: '700', fontSize: '20px',
                    width: '30px', height: '30px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}
                >+</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fixed Cart Bar */}
      {totalItems > 0 && (
        <div
          onClick={() => navigate('/checkout')}
          style={{
            position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
            width: '100%', maxWidth: '480px',
            background: '#2E2E2E', color: '#fff',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '14px 20px', cursor: 'pointer', boxSizing: 'border-box',
            boxShadow: '0 -4px 20px rgba(0,0,0,0.2)', zIndex: 100
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: '#FFA000', borderRadius: '8px', padding: '6px 10px', fontWeight: '800', fontSize: '14px' }}>🛒 MEU PEDIDO</div>
            <span style={{ fontSize: '13px', color: '#ccc' }}>{totalItems} {totalItems === 1 ? 'item' : 'itens'}</span>
          </div>
          <div style={{ background: '#4CAF50', borderRadius: '20px', padding: '8px 18px', fontWeight: '800', fontSize: '14px' }}>
            VER BANDEJA
          </div>
        </div>
      )}
    </div>
  );
};
