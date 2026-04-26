const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@workify.com';
  const existing = await prisma.user.findUnique({ where: { email } });
  
  if (existing) {
    if (existing.role !== 'ADMIN') {
        await prisma.user.update({ where: { email }, data: { role: 'ADMIN' }});
        console.log("Updated existing account to ADMIN role.");
    } else {
        console.log("Admin account already exists with this email.");
    }
  } else {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: 'System Admin',
        phone: '0000000000',
        role: 'ADMIN'
      }
    });
    console.log("Admin account successfully created.");
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
