# 🌱 دليل إنشاء البيانات التجريبية

هذا الدليل يساعدك على إنشاء بيانات تجريبية لاختبار المشروع.

## 1️⃣ إنشاء مستخدمين

### مستخدم عادي
```bash
# PowerShell
$user = @{
    name = "أحمد محمد"
    email = "ahmed@test.com"
    password = "123456"
    role = "user"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" `
    -Method POST -ContentType "application/json" -Body $user
```

### مستخدم بائع
```bash
$vendor = @{
    name = "محمد البائع"
    email = "vendor@test.com"
    password = "123456"
    role = "vendor"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" `
    -Method POST -ContentType "application/json" -Body $vendor
```

### مستخدم Admin (يتطلب تعديل في MongoDB)
أولاً، سجّل كمستخدم عادي ثم عدّل دوره في MongoDB:

```javascript
// في MongoDB Compass أو Shell
db.users.updateOne(
  { email: "admin@test.com" },
  { $set: { role: "admin" } }
)
```

## 2️⃣ الحصول على Token

بعد التسجيل، احفظ الـ Token من الاستجابة:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

استخدم هذا Token في باقي الطلبات:
```bash
$token = "YOUR_TOKEN_HERE"
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}
```

## 3️⃣ إنشاء التصنيفات (يتطلب Admin)

```bash
# تأكد من تسجيل الدخول كـ admin
$token = "ADMIN_TOKEN_HERE"
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

# تصنيف: أزياء نسائية
$category1 = @{
    name = "أزياء نسائية"
    slug = "women-fashion"
    description = "أحدث صيحات الموضة النسائية"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/categories" `
    -Method POST -Headers $headers -Body $category1

# تصنيف: أزياء رجالية
$category2 = @{
    name = "أزياء رجالية"
    slug = "men-fashion"
    description = "أناقة الرجل العصري"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/categories" `
    -Method POST -Headers $headers -Body $category2

# تصنيف: إلكترونيات
$category3 = @{
    name = "إلكترونيات"
    slug = "electronics"
    description = "أحدث الأجهزة الإلكترونية"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/categories" `
    -Method POST -Headers $headers -Body $category3
```

## 4️⃣ تسجيل كبائع

```bash
# استخدم token المستخدم
$vendor = @{
    storeName = "متجر الأزياء العصرية"
    storeDescription = "أفضل الأزياء بأسعار منافسة"
    businessLicense = "BL123456"
    taxId = "TAX789012"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/vendors" `
    -Method POST -Headers $headers -Body $vendor
```

## 5️⃣ الموافقة على البائع (يتطلب تعديل في MongoDB)

```javascript
// في MongoDB
db.vendors.updateOne(
  { storeName: "متجر الأزياء العصرية" },
  { $set: { isApproved: true } }
)
```

## 6️⃣ إنشاء منتجات (يتطلب Vendor)

أولاً، احصل على:
- Vendor Token
- Category ID من الخطوة 3

```bash
# استخدم token البائع
$token = "VENDOR_TOKEN_HERE"
$categoryId = "CATEGORY_ID_HERE"

$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

# منتج 1: فستان صيفي
$product1 = @{
    name = "فستان صيفي أنيق"
    slug = "summer-dress-elegant"
    description = "فستان صيفي رائع بتصميم عصري، مصنوع من قماش قطني خفيف ومريح"
    price = 89.99
    compareAtPrice = 120.00
    categoryId = $categoryId
    quantity = 50
    images = @("https://via.placeholder.com/600x800/FFE4E1/FF69B4?text=Dress")
    sku = "DRESS-001"
    tags = @("فستان", "صيف", "موضة", "نساء")
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/products" `
    -Method POST -Headers $headers -Body $product1

# منتج 2: قميص رجالي
$product2 = @{
    name = "قميص رجالي كاجوال"
    slug = "men-casual-shirt"
    description = "قميص رجالي كاجوال أنيق، مثالي للاستخدام اليومي"
    price = 59.99
    compareAtPrice = 80.00
    categoryId = $categoryId
    quantity = 100
    images = @("https://via.placeholder.com/600x800/E6E6FA/9370DB?text=Shirt")
    sku = "SHIRT-001"
    tags = @("قميص", "رجال", "كاجوال")
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/products" `
    -Method POST -Headers $headers -Body $product2

# منتج 3: حقيبة يد
$product3 = @{
    name = "حقيبة يد فاخرة"
    slug = "luxury-handbag"
    description = "حقيبة يد أنيقة وفاخرة، مصنوعة من جلد طبيعي عالي الجودة"
    price = 129.99
    compareAtPrice = 200.00
    categoryId = $categoryId
    quantity = 30
    images = @("https://via.placeholder.com/600x800/F0E68C/FFD700?text=Bag")
    sku = "BAG-001"
    tags = @("حقيبة", "فاخرة", "نساء", "إكسسوارات")
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/products" `
    -Method POST -Headers $headers -Body $product3
```

## 7️⃣ اختبار السلة والطلبات

### إضافة منتج للسلة
```bash
# استخدم token مستخدم عادي
$token = "USER_TOKEN_HERE"
$productId = "PRODUCT_ID_HERE"

$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

$cartItem = @{
    productId = $productId
    quantity = 2
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/cart" `
    -Method POST -Headers $headers -Body $cartItem
```

### عرض السلة
```bash
Invoke-RestMethod -Uri "http://localhost:3000/api/cart" `
    -Method GET -Headers $headers
```

### إنشاء طلب
```bash
$order = @{
    shippingAddress = @{
        name = "أحمد محمد"
        phone = "+966501234567"
        street = "شارع الملك فهد"
        city = "الرياض"
        state = "الرياض"
        country = "السعودية"
        zipCode = "12345"
    }
    paymentMethod = "cash_on_delivery"
    notes = "الرجاء التوصيل صباحاً"
} | ConvertTo-Json -Depth 10

Invoke-RestMethod -Uri "http://localhost:3000/api/orders" `
    -Method POST -Headers $headers -Body $order
```

## 📋 ملخص سريع

### 1. إنشاء Users
```bash
# User عادي
POST /api/auth/register

# Vendor
POST /api/auth/register (role: vendor)

# Admin (تعديل في MongoDB)
```

### 2. الحصول على Tokens
```bash
POST /api/auth/login
# احفظ الـ token من الاستجابة
```

### 3. إنشاء Categories (Admin)
```bash
POST /api/categories
Authorization: Bearer ADMIN_TOKEN
```

### 4. تسجيل كـ Vendor
```bash
POST /api/vendors
Authorization: Bearer USER_TOKEN
```

### 5. الموافقة على Vendor (MongoDB)
```javascript
db.vendors.updateOne({...}, {$set: {isApproved: true}})
```

### 6. إنشاء Products (Vendor)
```bash
POST /api/products
Authorization: Bearer VENDOR_TOKEN
```

### 7. اختبار Cart & Orders (User)
```bash
POST /api/cart
POST /api/orders
Authorization: Bearer USER_TOKEN
```

## 🔧 أدوات مساعدة

### MongoDB Compass
- اتصل بقاعدة البيانات
- استعرض البيانات
- عدّل الأدوار والصلاحيات

### Thunder Client (VS Code)
- أنشئ Collection جديد
- أضف الطلبات
- احفظ الـ Tokens

### Postman
- استورد الـ Collection
- استخدم Environment Variables
- اختبر APIs

---

**نصيحة**: احفظ كل الـ Tokens و IDs في ملف نصي للرجوع إليها بسرعة!
