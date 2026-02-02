
import React from 'react';

const newsItems = [
  {
    date: '20/01/2026',
    title: 'Hội nghị quán triệt Nghị quyết 2026 tại Chi bộ nhà trường',
    category: 'Sự kiện',
    img: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=400&q=80'
  },
  {
    date: '15/01/2026',
    title: 'Đoàn trường ra quân chiến dịch Xuân Tình Nguyện 2026',
    category: 'Phong trào',
    img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=400&q=80'
  },
  {
    date: '10/01/2026',
    title: 'Khen thưởng các cá nhân điển hình trong học tập và làm theo Bác',
    category: 'Khen thưởng',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=400&q=80'
  }
];

const News: React.FC = () => {
  return (
    <section id="tin-tuc" className="py-24 bg-white reveal">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-bold text-gray-900 uppercase">Tin Tức & Hoạt Động</h2>
            <div className="w-20 h-1 bg-party-red mt-4"></div>
          </div>
          <button className="text-party-red font-bold hover:underline hidden md:block">Xem tất cả <i className="fa-solid fa-arrow-right ml-1"></i></button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4 aspect-video">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-party-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  {item.category}
                </div>
              </div>
              <p className="text-gray-400 text-xs font-bold mb-2 uppercase tracking-tighter">{item.date}</p>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-party-red transition-colors leading-tight">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
