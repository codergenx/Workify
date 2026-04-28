const prisma = require('./src/prisma');
const bcrypt = require('bcryptjs');

async function main() {
  const email = 'admin@workify.com';
  const existing = await prisma.user.findUnique({ where: { email } });
  
  if (existing) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.update({ where: { email }, data: { role: 'ADMIN', password: hashedPassword }});
    console.log("Admin account already exists with this email. Password reset to 'admin123' and role set to ADMIN.");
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
