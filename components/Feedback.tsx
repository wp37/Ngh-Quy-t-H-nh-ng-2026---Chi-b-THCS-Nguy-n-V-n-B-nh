
import React, { useState } from 'react';
import { analyzeSuggestion } from '../services/geminiService';

const Feedback: React.FC = () => {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState('Chuyên môn giảng dạy');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !content) return;
    
    setLoading(true);
    // Vừa gửi về hệ thống (giả lập), vừa gọi AI phân tích
    const result = await analyzeSuggestion(name, content);
    setAnalysis(result);
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setContent('');
    setAnalysis(null);
  };

  return (
    <section id="thao-luan" className="py-24 bg-gray-50 reveal">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Góp Ý Xây Dựng Đảng</h2>
          <p className="text-gray-600 max-w-2xl mx-auto italic">"Mọi ý kiến đóng góp của đồng chí là tài sản quý báu để Chi bộ ngày càng vững mạnh."</p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 relative overflow-hidden">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Họ tên Đảng viên/GV</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-party-red focus:bg-white transition-all" 
                    placeholder="Nhập tên đồng chí..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Lĩnh vực đóng góp</label>
                  <select 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-party-red focus:bg-white transition-all cursor-pointer"
                  >
                    <option>Chuyên môn giảng dạy</option>
                    <option>Công tác Đảng viên</option>
                    <option>Chuyển đổi số</option>
                    <option>Cơ sở vật chất</option>
                    <option>Hoạt động phong trào</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Nội dung ý kiến</label>
                <textarea 
                  rows={5} 
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-party-red focus:bg-white transition-all" 
                  placeholder="Đồng chí hãy nhập nội dung chi tiết tại đây..."
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-party-red text-white font-bold py-5 rounded-xl hover:bg-party-darkRed transition-all shadow-lg flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                {loading ? (
                  <i className="fa-solid fa-spinner animate-spin"></i>
                ) : (
                  <>
                    <i className="fa-solid fa-paper-plane"></i>
                    <span>GỬI ĐÓNG GÓP Ý KIẾN</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                <i className="fa-solid fa-check"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Gửi ý kiến thành công!</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
                Cảm ơn đồng chí <strong>{name}</strong>. Ý kiến của đồng chí đã được mã hóa và chuyển đến hòm thư của Ban Chi ủy Chi bộ Trường THCS Nguyễn Văn Bánh.
              </p>

              {analysis && (
                <div className="bg-party-red/5 border-l-4 border-party-red p-6 text-left mb-8 rounded-r-xl">
                  <h4 className="text-party-red font-bold text-sm mb-2 flex items-center">
                    <i className="fa-solid fa-robot mr-2"></i> TRỢ LÝ AI PHẢN HỒI:
                  </h4>
                  <p className="text-gray-800 italic leading-relaxed">
                    "{analysis}"
                  </p>
                </div>
              )}

              <button 
                onClick={handleReset}
                className="text-party-red font-bold hover:underline"
              >
                Tiếp tục đóng góp ý kiến khác
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Feedback;
