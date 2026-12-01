---
title: "The storefront types"
part: 5
eyebrow: "Part 5 of 8 · Configurations"
heading: "The storefront types"
lede: "A hero, a card row, a gallery, and a phone-only slider are the same element. The markup and the options change. The script does not."
description: "Fade and autoplay for a hero, slidesPerView for cards, thumbs for a gallery, and a breakpoint that turns a grid into a slider."
---
<h2>Options, not new files</h2>
<div class="tablewrap"><table>
<tr><th>Section</th><th>What changes</th></tr>
<tr><td>Hero</td><td><code>slidesPerView: 1</code>, fade, autoplay that part 6 will tame</td></tr>
<tr><td>Product cards</td><td><code>slidesPerView: 1.2</code> so the next card peeks, and a larger count at 750px</td></tr>
<tr><td>Gallery</td><td>A second Swiper as <code>thumbs</code>, with the main one bound to it</td></tr>
<tr><td>Grid on a phone</td><td>The element is only defined under the breakpoint. Above it, the section is the CSS grid</td></tr>
</table></div>
<pre><code>breakpoints: {
  750: { slidesPerView: 3, spaceBetween: 16 }
}</code></pre>
<p>The product cards inside the row are the shared <code>product-card</code> snippet. The gallery's main image follows the Product media series for the file itself. This part only binds the strip to the main slide. A fade effect replaces the slide. It does not remove the buttons or the names.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Build the card row with <code>slidesPerView</code> of 1.2. The next card should peek. At a wide window, three cards should show.</li>
<li>Point a thumbnail Swiper at the main one with <code>thumbs</code>. Clicking a thumbnail should move the main image.</li>
<li>Above 750px, render the grid and skip the element. The cards should sit in the grid with no transform left on them.</li>
</ol>

