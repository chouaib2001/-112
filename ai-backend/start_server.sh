#!/bin/bash

echo "============================================="
echo "     SmartChart AI Backend Server"
echo "     تشغيل خادم تحليل الشارتات"
echo "============================================="
echo

# التحقق من وجود Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 غير مثبت على النظام"
    echo "📥 يرجى تثبيت Python3 أولاً"
    exit 1
fi

echo "✅ Python3 مثبت بنجاح"
echo

# التحقق من وجود pip
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 غير متاح"
    exit 1
fi

echo "✅ pip3 متاح"
echo

# إنشاء بيئة افتراضية إذا لم تكن موجودة
if [ ! -d "venv" ]; then
    echo "🔧 إنشاء بيئة افتراضية..."
    python3 -m venv venv
fi

# تفعيل البيئة الافتراضية
echo "🔄 تفعيل البيئة الافتراضية..."
source venv/bin/activate

# تحديث pip
echo "⬆️ تحديث pip..."
pip install --upgrade pip

# تثبيت المتطلبات
echo "📦 تثبيت المتطلبات..."
pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ فشل في تثبيت المتطلبات"
    exit 1
fi

echo "✅ تم تثبيت المتطلبات بنجاح"
echo

# تشغيل الخادم
echo "🚀 تشغيل خادم SmartChart AI..."
echo "🌐 سيكون الخادم متاح على: http://localhost:8000"
echo "📚 الوثائق متاحة على: http://localhost:8000/docs"
echo
echo "اضغط Ctrl+C لإيقاف الخادم"
echo

python start_server.py
