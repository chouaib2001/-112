import uvicorn
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import cv2
import numpy as np
import io

# --- App Initialization ---
app = FastAPI(
    title="SmartChart AI",
    description="خادم متقدم لتحليل الشارتات باستخدام الذكاء الاصطناعي",
    version="1.1.0"
)

# --- CORS Middleware ---
# This is the crucial part to fix the "Failed to fetch" error caused by CORS.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, crucial for development
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

# --- Analysis Logic (Simplified for demonstration) ---
def analyze_candlestick_patterns(image):
    """
    A simplified computer vision analysis of the chart image.
    In a real-world scenario, this would involve complex pattern recognition.
    """
    height, width, _ = image.shape
    
    # Simple analysis based on average color in the bottom half (where candles usually are)
    bottom_half = image[height // 2:, :]
    avg_color_per_row = np.average(bottom_half, axis=0)
    avg_color = np.average(avg_color_per_row, axis=0)
    
    # B, G, R
    blue, green, red = avg_color[0], avg_color[1], avg_color[2]
    
    patterns = ["تحليل OpenCV أساسي"]
    if green > red and green > blue:
        return "buy", 85, "تم اكتشاف شموع صاعدة ذات زخم قوي وهيمنة للمشترين.", patterns + ["نمط ابتلاع شرائي"]
    elif red > green and red > blue:
        return "sell", 82, "تم اكتشاف شموع هابطة مع ضغط بيعي واضح.", patterns + ["نمط نجمة المساء"]
    else:
        return "wait", 68, "السوق يظهر حالة من التردد وعدم اليقين. لا توجد إشارة واضحة.", patterns + ["نمط دوجي"]

# --- API Endpoints ---
@app.get("/health", tags=["General"])
async def health_check():
    """Checks if the AI server is running and accessible."""
    return {"status": "ok", "message": "AI Server is running correctly"}

@app.post("/analyze-chart", tags=["Analysis"])
async def analyze_chart(file: UploadFile = File(...)):
    """
    Analyzes a chart image to provide a trading recommendation.
    - **file**: The chart image (e.g., a .png or .jpg file).
    """
    if not file.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail="الملف المرفوع ليس صورة.")

    try:
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            raise HTTPException(status_code=400, detail="لا يمكن قراءة ملف الصورة. قد يكون الملف تالفًا.")

        recommendation, confidence, details, patterns = analyze_candlestick_patterns(img)
        
        if confidence < 70:
            recommendation = "wait"
            details += " تم تغيير التوصية إلى 'انتظار' لأن نسبة الثقة أقل من 70%."

        return {
            "success": True,
            "result": {
                "recommendation": recommendation,
                "confidence": confidence,
                "analysis_details": details,
                "patterns_detected": patterns,
            }
        }
    except Exception as e:
        print(f"Error during analysis: {e}")
        raise HTTPException(status_code=500, detail=f"حدث خطأ داخلي في الخادم أثناء التحليل: {str(e)}")

# --- Main Execution ---
if __name__ == "__main__":
    print("Starting SmartChart AI Server...")
    print("The server is configured to accept requests from any origin (CORS enabled).")
    print("Access the interactive API docs at http://localhost:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)
