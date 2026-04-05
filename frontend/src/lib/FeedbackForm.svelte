<script>
  import { createEventDispatcher } from 'svelte';
  import { _ } from 'svelte-i18n';
  const dispatch = createEventDispatcher();
  let name = '';
  let rating = 5;
  let comment = '';

  let status = 'idle'; 
  let message = '';

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name) {
      alert($_('booking.name')); // Placeholder for validation alert
      return;
    }

    status = 'loading';
    try {
      const res = await fetch("http://localhost:3000/api/feedbacks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, comment, rating })
      });

      const data = await res.json();
      if (data.success) {
        status = 'success';
        message = $_('booking.success');
        name = ''; comment = ''; rating = 5;
        dispatch('submitSuccess');
      } else {
        status = 'error';
        message = data.error || $_('booking.error');
      }
    } catch (e) {
      status = 'error';
      message = $_('booking.error_conn');
    }
  }
</script>

<div class="feedback-form-card glass-card">
  <h3 class="form-title">{$_('testimonials.label')}</h3>
  <p class="form-sub">{$_('testimonials.sub')}</p>
  
  {#if status === 'success'}
    <div class="alert success">
      ✅ {message}
    </div>
    <button on:click={() => status = 'idle'} class="btn-secondary mt-2">{$_('navbar.book_now')}</button>
  {/if}

  {#if status !== 'success'}
    <form on:submit={handleSubmit} class="feedback-form">
      <div class="input-group">
        <label for="fb-name">{$_('booking.name')}</label>
        <input type="text" id="fb-name" bind:value={name} placeholder={$_('booking.placeholders.name')} required />
      </div>

      <div class="input-group">
        <label for="fb-rating">Đánh giá sao</label>
        <div class="rating-selector">
          {#each [1, 2, 3, 4, 5] as star}
            <button
              type="button"
              class="star-btn"
              class:active={star <= rating}
              on:click={() => rating = star}
            >
              ⭐
            </button>
          {/each}
        </div>
      </div>

      <div class="input-group">
        <label for="fb-comment">{$_('booking.notes')}</label>
        <textarea id="fb-comment" bind:value={comment} placeholder={$_('booking.placeholders.notes')} rows="4"></textarea>
      </div>

      {#if status === 'error'}
        <div class="alert error">❌ {message}</div>
      {/if}

      <button type="submit" class="btn-primary form-submit" disabled={status === 'loading'}>
        {status === 'loading' ? $_('booking.loading') : $_('booking.submit')}
      </button>
    </form>
  {/if}
</div>

<style>
  .feedback-form-card {
    padding: 2rem;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 16px;
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
    box-shadow: var(--shadow-base);
  }

  .form-title {
    font-size: 1.3rem;
    font-weight: 700;
    color: var(--text-main);
    text-align: center;
    margin-bottom: 0.25rem;
  }
  .form-sub {
    font-size: 0.85rem;
    color: var(--text-muted);
    text-align: center;
    margin-bottom: 1.5rem;
  }

  .feedback-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .input-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  label {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--text-main);
  }

  input, textarea {
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-main);
    border-radius: 8px;
    padding: 0.8rem 1rem;
    font-family: inherit;
    font-size: 0.95rem;
    transition: all 0.2s ease;
  }

  input:focus, textarea:focus {
    outline: none;
    border-color: var(--cyan-400);
    background: rgba(6,182,212,0.05);
  }

  .rating-selector {
    display: flex;
    gap: 0.5rem;
  }
  .star-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0.3;
    transition: all 0.2s;
    transition: transform 0.1s;
  }
  .star-btn:hover {
    transform: scale(1.1);
  }
  .star-btn.active {
    opacity: 1;
  }

  .form-submit {
    width: 100%;
    justify-content: center;
    margin-top: 0.5rem;
  }

  .alert {
    padding: 1rem;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 500;
  }
  .alert.success {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
    border: 1px solid rgba(16, 185, 129, 0.2);
  }
  .alert.error {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
    border: 1px solid rgba(239, 68, 68, 0.2);
  }
  .mt-2 { margin-top: 1rem; }
</style>
