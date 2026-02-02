
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-party-red text-white shadow-xl">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-party-yellow rounded-full flex items-center justify-center text-red-700 shadow-inner border-2 border-white/20">
            <i className="fa-solid fa-star"></i>
          </div>
          <div>
            <h1 className="font-black text-sm md:text-lg uppercase tracking-tight leading-none">THCS Nguyễn Văn Bánh</h1>
            <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mt-0.5">Chi bộ vững mạnh - Dân chủ - Kỷ cương</p>
          </div>
        </div>
        
        <nav className="hidden lg:flex space-x-8 text-[11px] font-black uppercase tracking-widest">
          <a href="#chu-truong" className="hover:text-party-yellow transition-colors">Phương châm</a>
          <a href="#lo-trinh" className="hover:text-party-yellow transition-colors">Lộ trình</a>
          <a href="#tin-tuc" className="hover:text-party-yellow transition-colors">Tin tức</a>
          <a href="#nhiem-vu" className="hover:text-party-yellow transition-colors">Nhiệm vụ</a>
          <a href="#van-kien" className="hover:text-party-yellow transition-colors">Văn kiện</a>
        </nav>

        <div className="flex items-center space-x-4">
          <a 
            href="#thao-luan" 
            className="hidden sm:block bg-party-yellow text-red-900 px-6 py-2.5 rounded-full font-black text-xs hover:bg-white transition-all shadow-lg active:scale-95 uppercase tracking-wider"
          >
            Đóng góp ý kiến
          </a>
          <button className="lg:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
            <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-party-darkRed border-t border-white/10 animate-fade-in">
          <nav className="flex flex-col p-4 space-y-4 text-sm font-bold uppercase tracking-widest">
            <a href="#chu-truong" onClick={() => setIsOpen(false)}>Phương châm</a>
            <a href="#lo-trinh" onClick={() => setIsOpen(false)}>Lộ trình</a>
            <a href="#tin-tuc" onClick={() => setIsOpen(false)}>Tin tức</a>
            <a href="#nhiem-vu" onClick={() => setIsOpen(false)}>Nhiệm vụ</a>
            <a href="#thao-luan" onClick={() => setIsOpen(false)} className="text-party-yellow">Góp ý kiến</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
