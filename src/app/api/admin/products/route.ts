import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentAdmin } from '@/lib/auth';

export async function GET(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
        collection: true,
      },
    });
    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const {
      name,
      slug,
      description,
      shortDescription,
      price,
      originalPrice,
      sku,
      purity,
      metal,
      weight,
      sizeOptions,
      isAvailable,
      isFeatured,
      isNewArrival,
      categoryId,
      collectionId,
      images,
    } = body;

    const computedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const product = await prisma.product.create({
      data: {
        name,
        slug: computedSlug,
        description,
        shortDescription,
        price: price ? parseFloat(price) : null,
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        sku,
        purity: purity || '925 Sterling Silver',
        metal: metal || 'Sterling Silver with Platinum Rhodium Finish',
        weight: weight ? parseFloat(weight) : null,
        sizeOptions,
        isAvailable: isAvailable !== false,
        isFeatured: Boolean(isFeatured),
        isNewArrival: Boolean(isNewArrival),
        categoryId,
        collectionId: collectionId || null,
        images: {
          create: (images || []).map((img: any, idx: number) => ({
            url: typeof img === 'string' ? img : img.url,
            altText: name,
            isPrimary: idx === 0,
            sortOrder: idx,
          })),
        },
      },
      include: { images: true, category: true },
    });

    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
