<script>
  import { _ } from 'svelte-i18n';
  let name = '';
  let phone = '';
  let service = '';
  let date = '';
  let time = '';
  let notes = '';

  let status = 'idle'; // idle, loading, success, error
  let message = '';

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name || !phone) {
      alert($_('booking.error_conn')); // Placeholder for validation alert
      return;
    }

    status = 'loading';
    try {
      const res = await fetch("http://localhost:3000/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, phone, service, date, time, notes })
      });

      const data = await res.json();
      if (data.success) {
        status = 'success';
        message = $_('booking.success');
        name = ''; phone = ''; service = ''; date = ''; time = ''; notes = '';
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

<div class="booking-form-card glass-card">
  <h3 class="form-title">{$_('booking.title')}</h3>
  
  {#if status === 'success'}
    <div class="alert success">
      ✅ {message}
    </div>
    <button on:click={() => status = 'idle'} class="btn-secondary mt-2">{$_('navbar.book_now')}</button>
  {/if}

  {#if status !== 'success'}
    <form on:submit={handleSubmit} class="booking-form">
      <div class="input-group">
        <label for="name">{$_('booking.name')}</label>
        <input type="text" id="name" bind:value={name} placeholder={$_('booking.placeholders.name')} required />
      </div>

      <div class="input-group">
        <label for="phone">{$_('booking.phone')}</label>
        <input type="tel" id="phone" bind:value={phone} placeholder={$_('booking.placeholders.phone')} required />
      </div>

      <div class="row">
        <div class="input-group">
          <label for="date">{$_('booking.date')}</label>
          <input type="date" id="date" bind:value={date} />
        </div>
        <div class="input-group">
          <label for="time">{$_('booking.time')}</label>
          <input type="time" id="time" bind:value={time} />
        </div>
      </div>

      <div class="input-group">
        <label for="service">{$_('booking.service')}</label>
        <select id="service" bind:value={service}>
          <option value="">{$_('booking.placeholders.service')}</option>
          <option value="Neck">{$_('services.items.neck.name')}</option>
          <option value="Upper">{$_('services.items.upper.name')}</option>
          <option value="Lower">{$_('services.items.lower.name')}</option>
          <option value="Full">{$_('services.items.fullbody.name')}</option>
        </select>
      </div>

      <div class="input-group">
        <label for="notes">{$_('booking.notes')}</label>
        <textarea id="notes" bind:value={notes} placeholder={$_('booking.placeholders.notes')} rows="3"></textarea>
      </div>

      {#if status === 'error'}
        <div class="alert error">❌ {message}</div>
      {/if}

      <button type="submit" class="btn-primary form-submit" disabled={status === 'loading'}>
        {#if status === 'loading'}
          {$_('booking.loading')}
        {:else}
          {$_('booking.submit')}
        {/if}
      </button>
    </form>
  {/if}
</div>

<style>
  .booking-form-card {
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
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--teal-400);
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .booking-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .row {
    display: flex;
    gap: 1rem;
  }
  @media (max-width: 480px) {
    .row {
      flex-direction: column;
      gap: 1.25rem;
    }
  }
  .row .input-group {
    flex: 1;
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

  input, select, textarea {
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-main);
    border-radius: 8px;
    padding: 0.8rem 1rem;
    font-family: inherit;
    font-size: 0.95rem;
    transition: all 0.2s ease;
  }

  input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: var(--teal-400);
    background: rgba(20,184,166,0.05);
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
  
  /* style standard select options to be visible */
  select option {
    background: var(--bg-section);
    color: var(--text-main);
  }
</style>
