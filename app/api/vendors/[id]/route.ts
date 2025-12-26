import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Vendor from '@/models/Vendor';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const vendor = await Vendor.findById(params.id).populate('userId', 'name email');

    if (!vendor) {
      return NextResponse.json({ error: 'Vendor not found' }, { status: 404 });
    }

    return NextResponse.json({ vendor });
  } catch (error: any) {
    console.error('Get vendor error:', error);
    return NextResponse.json(
      { error: 'Failed to get vendor', details: error.message },
      { status: 500 }
    );
  }
}
