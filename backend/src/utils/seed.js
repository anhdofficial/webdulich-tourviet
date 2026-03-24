require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Category, Tour, TourImage, TourSchedule, Promotion } = require('../models');

async function seed() {
  try {
    console.log('🌱 Bắt đầu seed dữ liệu...');
    await sequelize.sync({ force: true });
    console.log('✅ Database đã được tạo lại');

    // Tạo Admin
    const admin = await User.create({
      name: 'Admin', email: 'admin@webdulich.vn', role: 'admin',
      password: await bcrypt.hash('admin123', 12), phone: '0901234567', is_active: true
    });
    const user1 = await User.create({
      name: 'Nguyễn Văn An', email: 'user@webdulich.vn', role: 'user',
      password: await bcrypt.hash('user123', 12), phone: '0912345678', is_active: true
    });
    console.log('✅ Users created');

    // Categories
    const categories = await Category.bulkCreate([
      { name: 'Tour Biển', slug: 'tour-bien', icon: '🏖️', description: 'Khám phá các vùng biển tuyệt đẹp' },
      { name: 'Tour Núi', slug: 'tour-nui', icon: '⛰️', description: 'Chinh phục các đỉnh núi hùng vĩ' },
      { name: 'Tour Văn Hóa', slug: 'tour-van-hoa', icon: '🏛️', description: 'Tìm hiểu di sản văn hóa lịch sử' },
      { name: 'Tour Nước Ngoài', slug: 'tour-nuoc-ngoai', icon: '✈️', description: 'Khám phá thế giới' },
      { name: 'Tour Gia Đình', slug: 'tour-gia-dinh', icon: '👨‍👩‍👧‍👦', description: 'Kỳ nghỉ lý tưởng cho cả gia đình' },
      { name: 'Tour Mạo Hiểm', slug: 'tour-mao-hiem', icon: '🧗', description: 'Trải nghiệm thú vị, khám phá thiên nhiên' },
    ]);
    console.log('✅ Categories created');

    // Tours
    const toursData = [
      { name: 'Phú Quốc - Thiên Đường Biển Đảo', destination: 'Phú Quốc, Kiên Giang', departure_city: 'Hồ Chí Minh', category_id: categories[0].id, duration_days: 4, duration_nights: 3, price_adult: 4990000, price_child: 2990000, max_people: 25, transport: 'Máy bay', is_featured: true, cover_image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800', description: 'Khám phá hòn đảo ngọc của Việt Nam với bãi biển trắng mịn, làn nước trong xanh và hải sản tươi sống.', highlights: 'Bãi biển Sao|Cáp treo Hòn Thơm|Grand World|Chợ đêm Phú Quốc|Câu cá ngoài khơi' },
      { name: 'Đà Lạt - Thành Phố Ngàn Hoa', destination: 'Đà Lạt, Lâm Đồng', departure_city: 'Hồ Chí Minh', category_id: categories[1].id, duration_days: 3, duration_nights: 2, price_adult: 2490000, price_child: 1490000, max_people: 30, transport: 'Xe du lịch', is_featured: true, cover_image: 'https://images.unsplash.com/photo-1591082279048-f929b5a2ad00?w=800', description: 'Thành phố hoa đào, sương mù lãng mạn với nhiều điểm tham quan nổi tiếng.' },
      { name: 'Hội An - Phố Cổ Huyền Bí', destination: 'Hội An, Quảng Nam', departure_city: 'Hà Nội', category_id: categories[2].id, duration_days: 4, duration_nights: 3, price_adult: 3490000, price_child: 1990000, max_people: 20, transport: 'Máy bay + xe', is_featured: true, cover_image: 'https://images.unsplash.com/photo-1540611025311-01df3cef54b5?w=800', description: 'Khám phá phố cổ Hội An di sản UNESCO với đèn lồng lung linh và ẩm thực phong phú.' },
      { name: 'Hạ Long Cruise 3 Ngày 2 Đêm', destination: 'Hạ Long, Quảng Ninh', departure_city: 'Hà Nội', category_id: categories[0].id, duration_days: 3, duration_nights: 2, price_adult: 5990000, price_child: 3490000, max_people: 16, transport: 'Du thuyền', is_featured: true, cover_image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800', description: 'Trải nghiệm kỳ diệu trên du thuyền giữa vịnh Hạ Long kỳ vĩ.' },
      { name: 'Singapore - Đảo Quốc Sư Tử', destination: 'Singapore', departure_city: 'Hồ Chí Minh', category_id: categories[3].id, duration_days: 5, duration_nights: 4, price_adult: 12990000, price_child: 8990000, max_people: 25, transport: 'Máy bay', is_featured: false, cover_image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800', description: 'Khám phá đảo quốc hiện đại với Gardens by the Bay, Universal Studios và ẩm thực đa dạng.' },
      { name: 'Sapa Trekking - Chinh Phục Fansipan', destination: 'Sapa, Lào Cai', departure_city: 'Hà Nội', category_id: categories[5].id, duration_days: 3, duration_nights: 2, price_adult: 2990000, price_child: 1790000, max_people: 15, transport: 'Xe lửa + xe', is_featured: false, cover_image: 'https://images.unsplash.com/photo-1520637836993-5e0ef47d6764?w=800', description: 'Trekking qua ruộng bậc thang, làng bản thiểu số và chinh phục đỉnh Fansipan.' },
      { name: 'Nha Trang - Thiên Đường Nghỉ Dưỡng', destination: 'Nha Trang, Khánh Hòa', departure_city: 'Hà Nội', category_id: categories[0].id, duration_days: 4, duration_nights: 3, price_adult: 3990000, price_child: 2390000, max_people: 25, transport: 'Máy bay', is_featured: false, cover_image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800', description: 'Vui chơi tại Vinpearl Land, lặn san hô và thư giãn trên bãi biển đẹp nhất miền Trung.' },
      { name: 'Hà Nội - Ninh Bình 2 Ngày', destination: 'Ninh Bình', departure_city: 'Hà Nội', category_id: categories[2].id, duration_days: 2, duration_nights: 1, price_adult: 1490000, price_child: 890000, max_people: 35, transport: 'Xe du lịch', is_featured: false, cover_image: 'https://images.unsplash.com/photo-1552751965-8f39e2ca5c38?w=800', description: 'Khám phá Tràng An, Bái Đính và Hoa Lư - cố đô đầu tiên của Việt Nam.' },
    ];

    const tours = [];
    for (const t of toursData) {
      const slug = t.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-') + '-' + Date.now();
      const tour = await Tour.create({ ...t, slug, status: 'active' });
      tours.push(tour);
    }
    console.log('✅ Tours created');

    // Schedules
    const scheduleData = [];
    for (const tour of tours) {
      for (let i = 1; i <= 4; i++) {
        const dep = new Date();
        dep.setDate(dep.getDate() + i * 14);
        const ret = new Date(dep);
        ret.setDate(ret.getDate() + tour.duration_days - 1);
        scheduleData.push({
          tour_id: tour.id, departure_date: dep.toISOString().split('T')[0],
          return_date: ret.toISOString().split('T')[0],
          available_slots: tour.max_people, booked_slots: Math.floor(Math.random() * 5),
          price_adult: tour.price_adult, price_child: tour.price_child, status: 'available'
        });
      }
    }
    await TourSchedule.bulkCreate(scheduleData);
    console.log('✅ Schedules created');

    // Promotions
    await Promotion.bulkCreate([
      { code: 'DULICH10', name: 'Giảm 10% tất cả tour', type: 'percent', value: 10, min_order_amount: 1000000, end_date: '2026-12-31', is_active: true },
      { code: 'SUMMER500', name: 'Giảm 500,000đ mùa hè', type: 'fixed', value: 500000, min_order_amount: 3000000, end_date: '2026-12-31', is_active: true },
      { code: 'NEWUSER20', name: 'Chào mừng khách mới - 20%', type: 'percent', value: 20, max_discount: 1000000, min_order_amount: 2000000, usage_limit: 100, end_date: '2026-12-31', is_active: true },
    ]);
    console.log('✅ Promotions created');

    console.log('\n🎉 Seed hoàn tất!');
    console.log('📧 Admin: admin@webdulich.vn / admin123');
    console.log('📧 User:  user@webdulich.vn / user123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed thất bại:', err);
    process.exit(1);
  }
}

seed();
