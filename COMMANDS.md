# 🎯 أوامر التشغيل السريعة

## التطوير

### تشغيل المشروع
```bash
npm run dev
```
أو
```bash
npm run dev -- -p 3001  # استخدام منفذ مختلف
```

المشروع سيعمل على: http://localhost:3000

## الإنتاج

### بناء المشروع
```bash
npm run build
```

### تشغيل نسخة الإنتاج
```bash
npm start
```

## جودة الكود

### فحص الأخطاء
```bash
npm run lint
```

### تنسيق الكود
```bash
npx prettier --write .
```

## قاعدة البيانات

### الاتصال بـ MongoDB
تأكد من:
1. تعيين `MONGODB_URI` في `.env.local`
2. إضافة IP Address في MongoDB Atlas
3. صحة بيانات الاتصال

### اختبار الاتصال
يمكنك اختبار الاتصال بتشغيل المشروع والتحقق من:
```
✅ Using cached MongoDB connection
```
أو
```
✅ MongoDB connected successfully
```

## اختبار APIs

### استخدام cURL

#### تسجيل مستخدم
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"أحمد محمد","email":"ahmed@test.com","password":"123456"}'
```

#### تسجيل الدخول
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ahmed@test.com","password":"123456"}'
```

#### عرض المنتجات
```bash
curl http://localhost:3000/api/products
```

### استخدام PowerShell

#### تسجيل مستخدم
```powershell
$body = @{
    name = "أحمد محمد"
    email = "ahmed@test.com"
    password = "123456"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/register" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

## نصائح مفيدة

### إعادة تثبيت الحزم
```bash
rm -rf node_modules package-lock.json
npm install
```

### مسح الـ cache
```bash
rm -rf .next
npm run dev
```

### التحقق من التبعيات
```bash
npm list
```

### تحديث التبعيات
```bash
npm update
```

## حل المشاكل الشائعة

### Port مستخدم (3000)
```bash
# PowerShell
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# أو استخدم منفذ آخر
npm run dev -- -p 3001
```

### خطأ في TypeScript
```bash
# حذف الملفات المؤقتة
rm -rf .next
rm -rf node_modules
npm install
npm run dev
```

### خطأ في MongoDB
1. تحقق من `MONGODB_URI` في `.env.local`
2. تأكد من إضافة IP في MongoDB Atlas
3. تأكد من صحة اسم المستخدم وكلمة المرور

### خطأ في الحزم
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## أدوات مساعدة

### VS Code Extensions (موصى بها)
- ESLint
- Prettier
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- MongoDB for VS Code

### أدوات اختبار APIs
- [Thunder Client](https://www.thunderclient.com/) (VS Code Extension)
- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)

---

**نصيحة**: احتفظ بهذا الملف مفتوحاً في Terminal للرجوع إليه بسرعة!
