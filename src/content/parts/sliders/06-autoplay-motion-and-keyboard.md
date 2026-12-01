---
title: "Autoplay, motion, and keyboard"
part: 6
eyebrow: "Part 6 of 8 · Controls"
heading: "Autoplay, motion, and keyboard"
lede: "Autoplay is off unless a merchant asked, and it is off when the shopper asked for less motion. Pause is a button. Arrows have names. Focus is not trapped in the track."
description: "Pause and play are buttons. Autoplay stops for reduced motion, hover, and focus. The current slide is announced. Focus can leave the carousel."
---
<h2>A pause button, and a preference</h2>
<pre><code>const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
autoplay: reduce || !this.hasAttribute('data-autoplay') ? false : {
  delay: Number(this.dataset.delay || 5000),
  pauseOnMouseEnter: true,
  disableOnInteraction: false
}</code></pre>
<p>Anything that moves on its own for more than five seconds needs a way to pause. The pause control is <code>type="button"</code>, with a name that changes between Pause and Play. Hover and keyboard focus inside the carousel pause it too. The A11y series owns reduced motion. This element reads it before it starts.</p>
<p>The first slide's image is eager. The rest are lazy. Dots and arrows use the names from <code>data-prev</code> and <code>data-next</code>, which are translated strings, not the glyph. The current slide exposes <code>aria-current</code>. Tab from the next button should reach the content after the carousel. A tabindex trap on the track fails that.</p>
<div class="note"><strong>Right to left</strong>Swiper follows the document direction when the page has <code>dir</code>. The Markets series sets that on <code>html</code>. A custom next handler that always adds a positive <code>scrollLeft</code> ignores it. Prefer the library's navigation, which reads the direction.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Turn on autoplay and set reduced motion in the browser. The slides should stay still, and the pause button should be absent or unused.</li>
<li>Tab from the previous button through the slide to the next control, then once more. Focus should leave the carousel.</li>
<li>On a right-to-left page, the next control should reveal the slide toward the start of the language.</li>
</ol>

