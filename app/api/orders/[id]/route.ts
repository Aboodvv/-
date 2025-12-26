import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import { authMiddleware } from '@/lib/middleware';

// Get single order
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const order = await Order.findById(params.id)
      .populate('items.productId', 'name images')
      .populate('items.vendorId', 'storeName')
      .populate('userId', 'name email');

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Check if user has access to this order
    if (order.userId._id.toString() !== user.userId && user.role !== 'admin') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    return NextResponse.json({ order });
  } catch (error: any) {
    console.error('Get order error:', error);
    return NextResponse.json(
      { error: 'Failed to get order', details: error.message },
      { status: 500 }
    );
  }
}

// Update order status
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const body = await request.json();
    const { orderStatus, trackingNumber } = body;

    const order = await Order.findById(params.id);

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Only admin or vendor can update order status
    if (user.role !== 'admin' && user.role !== 'vendor') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    if (orderStatus) {
      order.orderStatus = orderStatus;

      if (orderStatus === 'delivered') {
        order.deliveredAt = new Date();
      }
    }

    if (trackingNumber) {
      order.trackingNumber = trackingNumber;
    }

    await order.save();

    return NextResponse.json({
      message: 'Order updated successfully',
      order,
    });
  } catch (error: any) {
    console.error('Update order error:', error);
    return NextResponse.json(
      { error: 'Failed to update order', details: error.message },
      { status: 500 }
    );
  }
}
