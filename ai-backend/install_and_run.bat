@echo off
echo ===============================================
echo    تثبيت وتشغيل خادم المحلل الذكي
echo ===============================================
echo.

echo 📦 تثبيت Python والمتطلبات...
python --version
if %errorlevel% neq 0 (
    echo ❌ Python غير مثبت. يرجى تثبيت Python أولاً
    pause
    exit /b 1
)

echo 📋 تثبيت المكتبات المطلوبة...
pip install -r requirements.txt

if %errorlevel% neq 0 (
    echo ❌ فشل في تثبيت المكتبات
    pause
    exit /b 1
)

echo.
echo ✅ تم تثبيت جميع المتطلبات بنجاح!
echo.
echo 🚀 بدء تشغيل الخادم...
echo 🌐 الخادم سيكون متاح على: http://localhost:8000
echo 📋 وثائق API على: http://localhost:8000/docs
echo.
echo اضغط Ctrl+C لإيقاف الخادم
echo.

python start_server.py

pause
