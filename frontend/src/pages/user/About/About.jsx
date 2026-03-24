import React from 'react';

export default function About() {
  return (
    <div style={{ paddingTop: '5rem', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Hero */}
      <div style={{ background: 'var(--primary)', color: '#fff', padding: '6rem 2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', fontFamily: "'Playfair Display', serif", marginBottom: '1.5rem' }}>Về TourViet</h1>
        <p style={{ fontSize: '1.1rem', maxWidth: 600, margin: '0 auto', lineHeight: 1.8, opacity: 0.9 }}>
          Chúng tôi tự hào là người bạn đồng hành tin cậy, mang đến cho bạn những trải nghiệm du lịch tuyệt vời nhất qua mỗi vùng đất, mỗi con người và mỗi nét văn hóa.
        </p>
      </div>

      <div className="container" style={{ padding: '4rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '6rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontFamily: "'Playfair Display', serif", marginBottom: '1.5rem', color: 'var(--text)' }}>Hành trình của chúng tôi</h2>
            <p style={{ lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              TourViet được thành lập với sứ mệnh "Đưa thế giới đến gần bạn hơn". Trải qua hơn 10 năm phát triển, từ một startup nhỏ với vài thành viên đam mê xê dịch,
              chúng tôi đã trưởng thành và trở thành một trong những nền tảng đặt vé du lịch trực tuyến hàng đầu tại Việt Nam.
            </p>
            <p style={{ lineHeight: 1.8, fontSize: '1.05rem', color: 'var(--text-muted)' }}>
              Chúng tôi không chỉ bán tour, chúng tôi tư vấn và thiết kế những hành trình phù hợp nhất dựa trên sở thích, ngân sách và thời gian của bạn.
              Cam kết mang đến dịch vụ tốt nhất, giá cả minh bạch và sự hỗ trợ tận tâm 24/7.
            </p>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800" alt="Đội ngũ TourViet" style={{ width: '100%', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }} />
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontFamily: "'Playfair Display', serif", marginBottom: '3rem', color: 'var(--text)' }}>Giá trị cốt lõi</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
            <div style={{ background: '#fff', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary)' }}>Khách hàng là trọng tâm</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Mọi quyết định và dịch vụ đều xoay quanh trải nghiệm và sự hài lòng của khách hàng.</p>
            </div>
            <div style={{ background: '#fff', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛡️</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary)' }}>Uy tín & Chất lượng</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Cam kết thông tin minh bạch, đối tác nhà hàng, khách sạn từ 3-5 sao chuẩn quốc tế.</p>
            </div>
            <div style={{ background: '#fff', padding: '2.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💡</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary)' }}>Đổi mới sáng tạo</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Luôn cập nhật công nghệ và thiết kế các tour tuyến mới lạ, bắt kịp xu hướng du lịch hiện đại.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
