---
title: "One slide in view"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "One slide in view"
lede: "Each slide is 100% of the track, with a reserved ratio. Selecting a block in the editor scrolls that slide into view."
description: "scroll-snap align start, one slide per view, aspect-ratio 16 / 9. block:select scrolls to the slide."
---
<h2>Snap, and follow the editor</h2>
<pre><code>.slideshow__track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
}
.slideshow__slide { flex: 0 0 100%; scroll-snap-align: start; }
.slideshow__slide img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }</code></pre>
<p>Selecting a slide in the theme editor fires <code>shopify:block:select</code> on that block's node, the one that carries <code>shopify_attributes</code>. Scroll it into view:</p>
<pre><code>document.addEventListener('shopify:block:select', (event) =&gt; {
  const slide = event.target.closest('.slideshow__slide');
  if (slide) slide.scrollIntoView({ inline: 'start', block: 'nearest' });
});</code></pre>
<p>Delegate that listener once, the way quick buy does. A section reload replaces the slides and the listener on <code>document</code> still finds them. If this section later uses <code>theme-swiper</code>, that element already calls <code>slideTo</code> for the same event. Do not run both.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Select the third slide in the editor. The track should show that slide.</li>
<li>The band should keep its height before the image arrives.</li>
<li>Switch the section to the Swiper element. Remove this scroll listener so the two do not fight.</li>
</ol>

