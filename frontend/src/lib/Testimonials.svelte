<script>
  import { onMount } from 'svelte';
  import { _ } from 'svelte-i18n';
  import FeedbackForm from './FeedbackForm.svelte';
  let testimonials = [
    {
      id: 1,
      name: 'Minh Tuấn',
      role: 'Lập trình viên – ngồi máy tính 10h/ngày',
      avatar: 'MT',
      color: '#f5d567',
      rating: 5,
      text: 'Mình bị đau vai gáy kinh niên 2 năm, đi nhiều chỗ không hết. Sau buổi đầu ở đây mình cảm nhận được sự khác biệt ngay. Anh làm đúng vào điểm cứng, không massage qua loa như những chỗ khác.',
    },
    {
      id: 2,
      name: 'Phương Linh',
      role: 'Dân gym – tập 6 buổi/tuần',
      avatar: 'PL',
      color: '#fbbf24',
      rating: 5,
      text: 'Sau mỗi buổi tập nặng mình hay bị căng cơ lưng dưới rất khó chịu. Giãn cơ ở Rehab Room xong là thoải mái hẳn, ngủ ngon hơn, hôm sau tập tiếp không lo cứng cơ.',
    },
    {
      id: 3,
      name: 'Hoàng Nam',
      role: 'Giáo viên – đứng nhiều giờ mỗi ngày',
      avatar: 'HN',
      color: '#8b5cf6',
      rating: 5,
      text: 'Ban đầu mình nghi ngờ vì chỗ nhỏ, không hoành tráng như spa. Nhưng kỹ năng thì không phải bàn. Chuyên viên biết chính xác cần làm gì, giải thích rõ ràng, không ép thêm dịch vụ.',
    },
    {
      id: 4,
      name: 'Thu Hà',
      role: 'Kế toán – hay bị đau đầu do cổ',
      avatar: 'TH',
      color: '#f59e0b',
      rating: 5,
      text: 'Mình hay bị đau đầu tension do cổ bị cứng. Sau 3 buổi giãn cơ cổ, tần suất đau đầu giảm hẳn. Giờ mình đặt định kỳ 2 tuần 1 lần để duy trì.',
    },
    {
      id: 5,
      name: 'Đức Khải',
      role: 'Vận động viên chạy bộ',
      avatar: 'ĐK',
      color: '#10b981',
      rating: 5,
      text: 'Rehab Room là nơi mình tin tưởng để recover sau mỗi giải chạy. Kỹ thuật giãn cơ đùi và hông rất đúng, không bị đau như mas-xa thông thường mà hiệu quả gấp đôi.',
    },
  ];

  let activeIndex = 0;
  $: if (activeIndex >= testimonials.length) activeIndex = 0;

  const prev = () => { activeIndex = (activeIndex - 1 + testimonials.length) % testimonials.length; };
  const next = () => { activeIndex = (activeIndex + 1) % testimonials.length; };

  async function fetchFeedbacks() {
    try {
      const res = await fetch('http://localhost:3000/api/feedbacks');
      if (res.ok) {
        const fetched = await res.json();
        const mapped = fetched.filter(f => f.comment).map(f => ({
          id: 'api-' + f.id,
          name: f.name,
          role: $_('booking.service'), // Or 'Customer', let's use a generic string
          avatar: f.name.substring(0, 2).toUpperCase(),
          color: '#10b981', // green default
          rating: f.rating || 5,
          text: f.comment
        }));

        // Merge but don't duplicate existing testinomials (basic implementation appends new ones)
        // Here we just override the static list with static + external to be simple
        // Alternatively we can keep them in a unique list
        const combined = [...testimonials.filter(t => typeof t.id === 'number'), ...mapped];
        testimonials = combined;
      }
    } catch(e) {
      // ignore
    }
  }

  onMount(() => {
    fetchFeedbacks();
  });
</script>

<section class="testimonials section" id="testimonials">
  <div class="container">
    <div class="section-header">
      <p class="section-label">{$_('testimonials.label')}</p>
      <h2 class="section-title">
        {$_('testimonials.title_1')} <span class="gradient-text">{$_('testimonials.title_accent')}</span> {$_('testimonials.title_2')}
      </h2>
      <p class="section-sub">{$_('testimonials.sub')}</p>
    </div>

    <!-- Featured testimonial -->
    <div class="featured-testimonial glass-card">
      <div class="quote-icon">"</div>
      <p class="featured-text">{testimonials[activeIndex].text}</p>
      <div class="featured-author">
        <div class="avatar" style="background: {testimonials[activeIndex].color}20; color: {testimonials[activeIndex].color}">
          {testimonials[activeIndex].avatar}
        </div>
        <div>
          <div class="author-name">{testimonials[activeIndex].name}</div>
          <div class="author-role">{testimonials[activeIndex].role}</div>
        </div>
        <div class="stars">
          {#each Array(testimonials[activeIndex].rating) as _}
            <span>⭐</span>
          {/each}
        </div>
      </div>
      <div class="nav-controls">
        <button on:click={prev} id="testimonial-prev" class="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <div class="dots">
          {#each testimonials as _, i}
            <button
              class="dot"
              class:active={i === activeIndex}
              on:click={() => activeIndex = i}
              id="dot-{i}"
            ></button>
          {/each}
        </div>
        <button on:click={next} id="testimonial-next" class="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mini cards -->
    <div class="mini-cards">
      {#each testimonials as t, i}
        <button
          class="mini-card glass-card"
          class:active={i === activeIndex}
          on:click={() => activeIndex = i}
          id="mini-card-{t.id}"
        >
          <div class="mini-avatar" style="background: {t.color}20; color: {t.color}">{t.avatar}</div>
          <div class="mini-info">
            <div class="mini-name">{t.name}</div>
            <div class="mini-role">{t.role}</div>
          </div>
        </button>
      {/each}
    </div>
    
    <div class="feedback-wrapper">
      <FeedbackForm on:submitSuccess={fetchFeedbacks} />
    </div>
  </div>
</section>

<style>
  .testimonials {
    background: var(--bg-section);
    position: relative;
    overflow-x: clip; /* Modern alternative to hidden that's safer for scroll-linked effects */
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

  .feedback-wrapper {
    margin-top: 4rem;
    display: flex;
    justify-content: center;
  }

  .featured-testimonial {
    position: relative;
    padding: 3rem;
    max-width: 780px;
    margin: 0 auto 2.5rem;
    overflow: hidden;
  }

  .quote-icon {
    font-size: 8rem;
    font-family: Georgia, serif;
    line-height: 0.5;
    color: rgba(245, 213, 103, 0.15);
    position: absolute;
    top: 1.5rem;
    left: 1.5rem;
    pointer-events: none;
    font-weight: 900;
  }

  .featured-text {
    font-size: 1.15rem;
    line-height: 1.75;
    color: var(--text-main);
    margin-bottom: 2rem;
    position: relative;
    z-index: 1;
    font-style: italic;
  }

  .featured-author {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .avatar {
    width: 52px; height: 52px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.9rem;
    flex-shrink: 0;
    border: 2px solid currentColor;
  }

  .author-name { font-weight: 700; color: var(--text-main); font-size: 1rem; }
  .author-role { font-size: 0.82rem; color: var(--text-muted); }

  .stars { margin-left: auto; font-size: 0.9rem; }

  .nav-controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border-color);
  }

  .nav-btn {
    width: 40px; height: 40px;
    border-radius: 50%;
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-main);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }
  .nav-btn:hover {
    background: rgba(245, 213, 103, 0.15);
    border-color: rgba(245, 213, 103, 0.35);
    color: var(--gold-600);
  }

  .dots { display: flex; gap: 0.5rem; align-items: center; }
  .dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--text-muted);
    opacity: 0.3;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
    padding: 0;
  }
  .dot.active {
    width: 24px;
    border-radius: 4px;
    background: var(--grad-main);
    opacity: 1;
  }

  /* Mini cards */
  .mini-cards {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    padding-bottom: 0.5rem;
    scrollbar-width: none;
    max-width: 100%; /* Ensure it stays within parent bounds */
  }
  .mini-cards::-webkit-scrollbar { display: none; }

  .mini-card {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.85rem 1.25rem;
    border: none;
    cursor: pointer;
    text-align: left;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    transition: all 0.25s;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .mini-card:hover, .mini-card.active {
    background: rgba(245, 213, 103, 0.08);
    border-color: rgba(245, 213, 103, 0.25);
  }

  .mini-avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.75rem;
    border: 1.5px solid currentColor;
    flex-shrink: 0;
  }
  .mini-name { font-size: 0.85rem; font-weight: 700; color: var(--text-main); }
  .mini-role { font-size: 0.72rem; color: var(--text-muted); max-width: 140px; white-space: normal; }

  @media (max-width: 640px) {
    .featured-testimonial { padding: 2rem 1.5rem; }
    .quote-icon { font-size: 5rem; }
    .featured-text { font-size: 1rem; }
    .stars { display: none; }
  }
</style>
