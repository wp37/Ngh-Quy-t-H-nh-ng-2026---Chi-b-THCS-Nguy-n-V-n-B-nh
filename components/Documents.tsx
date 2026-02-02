
import React from 'react';

const docs = [
  { name: 'Nghị quyết Chi bộ 2026 (Toàn văn)', size: '2.4 MB', type: 'PDF' },
  { name: 'Kế hoạch hành động Tháng 2', size: '1.1 MB', type: 'DOCX' },
  { name: 'Quy chế làm việc nhiệm kỳ 2025-2030', size: '3.5 MB', type: 'PDF' },
  { name: 'Hướng dẫn sinh hoạt chuyên đề 2026', size: '0.8 MB', type: 'PDF' },
];

const Documents: React.FC = () => {
  return (
    <section id="van-kien" className="py-24 bg-white reveal">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gray-900 text-white rounded-[2rem] p-8 md:p-12 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-party-red/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-8 flex items-center">
              <i className="fa-solid fa-file-invoice-dot text-party-yellow mr-4"></i>
              Thư Viện Văn Kiện Trực Tuyến
            </h2>
            
            <div className="space-y-4">
              {docs.map((doc, idx) => (
                <div key={idx} className="group flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-red-500/20 text-red-500 rounded-lg flex items-center justify-center">
                      <i className={`fa-solid ${doc.type === 'PDF' ? 'fa-file-pdf' : 'fa-file-word'}`}></i>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-200 group-hover:text-party-yellow transition-colors">{doc.name}</h4>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">{doc.type} • {doc.size}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 group-hover:text-white transition-colors p-2">
                    <i className="fa-solid fa-download"></i>
                  </button>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10 text-center">
              <p className="text-gray-500 text-xs italic">
                * Tài liệu chỉ dành cho Đảng viên và cán bộ giáo viên nhà trường. Vui lòng không chia sẻ ra bên ngoài.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Documents;
