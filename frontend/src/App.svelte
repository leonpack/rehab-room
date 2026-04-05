<script>
  import Navbar from './lib/Navbar.svelte';
  import Hero from './lib/Hero.svelte';
  import About from './lib/About.svelte';
  import Services from './lib/Services.svelte';
  import Combos from './lib/Combos.svelte';
  import Testimonials from './lib/Testimonials.svelte';
  import Gallery from './lib/Gallery.svelte';
  import Contact from './lib/Contact.svelte';
  import Footer from './lib/Footer.svelte';
</script>

<main>
  <Navbar />
  <Hero />
  <About />
  <Services />
  <Combos />
  <Testimonials />
  <Gallery />
  <Contact />
  <Footer />
</main>

<style>
  main {
    min-height: 100vh;
  }
</style>
