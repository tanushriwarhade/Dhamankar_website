import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentAdmin } from '@/lib/auth';

export async function GET() {
  try {
    const [categories, collections] = await Promise.all([
      prisma.category.findMany({
        orderBy: { sortOrder: 'asc' },
        include: { _count: { select: { products: true } } },
      }),
      prisma.collection.findMany({
        orderBy: { sortOrder: 'asc' },
        include: { _count: { select: { products: true } } },
      }),
    ]);
    return NextResponse.json({ categories, collections });
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { type, name, slug, description, image } = await request.json();
    const computedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (type === 'collection') {
      const created = await prisma.collection.create({
        data: { name, slug: computedSlug, description, image },
      });
      return NextResponse.json({ success: true, data: created });
    } else {
      const created = await prisma.category.create({
        data: { name, slug: computedSlug, description, image },
      });
      return NextResponse.json({ success: true, data: created });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 });
  }
}
