@echo off
echo =============================================
echo     SmartChart AI Backend Server
echo     تشغيل خادم تحليل الشارتات
echo =============================================
echo.

REM التحقق من وجود Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python غير مثبت على النظام
    echo 📥 يرجى تنزيل Python من: https://python.org
    pause
    exit /b 1
)

echo ✅ Python مثبت بنجاح
echo.

REM التحقق من وجود pip
pip --version >nul 2>&1
if errorlevel 1 (
    echo ❌ pip غير متاح
    pause
    exit /b 1
)

echo ✅ pip متاح
echo.

REM تثبيت المتطلبات
echo 📦 تثبيت المتطلبات...
pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ فشل في تثبيت المتطلبات
    pause
    exit /b 1
)

echo ✅ تم تثبيت المتطلبات بنجاح
echo.

REM تشغيل الخادم
echo 🚀 تشغيل خادم SmartChart AI...
echo 🌐 سيكون الخادم متاح على: http://localhost:8000
echo 📚 الوثائق متاحة على: http://localhost:8000/docs
echo.
echo اضغط Ctrl+C لإيقاف الخادم
echo.

python start_server.py

pause
