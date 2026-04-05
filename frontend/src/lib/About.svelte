<script>
  const strengths = [
    { icon: '🤲', title: 'Làm trực tiếp bằng tay', desc: 'Không dùng máy móc. Kỹ thuật thủ công chuyên sâu, cảm nhận chính xác từng điểm cơ cần xử lý.' },
    { icon: '⚡', title: 'Hiệu quả ngay buổi đầu', desc: 'Hầu hết khách hàng cảm nhận sự khác biệt rõ rệt ngay sau buổi điều trị đầu tiên.' },
    { icon: '🎯', title: 'Đúng vào vấn đề', desc: 'Tập trung xử lý đúng điểm co thắt cơ. Không massage đại trà, không mất thời gian.' },
  ];
</script>

<section class="about section" id="about">
  <div class="container">
    <div class="about-grid">
      <div class="about-image-side">
        <div class="img-container">
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=700&q=80&auto=format&fit=crop"
            alt="Chuyên viên Rehab Room làm việc"
            class="about-img"
            loading="lazy"
          />
          <div class="img-frame"></div>
          <div class="floating-badge glass-card">
            <div class="fb-icon">🏆</div>
            <div>
              <div class="fb-title">Chuyên nghiệp</div>
              <div class="fb-sub">Được đào tạo bài bản</div>
            </div>
          </div>
        </div>
      </div>

      <div class="about-text-side">
        <p class="section-label">Về chúng tôi</p>
        <h2 class="section-title">
          Tập trung vào <span class="gradient-text">một thứ</span><br/>
          và làm thật tốt
        </h2>
        <p class="about-intro">
          Mình là chuyên viên phục hồi cơ – xương – khớp. Công việc hằng ngày là <strong>giãn cơ và xử lý co thắt cơ</strong> bằng kỹ thuật thủ công chuyên sâu.
        </p>
        <p class="about-desc">
          Không cần giải thích dài. Khách vào, mình hỏi đau đâu, làm đúng chỗ đó. Đơn giản, thật sự, và hiệu quả.
        </p>

        <div class="strengths">
          {#each strengths as item}
            <div class="strength-item">
              <div class="strength-icon">{item.icon}</div>
              <div>
                <div class="strength-title">{item.title}</div>
                <div class="strength-desc">{item.desc}</div>
              </div>
            </div>
          {/each}
        </div>

        <a href="#services" class="btn-primary" id="about-cta-btn">
          Xem dịch vụ
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  .about {
    background: linear-gradient(180deg, var(--bg-main) 0%, var(--bg-section) 100%);
    position: relative;
    overflow: hidden;
  }
  .about::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(20,184,166,0.3), transparent);
  }

  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
    align-items: center;
  }

  /* Image side */
  .img-container {
    position: relative;
    display: inline-block;
    width: 100%;
  }

  .about-img {
    width: 100%;
    height: 520px;
    object-fit: cover;
    border-radius: 20px;
    display: block;
    filter: brightness(0.9);
  }

  .img-frame {
    position: absolute;
    inset: -8px;
    border-radius: 24px;
    border: 1px solid rgba(20,184,166,0.2);
    pointer-events: none;
  }
  .img-frame::before {
    content: '';
    position: absolute;
    top: -1px; left: -1px; right: -1px; bottom: -1px;
    border-radius: 24px;
    background: linear-gradient(135deg, rgba(20,184,166,0.15) 0%, transparent 50%, rgba(34,211,238,0.1) 100%);
    opacity: 0.5;
  }

  .floating-badge {
    position: absolute;
    bottom: 1.5rem;
    right: -1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.9rem 1.25rem;
    animation: float 5s ease-in-out infinite;
  }
  .fb-icon { font-size: 1.6rem; }
  .fb-title { font-size: 0.9rem; font-weight: 700; color: var(--text-main); }
  .fb-sub { font-size: 0.75rem; color: var(--teal-300); }

  /* Text side */
  .about-text-side { }

  .about-intro {
    font-size: 1.1rem;
    color: var(--text-main);
    opacity: 0.85;
    margin: 1.5rem 0 0.75rem;
    line-height: 1.7;
  }
  .about-intro strong { color: var(--text-main); font-weight: 700; opacity: 1; }

  .about-desc {
    color: var(--text-muted);
    line-height: 1.7;
    margin-bottom: 2rem;
  }

  .strengths {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-bottom: 2.25rem;
  }

  .strength-item {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    padding: 1rem 1.25rem;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 14px;
    transition: all 0.3s ease;
  }
  .strength-item:hover {
    background: rgba(20,184,166,0.06);
    border-color: rgba(20,184,166,0.2);
    transform: translateX(4px);
  }

  .strength-icon { font-size: 1.5rem; flex-shrink: 0; margin-top: 1px; }
  .strength-title { font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.2rem; }
  .strength-desc { font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; }

  @media (max-width: 900px) {
    .about-grid { grid-template-columns: 1fr; gap: 3rem; }
    .about-image-side { display: none; }
    .floating-badge { right: 0; }
  }
</style>
