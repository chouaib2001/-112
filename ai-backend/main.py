from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import cv2
import numpy as np
from PIL import Image
import io
import base64
import logging
from typing import Dict, List, Tuple, Optional
import pandas as pd
from dataclasses import dataclass
import json

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="SmartChart AI Backend", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # في الإنتاج، حدد النطاقات المسموحة
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@dataclass
class CandlestickPattern:
    name: str
    confidence: float
    signal_strength: str  # 'strong_buy', 'buy', 'neutral', 'sell', 'strong_sell'
    description: str

@dataclass
class TechnicalIndicator:
    name: str
    value: float
    signal: str  # 'buy', 'sell', 'neutral'
    strength: float

@dataclass
class AnalysisResult:
    recommendation: str  # 'buy', 'sell', 'wait'
    confidence: int
    analysis_details: str
    patterns_detected: List[str]
    technical_indicators: Dict[str, Dict]
    price_action: Dict[str, any]

class ChartAnalyzer:
    def __init__(self):
        self.candlestick_patterns = {
            'hammer': {'buy_strength': 0.8, 'description': 'نمط المطرقة - إشارة انعكاس صاعدة'},
            'doji': {'buy_strength': 0.5, 'description': 'نمط الدوجي - تردد في السوق'},
            'engulfing_bullish': {'buy_strength': 0.9, 'description': 'نمط الابتلاع الصاعد - إشارة قوية للصعود'},
            'engulfing_bearish': {'buy_strength': 0.1, 'description': 'نمط الابتلاع الهابط - إشارة قوية للهبوط'},
            'shooting_star': {'buy_strength': 0.2, 'description': 'نمط النجمة الساقطة - إشارة انعكاس هابطة'},
            'piercing_line': {'buy_strength': 0.8, 'description': 'خط الاختراق - إشارة انعكاس صاعدة'},
            'dark_cloud': {'buy_strength': 0.2, 'description': 'الغيمة السوداء - إشارة انعكاس هابطة'},
            'morning_star': {'buy_strength': 0.9, 'description': 'نجمة الصباح - إشارة انعكاس صاعدة قوية'},
            'evening_star': {'buy_strength': 0.1, 'description': 'نجمة المساء - إشارة انعكاس هابطة قوية'}
        }
        
    def preprocess_image(self, image: np.ndarray) -> np.ndarray:
        """معالجة الصورة لتحسين التحليل"""
        try:
            # تحويل إلى الرمادي
            if len(image.shape) == 3:
                gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            else:
                gray = image
            
            # تحسين التباين
            clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8,8))
            enhanced = clahe.apply(gray)
            
            # تطبيق مرشح لتقليل الضوضاء
            denoised = cv2.bilateralFilter(enhanced, 9, 75, 75)
            
            return denoised
        except Exception as e:
            logger.error(f"Error in image preprocessing: {e}")
            return image

    def detect_candlestick_areas(self, image: np.ndarray) -> List[Tuple[int, int, int, int]]:
        """كشف مناطق الشموع في الصورة"""
        try:
            # تطبيق عتبة للحصول على صورة ثنائية
            _, thresh = cv2.threshold(image, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
            
            # العثور على الكنتورات
            contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            
            # فلترة الكنتورات للحصول على الشموع المحتملة
            candlestick_areas = []
            for contour in contours:
                area = cv2.contourArea(contour)
                if 100 < area < 5000:  # تصفية حسب الحجم
                    x, y, w, h = cv2.boundingRect(contour)
                    aspect_ratio = h / w if w > 0 else 0
                    if 1.5 < aspect_ratio < 10:  # نسبة العرض للارتفاع مناسبة للشموع
                        candlestick_areas.append((x, y, w, h))
            
            return candlestick_areas
        except Exception as e:
            logger.error(f"Error detecting candlestick areas: {e}")
            return []

    def analyze_candlestick_pattern(self, image_region: np.ndarray) -> Optional[CandlestickPattern]:
        """تحليل نمط الشمعة في منطقة محددة"""
        try:
            h, w = image_region.shape[:2]
            
            # تحليل بسيط لشكل الشمعة
            # هذا تحليل مبسط، في النموذج الحقيقي يتم استخدام deep learning
            
            # حساب نسبة الجسم للظل
            body_ratio = self._calculate_body_ratio(image_region)
            upper_shadow_ratio = self._calculate_upper_shadow_ratio(image_region)
            lower_shadow_ratio = self._calculate_lower_shadow_ratio(image_region)
            
            # تحديد النمط بناءً على النسب
            if body_ratio < 0.3 and lower_shadow_ratio > 0.5:
                return CandlestickPattern(
                    name="hammer",
                    confidence=0.75,
                    signal_strength="buy",
                    description=self.candlestick_patterns['hammer']['description']
                )
            elif body_ratio < 0.2:
                return CandlestickPattern(
                    name="doji",
                    confidence=0.7,
                    signal_strength="neutral",
                    description=self.candlestick_patterns['doji']['description']
                )
            elif body_ratio < 0.3 and upper_shadow_ratio > 0.5:
                return CandlestickPattern(
                    name="shooting_star",
                    confidence=0.7,
                    signal_strength="sell",
                    description=self.candlestick_patterns['shooting_star']['description']
                )
            
            return None
        except Exception as e:
            logger.error(f"Error analyzing candlestick pattern: {e}")
            return None

    def _calculate_body_ratio(self, image_region: np.ndarray) -> float:
        """حساب نسبة جسم الشمعة"""
        try:
            # تحليل مبسط للحصول على نسبة الجسم
            h, w = image_region.shape[:2]
            middle_section = image_region[h//4:3*h//4, :]
            body_pixels = np.sum(middle_section < 128)  # البكسلات الداكنة
            total_pixels = middle_section.size
            return body_pixels / total_pixels if total_pixels > 0 else 0
        except:
            return 0.5

    def _calculate_upper_shadow_ratio(self, image_region: np.ndarray) -> float:
        """حساب نسبة الظل العلوي"""
        try:
            h, w = image_region.shape[:2]
            upper_section = image_region[:h//4, :]
            shadow_pixels = np.sum(upper_section < 128)
            total_pixels = upper_section.size
            return shadow_pixels / total_pixels if total_pixels > 0 else 0
        except:
            return 0.3

    def _calculate_lower_shadow_ratio(self, image_region: np.ndarray) -> float:
        """حساب نسبة الظل السفلي"""
        try:
            h, w = image_region.shape[:2]
            lower_section = image_region[3*h//4:, :]
            shadow_pixels = np.sum(lower_section < 128)
            total_pixels = lower_section.size
            return shadow_pixels / total_pixels if total_pixels > 0 else 0
        except:
            return 0.3

    def detect_trend_lines(self, image: np.ndarray) -> Dict[str, any]:
        """كشف خطوط الاتجاه في الشارت"""
        try:
            # تطبيق Hough Lines لكشف الخطوط
            edges = cv2.Canny(image, 50, 150)
            lines = cv2.HoughLinesP(edges, 1, np.pi/180, threshold=100, minLineLength=100, maxLineGap=10)
            
            if lines is not None:
                # تحليل ميل الخطوط
                slopes = []
                for line in lines:
                    x1, y1, x2, y2 = line[0]
                    if x2 - x1 != 0:
                        slope = (y2 - y1) / (x2 - x1)
                        slopes.append(slope)
                
                if slopes:
                    avg_slope = np.mean(slopes)
                    if avg_slope > 0.1:
                        trend = "uptrend"
                        strength = min(abs(avg_slope) * 10, 1.0)
                    elif avg_slope < -0.1:
                        trend = "downtrend"
                        strength = min(abs(avg_slope) * 10, 1.0)
                    else:
                        trend = "sideways"
                        strength = 0.5
                    
                    return {
                        "trend": trend,
                        "strength": strength,
                        "slope": avg_slope,
                        "lines_count": len(lines)
                    }
            
            return {"trend": "unclear", "strength": 0.3, "slope": 0, "lines_count": 0}
        except Exception as e:
            logger.error(f"Error detecting trend lines: {e}")
            return {"trend": "unclear", "strength": 0.3, "slope": 0, "lines_count": 0}

    def analyze_volume_profile(self, image: np.ndarray) -> Dict[str, any]:
        """تحليل مؤشر الحجم (محاكاة)"""
        try:
            # تحليل الجزء السفلي من الصورة حيث يظهر الحجم عادة
            h, w = image.shape[:2]
            volume_section = image[int(0.8*h):, :]
            
            # حساب مستوى النشاط في منطقة الحجم
            activity_level = np.mean(volume_section < 128)
            
            if activity_level > 0.3:
                volume_trend = "increasing"
                strength = min(activity_level * 2, 1.0)
            elif activity_level < 0.15:
                volume_trend = "decreasing"
                strength = max(1 - activity_level * 2, 0.3)
            else:
                volume_trend = "stable"
                strength = 0.5
            
            return {
                "volume_trend": volume_trend,
                "strength": strength,
                "activity_level": activity_level
            }
        except Exception as e:
            logger.error(f"Error analyzing volume: {e}")
            return {"volume_trend": "stable", "strength": 0.5, "activity_level": 0.2}

    def calculate_technical_score(self, patterns: List[CandlestickPattern], 
                                 trend_analysis: Dict, volume_analysis: Dict) -> Tuple[float, str]:
        """حساب النتيجة الفنية الإجمالية"""
        try:
            total_score = 0.0
            weight_sum = 0.0
            
            # تقييم الأنماط
            for pattern in patterns:
                if pattern.signal_strength == "buy":
                    pattern_score = 0.8 * pattern.confidence
                elif pattern.signal_strength == "strong_buy":
                    pattern_score = 1.0 * pattern.confidence
                elif pattern.signal_strength == "sell":
                    pattern_score = -0.8 * pattern.confidence
                elif pattern.signal_strength == "strong_sell":
                    pattern_score = -1.0 * pattern.confidence
                else:
                    pattern_score = 0.0
                
                total_score += pattern_score * 0.4  # وزن الأنماط 40%
                weight_sum += 0.4
            
            # تقييم الاتجاه
            trend_score = 0.0
            if trend_analysis["trend"] == "uptrend":
                trend_score = 0.7 * trend_analysis["strength"]
            elif trend_analysis["trend"] == "downtrend":
                trend_score = -0.7 * trend_analysis["strength"]
            
            total_score += trend_score * 0.4  # وزن الاتجاه 40%
            weight_sum += 0.4
            
            # تقييم الحجم
            volume_score = 0.0
            if volume_analysis["volume_trend"] == "increasing":
                volume_score = 0.3 * volume_analysis["strength"]
            elif volume_analysis["volume_trend"] == "decreasing":
                volume_score = -0.3 * volume_analysis["strength"]
            
            total_score += volume_score * 0.2  # وزن الحجم 20%
            weight_sum += 0.2
            
            # تطبيع النتيجة
            if weight_sum > 0:
                normalized_score = total_score / weight_sum
            else:
                normalized_score = 0.0
            
            # تحديد التوصية
            if normalized_score > 0.3:
                recommendation = "buy"
                confidence = min(int((normalized_score + 1) * 50), 95)
            elif normalized_score < -0.3:
                recommendation = "sell"
                confidence = min(int((abs(normalized_score) + 0.5) * 50), 95)
            else:
                recommendation = "wait"
                confidence = max(int((1 - abs(normalized_score)) * 60), 55)
            
            return normalized_score, recommendation, confidence
        except Exception as e:
            logger.error(f"Error calculating technical score: {e}")
            return 0.0, "wait", 60

    def analyze_chart(self, image: np.ndarray) -> AnalysisResult:
        """التحليل الشامل للشارت"""
        try:
            # معالجة الصورة
            processed_image = self.preprocess_image(image)
            
            # كشف مناطق الشموع
            candlestick_areas = self.detect_candlestick_areas(processed_image)
            
            # تحليل الأنماط
            detected_patterns = []
            for area in candlestick_areas[-5:]:  # تحليل آخر 5 شموع
                x, y, w, h = area
                region = processed_image[y:y+h, x:x+w]
                pattern = self.analyze_candlestick_pattern(region)
                if pattern:
                    detected_patterns.append(pattern)
            
            # تحليل الاتجاه
            trend_analysis = self.detect_trend_lines(processed_image)
            
            # تحليل الحجم
            volume_analysis = self.analyze_volume_profile(processed_image)
            
            # حساب النتيجة النهائية
            score, recommendation, confidence = self.calculate_technical_score(
                detected_patterns, trend_analysis, volume_analysis
            )
            
            # إنشاء تفاصيل التحليل
            analysis_details = self._generate_analysis_details(
                detected_patterns, trend_analysis, volume_analysis, score
            )
            
            # قائمة الأنماط المكتشفة
            patterns_detected = [pattern.name for pattern in detected_patterns]
            if trend_analysis["trend"] != "unclear":
                patterns_detected.append(f"اتجاه {trend_analysis['trend']}")
            
            # مؤشرات فنية
            technical_indicators = {
                "trend": {
                    "name": "تحليل الاتجاه",
                    "value": trend_analysis["strength"],
                    "signal": trend_analysis["trend"],
                    "description": f"الاتجاه العام للسوق: {trend_analysis['trend']}"
                },
                "volume": {
                    "name": "تحليل الحجم",
                    "value": volume_analysis["strength"],
                    "signal": volume_analysis["volume_trend"],
                    "description": f"اتجاه الحجم: {volume_analysis['volume_trend']}"
                }
            }
            
            return AnalysisResult(
                recommendation=recommendation,
                confidence=confidence,
                analysis_details=analysis_details,
                patterns_detected=patterns_detected,
                technical_indicators=technical_indicators,
                price_action={
                    "trend": trend_analysis["trend"],
                    "strength": trend_analysis["strength"],
                    "score": score
                }
            )
        except Exception as e:
            logger.error(f"Error in chart analysis: {e}")
            # إرجاع نتيجة افتراضية في حالة الخطأ
            return AnalysisResult(
                recommendation="wait",
                confidence=60,
                analysis_details="حدث خطأ في التحليل. يُنصح بالانتظار وإعادة المحاولة.",
                patterns_detected=["تحليل غير مكتمل"],
                technical_indicators={},
                price_action={"trend": "unclear", "strength": 0.5, "score": 0.0}
            )

    def _generate_analysis_details(self, patterns: List[CandlestickPattern], 
                                 trend_analysis: Dict, volume_analysis: Dict, score: float) -> str:
        """إنشاء تفاصيل التحليل"""
        details = []
        
        # تفاصيل الأنماط
        if patterns:
            pattern_names = [p.name for p in patterns]
            details.append(f"تم اكتشاف الأنماط التالية: {', '.join(pattern_names)}")
        
        # تفاصيل الاتجاه
        trend_desc = {
            "uptrend": "اتجاه صاعد",
            "downtrend": "اتجاه هابط", 
            "sideways": "حركة جانبية",
            "unclear": "اتجاه غير واضح"
        }
        details.append(f"تحليل الاتجاه يظهر {trend_desc.get(trend_analysis['trend'], 'حركة غير محددة')}")
        
        # تفاصيل الحجم
        volume_desc = {
            "increasing": "زيادة في الحجم",
            "decreasing": "انخفاض في الحجم",
            "stable": "حجم مستقر"
        }
        details.append(f"مؤشر الحجم يظهر {volume_desc.get(volume_analysis['volume_trend'], 'حجم مستقر')}")
        
        # النتيجة النهائية
        if score > 0.3:
            details.append("الإشارات الفنية تدعم اتجاه صاعد محتمل")
        elif score < -0.3:
            details.append("الإشارات الفنية تشير إلى ضغط بيع محتمل")
        else:
            details.append("السوق يظهر حالة تردد، يُنصح بالانتظار لإشارات أوضح")
        
        return ". ".join(details) + "."

# إنشاء محلل الشارت
chart_analyzer = ChartAnalyzer()

@app.post("/analyze-chart")
async def analyze_chart(file: UploadFile = File(...)):
    """تحليل صورة الشارت"""
    try:
        # التحقق من نوع الملف
        if not file.content_type.startswith('image/'):
            raise HTTPException(status_code=400, detail="يجب أن يكون الملف صورة")
        
        # قراءة الصورة
        image_data = await file.read()
        image = Image.open(io.BytesIO(image_data))
        
        # تحويل إلى numpy array
        image_array = np.array(image)
        
        # تحليل الشارت
        result = chart_analyzer.analyze_chart(image_array)
        
        # إرجاع النتيجة
        return {
            "success": True,
            "result": {
                "recommendation": result.recommendation,
                "confidence": result.confidence,
                "analysis_details": result.analysis_details,
                "patterns_detected": result.patterns_detected,
                "technical_indicators": result.technical_indicators,
                "price_action": result.price_action
            }
        }
    
    except Exception as e:
        logger.error(f"Error in analyze_chart: {e}")
        raise HTTPException(status_code=500, detail=f"خطأ في تحليل الشارت: {str(e)}")

@app.get("/health")
async def health_check():
    """فحص صحة الخادم"""
    return {"status": "healthy", "message": "خادم التحليل الذكي يعمل بشكل طبيعي"}

@app.get("/")
async def root():
    """الصفحة الرئيسية للـ API"""
    return {
        "message": "مرحباً بك في خادم المحلل الذكي",
        "version": "1.0.0",
        "endpoints": {
            "analyze": "/analyze-chart",
            "health": "/health"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
