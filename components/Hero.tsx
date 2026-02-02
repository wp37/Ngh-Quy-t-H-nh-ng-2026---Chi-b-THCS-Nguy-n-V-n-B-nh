
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-gradient-to-br from-party-darkRed to-red-600">
      <div className="absolute inset-0 hero-pattern opacity-10"></div>
      
      <div className="container mx-auto px-4 text-center z-10">
        <div className="mb-6 flex justify-center">
          <div className="relative w-48 h-48 md:w-64 md:h-64 bg-transparent flex items-center justify-center group">
            <img 
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhwAy-wrmnEN8A224BVWNXK73JqUmQ1rbFO5QR0ZtuhHXxBr3fSBfjH5bUIV14Y2a_LQnVRhtCW64cjAixOoQJbAgVUCygWj4pkuLpZopHV_cHdq4V39LET2s7WhiSre930QrxLZLBHGQN_A9BoyRfpgbxZfoziH_EC4S6hRzyw1PwL7HMQ96iYR5obi0Y/s600/dang-16784144943761473686155-11-0-282-434-crop-1678414546006366307104.jpg" 
              alt="Cờ Đảng Cộng Sản Việt Nam" 
              className="w-full h-full object-contain animate-pulse-glow drop-shadow-2xl rounded-lg border-2 border-yellow-400/20 transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <h2 className="text-white text-lg md:text-2xl font-light uppercase tracking-[0.3em] mb-4 opacity-90">
          Quán triệt Nghị Quyết
        </h2>
        
        <h1 className="text-party-yellow font-serif text-4xl md:text-7xl font-black mb-8 leading-tight drop-shadow-2xl">
          KỶ NGUYÊN MỚI <br />
          TƯ DUY MỚI <br />
          HÀNH ĐỘNG QUYẾT LIỆT
        </h1>
        
        <div className="w-24 h-1.5 bg-party-yellow mx-auto mb-8 rounded-full"></div>

        <p className="text-white text-lg md:text-2xl font-medium max-w-3xl mx-auto mb-12 leading-relaxed opacity-95">
          Chào mừng Kỷ niệm thành lập Đảng 03/02 & Xuân Bính Ngọ 2026. <br />
          Năm bản lề của <span className="text-party-yellow italic">"Kỷ Nguyên Vươn Mình Của Dân Tộc"</span>.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#chu-truong" 
            className="inline-block bg-party-yellow text-red-900 hover:bg-white hover:text-party-red font-bold py-4 px-10 rounded-xl shadow-2xl transform hover:translate-y-[-4px] transition duration-300 text-lg uppercase tracking-wide"
          >
            Chương Trình Hành Động
          </a>
          <a 
            href="#thao-luan" 
            className="inline-block border-2 border-white/40 text-white hover:bg-white/10 font-bold py-4 px-10 rounded-xl transition duration-300 text-lg uppercase tracking-wide"
          >
            Đóng góp thảo luận
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50 text-2xl hidden md:block">
        <i className="fa-solid fa-chevron-down"></i>
      </div>
    </section>
  );
};

export default Hero;
