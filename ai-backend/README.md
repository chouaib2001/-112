# خادم المحلل الذكي - SmartChart AI Backend

## نظرة عامة
خادم متقدم لتحليل الشارتات باستخدام الذكاء الاصطناعي وتقنيات الرؤية الحاسوبية.

## الميزات
- 🔍 **كشف الشموع اليابانية**: تحليل حقيقي لأنماط الشموع
- 📈 **تحليل الاتجاه**: كشف خطوط الاتجاه والمقاومة
- 📊 **مؤشرات فنية**: تحليل الحجم والمؤشرات
- 🧠 **ذكاء اصطناعي**: خوارزميات متقدمة للتحليل
- ⚡ **سرعة عالية**: استجابة فورية للتحليل

## التثبيت

### 1. إنشاء بيئة افتراضية
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# أو
venv\Scripts\activate  # Windows
```

### 2. تثبيت المتطلبات
```bash
pip install -r requirements.txt
```

### 3. تشغيل الخادم
```bash
python start_server.py
```

## استخدام API

### تحليل الشارت
```bash
curl -X POST "http://localhost:8000/analyze-chart" \
     -H "accept: application/json" \
     -H "Content-Type: multipart/form-data" \
     -F "file=@chart_image.png"
```

### فحص صحة الخادم
```bash
curl -X GET "http://localhost:8000/health"
```

## الخوارزميات المستخدمة

### 1. كشف الشموع اليابانية
- معالجة الصور باستخدام OpenCV
- كشف الأنماط: مطرقة، دوجي، ابتلاع، نجمة
- حساب نسب الجسم والظلال

### 2. تحليل الاتجاه  
- خوارزمية Hough Lines لكشف الخطوط
- حساب ميل الخطوط والاتجاه العام
- تقييم قوة الاتجاه

### 3. تحليل الحجم
- معالجة منطقة الحجم في الشارت
- كشف أنماط الحجم الصاعد/الهابط
- ربط الحجم بحركة السعر

### 4. النتيجة المركبة
- دمج جميع المؤشرات بأوزان محددة
- حساب مستوى الثقة بالتوصية
- إنتاج توصية نهائية (شراء/بيع/انتظار)

## تطوير النموذج

### مصادر التدريب المقترحة:
1. **صور الشارتات من Google Images**
   - البحث: "binary options candlestick charts"
   - "forex chart patterns"
   - "technical analysis examples"

2. **مواقع التداول**
   - TradingView charts
   - MetaTrader screenshots
   - Binary options platforms

3. **مكتبات التحليل الفني**
   - Ta-Lib patterns
   - Pandas-ta indicators
   - Technical analysis libraries

### خطوات تحسين النموذج:
1. جمع 1000+ صورة شارت متنوعة
2. تصنيف الأنماط يدوياً
3. تدريب نموذج CNN
4. تحسين معالجة الصور
5. إضافة مؤشرات فنية أكثر

## الإعدادات المتقدمة

### متغيرات البيئة (.env)
```env
# إعدادات الخادم
HOST=0.0.0.0
PORT=8000
DEBUG=True

# إعدادات التحليل
MIN_CONFIDENCE=70
PATTERN_THRESHOLD=0.7
TREND_SENSITIVITY=0.1

# إعدادات قاعدة البيانات
DATABASE_URL=postgresql://user:pass@localhost/smartchart
```

### إعدادات التحليل
يمكن ضبط حساسية كشف الأنماط والعتبات في ملف `config.py`

## النشر

### استخدام Docker
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["python", "start_server.py"]
```

### النشر على Heroku/Railway
1. إضافة `Procfile`: `web: python start_server.py`
2. تحديث `requirements.txt`
3. ربط مع خدمة النشر

## الأمان والحدود
- حد أقصى لحجم الصورة: 10MB
- أنواع ملفات مدعومة: JPG, PNG, GIF
- معدل الطلبات: 100 طلب/دقيقة
- مهلة زمنية للتحليل: 30 ثانية

## الدعم والمساهمة
للمساهمة في تطوير النظام:
1. Fork المشروع
2. إنشاء branch للتطوير
3. تطبيق التحسينات
4. إرسال Pull Request

---
© 2025 SmartChart AI - نظام تحليل الشارتات المتقدم
