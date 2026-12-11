const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Dhamankar Silver & Sons database...');

  // 1. Admin User
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('Dhamankar@Admin2026', salt);

  const admin = await prisma.adminUser.upsert({
    where: { email: 'admin@dhamankarsilver.com' },
    update: { passwordHash },
    create: {
      name: 'Dhamankar Concierge',
      email: 'admin@dhamankarsilver.com',
      passwordHash,
      role: 'SUPERADMIN',
    },
  });
  console.log('Admin user initialized:', admin.email);

  // 2. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: 'settings-default' },
    update: {},
    create: {
      id: 'settings-default',
      brandName: 'Dhamankar Silver & Sons',
      tagline: 'Elegance That Lasts Beyond Time',
      phone: '+91 98200 12345',
      whatsappNumber: '919820012345',
      email: 'concierge@dhamankarsilver.com',
      address: 'Suite 104, Royal Heritage Arcade, High Street Luxury Quarter, Mumbai, Maharashtra 400001',
      storeHours: 'Monday – Saturday: 11:00 AM – 8:30 PM | Sunday: By Appointment',
      announcementText: 'Complimentary Royal Hallmarked Velvet Box & Insured Concierge Delivery Across India',
      announcementEnabled: true,
      isCheckoutEnabled: false,
      heroHeading: 'Elegance That Lasts Beyond Time.',
      heroSubheading: 'Discover timeless silver craftsmanship, designed to celebrate life’s most beautiful moments.',
      aboutHeading: 'An Expression of Timeless Elegance.',
      aboutContent: 'At Dhamankar Silver & Sons, each jewel is an heirloom forged with reverence for traditional silversmithing. Balancing sculptural precision with pure 925 sterling silver, we invite you to experience an international standard of luxury that honours personal milestones.',
      swanStoryHeading: 'Grace in Every Detail.',
      swanStoryContent: 'The royal swan in our insignia symbolizes poise, majesty, and uncompromised purity. Inspired by the swan’s fluid grace, our master craftsmen shape noble metals with delicate precision, bringing to life silken curves and breathtaking metallic reflections.',
      craftHeading: 'Crafted With Precision. Designed With Grace.',
      craftContent: 'Every creation undergoes master micro-setting, ultrasonic hand-polishing, and dual-layer platinum rhodium electroplating to guarantee lifetime anti-tarnish radiance and enduring brilliance.',
      seoTitle: 'Dhamankar Silver & Sons | Luxury 925 Sterling Silver Jewellery',
      seoDescription: 'Official boutique of Dhamankar Silver & Sons. Discover artisanal 925 sterling silver necklaces, solitaires, cocktail rings, bangles, and bridal suites.',
    },
  });

  // 3. Categories
  const categoriesData = [
    {
      name: 'Necklaces & Pendants',
      slug: 'necklaces-pendants',
      description: 'Luminous silver pendants, cascading collared necklaces, and delicate chains set with sparkling stones.',
      image: '/images/products/swan-wing-suite.jpg',
      sortOrder: 1,
    },
    {
      name: 'Rings & Solitaires',
      slug: 'rings-solitaires',
      description: 'Handcrafted cocktail rings, delicate bands, and majestic solitaire halos crafted in pure 925 sterling silver.',
      image: '/images/products/teardrop-solitaire-ring.jpg',
      sortOrder: 2,
    },
    {
      name: 'Earrings & Drops',
      slug: 'earrings-drops',
      description: 'From timeless cluster studs to royal chandelier earrings designed for celebratory evenings.',
      image: '/images/products/cluster-earrings.jpg',
      sortOrder: 3,
    },
    {
      name: 'Bangles & Bracelets',
      slug: 'bangles-bracelets',
      description: 'Interlocking pavé bangles, hinged cuffs, and fluid silver tennis bracelets with secure luxury clasps.',
      image: '/images/products/triple-pave-bangle.jpg',
      sortOrder: 4,
    },
    {
      name: 'Bridal & High Jewellery',
      slug: 'bridal-suites',
      description: 'Grand festive suites and coordinated silver bridal sets capturing royal grandeur.',
      image: '/images/products/sapphire-silver-suite.jpg',
      sortOrder: 5,
    },
  ];

  const categories = {};
  for (const cat of categoriesData) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categories[cat.slug] = created;
  }
  console.log('Categories created:', Object.keys(categories).length);

  // 4. Collections
  const collectionsData = [
    {
      name: 'The Royal Swan Collection',
      slug: 'royal-swan-collection',
      description: 'Our signature collection inspired by the royal swan motif — celebrating delicate wings, purity, and fluid elegance.',
      image: '/images/brand/swan-collection.jpg',
      bannerImage: '/images/brand/swan-collection.jpg',
      isFeatured: true,
      sortOrder: 1,
    },
    {
      name: 'Midnight Sapphire & Silver',
      slug: 'midnight-sapphire',
      description: 'Rich cerulean accents paired with platinum-finished sterling silver for dramatic, regal distinction.',
      image: '/images/products/sapphire-silver-suite.jpg',
      bannerImage: '/images/hero/hero-arch.jpg',
      isFeatured: true,
      sortOrder: 2,
    },
    {
      name: 'Haute Luminary Solitaires',
      slug: 'haute-luminary',
      description: 'Precision-faceted stones nestled in architectural 925 sterling silver settings with mirror-shine polish.',
      image: '/images/products/halo-suite.jpg',
      bannerImage: '/images/hero/model-editorial.jpg',
      isFeatured: true,
      sortOrder: 3,
    },
    {
      name: 'Artisan Filigree & Chandelier',
      slug: 'artisan-filigree',
      description: 'Lace-like micro filigree and chandelier silhouettes paying homage to traditional silver palace craftsmanship.',
      image: '/images/products/chandelier-earrings.jpg',
      bannerImage: '/images/hero/royal-navy-editorial.jpg',
      isFeatured: false,
      sortOrder: 4,
    },
  ];

  const collections = {};
  for (const col of collectionsData) {
    const created = await prisma.collection.upsert({
      where: { slug: col.slug },
      update: col,
      create: col,
    });
    collections[col.slug] = created;
  }
  console.log('Collections created:', Object.keys(collections).length);

  // 5. Products
  const productsData = [
    {
      name: 'The Royal Swan Wing Suite',
      slug: 'the-royal-swan-wing-suite',
      description: 'A masterpiece embodying our iconic royal swan. Featuring sculpted plume wings adorned with brilliant micro-pavé accents, this harmonious suite includes a graceful pendant necklace, matching contour ring, and feather studs.',
      shortDescription: 'Signature 925 sterling silver swan-wing necklace, contour ring & stud earrings with micro-pavé.',
      price: 24500,
      originalPrice: 28000,
      sku: 'DSS-SWN-001',
      purity: '925 Sterling Silver',
      metal: 'Sterling Silver with Platinum Rhodium Plating',
      weight: 22.4,
      sizeOptions: 'Adjustable 16-18" Chain, Ring Size 6-8',
      isAvailable: true,
      isFeatured: true,
      isNewArrival: true,
      viewsCount: 342,
      categoryId: categories['necklaces-pendants'].id,
      collectionId: collections['royal-swan-collection'].id,
      images: [
        { url: '/images/brand/swan-collection.jpg', altText: 'The Royal Swan Wing Suite set', isPrimary: true, sortOrder: 0 },
        { url: '/images/products/swan-wing-suite.jpg', altText: 'Swan pendant detail on crystal pedestal', isPrimary: false, sortOrder: 1 },
      ],
    },
    {
      name: 'Midnight Azure Solitaire Suite',
      slug: 'midnight-azure-solitaire-suite',
      description: 'Echoing royal depths, this striking suite features deep azure gemstones framed by halos of crystalline cubic zirconia in heavy 925 sterling silver. Includes pendant necklace, drop earrings, and split-shoulder ring.',
      shortDescription: 'Deep blue gemstone and diamond-simulant sterling silver bridal suite.',
      price: 36000,
      originalPrice: 42000,
      sku: 'DSS-BLU-002',
      purity: '925 Sterling Silver',
      metal: 'Sterling Silver with Anti-Tarnish Rhodium Finish',
      weight: 28.6,
      sizeOptions: 'Chain 18", Ring Sizes 6, 7, 8',
      isAvailable: true,
      isFeatured: true,
      isNewArrival: true,
      viewsCount: 289,
      categoryId: categories['bridal-suites'].id,
      collectionId: collections['midnight-sapphire'].id,
      images: [
        { url: '/images/products/sapphire-silver-suite.jpg', altText: 'Midnight Azure Solitaire Suite on navy background', isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: 'Glamour Winston Marquise Cluster Earrings',
      slug: 'glamour-winston-cluster-earrings',
      description: 'A dazzling symmetrical cluster of pear and marquise brilliant stones configured into a celestial blossom. Crafted with solid 925 silver backs and comfortable royal omega clasps.',
      shortDescription: 'Dramatic floral cluster stud earrings in platinum-plated 925 sterling silver.',
      price: 18500,
      originalPrice: 21000,
      sku: 'DSS-EAR-003',
      purity: '925 Sterling Silver',
      metal: 'High-Polish Sterling Silver',
      weight: 14.2,
      sizeOptions: 'Length 28mm x Width 22mm',
      isAvailable: true,
      isFeatured: true,
      isNewArrival: false,
      viewsCount: 195,
      categoryId: categories['earrings-drops'].id,
      collectionId: collections['haute-luminary'].id,
      images: [
        { url: '/images/products/cluster-earrings.jpg', altText: 'Marquise floral cluster earrings', isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: 'The Trinity Pavé Silver Bangles',
      slug: 'trinity-pave-silver-bangles',
      description: 'Three fluid, interlocking circles symbolizing past, present, and eternal grace. Micro-set with over 180 brilliant pavé crystals across genuine 925 sterling silver.',
      shortDescription: 'Trio of interlocking micro-pavé silver bangles with satin velvet drape.',
      price: 32000,
      originalPrice: 38000,
      sku: 'DSS-BNG-004',
      purity: '925 Sterling Silver',
      metal: 'Rhodium-Plated 925 Silver',
      weight: 38.5,
      sizeOptions: '2.4, 2.6, 2.8',
      isAvailable: true,
      isFeatured: true,
      isNewArrival: true,
      viewsCount: 420,
      categoryId: categories['bangles-bracelets'].id,
      collectionId: collections['haute-luminary'].id,
      images: [
        { url: '/images/products/triple-pave-bangle.jpg', altText: 'Trinity Pavé Silver Bangles on royal navy silk', isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: 'Vintage Versailles Chandelier Drops',
      slug: 'vintage-versailles-chandelier-drops',
      description: 'Artisanal openwork filigree inspired by European palace chandeliers. Intricately pierced and finished with articulated teardrop briolettes that catch and amplify ambient candlelight.',
      shortDescription: 'Statement filigree chandelier earrings in pure 925 silver with articulated drops.',
      price: 21500,
      originalPrice: 25000,
      sku: 'DSS-EAR-005',
      purity: '925 Sterling Silver',
      metal: 'Solid 925 Silver with Antique Patina Polishing',
      weight: 19.8,
      sizeOptions: 'Drop Length 65mm',
      isAvailable: true,
      isFeatured: false,
      isNewArrival: false,
      viewsCount: 167,
      categoryId: categories['earrings-drops'].id,
      collectionId: collections['artisan-filigree'].id,
      images: [
        { url: '/images/products/chandelier-earrings.jpg', altText: 'Vintage Versailles Chandelier Drops', isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: 'Eternity Solitaire Halo Ensemble',
      slug: 'eternity-solitaire-halo-ensemble',
      description: 'The quintessential luxury three-piece suite: a brilliant-cut center halo pendant on delicate link chain, matching halo studs, and a pavé band ring crafted for daily royal splendor.',
      shortDescription: 'Classic halo necklace, stud earrings, and engagement cocktail ring in 925 silver.',
      price: 29000,
      originalPrice: 34000,
      sku: 'DSS-HAL-006',
      purity: '925 Sterling Silver',
      metal: '925 Sterling Silver Platinum Dipped',
      weight: 20.1,
      sizeOptions: 'Ring Sizes 6, 7, 8 | 18" Chain',
      isAvailable: true,
      isFeatured: true,
      isNewArrival: false,
      viewsCount: 512,
      categoryId: categories['bridal-suites'].id,
      collectionId: collections['haute-luminary'].id,
      images: [
        { url: '/images/products/halo-suite.jpg', altText: 'Eternity Solitaire Halo Ensemble on navy silk', isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: 'The Imperial Teardrop Baguette Ring',
      slug: 'imperial-teardrop-baguette-ring',
      description: 'A pear-cut silhouette enveloped in a tiered double halo, accented with step-cut baguette stones along the center and split pavé shoulders. Exceptional brilliance from every perspective.',
      shortDescription: 'Pear-shaped cocktail ring featuring central baguette crystals and pavé split shank.',
      price: 16800,
      originalPrice: 19500,
      sku: 'DSS-RNG-007',
      purity: '925 Sterling Silver',
      metal: 'Sterling Silver Rhodium Finish',
      weight: 9.8,
      sizeOptions: 'Sizes 5, 6, 7, 8, 9',
      isAvailable: true,
      isFeatured: true,
      isNewArrival: true,
      viewsCount: 388,
      categoryId: categories['rings-solitaires'].id,
      collectionId: collections['haute-luminary'].id,
      images: [
        { url: '/images/products/teardrop-solitaire-ring.jpg', altText: 'Imperial Teardrop Baguette Ring on dark blue satin', isPrimary: true, sortOrder: 0 },
      ],
    },
    {
      name: 'Grace Swan Feather Pendant & Studs',
      slug: 'grace-swan-feather-pendant-studs',
      description: 'An ethereal expression of flight. Featuring stylized swan wing plumage with bezel-set accent diamonds and high-lustre silver curving smoothly around the neckline.',
      shortDescription: 'Feather-contoured pendant necklace and matching curved ear crawlers in 925 silver.',
      price: 22000,
      originalPrice: 26000,
      sku: 'DSS-SWN-008',
      purity: '925 Sterling Silver',
      metal: '925 Sterling Silver',
      weight: 16.5,
      sizeOptions: 'Chain 16" with 2" Extender',
      isAvailable: true,
      isFeatured: false,
      isNewArrival: true,
      viewsCount: 230,
      categoryId: categories['necklaces-pendants'].id,
      collectionId: collections['royal-swan-collection'].id,
      images: [
        { url: '/images/products/swan-wing-suite.jpg', altText: 'Swan wing pendant and matching ear crawler set', isPrimary: true, sortOrder: 0 },
      ],
    },
  ];

  for (const prod of productsData) {
    const { images, ...prodData } = prod;
    const createdProduct = await prisma.product.upsert({
      where: { slug: prod.slug },
      update: prodData,
      create: prodData,
    });

    // clear existing images and add
    await prisma.productImage.deleteMany({
      where: { productId: createdProduct.id },
    });

    for (const img of images) {
      await prisma.productImage.create({
        data: {
          productId: createdProduct.id,
          url: img.url,
          altText: img.altText,
          isPrimary: img.isPrimary,
          sortOrder: img.sortOrder,
        },
      });
    }
  }
  console.log('Products created:', productsData.length);

  // 6. Homepage Banners
  const bannersData = [
    {
      title: 'Elegance That Lasts Beyond Time.',
      subtitle: 'Discover timeless 925 sterling silver craftsmanship, crafted to celebrate life’s most cherished milestones.',
      image: '/images/hero/model-editorial.jpg',
      link: '/collections/royal-swan-collection',
      buttonText: 'Explore Royal Swan Collection',
      sortOrder: 1,
    },
    {
      title: 'The Haute Luminary Suite',
      subtitle: 'Architectural precision meets brilliant pavé reflections in pure hallmarked silver.',
      image: '/images/hero/hero-arch.jpg',
      link: '/collections/haute-luminary',
      buttonText: 'View Luminary Jewels',
      sortOrder: 2,
    },
  ];

  for (const banner of bannersData) {
    await prisma.homepageBanner.create({
      data: banner,
    });
  }

  // 7. Initial Customer & Enquiry for realistic demo data in Admin
  const sampleCustomer = await prisma.customer.create({
    data: {
      name: 'Radhika Singhania',
      email: 'radhika.singhania@luxurymail.in',
      phone: '+91 98192 45678',
      city: 'South Mumbai',
      notes: 'Interested in bespoke 925 silver bridal suite for December wedding.',
    },
  });

  await prisma.enquiry.create({
    data: {
      name: 'Radhika Singhania',
      email: 'radhika.singhania@luxurymail.in',
      phone: '+91 98192 45678',
      message: 'Hello Dhamankar Concierge, I would like to schedule a private viewing for The Royal Swan Wing Suite and request customization options.',
      productName: 'The Royal Swan Wing Suite',
      productSlug: 'the-royal-swan-wing-suite',
      status: 'NEW',
      customerId: sampleCustomer.id,
    },
  });

  await prisma.enquiry.create({
    data: {
      name: 'Vikramaditya Mehta',
      email: 'vikram.mehta@corpventures.com',
      phone: '+91 99201 87654',
      message: 'Inquiring about sizing availability for the Trinity Pavé Silver Bangles in 2.6 size and delivery timeline to New Delhi.',
      productName: 'The Trinity Pavé Silver Bangles',
      productSlug: 'trinity-pave-silver-bangles',
      status: 'IN_PROGRESS',
      followUpNote: 'Spoke on WhatsApp. Client confirmed delivery required by Friday.',
    },
  });

  console.log('Database successfully seeded with luxury assets and products.');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
