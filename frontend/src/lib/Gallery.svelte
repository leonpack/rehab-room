<script>
  import { _ } from 'svelte-i18n';
  const images = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80&auto=format&fit=crop',
      alt: 'Chuyên viên đang thực hiện giãn cơ vai gáy',
      label: 'Giãn cơ vai gáy',
      span: 'wide',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80&auto=format&fit=crop',
      alt: 'Không gian phòng phục hồi chức năng',
      label: 'Không gian phòng',
      span: '',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80&auto=format&fit=crop',
      alt: 'Kỹ thuật giãn cơ lưng chuyên nghiệp',
      label: 'Giãn cơ lưng',
      span: '',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80&auto=format&fit=crop',
      alt: 'Phục hồi cơ sau tập thể thao',
      label: 'Phục hồi cơ sau tập',
      span: '',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1502139214982-d0ad755818d8?w=600&q=80&auto=format&fit=crop',
      alt: 'Liệu pháp giảm đau cổ chuyên sâu',
      label: 'Giảm đau cổ',
      span: '',
    },
  ];

  let lightbox = null;
  function openLightbox(img) { lightbox = img; }
  function closeLightbox() { lightbox = null; }
</script>

<section class="gallery section" id="gallery">
  <div class="container">
    <div class="section-header">
      <p class="section-label">{$_('gallery.label')}</p>
      <h2 class="section-title">
        {$_('gallery.title_1')}<br/><span class="gradient-text">{$_('gallery.title_accent')}</span>
      </h2>
      <p class="section-sub">{$_('gallery.sub')}</p>
    </div>

    <div class="gallery-grid">
      {#each images as img}
        <div
          class="gallery-item"
          class:wide={img.span === 'wide'}
          on:click={() => openLightbox(img)}
          on:keydown={(e) => e.key === 'Enter' && openLightbox(img)}
          role="button"
          tabindex="0"
          id="gallery-img-{img.id}"
        >
          <img src={img.src} alt={img.alt} loading="lazy" />
          <div class="gallery-overlay">
            <div class="gallery-label">{img.label}</div>
            <div class="gallery-zoom">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- Lightbox -->
{#if lightbox}
  <div
    class="lightbox"
    on:click={closeLightbox}
    on:keydown={(e) => e.key === 'Escape' && closeLightbox()}
    role="dialog"
    tabindex="0"
    id="lightbox-modal"
  >
    <button class="lightbox-close" on:click={closeLightbox} id="lightbox-close">✕</button>
    <img src={lightbox.src} alt={lightbox.alt} class="lightbox-img" on:click|stopPropagation />
    <div class="lightbox-label">{lightbox.label}</div>
  </div>
{/if}

<style>
  .gallery {
    padding: 6rem 0;
    background: var(--bg-main);
    position: relative;
  }
  .gallery-item::after {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--border-color);
    opacity: 0;
    transition: opacity 0.3s;
    pointer-events: none;
  }

  .section-header {
    text-align: center;
    max-width: 540px;
    margin: 0 auto 3rem;
  }
  .section-sub {
    color: var(--text-muted);
    margin-top: 1rem;
    font-size: 1rem;
    line-height: 1.6;
  }
  .btn-load {
    margin-top: 3rem;
    color: var(--text-main);
    font-weight: 600;
  }

  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: 280px 280px;
    gap: 1rem;
  }

  .gallery-item {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    background: var(--card-bg);
  }
  .gallery-item.wide {
    grid-column: span 2;
  }

  .gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
    display: block;
  }
  .gallery-item:hover img { transform: scale(1.07); }

  .gallery-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(3,7,18,0.85) 0%, transparent 50%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-start;
    padding: 1.25rem;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  .gallery-item:hover .gallery-overlay { opacity: 1; }

  .gallery-label {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--dark-950);
    background: rgba(245, 213, 103, 0.9);
    padding: 0.3rem 0.8rem;
    border-radius: 6px;
  }

  .gallery-zoom {
    position: absolute;
    top: 1rem;
    right: 1rem;
    width: 40px; height: 40px;
    background: rgba(255,255,255,0.15);
    backdrop-filter: blur(10px);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
  }

  .lightbox-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 60px; height: 60px;
    border-radius: 50%;
    background: var(--card-bg);
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-main);
    z-index: 102;
    transition: all 0.3s;
  }

  /* Lightbox */
  .lightbox {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background: rgba(0,0,0,0.9);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    backdrop-filter: blur(10px);
    animation: scaleIn 0.2s ease;
  }

  .lightbox-close {
    position: absolute;
    top: 2rem;
    right: 2rem;
    width: 50px; height: 50px;
    border-radius: 50%;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    cursor: pointer;
    color: var(--text-main);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 102;
    transition: all 0.3s;
  }
  .lightbox-close:hover { background: var(--border-color); }

  .lightbox-img {
    max-width: 90vw;
    max-height: 80vh;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 20px 80px rgba(0,0,0,0.8);
  }

  .lightbox-label {
    margin-top: 1rem;
    font-size: 0.9rem;
    color: var(--gold-400);
    font-weight: 600;
  }

  @media (max-width: 768px) {
    .gallery-grid {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto;
    }
    .gallery-item.wide { grid-column: span 2; height: 240px; }
    .gallery-item { height: 180px; }
    .gallery-item img { height: 100%; }
  }
  @media (max-width: 480px) {
    .gallery-grid { grid-template-columns: 1fr; }
    .gallery-item.wide { grid-column: span 1; }
  }
</style>
