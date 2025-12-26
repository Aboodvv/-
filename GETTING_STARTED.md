# 🚀 دليل البدء السريع

## المتطلبات الأساسية

قبل البدء، تأكد من تثبيت:
- Node.js 18 أو أحدث
- npm أو yarn
- حساب MongoDB Atlas (أو MongoDB محلي)

## الخطوة 1: إعداد قاعدة البيانات

### استخدام MongoDB Atlas (موصى به)

1. اذهب إلى [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. أنشئ حساب جديد أو سجل الدخول
3. أنشئ Cluster جديد (مجاني)
4. انقر على **Connect** → **Connect your application**
5. انسخ رابط الاتصال (URI)

### إعداد المستخدم والصلاحيات

1. في MongoDB Atlas، اذهب إلى **Database Access**
2. انقر على **Add New Database User**
3. أنشئ مستخدم بصلاحيات **Read and Write**
4. احفظ اسم المستخدم وكلمة المرور

### فتح الاتصال

1. في MongoDB Atlas، اذهب إلى **Network Access**
2. انقر على **Add IP Address**
3. اختر **Allow Access from Anywhere** (0.0.0.0/0)
4. احفظ التغييرات

## الخطوة 2: إعداد المشروع

1. **استنساخ المشروع**
```bash
cd multi-vendor-marketplace
```

2. **تثبيت الحزم**
```bash
npm install
```

3. **إعداد المتغيرات البيئية**

أنشئ ملف `.env.local` في جذر المشروع:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/marketplace?retryWrites=true&w=majority

# JWT Configuration (غيّر هذا المفتاح!)
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
JWT_EXPIRES_IN=7d

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key-change-this

# Application Settings
NODE_ENV=development
```

**مهم**: استبدل:
- `username` باسم مستخدم قاعدة البيانات
- `password` بكلمة مرور قاعدة البيانات
- `cluster` باسم الـ cluster الخاص بك
- غيّر `JWT_SECRET` لمفتاح آمن (32 حرف على الأقل)

## الخطوة 3: تشغيل المشروع

```bash
npm run dev
```

المشروع سيعمل على: **http://localhost:3000**

## الخطوة 4: اختبار المشروع

### 1. تسجيل مستخدم جديد

اذهب إلى: http://localhost:3000/register

املأ البيانات:
- الاسم
- البريد الإلكتروني
- كلمة المرور

### 2. تسجيل الدخول

اذهب إلى: http://localhost:3000/login

### 3. اختبار APIs

استخدم Postman أو Thunder Client لاختبار APIs:

#### تسجيل مستخدم
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "name": "أحمد محمد",
  "email": "ahmed@example.com",
  "password": "123456"
}
```

#### تسجيل الدخول
```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "ahmed@example.com",
  "password": "123456"
}
```

#### إنشاء تصنيف (يتطلب admin)
```http
POST http://localhost:3000/api/categories
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "أزياء نسائية",
  "slug": "women-fashion",
  "description": "أحدث صيحات الموضة النسائية"
}
```

#### عرض المنتجات
```http
GET http://localhost:3000/api/products
```

## الخطوة 5: إنشاء بيانات تجريبية

### إنشاء مستخدم Admin

قم بتشغيل هذا الكود في MongoDB Compass أو في terminal:

```javascript
db.users.updateOne(
  { email: "ahmed@example.com" },
  { $set: { role: "admin" } }
)
```

### إنشاء تصنيفات أساسية

استخدم API لإنشاء التصنيفات (يتطلب admin token).

## حل المشكلات الشائعة

### خطأ في الاتصال بقاعدة البيانات

```
MongooseError: connect ECONNREFUSED
```

**الحل:**
1. تأكد من صحة `MONGODB_URI` في `.env.local`
2. تأكد من إضافة IP Address في MongoDB Atlas
3. تأكد من صحة اسم المستخدم وكلمة المرور

### خطأ في JWT Token

```
Error: JWT secret not defined
```

**الحل:**
- تأكد من وجود `JWT_SECRET` في `.env.local`
- أعد تشغيل السيرفر بعد تعديل `.env.local`

### Port مستخدم

```
Error: Port 3000 is already in use
```

**الحل:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F

# أو استخدم port آخر
npm run dev -- -p 3001
```

## الخطوات التالية

بعد التشغيل الناجح:

1. ✅ تصفح الصفحة الرئيسية
2. ✅ جرّب التسجيل وتسجيل الدخول
3. ✅ سجل كبائع من `/vendor/register`
4. ✅ أضف منتجات
5. ✅ جرّب السلة والطلبات

## الدعم

إذا واجهت أي مشكلة:
1. تحقق من ملف `.env.local`
2. تحقق من logs في Terminal
3. تحقق من MongoDB Atlas Dashboard
4. راجع الوثائق الكاملة في README.md

---

**تم التطوير بـ ❤️ باستخدام Next.js 14**
