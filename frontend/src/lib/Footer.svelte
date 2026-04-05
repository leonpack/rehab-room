<script>
  import { _, locale } from "svelte-i18n";
  import logo from "../assets/logo.png";
  const PHONE_LINK = "tel:+84888843163";
  const ZALO_LINK = "https://zalo.me/0888843163";

  $: footerLinks = [
    { label: $_("navbar.about"), href: "#about" },
    { label: $_("navbar.services"), href: "#services" },
    { label: $_("navbar.combos"), href: "#combos" },
    { label: $_("navbar.testimonials"), href: "#testimonials" },
    { label: $_("gallery.label"), href: "#gallery" },
    { label: $_("navbar.contact"), href: "#contact" },
  ];
</script>

<footer class="footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <a href="#hero" class="footer-logo">
        <img src={logo} alt="Rehab Room Logo" class="footer-brand-logo" />
      </a>
      <p class="footer-tagline">
        {@html $_("footer.tagline").replace("\n", "<br/>")}
      </p>
      <div class="footer-socials">
        <a
          href={PHONE_LINK}
          class="social-btn"
          id="footer-phone"
          aria-label={$_("lang.switch")}>📞</a
        >
        <a
          href={ZALO_LINK}
          target="_blank"
          rel="noopener"
          class="social-btn"
          id="footer-zalo"
          aria-label="Zalo">💬</a
        >
      </div>
    </div>

    <div class="footer-links">
      <div class="links-title">{$_("footer.nav_title")}</div>
      <nav>
        {#each footerLinks as link}
          <a href={link.href} class="footer-link">{link.label}</a>
        {/each}
      </nav>
    </div>

    <div class="footer-contact">
      <div class="links-title">{$_("footer.contact_title")}</div>
      <div class="footer-info">
        <div class="info-row">
          <span>📞</span>
          <a href={PHONE_LINK}>0888 843 163 (KTV Khang)</a>
        </div>
        <div class="info-row">
          <span>📞</span>
          <a href={PHONE_LINK}>0835 270 713 (KTV Quỳnh)</a>
        </div>
        <div class="info-row">
          <span>💬</span>
          <a href={ZALO_LINK} target="_blank" rel="noopener"
            >{$_("footer.zalo")}</a
          >
        </div>
        <div class="info-row">
          <span>📍</span>
          <span>C58 đường số 4 phường Cao Lãnh, Đồng Tháp</span>
        </div>
        <div class="info-row">
          <span>🕐</span>
          <span
            >{$locale === "en"
              ? "Mon–Fri: 17:00–20:00 | Sat: 14:00–20:00 | Sun: Closed"
              : "T2–T6: 17:00–20:00 | T7: 14:00–20:00 | CN: Nghỉ"}</span
          >
        </div>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="container footer-bottom-inner">
      <span>{$_("footer.copyright")}</span>
      <span class="made-with">{$_("footer.made_with")}</span>
    </div>
  </div>
</footer>

<style>
  .footer {
    background: var(--bg-section);
    border-top: 1px solid var(--border-color);
    padding: 6rem 0 2rem;
  }

  .footer-inner {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1.5fr;
    gap: 3rem;
    padding: 4rem 1.5rem 3rem;
  }

  /* Brand */
  .footer-logo {
    display: block;
    margin-bottom: 1.5rem;
    text-decoration: none;
  }
  .footer-brand-logo {
    height: 54px;
    width: auto;
    object-fit: contain;
    filter: brightness(1.1);
  }

  .footer-tagline {
    font-size: 0.9rem;
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  .footer-socials {
    display: flex;
    gap: 0.6rem;
  }
  .social-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-muted);
    transition: all 0.3s ease;
  }
  .social-btn {
    width: 40px;
    height: 40px;
    background: transparent;
    border: 1px solid var(--border-color);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    text-decoration: none;
    transition: all 0.2s;
  }
  .social-btn:hover {
    background: rgba(245, 213, 103, 0.15);
    border-color: rgba(245, 213, 103, 0.3);
    transform: translateY(-2px);
  }

  /* Links */
  .links-title {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold-600);
    margin-bottom: 1rem;
  }
  nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .footer-link {
    font-size: 0.9rem;
    color: var(--text-muted);
    text-decoration: none;
    transition: color 0.2s;
    padding: 0.15rem 0;
  }
  .footer-link:hover {
    color: var(--text-main);
  }

  /* Contact */
  .footer-info {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .info-row {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    font-size: 0.88rem;
    color: var(--text-muted);
    line-height: 1.5;
  }
  .info-row a {
    color: var(--gold-600);
    text-decoration: none;
    font-weight: 600;
    transition: color 0.2s;
  }
  .info-row a:hover {
    color: var(--gold-500);
  }
  .info-row span:first-child {
    flex-shrink: 0;
  }

  /* Bottom bar */
  .footer-bottom {
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .footer-meta {
    display: flex;
    gap: 1.5rem;
    font-size: 0.85rem;
    color: var(--text-muted);
    opacity: 0.7;
  }
  .footer-bottom-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 1.25rem;
    padding-bottom: 1.25rem;
    font-size: 0.82rem;
    color: var(--text-muted);
    opacity: 0.7;
  }
  .made-with {
    color: var(--text-muted);
  }

  @media (max-width: 900px) {
    .footer-inner {
      grid-template-columns: 1fr 1fr;
    }
    .footer-brand {
      grid-column: span 2;
    }
  }
  @media (max-width: 580px) {
    .footer-inner {
      grid-template-columns: 1fr;
    }
    .footer-brand {
      grid-column: span 1;
    }
    .footer-bottom-inner {
      flex-direction: column;
      gap: 0.5rem;
      text-align: center;
    }
  }
</style>
