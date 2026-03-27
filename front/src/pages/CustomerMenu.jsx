import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ItemService, CategoryService, TableService } from '../api';
import { useCartContext } from '../context/CartContext';
import { WeatherInfo } from '../components/WeatherInfo';

export const CustomerMenu = () => {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [table, setTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  
  const { addToCart, totalItems } = useCartContext();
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

  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.categoryId === activeCategory);

  return (
    <div style={{ padding: '20px', fontFamily: 'Inter, sans-serif' }}>
      <h1>{table ? `Mesa ${table.number}` : 'Cardápio Digital'}</h1>
      
      <WeatherInfo />

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', overflowX: 'auto' }}>
        <button onClick={() => setActiveCategory('all')} style={{ padding: '8px 16px', background: activeCategory === 'all' ? '#4CAF50' : '#eee' }}>Todos</button>
        {categories.map(cat => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{ padding: '8px 16px', background: activeCategory === cat.id ? '#4CAF50' : '#eee' }}>
            {cat.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '20px' }}>
        {loading ? <p>Carregando...</p> : filteredItems.map(item => (
          <div key={item.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
            <img src={item.imageUrl || 'https://via.placeholder.com/150'} alt={item.name} style={{ width: '100%', borderRadius: '4px' }} />
            <h3>{item.name}</h3>
            <p>R$ {item.price.toFixed(2)}</p>
            <button onClick={() => addToCart(item)} style={{ width: '100%', background: '#4CAF50', color: '#fff', border: 'none', padding: '8px', cursor: 'pointer' }}>
              Adicionar
            </button>
          </div>
        ))}
      </div>

      {totalItems > 0 && (
        <div style={{ position: 'fixed', bottom: 20, right: 20, background: '#4CAF50', color: '#fff', padding: '15px 30px', borderRadius: '30px', cursor: 'pointer' }} onClick={() => navigate('/checkout')}>
          Ver Bandeja ({totalItems})
        </div>
      )}
    </div>
  );
};
