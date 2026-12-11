const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function updateStore() {
  await prisma.siteSettings.upsert({
    where: { id: 'settings-default' },
    update: {
      address: 'Near Shree Jewellers, Malwadi Road, NDA Road, Warje, Pune, Maharashtra 411058',
      storeHours: 'Monday – Sunday: 10:30 AM – 9:00 PM',
      seoTitle: 'Dhamankar Silver & Sons | 92.5 Sterling Silver Jewellery in Warje, Pune',
      seoDescription: 'Official boutique of Dhamankar Silver & Sons, NDA Road, Warje, Pune. Exquisite 92.5 sterling silver chains, bracelets, rings, gold-polished silver, and silver gifting items.',
    },
    create: {
      id: 'settings-default',
      address: 'Near Shree Jewellers, Malwadi Road, NDA Road, Warje, Pune, Maharashtra 411058',
      storeHours: 'Monday – Sunday: 10:30 AM – 9:00 PM',
    }
  });

  // Ensure Silver Gifting & Gold-Polished categories exist
  await prisma.category.upsert({
    where: { slug: 'silver-gifting-items' },
    update: {
      name: 'Silver Gifting & Idols',
      description: 'Auspicious pure silver gifting articles, coins, pooja items, and festive silver heirlooms.',
      image: '/images/products/swan-wing-suite.jpg',
      sortOrder: 6,
    },
    create: {
      name: 'Silver Gifting & Idols',
      slug: 'silver-gifting-items',
      description: 'Auspicious pure silver gifting articles, coins, pooja items, and festive silver heirlooms.',
      image: '/images/products/swan-wing-suite.jpg',
      sortOrder: 6,
    }
  });

  await prisma.category.upsert({
    where: { slug: 'gold-polished-silver' },
    update: {
      name: 'Gold-Polished Silver',
      description: '92.5 sterling silver jewellery finished with warm 24K gold micro-plating for festive elegance.',
      image: '/images/products/chandelier-earrings.jpg',
      sortOrder: 7,
    },
    create: {
      name: 'Gold-Polished Silver',
      slug: 'gold-polished-silver',
      description: '92.5 sterling silver jewellery finished with warm 24K gold micro-plating for festive elegance.',
      image: '/images/products/chandelier-earrings.jpg',
      sortOrder: 7,
    }
  });

  console.log('Real store location and product categories updated successfully.');
  await prisma.$disconnect();
}

updateStore();
