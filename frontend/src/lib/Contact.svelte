<script>
  import BookingForm from './BookingForm.svelte';
  const PHONE = '0901 234 567';
  const PHONE_LINK = 'tel:+84901234567';
  const ZALO_LINK = 'https://zalo.me/0901234567';
  const ADDRESS = '123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh';
  const MAPS_LINK = 'https://maps.google.com/?q=Rehab+Room+HCM';
  const HOURS = 'Thứ 2 – Thứ 7: 8:00 – 20:00 | Chủ nhật: 9:00 – 17:00';

  const contactItems = [
    {
      icon: '📞',
      label: 'Hotline',
      value: PHONE,
      href: PHONE_LINK,
      id: 'contact-phone',
      cta: 'Gọi ngay',
    },
    {
      icon: '💬',
      label: 'Zalo',
      value: 'Nhắn Zalo để đặt lịch nhanh nhất',
      href: ZALO_LINK,
      id: 'contact-zalo',
      cta: 'Mở Zalo',
    },
    {
      icon: '📍',
      label: 'Địa chỉ',
      value: ADDRESS,
      href: MAPS_LINK,
      id: 'contact-address',
      cta: 'Xem bản đồ',
    },
    {
      icon: '🕐',
      label: 'Giờ làm việc',
      value: HOURS,
      href: null,
      id: 'contact-hours',
      cta: null,
    },
  ];
</script>

<section class="contact section" id="contact">
  <div class="container">
    <div class="section-header">
      <p class="section-label">Liên hệ</p>
      <h2 class="section-title">
        Đặt lịch dễ dàng,<br/><span class="gradient-text">không cần phức tạp</span>
      </h2>
      <p class="section-sub">Nhắn Zalo hoặc gọi điện. Mình xác nhận lịch trong vài phút.</p>
    </div>

    <div class="contact-layout">
      <!-- Contact Info -->
      <div class="contact-info">
        {#each contactItems as item}
          <div class="contact-card glass-card" id={item.id}>
            <div class="contact-icon">{item.icon}</div>
            <div class="contact-detail">
              <div class="detail-label">{item.label}</div>
              <div class="detail-value">{item.value}</div>
            </div>
            {#if item.href}
              <a href={item.href} target="_blank" rel="noopener" class="detail-cta" id="{item.id}-btn">
                {item.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            {/if}
          </div>
        {/each}
      </div>

      <!-- Booking Form -->
      <div class="booking-wrapper">
        <BookingForm />
      </div>
    </div>

    <!-- Map embed -->
    <div class="map-wrapper glass-card">
      <div class="map-header">
        <div class="map-title">
          <span class="map-pin">📍</span>
          <span>Tìm đường tới Rehab Room</span>
        </div>
        <a href={MAPS_LINK} target="_blank" rel="noopener" class="map-open-btn" id="open-maps-btn">
          Mở Google Maps ↗
        </a>
      </div>
      <div class="map-placeholder">
        <iframe
          title="Vị trí Rehab Room trên Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.0329488505727!2d106.69965437480785!3d10.731717889394782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f9a93265dbd%3A0x6f50d28c8ef24cca!2zUXXhuq1uIDcsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1712000000000!5m2!1svi!2s"
          width="100%"
          height="100%"
          style="border:0"
          allowfullscreen
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </div>
</section>

<style>
  .contact {
    background: var(--bg-section);
    position: relative;
  }
  .contact::before {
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

  .contact-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    align-items: stretch;
    margin-bottom: 3rem;
  }

  /* Contact cards */
  .contact-info {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .contact-card {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.25rem 1.5rem;
    transition: all 0.25s ease;
  }
  .contact-card:hover {
    border-color: rgba(20,184,166,0.25);
    transform: translateX(4px);
    background: rgba(20,184,166,0.04);
  }

  .contact-icon {
    font-size: 1.75rem;
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    background: rgba(20,184,166,0.1);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .contact-detail { flex: 1; min-width: 0; }
  .detail-label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--teal-400);
    font-weight: 700;
    margin-bottom: 0.2rem;
  }
  .detail-value {
    font-size: 0.9rem;
    color: var(--text-main);
    line-height: 1.4;
    font-weight: 500;
  }

  .detail-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--teal-400);
    text-decoration: none;
    flex-shrink: 0;
    padding: 0.4rem 0.8rem;
    background: rgba(20,184,166,0.1);
    border-radius: 8px;
    border: 1px solid rgba(20,184,166,0.2);
    transition: all 0.2s;
    white-space: nowrap;
  }
  .detail-cta:hover {
    background: rgba(20,184,166,0.2);
    color: var(--text-main);
  }

  /* Map */
  .map-wrapper {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 400px;
  }

  .map-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-color);
    flex-shrink: 0;
  }

  .map-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-main);
  }
  .map-pin { font-size: 1.1rem; }

  .map-open-btn {
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--teal-400);
    text-decoration: none;
    padding: 0.35rem 0.75rem;
    background: rgba(20,184,166,0.1);
    border-radius: 8px;
    border: 1px solid rgba(20,184,166,0.2);
    transition: all 0.2s;
  }
  .map-open-btn:hover { background: rgba(20,184,166,0.2); color: var(--text-main); }

  .map-placeholder {
    position: relative;
    flex: 1;
    overflow: hidden;
    border-radius: 0 0 16px 16px;
    min-height: 400px;
  }
  .map-placeholder iframe {
    position: absolute;
    top: 0; left: 0;
    width: 100%;
    height: 100%;
    filter: var(--map-filter, none);
    display: block;
    border-radius: 0 0 16px 16px;
  }

  @media (max-width: 900px) {
    .contact-layout { grid-template-columns: 1fr; }
    .map-wrapper { min-height: 300px; }
  }
</style>
