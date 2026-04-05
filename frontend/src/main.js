import { mount } from 'svelte';
import './app.css'
import './i18n.js'
import { waitLocale } from 'svelte-i18n';
import App from './App.svelte'

waitLocale().then(() => {
  mount(App, {
    target: document.getElementById('app'),
  });
});
