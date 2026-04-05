<script>
  const combos = [
    {
      id: 'dong',
      tier: 'Đồng',
      emoji: '🥉',
      color: '#cd7f32',
      gradFrom: '#6b3e20',
      gradTo: '#3d2010',
      sessions: 5,
      saving: '10%',
      price: '1.600.000đ',
      original: '1.750.000đ',
      perks: ['5 buổi giãn cơ tùy chọn', 'Ưu tiên đặt lịch', 'Tư vấn kỹ thuật tập'],
    },
    {
      id: 'bac',
      tier: 'Bạc',
      emoji: '🥈',
      color: '#c0c0c0',
      gradFrom: '#4a4a5a',
      gradTo: '#252535',
      sessions: 10,
      saving: '15%',
      price: '2.975.000đ',
      original: '3.500.000đ',
      perks: ['10 buổi giãn cơ tùy chọn', 'Ưu tiên đặt lịch', 'Tư vấn kỹ thuật tập', 'Nhắc lịch tự động qua Zalo'],
    },
    {
      id: 'vang',
      tier: 'Vàng',
      emoji: '🥇',
      color: '#ffd700',
      gradFrom: '#7a5c00',
      gradTo: '#3d2e00',
      sessions: 20,
      saving: '20%',
      price: '5.600.000đ',
      original: '7.000.000đ',
      perks: ['20 buổi giãn cơ tùy chọn', 'Ưu tiên #1 đặt lịch', 'Tư vấn kỹ thuật tập', 'Nhắc lịch tự động', 'Bài tập hỗ trợ tại nhà'],
      popular: true,
    },
    {
      id: 'kimcuong',
      tier: 'Kim Cương',
      emoji: '💎',
      color: '#a8d8f0',
      gradFrom: '#0d3d5a',
      gradTo: '#051f2e',
      sessions: 30,
      saving: '25%',
      price: '7.875.000đ',
      original: '10.500.000đ',
      perks: ['30 buổi giãn cơ tùy chọn', 'Đặt lịch VIP không giới hạn', 'Tư vấn & theo dõi tiến trình', 'Nhắc lịch tự động', 'Bài tập tại nhà', 'Gọi tư vấn trực tiếp bất cứ lúc nào'],
    },
  ];
</script>

<section class="combos section" id="combos">
  <div class="container">
    <div class="section-header">
      <p class="section-label">Combo ưu đãi</p>
      <h2 class="section-title">
        Làm nhiều – <span class="gradient-text">tiết kiệm hơn</span>
      </h2>
      <p class="section-sub">
        Phù hợp khách cần phục hồi dài hạn. Càng mua nhiều, càng tiết kiệm nhiều.
      </p>
    </div>

    <div class="combos-grid">
      {#each combos as combo}
        <div class="combo-card" class:popular={combo.popular} id="combo-{combo.id}">
          {#if combo.popular}
            <div class="popular-ribbon">Được chọn nhiều nhất</div>
          {/if}
          <div class="combo-header" style="background: linear-gradient(135deg, {combo.gradFrom}, {combo.gradTo})">
            <div class="combo-emoji">{combo.emoji}</div>
            <div class="combo-tier" style="color: {combo.color}">{combo.tier}</div>
            <div class="combo-sessions">{combo.sessions} buổi</div>
          </div>
          <div class="combo-body">
            <div class="combo-pricing">
              <div class="combo-price">{combo.price}</div>
              <div class="combo-original">{combo.original}</div>
              <div class="combo-tag">Tiết kiệm {combo.saving}</div>
            </div>
            <ul class="combo-perks">
              {#each combo.perks as perk}
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  {perk}
                </li>
              {/each}
            </ul>
            <a href="#contact" class="combo-btn" id="combo-btn-{combo.id}" class:popular-btn={combo.popular}>
              Mua combo này
            </a>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .combos {
    background: var(--bg-main);
    position: relative;
  }
  .combos::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(20,184,166,0.25), transparent);
  }

  .section-header {
    text-align: center;
    max-width: 540px;
    margin: 0 auto 3.5rem;
  }
  .section-sub {
    color: var(--text-muted);
    margin-top: 1rem;
    font-size: 1rem;
    line-height: 1.6;
  }

  .combos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.5rem;
    align-items: start;
  }

  .combo-card {
    position: relative;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  .combo-card:hover {
    transform: translateY(-8px);
    border-color: rgba(20,184,166,0.2);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  }
  .combo-card.popular {
    border-color: rgba(20,184,166,0.4);
    box-shadow: 0 0 40px rgba(20,184,166,0.15);
    transform: scale(1.02);
  }
  .combo-card.popular:hover {
    transform: scale(1.02) translateY(-8px);
  }

  .popular-ribbon {
    position: absolute;
    top: 0.75rem; right: -2rem;
    background: linear-gradient(135deg, var(--teal-500), var(--cyan-500));
    color: #fff;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.3rem 2.5rem;
    transform: rotate(35deg);
    letter-spacing: 0.05em;
    z-index: 2;
    white-space: nowrap;
  }

  .combo-header {
    padding: 2rem 1.5rem 1.5rem;
    text-align: center;
    position: relative;
  }
  .combo-emoji { font-size: 2.5rem; margin-bottom: 0.5rem; display: block; }
  .combo-tier { font-size: 1.4rem; font-weight: 900; letter-spacing: -0.02em; }
  .combo-sessions { color: rgba(255,255,255,0.8); font-size: 0.9rem; margin-top: 0.25rem; font-weight: 600; }

  .combo-body {
    padding: 1.5rem;
  }

  .combo-pricing {
    text-align: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--border-color);
  }
  .combo-price {
    font-size: 1.8rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--teal-400), var(--cyan-400));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -0.03em;
  }
  .combo-original {
    font-size: 0.88rem;
    color: var(--text-muted);
    text-decoration: line-through;
    margin-top: 0.2rem;
  }
  .combo-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--teal-400);
    background: rgba(20,184,166,0.12);
    border: 1px solid rgba(20,184,166,0.25);
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    margin-top: 0.5rem;
  }

  .combo-perks {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    margin-bottom: 1.75rem;
  }
  .combo-perks li {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    font-size: 0.85rem;
    color: var(--text-main);
    line-height: 1.4;
  }
  .combo-perks li svg {
    color: var(--teal-400);
    flex-shrink: 0;
    margin-top: 1px;
  }

  .combo-btn {
    display: block;
    text-align: center;
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-main);
    font-weight: 700;
    font-size: 0.9rem;
    padding: 0.8rem;
    border-radius: 12px;
    text-decoration: none;
    transition: all 0.2s;
  }
  .combo-btn:hover {
    background: rgba(20,184,166,0.15);
    border-color: rgba(20,184,166,0.35);
    color: var(--text-main);
  }
  .combo-btn.popular-btn {
    background: linear-gradient(135deg, var(--teal-500), var(--cyan-500));
    border-color: transparent;
    box-shadow: 0 8px 25px rgba(20,184,166,0.35);
  }
  .combo-btn.popular-btn:hover {
    filter: brightness(1.1);
    box-shadow: 0 12px 35px rgba(20,184,166,0.45);
    color: #fff;
  }

  @media (max-width: 900px) {
    .combos-grid { grid-template-columns: 1fr 1fr; }
    .combo-card.popular { transform: none; }
  }
  @media (max-width: 580px) {
    .combos-grid { grid-template-columns: 1fr; }
  }
</style>
