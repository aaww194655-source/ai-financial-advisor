# AI Financial Advisor Service

خدمة مستقلة (API) للمستشار المالي الذكي، مبنية بـ Node.js + Express،
تستخدم Claude API لتحليل بيانات المستخدم المالية وإرجاع نصائح.

## خطوات التشغيل عندك (محلياً)

1. ثبّت المكتبات:
```bash
npm install
```

2. سوّي نسخة من ملف .env.example وسمّها .env:
```bash
cp .env.example .env
```

3. افتح ملف .env وحط مفتاح Anthropic API الحقيقي تبعك بدل النص الوهمي.

4. شغّل السيرفر:
```bash
node server.js
```

5. لازم تشوف:
```
AI Advisor running on port 3001
```

## اختبار الخدمة

```bash
curl -X POST http://localhost:3001/ai-advice \
  -H "Content-Type: application/json" \
  -d '{
    "income": 12000,
    "transactions": [{"category":"مطاعم","amount":1800}],
    "commitments": [{"name":"تابي","monthly_due":450}],
    "savings_goal": 2000
  }'
```

## رفعها على GitHub ثم Railway

1. `git init && git add . && git commit -m "init"`
2. ارفعها على GitHub (تأكد .env مو موجود بالرفع، محمي بـ .gitignore)
3. على railway.app: New Project → Deploy from GitHub repo
4. أضف متغير البيئة ANTHROPIC_API_KEY من تبويب Variables
5. فعّل Generate Domain من تبويب Networking للحصول على رابط ثابت

## كيف يستخدمها موقع ثاني

```javascript
const res = await fetch("https://your-railway-url.up.railway.app/ai-advice", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    income: 12000,
    transactions: [{ category: "مطاعم", amount: 1800 }],
    commitments: [{ name: "تابي", monthly_due: 450 }],
    savings_goal: 2000
  })
});
const data = await res.json();
console.log(data.advice);
```
