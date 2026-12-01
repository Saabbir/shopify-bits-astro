---
title: "A Swiper element"
part: 4
eyebrow: "Part 4 of 8 · The element"
heading: "A Swiper element"
lede: "Liquid prints the slides. A custom element reads its options, creates Swiper when it connects, and destroys it when the editor replaces the section."
description: "theme-swiper creates Swiper in connectedCallback and destroys it in disconnectedCallback. One slide does not start the script."
---
<h2>The element owns the instance</h2>
<p>The Web components series is the lifecycle. This is the instance. The script is guarded with <code>customElements.get</code> before <code>define</code>, and the CSS and script are loaded by the section, from assets.</p>
<p class="file">assets/theme-swiper.js</p>
<pre><code>if (!customElements.get('theme-swiper')) {
  customElements.define('theme-swiper', class extends HTMLElement {
    connectedCallback() {
      if (this.querySelectorAll('.swiper-slide').length &lt; 2) return;
      this.swiper = new Swiper(this.querySelector('.swiper'), {
        modules: [Navigation, Pagination, A11y],
        slidesPerView: this.dataset.perView || 1,
        spaceBetween: Number(this.dataset.gap || 16),
        loop: this.hasAttribute('data-loop'),
        navigation: { nextEl: this.querySelector('.swiper-next'), prevEl: this.querySelector('.swiper-prev') },
        a11y: { prevSlideMessage: this.dataset.prev, nextSlideMessage: this.dataset.next }
      });
    }
    disconnectedCallback() {
      this.swiper?.destroy(true, true);
    }
  });
}</code></pre>
<p>Liquid renders the slides inside <code>.swiper-wrapper</code>. One slide returns before <code>new Swiper</code>, so a single image stays a picture and does not download a gesture model it cannot use. <code>disconnectedCallback</code> runs when the theme editor swaps the section. A slider that only started on <code>DOMContentLoaded</code> is dead after that swap. The JavaScript series is that event. This destroy is the half that belongs to the element.</p>
<div class="note"><strong>Selecting a block</strong>On <code>shopify:block:select</code>, call <code>slideTo</code> for the slide that contains the block. The merchant clicked it in the sidebar and should see it. The listener is registered once, on <code>document</code>, the way the JavaScript series delegates.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the element with three slides. Arrows and a swipe should move it.</li>
<li>Leave one slide. Swiper should not construct, and the image should still show.</li>
<li>In the theme editor, change a setting so the section reloads. The arrows should still work, because the new element connected and the old one destroyed its instance.</li>
</ol>

