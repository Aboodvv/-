import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Category from '@/models/Category';
import { adminMiddleware } from '@/lib/middleware';

// Create category (Admin only)
export async function POST(request: NextRequest) {
  try {
    const user = await adminMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const body = await request.json();
    const { name, slug, description, image, parentCategory } = body;

    // Validation
    if (!name || !slug) {
      return NextResponse.json(
        { error: 'Name and slug are required' },
        { status: 400 }
      );
    }

    const category = await Category.create({
      name,
      slug: slug.toLowerCase(),
      description,
      image,
      parentCategory,
    });

    return NextResponse.json(
      {
        message: 'Category created successfully',
        category,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Create category error:', error);
    return NextResponse.json(
      { error: 'Failed to create category', details: error.message },
      { status: 500 }
    );
  }
}

// Get all categories
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const parentOnly = searchParams.get('parentOnly') === 'true';

    let query: any = { isActive: true };

    if (parentOnly) {
      query.parentCategory = null;
    }

    const categories = await Category.find(query)
      .populate('parentCategory', 'name')
      .sort({ name: 1 });

    return NextResponse.json({ categories });
  } catch (error: any) {
    console.error('Get categories error:', error);
    return NextResponse.json(
      { error: 'Failed to get categories', details: error.message },
      { status: 500 }
    );
  }
}
