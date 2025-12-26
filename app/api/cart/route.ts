import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import { authMiddleware } from '@/lib/middleware';

// Get user cart
export async function GET(request: NextRequest) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    let cart = await Cart.findOne({ userId: user.userId }).populate('items.productId');

    if (!cart) {
      cart = await Cart.create({ userId: user.userId, items: [] });
    }

    return NextResponse.json({ cart });
  } catch (error: any) {
    console.error('Get cart error:', error);
    return NextResponse.json(
      { error: 'Failed to get cart', details: error.message },
      { status: 500 }
    );
  }
}

// Add item to cart
export async function POST(request: NextRequest) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const body = await request.json();
    const { productId, quantity, selectedVariants } = body;

    if (!productId || !quantity) {
      return NextResponse.json(
        { error: 'Product ID and quantity are required' },
        { status: 400 }
      );
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (!product.isActive) {
      return NextResponse.json({ error: 'Product is not available' }, { status: 400 });
    }

    if (product.quantity < quantity) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 });
    }

    // Get or create cart
    let cart = await Cart.findOne({ userId: user.userId });

    if (!cart) {
      cart = new Cart({ userId: user.userId, items: [] });
    }

    // Check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productId,
        quantity,
        price: product.price,
        selectedVariants: selectedVariants || [],
      });
    }

    await cart.save();

    await cart.populate('items.productId');

    return NextResponse.json({
      message: 'Item added to cart',
      cart,
    });
  } catch (error: any) {
    console.error('Add to cart error:', error);
    return NextResponse.json(
      { error: 'Failed to add to cart', details: error.message },
      { status: 500 }
    );
  }
}

// Update cart item
export async function PUT(request: NextRequest) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const body = await request.json();
    const { productId, quantity } = body;

    if (!productId || quantity === undefined) {
      return NextResponse.json(
        { error: 'Product ID and quantity are required' },
        { status: 400 }
      );
    }

    const cart = await Cart.findOne({ userId: user.userId });

    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return NextResponse.json({ error: 'Item not found in cart' }, { status: 404 });
    }

    if (quantity === 0) {
      // Remove item
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    await cart.populate('items.productId');

    return NextResponse.json({
      message: 'Cart updated',
      cart,
    });
  } catch (error: any) {
    console.error('Update cart error:', error);
    return NextResponse.json(
      { error: 'Failed to update cart', details: error.message },
      { status: 500 }
    );
  }
}

// Clear cart
export async function DELETE(request: NextRequest) {
  try {
    const user = await authMiddleware(request);
    if (user instanceof NextResponse) return user;

    await connectDB();

    const cart = await Cart.findOne({ userId: user.userId });

    if (cart) {
      cart.items = [];
      await cart.save();
    }

    return NextResponse.json({ message: 'Cart cleared' });
  } catch (error: any) {
    console.error('Clear cart error:', error);
    return NextResponse.json(
      { error: 'Failed to clear cart', details: error.message },
      { status: 500 }
    );
  }
}
