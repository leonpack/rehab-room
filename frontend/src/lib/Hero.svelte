<script>
  import { _ } from "svelte-i18n";

  /** @type {any} */
  $: stats = Array.isArray($_("hero.stats"))
    ? $_("hero.stats")
    : [
        { value: "500+", label: "Khách hàng hài lòng" },
        { value: "3+", label: "Năm kinh nghiệm" },
        { value: "98%", label: "Phản hồi tích cực" },
      ];
</script>

<section class="hero" id="hero">
  <!-- Background layers -->
  <div class="hero-bg">
    <div class="bg-image"></div>
    <div class="bg-overlay"></div>
    <div class="bg-glow"></div>
    <div class="bg-grid"></div>
  </div>

  <!-- Floating orbs -->
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="orb orb-3"></div>

  <div class="hero-content container">
    <div class="hero-text">
      <div class="badge">
        <span class="badge-dot"></span>
        <span>{$_("hero.badge")}</span>
      </div>

      <h1 class="hero-title">
        <span class="line-1">{$_("hero.title_1")}</span>
        <span class="line-2 gradient-text">{$_("hero.title_2")}</span>
      </h1>

      <p class="hero-tagline">
        {$_("hero.tagline")}<br />
        <strong>{$_("hero.tagline_bold")}</strong>
      </p>

      <p class="hero-sub">
        {$_("hero.sub")}
      </p>

      <div class="hero-cta">
        <a href="#services" class="btn-primary" id="hero-book-btn">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {$_("hero.book_now")}
        </a>
        <a
          href="https://zalo.me/0888843163"
          target="_blank"
          rel="noopener"
          class="btn-secondary"
          id="hero-zalo-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.07L2 22l5.18-1.35A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1 14.5H9.5v-1.5H13v1.5zm1.5-3H8.5V12H14.5v1.5zm0-3H8.5V9H14.5v1.5z"
            />
          </svg>
          {$_("hero.zalo")}
        </a>
      </div>
    </div>

    <div class="hero-visual">
      <div class="hero-image-wrap">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&auto=format&fit=crop"
          alt="Chuyên viên phục hồi chức năng Rehab Room"
          class="hero-img"
          loading="eager"
        />
        <div class="img-glow"></div>
      </div>

      <!-- Floating stat cards -->
      <div class="stat-card card-1 glass-card">
        <span class="stat-icon">✅</span>
        <div>
          <div class="stat-value">{$_("hero.stat_1_val")}</div>
          <div class="stat-desc">{$_("hero.stat_1_desc")}</div>
        </div>
      </div>
      <div class="stat-card card-2 glass-card">
        <span class="stat-icon">🤲</span>
        <div>
          <div class="stat-value">{$_("hero.stat_2_val")}</div>
          <div class="stat-desc">{$_("hero.stat_2_desc")}</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Stats bar -->
  <div class="stats-bar container">
    {#each stats as stat, i}
      <div class="stat-item">
        <span class="stat-number gradient-text">{stat.value}</span>
        <span class="stat-label">{stat.label}</span>
      </div>
      {#if i < stats.length - 1}
        <div class="stat-divider"></div>
      {/if}
    {/each}
  </div>

  <!-- Scroll hint -->
  <div class="scroll-hint">
    <div class="scroll-line"></div>
    <span>{$_("hero.scroll")}</span>
  </div>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
    padding-top: 80px;
  }

  /* Background */
  .hero-bg {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .bg-image {
    position: absolute;
    inset: 0;
    background-image: url("https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1400&q=60&auto=format&fit=crop");
    background-size: cover;
    background-position: center;
    opacity: 0.08;
  }

  .bg-overlay {
    position: absolute;
    inset: 0;
    background: var(--bg-section);
  }

  .bg-glow {
    position: absolute;
    top: 20%;
    right: 10%;
    width: 600px;
    height: 600px;
    background: radial-gradient(
      ellipse,
      rgba(245, 213, 103, 0.12) 0%,
      transparent 70%
    );
    border-radius: 50%;
  }

  .bg-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        rgba(245, 213, 103, 0.04) 1px,
        transparent 1px
      ),
      linear-gradient(90deg, rgba(245, 213, 103, 0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse at center, black 20%, transparent 80%);
  }

  /* Orbs */
  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    animation: float 8s ease-in-out infinite;
    pointer-events: none;
  }
  .orb-1 {
    width: 400px;
    height: 400px;
    background: rgba(245, 213, 103, 0.08);
    top: 10%;
    left: -5%;
    animation-delay: 0s;
  }
  .orb-2 {
    width: 300px;
    height: 300px;
    background: rgba(34, 211, 238, 0.06);
    top: 50%;
    right: 5%;
    animation-delay: 3s;
  }
  .orb-3 {
    width: 250px;
    height: 250px;
    background: rgba(245, 213, 103, 0.05);
    bottom: 10%;
    left: 30%;
    animation-delay: 6s;
  }

  /* Content */
  .hero-content {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  /* Badge */
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(245, 213, 103, 0.12);
    border: 1px solid rgba(245, 213, 103, 0.3);
    padding: 0.4rem 1rem;
    border-radius: 999px;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--teal-300);
    margin-bottom: 1.5rem;
    backdrop-filter: blur(10px);
  }
  .badge-dot {
    width: 8px;
    height: 8px;
    background: var(--gold-400);
    border-radius: 50%;
    animation: pulse-glow 2s ease-in-out infinite;
  }

  /* Title */
  .hero-title {
    font-size: clamp(4rem, 9vw, 7rem);
    font-weight: 900;
    line-height: 0.95;
    letter-spacing: -0.04em;
    margin-bottom: 1.5rem;
  }
  .line-1 {
    display: block;
    color: var(--text-main);
  }
  .line-2 {
    display: block;
  }

  .hero-tagline {
    font-size: clamp(1.1rem, 2.5vw, 1.35rem);
    color: var(--text-main);
    opacity: 0.85;
    margin-bottom: 0.75rem;
    line-height: 1.6;
    font-weight: 400;
  }
  .hero-tagline strong {
    color: var(--text-main);
    font-weight: 700;
    opacity: 1;
  }

  .hero-sub {
    font-size: 0.95rem;
    color: var(--teal-300);
    margin-bottom: 2.25rem;
    font-weight: 500;
  }

  .hero-cta {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  /* Visual side */
  .hero-visual {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .hero-image-wrap {
    position: relative;
    width: 100%;
    max-width: 460px;
    border-radius: 24px;
    overflow: hidden;
    box-shadow:
      0 20px 80px rgba(0, 0, 0, 0.6),
      0 0 0 1px rgba(20, 184, 166, 0.15);
  }

  .hero-img {
    width: 100%;
    height: 500px;
    object-fit: cover;
    display: block;
    transition: transform 0.6s ease;
  }
  .hero-image-wrap:hover .hero-img {
    transform: scale(1.03);
  }

  .img-glow {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to top, rgba(245, 213, 103, 0.15), transparent);
    pointer-events: none;
  }

  /* Floating stat cards */
  .stat-card {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.8rem 1.2rem;
    animation: float 6s ease-in-out infinite;
  }
  .card-1 {
    bottom: 15%;
    left: -10%;
    animation-delay: 1s;
  }
  .card-2 {
    top: 12%;
    right: -8%;
    animation-delay: 3.5s;
  }

  .stat-icon {
    font-size: 1.4rem;
  }
  .stat-value {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--text-main);
  }
  .stat-desc {
    font-size: 0.75rem;
    color: var(--gold-300);
  }

  /* Stats Bar */
  .stats-bar {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    margin-top: 2rem;
    margin-bottom: 3rem;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 20px;
    padding: 1.5rem 2rem;
    backdrop-filter: blur(10px);
  }
  .stat-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
  }
  .stat-number {
    font-size: 2rem;
    font-weight: 900;
    letter-spacing: -0.03em;
  }
  .stat-label {
    font-size: 0.82rem;
    color: var(--text-muted);
    font-weight: 500;
  }
  .stat-divider {
    width: 1px;
    height: 40px;
    background: rgba(255, 255, 255, 0.08);
    margin: 0 1rem;
  }

  /* Scroll hint */
  .scroll-hint {
    position: absolute;
    bottom: 1.5rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-muted);
    font-size: 0.75rem;
    z-index: 2;
  }
  .scroll-line {
    width: 1px;
    height: 40px;
    background: linear-gradient(to bottom, transparent, var(--teal-400));
    animation: pulse-glow 2s ease-in-out infinite;
  }

  @media (max-width: 900px) {
    .hero-content {
      grid-template-columns: 1fr;
      gap: 2rem;
      text-align: center;
    }
    .hero-visual {
      display: none;
    }
    .hero-cta {
      justify-content: center;
    }
    .badge {
      margin: 0 auto 1.5rem;
    }
    .stats-bar {
      flex-direction: column;
      gap: 1.5rem;
      padding: 2rem 1.5rem;
      margin-top: 1rem;
      margin-bottom: 2rem;
      border-radius: 24px;
      backdrop-filter: blur(20px);
    }
    .stat-item {
      width: 100%;
      position: relative;
    }
    .stat-number {
      font-size: 2.2rem;
      margin-bottom: 0.1rem;
    }
    .stat-label {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .stat-divider {
      display: block;
      width: 40px;
      height: 1px;
      background: rgba(245, 213, 103, 0.15);
      margin: 0 auto;
    }
  }
</style>
