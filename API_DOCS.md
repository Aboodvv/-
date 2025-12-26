# 📚 API Documentation

## المصادقة

جميع APIs التي تتطلب مصادقة يجب أن تحتوي على JWT Token في الـ Header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## الاستجابات

### نجاح
```json
{
  "message": "Success message",
  "data": { ... }
}
```

### خطأ
```json
{
  "error": "Error message",
  "details": "Error details (في بيئة التطوير فقط)"
}
```

---

## 👤 Authentication APIs

### تسجيل مستخدم جديد

**POST** `/api/auth/register`

**Body:**
```json
{
  "name": "أحمد محمد",
  "email": "ahmed@example.com",
  "password": "123456",
  "role": "user" // optional: user, vendor, admin
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "...",
    "name": "أحمد محمد",
    "email": "ahmed@example.com",
    "role": "user",
    "isVerified": false
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### تسجيل الدخول

**POST** `/api/auth/login`

**Body:**
```json
{
  "email": "ahmed@example.com",
  "password": "123456"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": { ... },
  "token": "..."
}
```

### الحصول على بيانات المستخدم الحالي

**GET** `/api/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "user": {
    "_id": "...",
    "name": "أحمد محمد",
    "email": "ahmed@example.com",
    "role": "user",
    "phone": "...",
    "address": { ... }
  }
}
```

---

## 🛍️ Vendor APIs

### تسجيل كبائع

**POST** `/api/vendors`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:**
```json
{
  "storeName": "متجر الأزياء",
  "storeDescription": "أفضل الأزياء العصرية",
  "businessLicense": "123456",
  "taxId": "TAX123"
}
```

**Response (201):**
```json
{
  "message": "Vendor registered successfully",
  "vendor": {
    "_id": "...",
    "userId": "...",
    "storeName": "متجر الأزياء",
    "isApproved": false,
    "rating": 0,
    "totalSales": 0
  }
}
```

### عرض جميع البائعين

**GET** `/api/vendors?approved=true`

**Query Parameters:**
- `approved` (optional): true/false - تصفية البائعين المعتمدين

**Response (200):**
```json
{
  "vendors": [
    {
      "_id": "...",
      "storeName": "متجر الأزياء",
      "rating": 4.5,
      "isApproved": true,
      "userId": {
        "name": "أحمد محمد",
        "email": "ahmed@example.com"
      }
    }
  ]
}
```

### عرض بائع محدد

**GET** `/api/vendors/:id`

**Response (200):**
```json
{
  "vendor": { ... }
}
```

---

## 📦 Product APIs

### إضافة منتج (بائع فقط)

**POST** `/api/products`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:**
```json
{
  "name": "فستان صيفي أنيق",
  "slug": "summer-dress-elegant",
  "description": "فستان صيفي رائع بتصميم عصري",
  "price": 89.99,
  "compareAtPrice": 120.00,
  "categoryId": "category_id_here",
  "quantity": 50,
  "images": ["https://example.com/image1.jpg"],
  "sku": "DRESS-001",
  "tags": ["فستان", "صيف", "موضة"]
}
```

**Response (201):**
```json
{
  "message": "Product created successfully",
  "product": { ... }
}
```

### عرض المنتجات

**GET** `/api/products`

**Query Parameters:**
- `categoryId` (optional): تصفية حسب التصنيف
- `vendorId` (optional): تصفية حسب البائع
- `search` (optional): البحث النصي
- `page` (optional, default: 1): رقم الصفحة
- `limit` (optional, default: 20): عدد المنتجات في الصفحة

**Example:**
```
GET /api/products?categoryId=123&page=1&limit=20
```

**Response (200):**
```json
{
  "products": [
    {
      "_id": "...",
      "name": "فستان صيفي أنيق",
      "price": 89.99,
      "images": ["..."],
      "vendorId": {
        "storeName": "متجر الأزياء"
      },
      "categoryId": {
        "name": "أزياء نسائية"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

### عرض منتج محدد

**GET** `/api/products/:id`

**Response (200):**
```json
{
  "product": {
    "_id": "...",
    "name": "فستان صيفي أنيق",
    "description": "...",
    "price": 89.99,
    "quantity": 50,
    "images": ["..."],
    "vendorId": { ... },
    "categoryId": { ... }
  }
}
```

### تعديل منتج (البائع صاحب المنتج فقط)

**PUT** `/api/products/:id`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:** (نفس الـ POST، كل الحقول اختيارية)

**Response (200):**
```json
{
  "message": "Product updated successfully",
  "product": { ... }
}
```

### حذف منتج (البائع صاحب المنتج فقط)

**DELETE** `/api/products/:id`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "message": "Product deleted successfully"
}
```

---

## 🏷️ Category APIs

### إضافة تصنيف (Admin فقط)

**POST** `/api/categories`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:**
```json
{
  "name": "أزياء نسائية",
  "slug": "women-fashion",
  "description": "أحدث صيحات الموضة النسائية",
  "image": "https://example.com/category.jpg",
  "parentCategory": null // أو ID تصنيف رئيسي
}
```

**Response (201):**
```json
{
  "message": "Category created successfully",
  "category": { ... }
}
```

### عرض التصنيفات

**GET** `/api/categories?parentOnly=true`

**Query Parameters:**
- `parentOnly` (optional): true - عرض التصنيفات الرئيسية فقط

**Response (200):**
```json
{
  "categories": [
    {
      "_id": "...",
      "name": "أزياء نسائية",
      "slug": "women-fashion",
      "image": "...",
      "parentCategory": null,
      "isActive": true
    }
  ]
}
```

---

## 🛒 Cart APIs

### عرض السلة

**GET** `/api/cart`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "cart": {
    "_id": "...",
    "userId": "...",
    "items": [
      {
        "productId": { ... },
        "quantity": 2,
        "price": 89.99,
        "selectedVariants": []
      }
    ],
    "totalAmount": 179.98
  }
}
```

### إضافة منتج للسلة

**POST** `/api/cart`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:**
```json
{
  "productId": "product_id_here",
  "quantity": 2,
  "selectedVariants": [
    { "name": "Size", "option": "M" },
    { "name": "Color", "option": "Red" }
  ]
}
```

**Response (200):**
```json
{
  "message": "Item added to cart",
  "cart": { ... }
}
```

### تحديث كمية منتج في السلة

**PUT** `/api/cart`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:**
```json
{
  "productId": "product_id_here",
  "quantity": 3 // 0 لحذف المنتج
}
```

**Response (200):**
```json
{
  "message": "Cart updated",
  "cart": { ... }
}
```

### مسح السلة

**DELETE** `/api/cart`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "message": "Cart cleared"
}
```

---

## 📦 Order APIs

### إنشاء طلب

**POST** `/api/orders`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:**
```json
{
  "shippingAddress": {
    "name": "أحمد محمد",
    "phone": "+966501234567",
    "street": "شارع الملك فهد",
    "city": "الرياض",
    "state": "الرياض",
    "country": "السعودية",
    "zipCode": "12345"
  },
  "paymentMethod": "cash_on_delivery",
  "notes": "ملاحظات خاصة بالطلب"
}
```

**Response (201):**
```json
{
  "message": "Order created successfully",
  "order": {
    "_id": "...",
    "orderNumber": "ORD-1234567890",
    "userId": "...",
    "items": [ ... ],
    "totalAmount": 179.98,
    "shippingAddress": { ... },
    "paymentMethod": "cash_on_delivery",
    "paymentStatus": "pending",
    "orderStatus": "pending"
  }
}
```

### عرض طلبات المستخدم

**GET** `/api/orders?status=pending`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Query Parameters:**
- `status` (optional): pending, confirmed, processing, shipped, delivered, cancelled

**Response (200):**
```json
{
  "orders": [
    {
      "_id": "...",
      "orderNumber": "ORD-1234567890",
      "totalAmount": 179.98,
      "orderStatus": "pending",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "items": [ ... ]
    }
  ]
}
```

### عرض طلب محدد

**GET** `/api/orders/:id`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response (200):**
```json
{
  "order": {
    "_id": "...",
    "orderNumber": "ORD-1234567890",
    "userId": { ... },
    "items": [ ... ],
    "totalAmount": 179.98,
    "shippingAddress": { ... },
    "paymentStatus": "pending",
    "orderStatus": "pending",
    "trackingNumber": null
  }
}
```

### تحديث حالة الطلب (Vendor/Admin فقط)

**PUT** `/api/orders/:id`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Body:**
```json
{
  "orderStatus": "shipped",
  "trackingNumber": "TRACK123456"
}
```

**Response (200):**
```json
{
  "message": "Order updated successfully",
  "order": { ... }
}
```

---

## أكواد الحالة HTTP

- `200` - OK (نجح الطلب)
- `201` - Created (تم الإنشاء بنجاح)
- `400` - Bad Request (خطأ في البيانات المرسلة)
- `401` - Unauthorized (غير مصرح - يتطلب تسجيل دخول)
- `403` - Forbidden (ممنوع - لا تملك الصلاحيات)
- `404` - Not Found (غير موجود)
- `500` - Internal Server Error (خطأ في السيرفر)

---

**تم بـ ❤️ باستخدام Next.js 14**
