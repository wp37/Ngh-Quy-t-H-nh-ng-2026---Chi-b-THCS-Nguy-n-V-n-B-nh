
import React from 'react';

const events = [
  { quarter: 'Quý I', title: 'Khởi động & Kiện toàn', desc: 'Tổ chức các hội nghị quán triệt Nghị quyết. Kỷ niệm 96 năm ngày thành lập Đảng (3/2).', icon: 'fa-flag' },
  { quarter: 'Quý II', title: 'Tăng tốc & Đột phá', desc: 'Đẩy mạnh chuyển đổi số trong kỳ thi học kỳ. Hoàn thành chỉ tiêu kết nạp Đảng viên mới đợt 19/5.', icon: 'fa-rocket' },
  { quarter: 'Quý III', title: 'Củng cố & Chuẩn bị', desc: 'Tập huấn chính trị hè. Sửa chữa cơ sở vật chất, chuẩn bị khai giảng năm học mới 2026-2027.', icon: 'fa-tools' },
  { quarter: 'Quý IV', title: 'Về đích & Tổng kết', desc: 'Đánh giá chất lượng Đảng viên. Tổng kết các phong trào thi đua và đề ra phương hướng 2027.', icon: 'fa-trophy' },
];

const Timeline: React.FC = () => {
  return (
    <section id="lo-trinh" className="py-24 bg-gray-50 reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4 uppercase tracking-tight">Lộ Trình Thực Hiện 2026</h2>
          <div className="w-20 h-1 bg-party-red mx-auto"></div>
        </div>

        <div className="relative border-l-4 border-party-red/20 ml-4 md:ml-0 md:flex md:border-l-0 md:border-t-4 md:justify-between md:pt-8 max-w-5xl mx-auto">
          {events.map((event, idx) => (
            <div key={idx} className="relative mb-12 md:mb-0 md:w-1/4 px-4">
              <div className="absolute -left-[26px] md:-left-0 md:-top-[42px] w-12 h-12 bg-party-red text-party-yellow rounded-full flex items-center justify-center text-xl shadow-xl z-10 border-4 border-white">
                <i className={`fa-solid ${event.icon}`}></i>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <span className="text-party-red font-black text-sm uppercase tracking-widest">{event.quarter}</span>
                <h3 className="font-bold text-lg mt-2 mb-3 text-red-900">{event.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
