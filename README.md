# سوپر ماریو آنلاین

## ساختار پروژه
- `server.js` : سرور Node.js و Socket.IO
- `package.json` : وابستگی‌ها و دستور اجرا
- `public/index.html` : صفحه بازی

## اجرای محلی
1. Node.js را نصب کنید.
2. در پوشه اصلی پروژه اجرا کنید:
   `npm install`
3. سپس اجرا کنید:
   `npm start`
4. در مرورگر باز کنید:
   `http://localhost:3000`

## انتشار در Render
یک سرویس از نوع **Web Service** بسازید و مخزن GitHub را متصل کنید.
- Root Directory: خالی بگذارید
- Build Command: `npm install`
- Start Command: `npm start`
- Environment: Node

Render مقدار PORT را خودش تنظیم می‌کند؛ سرور از آن استفاده می‌کند.

## بازی از راه دور
بعد از Deploy موفق، لینک HTTPS سرویس را در دو گوشی باز کنید.
هر دو بازیکن باید یک کد اتاق یکسان وارد کنند.
