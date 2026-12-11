const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function updatePhone() {
  await prisma.siteSettings.upsert({
    where: { id: 'settings-default' },
    update: {
      phone: '+91 88887 24444',
      whatsappNumber: '918888724444',
    },
    create: {
      id: 'settings-default',
      phone: '+91 88887 24444',
      whatsappNumber: '918888724444',
    }
  });

  console.log('Mobile number +91 88887 24444 and WhatsApp updated in database.');
  await prisma.$disconnect();
}

updatePhone();
