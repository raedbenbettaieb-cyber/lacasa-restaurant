const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  await prisma.admin.create({
    data: {
      name: 'Admin La Casa',
      email: 'admin@lacasa.fr',
      password: hashedPassword,
      role: 'admin'
    }
  });

  console.log('Done! Login: admin@lacasa.fr / admin123');
}

main().catch(console.error).finally(() => prisma.$disconnect());