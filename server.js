const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors()); // يسمح لأي موقع ثاني يتواصل مع هذا السيرفر
app.use(express.json());

// نقطة فحص بسيطة عشان تتأكد إن السيرفر شغال
app.get("/", (req, res) => {
  res.json({ status: "AI Financial Advisor is running ✅" });
});

app.post("/ai-advice", async (req, res) => {
  const { income, transactions, commitments, savings_goal } = req.body;

  if (!income || !transactions) {
    return res.status(400).json({
      success: false,
      error: "لازم ترسل income و transactions على الأقل",
    });
  }

  const promptText = `
أنت مستشار مالي شخصي داخل تطبيق حكومي سعودي.
بيانات المستخدم هذا الشهر:
- الدخل: ${income}
- المصاريف حسب الفئة: ${JSON.stringify(transactions)}
- الالتزامات: ${JSON.stringify(commitments || [])}
- هدف الادخار: ${savings_goal || "غير محدد"}

أرجع رد بصيغة JSON فقط بدون أي نص إضافي أو Markdown، بالشكل التالي بالضبط:
{
  "summary": "جملة واحدة تلخص الوضع المالي",
  "flags": ["ملاحظة تحذيرية 1", "ملاحظة تحذيرية 2"],
  "recommendations": [
    {"title": "عنوان قصير", "detail": "شرح مختصر", "potential_saving": 0}
  ],
  "financial_health_score": 0
}`;

  try {
    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.NVIDIA_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek-ai/deepseek-v4-pro",
        messages: [{ role: "user", content: promptText }],
        temperature: 0.5,
        top_p: 0.95,
        max_tokens: 800,
      }),
    });

    const data = await response.json();

    if (!data.choices || !data.choices[0]) {
      console.error("Unexpected API response:", data);
      return res.status(500).json({ success: false, error: "رد غير متوقع من الذكاء الاصطناعي" });
    }

    const raw = data.choices[0].message.content.replace(/```json|```/g, "").trim();
    const advice = JSON.parse(raw);

    res.json({ success: true, advice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "AI service error" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`AI Advisor running on port ${PORT}`));
