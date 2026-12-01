---
title: "Scroll-snap, taken further"
part: 2
eyebrow: "Part 2 of 8 · No library"
heading: "Scroll-snap, taken further"
lede: "A card row that peeks the next card, snaps, and grows dots from the scroll position does not need a library. Looping, synced thumbnails, and a fade are where it runs out."
description: "Scroll-snap can show several slides, peek the next card, and drive dots from scroll position. An infinite loop is the point where a library starts."
---
<h2>Peek, snap, and a dot</h2>
<p class="file">assets/base.css</p>
<pre><code>.carousel { position: relative; }
.carousel__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc(80% - 16px);
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 16px;
  scrollbar-width: none;
}
.carousel__slide { scroll-snap-align: start; min-width: 0; }
@media (min-width: 750px) {
  .carousel__track { grid-auto-columns: calc(33.33% - 16px); }
}</code></pre>
<p>The track is the scroller. Buttons call <code>scrollBy</code> with the slide width, and flip the sign when <code>document.dir</code> is <code>rtl</code>, which the Markets series requires of any scripted slider. Dots read <code>scrollLeft</code> and mark the nearest slide. Keyboard arrows work once the track is focusable, the way the Forms slideshow did for a full-width hero.</p>
<div class="note"><strong>Where it runs out</strong>An infinite loop means cloning slides. Synced thumbnails mean two scrollers that have to agree. A fade is not a scroll. Those three are the next parts. A card row that only needs peek and snap should stay this CSS.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Build a row of product cards with the track above. The next card should peek, and a swipe should land on a card, not between them.</li>
<li>Set the page to right-to-left. The next button should move toward the start of the language.</li>
<li>Try to make the row loop back to the first card with only <code>scrollTo</code>. The jump should be obvious. That jump is why loop mode exists, and why it has a cost.</li>
</ol>

