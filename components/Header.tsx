'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

interface HeaderProps {
  transparent?: boolean;
}

export default function Header({ transparent = false }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState<any>(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Load cart count
    const loadCartCount = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const response = await fetch('/api/cart', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setCartCount(data.cart.items.length);
        }
      } catch (error) {
        console.error('Failed to load cart:', error);
      }
    };

    loadCartCount();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <header
      className={`sticky top-0 z-50 ${transparent ? 'bg-transparent' : 'bg-white'} border-b border-gray-200`}
    >
      {/* Top Bar */}
      <div className="bg-black text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div>🎉 خصم يصل إلى 70% - عروض لفترة محدودة!</div>
          <div className="flex gap-4">
            <Link href="/help" className="hover:text-gray-300">
              مساعدة
            </Link>
            <Link href="/track-order" className="hover:text-gray-300">
              تتبع الطلب
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-pink-600">
            🛍️ المتجر
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث عن المنتجات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:border-pink-500"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            {user ? (
              <div className="relative group">
                <button className="text-sm hover:text-pink-600 flex items-center gap-1">
                  <span>👤</span>
                  <span>{user.name}</span>
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    الملف الشخصي
                  </Link>
                  <Link
                    href="/orders"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    طلباتي
                  </Link>
                  {user.role === 'vendor' && (
                    <Link
                      href="/vendor/dashboard"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      لوحة التحكم
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-right px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    تسجيل الخروج
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="text-sm hover:text-pink-600 flex items-center gap-1"
              >
                <span>👤</span>
                <span>تسجيل الدخول</span>
              </Link>
            )}
            <Link href="/cart" className="relative hover:text-pink-600">
              <span className="text-2xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-8 py-3 text-sm">
            <li>
              <Link href="/new" className="hover:text-pink-600 font-medium">
                جديد 🔥
              </Link>
            </li>
            <li>
              <Link href="/women" className="hover:text-pink-600">
                نساء
              </Link>
            </li>
            <li>
              <Link href="/men" className="hover:text-pink-600">
                رجال
              </Link>
            </li>
            <li>
              <Link href="/kids" className="hover:text-pink-600">
                أطفال
              </Link>
            </li>
            <li>
              <Link href="/sale" className="hover:text-pink-600 text-red-600 font-medium">
                تخفيضات 🎁
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
