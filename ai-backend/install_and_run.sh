#!/bin/bash

echo "==============================================="
echo "    تثبيت وتشغيل خادم المحلل الذكي"
echo "==============================================="
echo

# التحقق من Python
echo "📦 التحقق من Python..."
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 غير مثبت. يرجى تثبيت Python أولاً"
    exit 1
fi

python3 --version

# إنشاء بيئة افتراضية
echo "🔧 إنشاء بيئة افتراضية..."
python3 -m venv venv

# تفعيل البيئة الافتراضية
echo "⚡ تفعيل البيئة الافتراضية..."
source venv/bin/activate

# تثبيت المتطلبات
echo "📋 تثبيت المكتبات المطلوبة..."
pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ فشل في تثبيت المكتبات"
    exit 1
fi

echo
echo "✅ تم تثبيت جميع المتطلبات بنجاح!"
echo
echo "🚀 بدء تشغيل الخادم..."
echo "🌐 الخادم سيكون متاح على: http://localhost:8000"
echo "📋 وثائق API على: http://localhost:8000/docs"
echo
echo "اضغط Ctrl+C لإيقاف الخادم"
echo

python start_server.py
