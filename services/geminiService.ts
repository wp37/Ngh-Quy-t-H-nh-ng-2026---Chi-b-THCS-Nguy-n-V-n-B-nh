
import { GoogleGenAI } from "@google/genai";

/**
 * Phân tích ý kiến đóng góp bằng Gemini 3 Flash Preview.
 * Trả về chuỗi văn bản phản hồi cho người dùng.
 */
export async function analyzeSuggestion(name: string, content: string) {
  try {
    // Luôn khởi tạo instance ngay trong hàm để đảm bảo dùng đúng API_KEY từ env Vercel
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Hãy đóng vai một trợ lý ảo của Chi bộ Đảng Trường THCS Nguyễn Văn Bánh. 
      Phân tích ý kiến của đồng chí ${name}: "${content}". 
      Đưa ra phản hồi tích cực, trang trọng, đậm chất chính trị nhưng vẫn gần gũi với giáo viên. 
      Độ dài: tối đa 80 chữ. Kết thúc bằng một câu chúc mừng năm mới 2026.`,
      config: {
        systemInstruction: "Bạn là trợ lý ảo hỗ trợ công tác tuyên truyền Nghị quyết 2026. Ngôn ngữ: Tiếng Việt chuẩn mực.",
        temperature: 0.75,
        topP: 0.9,
      },
    });

    // Property .text là phương thức truy cập text đơn giản nhất theo SDK mới
    return response.text;
  } catch (error) {
    console.error("Gemini service failure:", error);
    return `Chào đồng chí ${name}, hệ thống đã tiếp nhận ý kiến của đồng chí về vấn đề này. Chi bộ sẽ tổng hợp và thảo luận kỹ lưỡng trong chương trình hành động 2026. Chúc đồng chí năm mới thắng lợi!`;
  }
}
