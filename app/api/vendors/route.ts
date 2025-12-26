import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Vendor from '@/models/Vendor';
import User from '@/models/User';
import { authMiddleware } from '@/lib/middleware';

// Register as vendor
export async function POST(request: NextRequest) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const body = await request.json();
    const { storeName, storeDescription, businessLicense, taxId } = body;

    // Validation
    if (!storeName) {
      return NextResponse.json({ error: 'Store name is required' }, { status: 400 });
    }

    // Check if user is already a vendor
    const existingVendor = await Vendor.findOne({ userId: user.userId });
    if (existingVendor) {
      return NextResponse.json(
        { error: 'User is already registered as a vendor' },
        { status: 400 }
      );
    }

    // Check if store name is taken
    const storeExists = await Vendor.findOne({ storeName });
    if (storeExists) {
      return NextResponse.json({ error: 'Store name already taken' }, { status: 400 });
    }

    // Create vendor
    const vendor = await Vendor.create({
      userId: user.userId,
      storeName,
      storeDescription,
      businessLicense,
      taxId,
    });

    // Update user role to vendor
    await User.findByIdAndUpdate(user.userId, { role: 'vendor' });

    return NextResponse.json(
      {
        message: 'Vendor registered successfully',
        vendor,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Vendor registration error:', error);
    return NextResponse.json(
      { error: 'Vendor registration failed', details: error.message },
      { status: 500 }
    );
  }
}

// Get all vendors
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const isApproved = searchParams.get('approved');

    let query: any = {};
    if (isApproved !== null) {
      query.isApproved = isApproved === 'true';
    }

    const vendors = await Vendor.find(query)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    return NextResponse.json({ vendors });
  } catch (error: any) {
    console.error('Get vendors error:', error);
    return NextResponse.json(
      { error: 'Failed to get vendors', details: error.message },
      { status: 500 }
    );
  }
}
