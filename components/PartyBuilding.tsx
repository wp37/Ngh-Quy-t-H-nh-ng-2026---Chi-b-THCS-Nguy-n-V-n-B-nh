
import React from 'react';

const objectives = [
  { id: '01', title: 'Nhiệm vụ tốt', desc: '100% Đảng viên hoàn thành tốt nhiệm vụ trở lên.' },
  { id: '02', title: 'Sinh hoạt tốt', desc: 'Đổi mới nội dung, nâng cao chất lượng sinh hoạt chi bộ.' },
  { id: '03', title: 'Đoàn kết tốt', desc: 'Duy trì kỷ luật nghiêm, không có đảng viên vi phạm.' },
  { id: '04', title: 'Cán bộ tốt', desc: 'Nêu gương người đứng đầu, dám nghĩ dám làm vì tập thể.' },
];

const PartyBuilding: React.FC = () => {
  return (
    <section id="xay-dung-dang" className="py-24 bg-white reveal">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-red-50 to-white rounded-[3rem] p-10 md:p-20 border border-red-100 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-10 -right-10 opacity-5 text-[20rem] text-party-red transform rotate-12 pointer-events-none">
            <i className="fa-solid fa-star"></i>
          </div>

          <div className="relative z-10 text-center">
            <h2 id="muc-tieu" className="text-3xl md:text-5xl font-serif font-bold text-red-900 mb-6 uppercase tracking-tight">Xây Dựng Chi Bộ Bốn Tốt</h2>
            <div className="w-20 h-1 bg-party-yellow mx-auto mb-16 rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {objectives.map((obj, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl shadow-lg border-t-8 border-party-yellow transform hover:scale-105 transition-all duration-300">
                  <div className="text-5xl font-black text-red-100 mb-4 tracking-tighter absolute top-4 left-4 -z-0">
                    {obj.id}
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-bold text-gray-900 text-xl mb-3">{obj.title}</h3>
                    <p className="text-gray-500 text-base leading-relaxed">{obj.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20">
              <div className="inline-flex items-center space-x-4 bg-party-red text-white px-10 py-5 rounded-2xl font-bold shadow-xl hover:bg-party-darkRed transition-colors transform hover:-translate-y-1">
                <i className="fa-solid fa-user-plus text-2xl text-party-yellow animate-bounce"></i>
                <span className="text-xl">Chỉ tiêu: Kết nạp ít nhất 01 Đảng viên mới trong năm 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartyBuilding;
