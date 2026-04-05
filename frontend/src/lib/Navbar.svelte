<script>
  import { onMount } from 'svelte';
  import { _, locale } from 'svelte-i18n';

  let scrolled = false;
  let menuOpen = false;
  let currentTheme = 'dark';

  const navLinks = [
    { key: 'navbar.about', href: '#about' },
    { key: 'navbar.services', href: '#services' },
    { key: 'navbar.combos', href: '#combos' },
    { key: 'navbar.testimonials', href: '#testimonials' },
    { key: 'navbar.contact', href: '#contact' },
  ];

  onMount(() => {
    currentTheme = localStorage.getItem('theme-style') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const handler = () => { scrolled = window.scrollY > 40; };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  });

  function toggleMenu() { menuOpen = !menuOpen; }
  function closeMenu() { menuOpen = false; }

  function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme-style', currentTheme);
    document.documentElement.setAttribute('data-theme', currentTheme);
  }

  function cycleLanguage() {
    const nextLang = $locale === 'en' ? 'vi' : 'en';
    locale.set(nextLang);
    localStorage.setItem('theme-lang', nextLang);
  }
</script>

<nav class="navbar" class:scrolled>
  <div class="nav-inner container">
    <a href="#hero" class="logo" on:click={closeMenu}>
      <span class="logo-icon">⚡</span>
      <span class="logo-text">Rehab <span class="logo-accent">Room</span></span>
    </a>

    <div class="nav-links" class:open={menuOpen}>
      {#each navLinks as link}
        <a href={link.href} class="nav-link" on:click={closeMenu}>{$_(link.key)}</a>
      {/each}
      
      <button class="icon-btn" on:click={cycleLanguage} title={$_('lang.switch')}>
        {$locale === 'en' ? 'EN' : 'VI'}
      </button>

      <button class="icon-btn" on:click={toggleTheme} title={$_('theme.toggle')}>
        {currentTheme === 'light' ? '🌙' : '☀️'}
      </button>

      <a href="#contact" class="btn-primary nav-cta" on:click={closeMenu}>
        {$_('navbar.book_now')}
      </a>
    </div>

    <button class="hamburger" on:click={toggleMenu} aria-label="menu" id="hamburger-btn">
      <span class:open={menuOpen}></span>
      <span class:open={menuOpen}></span>
      <span class:open={menuOpen}></span>
    </button>
  </div>
</nav>

{#if menuOpen}
  <div class="overlay" on:click={closeMenu} role="button" tabindex="0" on:keydown={closeMenu}></div>
{/if}

<style>
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 1.1rem 0;
    transition: all 0.3s ease;
  }

  .navbar.scrolled {
    background: var(--bg-main);
    backdrop-filter: blur(24px);
    border-bottom: 1px solid var(--border-color);
    padding: 0.75rem 0;
    box-shadow: var(--shadow-base);
  }

  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    flex-shrink: 0;
  }

  .logo-icon {
    font-size: 1.4rem;
    filter: drop-shadow(0 0 8px rgba(20,184,166,0.8));
  }

  .logo-text {
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--text-main);
    letter-spacing: -0.02em;
  }

  .logo-accent {
    background: linear-gradient(135deg, #14b8a6, #22d3ee);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .nav-link {
    color: var(--text-main);
    opacity: 0.8;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    padding: 0.5rem 0.85rem;
    border-radius: 8px;
    transition: all 0.2s ease;
  }
  .nav-link:hover {
    color: var(--text-main);
    opacity: 1;
    background: var(--card-bg);
  }

  .nav-cta {
    font-size: 0.88rem;
    padding: 0.6rem 1.4rem;
    margin-left: 0.5rem;
  }

  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: var(--text-main);
  }
  .hamburger span {
    display: block;
    width: 26px;
    height: 2px;
    background: currentColor;
    border-radius: 2px;
    transition: all 0.3s ease;
    transform-origin: center;
  }
  .hamburger span.open:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
  .hamburger span.open:nth-child(2) { opacity: 0; }
  .hamburger span.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

  .overlay {
    position: fixed;
    inset: 0;
    z-index: 99;
    background: rgba(0,0,0,0.5);
    backdrop-filter: blur(4px);
  }

  @media (max-width: 768px) {
    .hamburger { display: flex; }

    .nav-links {
      position: fixed;
      top: 0;
      right: -100%;
      height: 100vh;
      width: min(320px, 100vw);
      background: var(--bg-main);
      backdrop-filter: blur(24px);
      flex-direction: column;
      align-items: flex-start;
      padding: 6rem 2rem 2rem;
      gap: 0.25rem;
      z-index: 100;
      border-left: 1px solid var(--border-color);
      transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .nav-links.open { right: 0; }
    .nav-link {
      font-size: 1.1rem;
      padding: 0.8rem 1rem;
      width: 100%;
    }
    .nav-cta {
      margin: 1rem 0 0;
      width: 100%;
      justify-content: center;
      font-size: 1rem;
      padding: 0.85rem 1.5rem;
    }
  }

  .icon-btn {
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-main);
    border-radius: 8px;
    padding: 0.4rem 0.6rem;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
  }
  .icon-btn:hover {
    background: var(--border-color);
  }
</style>
