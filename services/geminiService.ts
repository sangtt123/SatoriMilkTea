
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTeaRecommendation = async (mood: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bạn là chuyên gia về trà tại Satori Milk Tea (37 Lý Thường Kiệt, Huế). 
      Khách hàng đang cảm thấy: "${mood}". 
      Dựa trên menu thực tế của quán bao gồm: 
      - Trà sữa Satori truyền thống, HTS kem trứng dừa nướng, Trà đào cam sả, Trà vải thiều, Trà ổi hồng.
      - Cafe Muối (đặc sản Huế), Cf kem trứng dừa nướng.
      - Matcha Latte Đậu Hũ, Mãng cầu đá tuyết.
      Hãy gợi ý 1 món phù hợp nhất và giải thích ngắn gọn, tinh tế bằng tiếng Việt.
      Giữ câu trả lời dưới 50 từ.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "Hãy thử Trà Sữa Satori truyền thống để cảm nhận vị ngon nguyên bản nhé!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Satori luôn có món quà cho tâm hồn bạn. Hãy chọn một ly trà đào cam sả thanh mát nhé!";
  }
};
