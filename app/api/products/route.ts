import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Product from '@/models/Product';
import Vendor from '@/models/Vendor';
import { vendorMiddleware } from '@/lib/middleware';

// Create product
export async function POST(request: NextRequest) {
  try {
    const user = await vendorMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    // Get vendor
    const vendor = await Vendor.findOne({ userId: user.userId });
    if (!vendor) {
      return NextResponse.json({ error: 'Vendor profile not found' }, { status: 404 });
    }

    if (!vendor.isApproved) {
      return NextResponse.json(
        { error: 'Vendor account is not approved yet' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      name,
      slug,
      description,
      price,
      categoryId,
      quantity,
      images,
      compareAtPrice,
      sku,
      tags,
    } = body;

    // Validation
    if (!name || !description || !price || !categoryId) {
      return NextResponse.json(
        { error: 'Please provide all required fields' },
        { status: 400 }
      );
    }

    // Create product
    const product = await Product.create({
      vendorId: vendor._id,
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
      description,
      price,
      categoryId,
      quantity: quantity || 0,
      images: images || [],
      compareAtPrice,
      sku,
      tags: tags || [],
    });

    return NextResponse.json(
      {
        message: 'Product created successfully',
        product,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Create product error:', error);
    return NextResponse.json(
      { error: 'Failed to create product', details: error.message },
      { status: 500 }
    );
  }
}

// Get all products
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const vendorId = searchParams.get('vendorId');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const skip = (page - 1) * limit;

    let query: any = { isActive: true };

    if (categoryId) {
      query.categoryId = categoryId;
    }

    if (vendorId) {
      query.vendorId = vendorId;
    }

    if (search) {
      query.$text = { $search: search };
    }

    const products = await Product.find(query)
      .populate('vendorId', 'storeName')
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(query);

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { error: 'Failed to get products', details: error.message },
      { status: 500 }
    );
  }
}
