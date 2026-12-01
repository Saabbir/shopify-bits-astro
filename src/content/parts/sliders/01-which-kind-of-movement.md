---
title: "Which kind of movement"
part: 1
eyebrow: "Part 1 of 8 · The job"
heading: "Which kind of movement"
lede: "Five patterns cover almost every storefront request. A marquee is not one of them, and a before-and-after slider already lives in Product media."
description: "Hero, peeking cards, a gallery with thumbnails, a grid that becomes a slider on a phone, and a marquee are different jobs."
---
<h2>Name the job before the library</h2>
<div class="tablewrap"><table>
<tr><th>What the merchant asked for</th><th>What it is</th></tr>
<tr><td>One full-width image at a time</td><td>A hero slideshow</td></tr>
<tr><td>A row of cards, with the next one peeking</td><td>A product carousel</td></tr>
<tr><td>A large image and a strip of thumbnails</td><td>A gallery</td></tr>
<tr><td>A grid on a desktop, a swipe row on a phone</td><td>The same section, two layouts</td></tr>
<tr><td>Logos or announcement text that never stop</td><td>A CSS marquee</td></tr>
</table></div>
<p>The Forms series already built one hero with scroll-snap. This series is the other four, and the point where scroll-snap stops being enough. The comparison slider in Product media is a range input. It does not belong in a carousel library.</p>
<div class="note"><strong>A marquee is animation</strong>Logos that drift forever are a CSS animation on a duplicated row, paused by a hover or a focus, and turned off under <code>prefers-reduced-motion</code>. Swiper is the wrong tool. It paginates. A marquee does not have a current slide.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>List the moving sections in a theme and mark each as hero, cards, gallery, responsive grid, or marquee.</li>
<li>Open the marquee. It should be CSS, with a pause, and it should be still when reduced motion is on.</li>
<li>Leave the before-and-after control in Product media. It should stay a range input.</li>
</ol>

