
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-party-red rounded-full flex items-center justify-center text-party-yellow font-bold border-2 border-white/20">
                <i className="fa-solid fa-star"></i>
              </div>
              <h4 className="text-party-yellow font-bold uppercase tracking-wider text-lg">
                Chi bộ Trường THCS <br /> Nguyễn Văn Bánh
              </h4>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Đơn vị trực thuộc Đảng ủy xã Nhuận Phú Tân, Tỉnh Vĩnh Long. Quyết tâm thực hiện thắng lợi Nghị quyết Đại hội Đảng các cấp nhiệm kỳ 2025-2030.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-party-red transition-colors">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-party-red transition-colors">
                <i className="fa-solid fa-globe"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase mb-8 border-l-4 border-party-yellow pl-4">Liên kết quan trọng</h4>
            <ul className="text-sm text-gray-400 space-y-4">
              <li><a href="#" className="hover:text-party-yellow transition-colors flex items-center"><i className="fa-solid fa-chevron-right text-[10px] mr-2"></i> Cổng thông tin điện tử Vĩnh Long</a></li>
              <li><a href="#" className="hover:text-party-yellow transition-colors flex items-center"><i className="fa-solid fa-chevron-right text-[10px] mr-2"></i> Văn kiện Đại hội XIV của Đảng</a></li>
              <li><a href="#" className="hover:text-party-yellow transition-colors flex items-center"><i className="fa-solid fa-chevron-right text-[10px] mr-2"></i> Báo Vĩnh Long Online</a></li>
              <li><a href="#" className="hover:text-party-yellow transition-colors flex items-center"><i className="fa-solid fa-chevron-right text-[10px] mr-2"></i> Học tập và làm theo Bác</a></li>
            </ul>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
            <h4 className="text-party-yellow font-bold uppercase mb-6 flex items-center">
              <i className="fa-solid fa-bullhorn mr-2"></i> Khẩu hiệu hành động
            </h4>
            <div className="space-y-6">
              <p className="text-lg font-serif font-bold italic leading-tight text-white/90">
                "Đảng Cộng sản Việt Nam quang vinh muôn năm!"
              </p>
              <p className="text-lg font-serif font-bold italic leading-tight text-white/90 border-t border-white/10 pt-4">
                "Chủ tịch Hồ Chí Minh vĩ đại sống mãi trong sự nghiệp của chúng ta!"
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 text-center">
          <p className="text-gray-500 text-xs tracking-widest uppercase">
            &copy; 2026 Chi bộ Trường THCS Nguyễn Văn Bánh. Xây dựng nhằm mục đích tuyên truyền nội bộ.
          </p>
          <div className="mt-4 flex justify-center space-x-6 text-[10px] text-gray-600">
            <a href="#" className="hover:text-white transition-colors">QUY ĐỊNH BẢO MẬT</a>
            <a href="#" className="hover:text-white transition-colors">ĐIỀU KHOẢN SỬ DỤNG</a>
            <a href="#" className="hover:text-white transition-colors">LIÊN HỆ QUẢN TRỊ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
