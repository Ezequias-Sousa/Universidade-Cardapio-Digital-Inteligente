import { Link } from 'react-router-dom';

export const OrderSuccess = () => (
  <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px', fontFamily: 'Inter, sans-serif' }}>
    <div style={{ fontSize: '80px', marginBottom: '20px' }}>✅</div>
    <h1 style={{ color: '#4CAF50' }}>Pedido Recebido!</h1>
    <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
      Seu pedido já foi enviado para a cozinha.<br /> 
      Em instantes começaremos a prepará-lo.
    </p>
    <Link to="/" style={{ textDecoration: 'none', background: '#4CAF50', color: '#fff', padding: '15px 40px', borderRadius: '30px', fontWeight: 'bold' }}>
      VOLTAR AO CARDÁPIO
    </Link>
  </div>
);
