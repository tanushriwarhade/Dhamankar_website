import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') || '';

    if (!q.trim()) {
      return NextResponse.json({ products: [] });
    }

    const products = await prisma.product.findMany({
      where: {
        AND: [
          { isAvailable: true },
          {
            OR: [
              { name: { contains: q } },
              { description: { contains: q } },
              { purity: { contains: q } },
              { metal: { contains: q } },
              { category: { name: { contains: q } } },
              { collection: { name: { contains: q } } },
            ],
          },
        ],
      },
      include: {
        images: { orderBy: { sortOrder: 'asc' }, take: 1 },
        category: { select: { name: true, slug: true } },
      },
      take: 10,
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}
