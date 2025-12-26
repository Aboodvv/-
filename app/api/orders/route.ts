import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Order from '@/models/Order';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import { authMiddleware } from '@/lib/middleware';

// Create order
export async function POST(request: NextRequest) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const body = await request.json();
    const { shippingAddress, paymentMethod, notes } = body;

    // Validation
    if (!shippingAddress || !paymentMethod) {
      return NextResponse.json(
        { error: 'Shipping address and payment method are required' },
        { status: 400 }
      );
    }

    // Get user cart
    const cart = await Cart.findOne({ userId: user.userId }).populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Validate stock and prepare order items
    const orderItems = [];

    for (const item of cart.items) {
      const product = item.productId as any;

      if (!product.isActive) {
        return NextResponse.json(
          { error: `Product ${product.name} is no longer available` },
          { status: 400 }
        );
      }

      if (product.quantity < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        );
      }

      orderItems.push({
        productId: product._id,
        vendorId: product.vendorId,
        name: product.name,
        quantity: item.quantity,
        price: item.price,
        selectedVariants: item.selectedVariants,
      });

      // Update product stock
      product.quantity -= item.quantity;
      product.soldCount += item.quantity;
      await product.save();
    }

    // Create order
    const order = await Order.create({
      userId: user.userId,
      items: orderItems,
      totalAmount: cart.totalAmount,
      shippingAddress,
      paymentMethod,
      notes,
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    await order.populate('items.productId items.vendorId');

    return NextResponse.json(
      {
        message: 'Order created successfully',
        order,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Failed to create order', details: error.message },
      { status: 500 }
    );
  }
}

// Get user orders
export async function GET(request: NextRequest) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    let query: any = { userId: user.userId };

    if (status) {
      query.orderStatus = status;
    }

    const orders = await Order.find(query)
      .populate('items.productId', 'name images')
      .populate('items.vendorId', 'storeName')
      .sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (error: any) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Failed to get orders', details: error.message },
      { status: 500 }
    );
  }
}
