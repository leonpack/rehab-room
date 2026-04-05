<script>
  import { _ } from 'svelte-i18n';

  $: services = [
    {
      id: 'neck',
      icon: '🧠',
      name: $_('services.items.neck.name'),
      price: '200.000đ',
      duration: $_('services.items.neck.duration'),
      desc: $_('services.items.neck.desc'),
      tags: [$_('services.items.neck.tags.0'), $_('services.items.neck.tags.1'), $_('services.items.neck.tags.2')],
      popular: false,
    },
    {
      id: 'upper',
      icon: '💪',
      name: $_('services.items.upper.name'),
      price: '350.000đ',
      duration: $_('services.items.upper.duration'),
      desc: $_('services.items.upper.desc'),
      tags: [$_('services.items.upper.tags.0'), $_('services.items.upper.tags.1'), $_('services.items.upper.tags.2')],
      popular: true,
    },
    {
      id: 'lower',
      icon: '🦵',
      name: $_('services.items.lower.name'),
      price: '350.000đ',
      duration: $_('services.items.lower.duration'),
      desc: $_('services.items.lower.desc'),
      tags: [$_('services.items.lower.tags.0'), $_('services.items.lower.tags.1'), $_('services.items.lower.tags.2')],
      popular: false,
    },
    {
      id: 'fullbody',
      icon: '✨',
      name: $_('services.items.fullbody.name'),
      price: '450.000đ',
      duration: $_('services.items.fullbody.duration'),
      desc: $_('services.items.fullbody.desc'),
      tags: [$_('services.items.fullbody.tags.0'), $_('services.items.fullbody.tags.1'), $_('services.items.fullbody.tags.2')],
      popular: false,
    },
  ];
</script>

<section class="services section" id="services">
  <div class="container">
    <div class="section-header">
      <p class="section-label">{$_('services.label')}</p>
      <h2 class="section-title">
        {$_('services.title_1')}<br/><span class="gradient-text">{$_('services.title_accent')}</span>
      </h2>
      <p class="section-sub">{$_('services.sub')}</p>
    </div>

    <div class="services-grid">
      {#each services as svc}
        <div class="service-card glass-card" class:popular={svc.popular} id="service-{svc.id}">
          {#if svc.popular}
            <div class="popular-badge">⭐ {$_('services.popular')}</div>
          {/if}
          <div class="service-icon">{svc.icon}</div>
          <h3 class="service-name">{svc.name}</h3>
          <p class="service-desc">{svc.desc}</p>
          <div class="service-tags">
            {#each svc.tags as tag}
              <span class="tag">{tag}</span>
            {/each}
          </div>
          <div class="service-footer">
            <div class="service-meta">
              <span class="service-price">{svc.price}</span>
              <span class="service-duration">⏱ {svc.duration}</span>
            </div>
            <a href="#contact" class="service-btn" id="book-{svc.id}">{$_('services.book')}</a>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .services {
    background: var(--bg-section);
    position: relative;
    overflow: hidden;
  }
  .services::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 80% 50%, rgba(245, 213, 103, 0.05) 0%, transparent 70%),
      radial-gradient(ellipse 40% 40% at 20% 80%, rgba(245, 158, 11, 0.04) 0%, transparent 70%);
    pointer-events: none;
  }

  .section-header {
    text-align: center;
    max-width: 560px;
    margin: 0 auto 3.5rem;
  }
  .section-sub {
    color: var(--text-muted);
    margin-top: 1rem;
    font-size: 1rem;
    line-height: 1.6;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  }

  .service-card {
    position: relative;
    padding: 2rem 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    overflow: hidden;
  }
  .service-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--gold-500), var(--amber-400));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }
  .service-card:hover {
    transform: translateY(-6px);
    border-color: rgba(245, 213, 103, 0.25);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(245, 213, 103, 0.1);
  }
  .service-card:hover::before { transform: scaleX(1); }

  .service-card.popular {
    border-color: rgba(245, 213, 103, 0.35);
    background: linear-gradient(145deg, rgba(245, 213, 103, 0.08), rgba(245, 158, 11, 0.04));
  }

  .popular-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--gold-600);
    background: rgba(245, 213, 103, 0.15);
    border: 1px solid rgba(245, 213, 103, 0.3);
    padding: 0.3rem 0.8rem;
    border-radius: 999px;
    width: fit-content;
  }

  .service-icon { font-size: 2rem; }

  .svc-title { font-size: 1.15rem; font-weight: 700; color: var(--text-main); margin-bottom: 0.5rem; }

  .service-desc {
    font-size: 0.88rem;
    color: var(--text-muted);
    line-height: 1.6;
    flex: 1;
  }

  .service-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .tag {
    font-size: 0.72rem;
    font-weight: 600;
    color: var(--gold-700);
    background: rgba(245, 213, 103, 0.1);
    border: 1px solid rgba(245, 213, 103, 0.2);
    padding: 0.2rem 0.6rem;
    border-radius: 6px;
  }

  .service-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 0.5rem;
    padding-top: 1.25rem;
    border-top: 1px solid var(--border-color);
  }
  .service-meta { display: flex; flex-direction: column; gap: 0.2rem; }
  .service-price {
    font-size: 1.35rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--gold-600), var(--amber-600));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    letter-spacing: -0.02em;
  }
  .service-duration { font-size: 0.78rem; color: var(--text-muted); }

  .service-btn {
    display: inline-flex;
    align-items: center;
    background: var(--grad-main);
    color: var(--dark-950);
    font-weight: 700;
    font-size: 0.85rem;
    padding: 0.6rem 1.25rem;
    border-radius: 999px;
    text-decoration: none;
    transition: all 0.2s;
    box-shadow: 0 4px 15px rgba(245, 213, 103, 0.3);
  }
  .service-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 20px rgba(245, 213, 103, 0.45);
  }

  @media (max-width: 640px) {
    .services-grid { grid-template-columns: 1fr; }
  }
</style>
