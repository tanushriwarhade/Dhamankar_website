import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentAdmin } from '@/lib/auth';

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const [
      totalProducts,
      totalEnquiries,
      newEnquiries,
      pendingFollowups,
      mostViewed,
      recentEnquiries,
      subscribersCount,
      categoriesCount,
      collectionsCount,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.enquiry.count(),
      prisma.enquiry.count({ where: { status: 'NEW' } }),
      prisma.enquiry.count({ where: { status: 'IN_PROGRESS' } }),
      prisma.product.findMany({
        orderBy: { viewsCount: 'desc' },
        take: 5,
        include: { images: { take: 1 } },
      }),
      prisma.enquiry.findMany({
        orderBy: { createdAt: 'desc' },
        take: 6,
        include: { product: true },
      }),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      prisma.category.count(),
      prisma.collection.count(),
    ]);

    return NextResponse.json({
      metrics: {
        totalProducts,
        totalEnquiries,
        newEnquiries,
        pendingFollowups,
        subscribersCount,
        categoriesCount,
        collectionsCount,
      },
      mostViewed,
      recentEnquiries,
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
