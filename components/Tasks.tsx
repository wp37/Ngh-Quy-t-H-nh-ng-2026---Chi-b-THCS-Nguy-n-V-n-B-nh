
import React from 'react';

const tasks = [
  {
    icon: 'fa-hand-holding-heart',
    title: 'An Sinh & Chăm Lo Tết',
    items: [
      'Thăm hỏi gia đình chính sách, giáo viên hưu trí.',
      'Hỗ trợ học sinh nghèo đón Tết ("Không để ai bị bỏ lại phía sau").',
      'Tham gia tích cực phong trào "Tết Quân - Dân".'
    ]
  },
  {
    icon: 'fa-chalkboard-user',
    title: 'Chuyên Môn & Giảng Dạy',
    items: [
      'Ổn định nề nếp dạy và học ngay sau Tết.',
      'Đẩy mạnh ôn tập cho học sinh khối 9.',
      'Tuyên truyền phòng chống pháo nổ cho học sinh.'
    ]
  },
  {
    icon: 'fa-shield-halved',
    title: 'Bảo Vệ Nền Tảng Tư Tưởng',
    items: [
      'Lan tỏa thông tin tích cực trên không gian mạng.',
      'Nhận diện và đấu tranh với các luận điệu xuyên tạc.',
      'Quán triệt Nghị quyết 02-NQ/TU và 05-NQ/ĐU.'
    ]
  }
];

const Tasks: React.FC = () => {
  return (
    <section id="nhiem-vu" className="py-24 bg-gray-50 reveal">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center mb-16">
          <div className="md:w-2/5 mb-8 md:mb-0">
            <div className="border-l-8 border-party-red pl-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">Nhiệm Vụ <br />Tháng 02/2026</h2>
              <p className="text-party-red font-bold mt-4 text-2xl uppercase tracking-wider">Mừng Đảng - Mừng Xuân</p>
            </div>
          </div>
          <div className="md:w-3/5 md:pl-12">
            <p className="text-gray-700 text-xl leading-relaxed font-light italic">
              "Thực hiện nghiêm Chỉ thị 12-CT/TU: Vui tươi - Lành mạnh - An toàn - Tiết kiệm. Chi bộ nhà trường tập trung các nhiệm vụ cốt lõi sau kỳ nghỉ Tết để bước vào năm mới với tâm thế mới."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {tasks.map((task, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-transparent hover:border-party-red hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="text-party-red text-4xl mb-6 bg-red-50 w-16 h-16 flex items-center justify-center rounded-xl">
                <i className={`fa-solid ${task.icon}`}></i>
              </div>
              <h3 className="font-bold text-2xl mb-5 text-gray-900">{task.title}</h3>
              <ul className="space-y-4">
                {task.items.map((item, i) => (
                  <li key={i} className="flex items-start text-gray-600 group">
                    <span className="text-party-red mr-3 mt-1.5 text-xs"><i className="fa-solid fa-circle"></i></span>
                    <span className="group-hover:text-gray-900 transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tasks;
