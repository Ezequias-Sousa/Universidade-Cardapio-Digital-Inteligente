import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  // Apaga tudo antes de recriar — útil pra resetar o banco durante os testes
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.item.deleteMany();
  await prisma.category.deleteMany();
  await prisma.table.deleteMany();

  // Criando as 4 categorias do cardápio
  const entradas = await prisma.category.create({ data: { name: 'Entradas' } });
  const pratos = await prisma.category.create({ data: { name: 'Pratos Principais' } });
  const bebidas = await prisma.category.create({ data: { name: 'Bebidas' } });
  const sobremesas = await prisma.category.create({ data: { name: 'Sobremesas' } });

  // Entradas
  await prisma.item.createMany({
    data: [
      { name: 'Bruschetta Clássica', description: 'Pão tostado com tomate, manjericão e azeite.', price: 28.90, categoryId: entradas.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&q=80' },
      { name: 'Caldo de Feijão', description: 'Caldo cremoso com linguiça e bacon.', price: 22.00, categoryId: entradas.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80' },
    ]
  });

  // Pratos Principais
  await prisma.item.createMany({
    data: [
      { name: 'Filé à Parmegiana', description: 'Serve uma pessoa, acompanha porção de arroz e fritas.', price: 69.90, categoryId: pratos.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80' },
      { name: 'Risoto de Cogumelo', description: 'Receita Clássica, serve uma pessoa.', price: 62.00, categoryId: pratos.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80' },
      { name: 'Macarrão à Carbonara', description: 'Receita Clássica, serve uma pessoa.', price: 55.00, categoryId: pratos.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80' },
      { name: 'Camarão Empanado', description: 'Serve uma pessoa, acompanha porção de arroz e fritas.', price: 89.90, categoryId: pratos.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&q=80' },
      { name: 'Strogonoff Clássico', description: 'Com frango, servido com arroz branco.', price: 48.00, categoryId: pratos.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&q=80' },
      { name: 'Pizza Napolitana', description: 'Molho, mussarela, tomate e manjericão fresco.', price: 52.00, categoryId: pratos.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80' },
    ]
  });

  // Bebidas
  await prisma.item.createMany({
    data: [
      { name: 'Coca-Cola', description: 'Lata 350ml gelada.', price: 7.00, categoryId: bebidas.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80' },
      { name: 'Suco de Laranja', description: 'Natural, 300ml.', price: 12.00, categoryId: bebidas.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80' },
      { name: 'Água Mineral', description: 'Garrafa 500ml com ou sem gás.', price: 5.00, categoryId: bebidas.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&q=80' },
    ]
  });

  // Sobremesas
  await prisma.item.createMany({
    data: [
      { name: 'Pudim de Leite', description: 'Receita caseira com calda de caramelo.', price: 18.00, categoryId: sobremesas.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80' },
      { name: 'Petit Gâteau', description: 'Bolinho quente com sorvete de baunilha.', price: 26.00, categoryId: sobremesas.id, available: true, imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80' },
    ]
  });

  // Criando 10 mesas para o restaurante
  for (let i = 1; i <= 10; i++) {
    await prisma.table.create({ data: { number: i } });
  }

  // Cria o admin com a senha já criptografada
  const hashedPassword = await bcrypt.hash('admin', 10);
  await prisma.user.upsert({
    where: { email: 'admin@bistro.com' },
    update: { password: hashedPassword },
    create: { email: 'admin@bistro.com', password: hashedPassword, name: 'Administrador', role: 'admin' }
  });

  console.log('✅ Cardápio completo criado com sucesso!');
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
