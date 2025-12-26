import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">خدمة العملاء</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/help" className="hover:text-white">
                  مركز المساعدة
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  اتصل بنا
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white">
                  الشحن والتوصيل
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-white">
                  الإرجاع والاستبدال
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">حول المتجر</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/vendors" className="hover:text-white">
                  البائعون
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white">
                  الوظائف
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">السياسات</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  الشروط والأحكام
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">تابعنا</h3>
            <div className="flex gap-4">
              <a href="#" className="text-2xl hover:text-pink-500">
                📘
              </a>
              <a href="#" className="text-2xl hover:text-pink-500">
                📷
              </a>
              <a href="#" className="text-2xl hover:text-pink-500">
                🐦
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© 2025 Multi-Vendor Marketplace. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
