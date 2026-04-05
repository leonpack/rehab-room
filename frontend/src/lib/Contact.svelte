<script>
  import { _ } from 'svelte-i18n';
  import BookingForm from './BookingForm.svelte';
  
  const PHONE_KHANG = '0888 843 163';
  const PHONE_QUYNH = '0835 270 713';
  const PHONE_LINK_KHANG = 'tel:+84888843163';
  const PHONE_LINK_QUYNH = 'tel:+84835270713';
  const ZALO_LINK = 'https://zalo.me/0888843163';
  const ADDRESS = 'C58 đường số 4 phường Cao Lãnh, tỉnh Đồng Tháp';
  const MAPS_LINK = 'https://maps.google.com/?q=Rehab+Room+Cao+Lanh';
  
  const HOURS_VI = 'T2–T6: 17:00 – 20:00 | T7: 14:00 – 20:00 | CN & Lễ: Nghỉ';
  const HOURS_EN = 'Mon–Fri: 17:00 – 20:00 | Sat: 14:00 – 20:00 | Sun & Holidays: Closed';
  $: HOURS = $_('lang.vi') === 'Tiếng Việt' ? HOURS_VI : HOURS_EN;

  $: contactItems = [
    {
      icon: '📞',
      label: $_('contact.items.khang'),
      value: PHONE_KHANG,
      href: PHONE_LINK_KHANG,
      id: 'contact-phone-khang',
      cta: $_('contact.btns.call'),
    },
    {
      icon: '📞',
      label: $_('contact.items.quynh'),
      value: PHONE_QUYNH,
      href: PHONE_LINK_QUYNH,
      id: 'contact-phone-quynh',
      cta: $_('contact.btns.call'),
    },
    {
      icon: '💬',
      label: $_('contact.items.zalo'),
      value: $_('contact.items.zalo_desc'),
      href: ZALO_LINK,
      id: 'contact-zalo',
      cta: $_('contact.btns.zalo'),
    },
    {
      icon: '📍',
      label: $_('contact.items.address'),
      value: ADDRESS,
      href: MAPS_LINK,
      id: 'contact-address',
      cta: $_('contact.btns.map'),
    },
    {
      icon: '🕐',
      label: $_('contact.items.hours'),
      value: HOURS,
      href: '#',
      id: 'contact-hours',
      cta: $_('contact.btns.details'),
    },
  ];
</script>

<section class="contact section" id="contact">
  <div class="container">
    <div class="section-header">
      <p class="section-label">{$_('contact.label')}</p>
      <h2 class="section-title">
        {$_('contact.title_1')}<br/><span class="gradient-text">{$_('contact.title_accent')}</span>
      </h2>
      <p class="section-sub">{$_('contact.sub')}</p>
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
          <span>{$_('contact.map_title')}</span>
        </div>
        <a href={MAPS_LINK} target="_blank" rel="noopener" class="map-open-btn" id="open-maps-btn">
          {$_('contact.map_btn')}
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
    overflow-x: clip;
  }
  .contact::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(245, 213, 103, 0.25), transparent);
  }

  .section-header {
    text-align: center;
    max-width: 600px;
    margin: 0 auto 3.5rem;
    padding: 0 1rem;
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
    border-color: rgba(245, 213, 103, 0.25);
    transform: translateX(4px);
    background: rgba(245, 213, 103, 0.04);
  }

  .contact-icon {
    font-size: 1.75rem;
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    background: rgba(245, 213, 103, 0.1);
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
    color: var(--gold-600);
    font-weight: 700;
    margin-bottom: 0.2rem;
  }
  .detail-value {
    font-size: 0.9rem;
    color: var(--text-main);
    line-height: 1.4;
    font-weight: 500;
    word-break: break-all; /* Ensure long addresses don't push the card width */
    overflow-wrap: anywhere;
  }

  .detail-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--teal-400);
    text-decoration: none;
    flex-shrink: 0;
    padding: 0.4rem 0.8rem;
    background: rgba(245, 213, 103, 0.1);
    border-radius: 8px;
    border: 1px solid rgba(245, 213, 103, 0.2);
    transition: all 0.2s;
    white-space: nowrap;
  }
  .detail-cta:hover {
    background: rgba(245, 213, 103, 0.2);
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
    color: var(--gold-600);
    text-decoration: none;
    padding: 0.35rem 0.75rem;
    background: rgba(245, 213, 103, 0.1);
    border-radius: 8px;
    border: 1px solid rgba(245, 213, 103, 0.2);
    transition: all 0.2s;
  }
  .map-open-btn:hover { background: rgba(245, 213, 103, 0.2); color: var(--text-main); }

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
    .contact-layout { grid-template-columns: 1fr; gap: 3rem; }
    .map-wrapper { min-height: 350px; }
  }

  @media (max-width: 600px) {
    .contact-card {
      align-items: center;
      padding: 1.5rem;
      gap: 1.25rem;
      text-align: center;
      flex-direction: column;
    }
    .detail-cta {
      width: 100%;
      margin-top: 0.5rem;
      padding: 0.75rem;
    }
    .contact-icon {
      width: 56px;
      height: 56px;
      font-size: 1.8rem;
    }
    .detail-value {
      font-size: 1rem;
    }
  }
</style>
