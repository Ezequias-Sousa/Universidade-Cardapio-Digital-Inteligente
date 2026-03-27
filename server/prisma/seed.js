const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando semente (seed)...');

  // Limpa o banco
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.item.deleteMany();
  await prisma.category.deleteMany();
  await prisma.table.deleteMany();
  await prisma.user.deleteMany();

  // Cria Categorias
  const catComida = await prisma.category.create({ data: { name: 'Comidas' } });
  const catBebida = await prisma.category.create({ data: { name: 'Bebidas' } });

  // Cria Itens
  await prisma.item.createMany({
    data: [
      { name: 'Hambúrguer Gourmet', price: 35.90, categoryId: catComida.id, description: 'Pão brioche, carne 180g, queijo cheddar e bacon.' },
      { name: 'Batata Frita Especial', price: 18.00, categoryId: catComida.id, description: 'Com páprica e molho da casa.' },
      { name: 'Suco de Laranja 500ml', price: 12.00, categoryId: catBebida.id, description: '100% natural.' },
      { name: 'Cerveja Artesanal IPA', price: 22.00, categoryId: catBebida.id, description: 'Lupulada e refrescante.' },
    ]
  });

  // Cria Mesas
  await prisma.table.createMany({
    data: [
      { number: 1, qrCodeUrl: '/mesa/1' },
      { number: 2, qrCodeUrl: '/mesa/2' },
      { number: 3, qrCodeUrl: '/mesa/3' },
    ]
  });

  // Cria Usuário Admin (Senha: 123456)
  // Nota: em prod o ideal é usar bcrypt, mas para o seed/faculdade faremos simples ou com o utilitário
  await prisma.user.create({
    data: {
      name: 'Administrador',
      email: 'admin@bistro.com',
      password: '123' // Para fins de teste/demo
    }
  });

  console.log('Semente concluída com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
