
import React from 'react';

const pillars = [
  { icon: 'fa-users', title: 'Đoàn Kết', desc: 'Thống nhất trong Chi bộ, Nhà trường và phụ huynh học sinh.' },
  { icon: 'fa-comments', title: 'Dân Chủ', desc: 'Phát huy trí tuệ tập thể, lắng nghe ý kiến Đảng viên, giáo viên.' },
  { icon: 'fa-gavel', title: 'Kỷ Cương', desc: 'Siết chặt kỷ luật, thực hiện nghiêm quy chế chuyên môn.' },
  { icon: 'fa-bolt', title: 'Đột Phá', desc: 'Ứng dụng chuyển đổi số trong giảng dạy và quản lý.' },
  { icon: 'fa-chart-line', title: 'Phát Triển', desc: 'Nâng cao chất lượng giáo dục, xây dựng trường chuẩn quốc gia.' },
];

const Pillars: React.FC = () => {
  return (
    <section id="chu-truong" className="py-24 bg-white reveal">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-party-red font-bold uppercase text-sm tracking-widest mb-3">Kim Chỉ Nam 2026</h3>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">5 Phương Châm Hành Động</h2>
          <div className="w-16 h-1 bg-party-red mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg italic">"Đoàn kết - Dân chủ - Kỷ cương - Đột phá - Phát triển"</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {pillars.map((p, idx) => (
            <div key={idx} className="group text-center">
              <div className="w-24 h-24 mx-auto bg-red-50 text-party-red rounded-full flex items-center justify-center text-3xl mb-6 border-2 border-party-red/20 group-hover:rotate-[360deg] group-hover:bg-party-red group-hover:text-party-yellow transition-all duration-700 shadow-sm group-hover:shadow-xl group-hover:scale-110">
                <i className={`fa-solid ${p.icon}`}></i>
              </div>
              <h4 className="font-bold text-2xl mb-3 text-red-900 group-hover:text-party-red transition-colors">{p.title}</h4>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-900 transition-colors">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
