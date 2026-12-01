---
title: "The ratio and the overlay"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "The ratio and the overlay"
lede: "The band reserves 16 / 9 before the file arrives. Text over the image needs the contrast the color scheme already calculated."
description: "aspect-ratio 16 / 9 and object-fit cover. Overlay text uses the section's color scheme."
---
<h2>Reserve the band</h2>
<pre><code>.hero { position: relative; }
.hero img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; }
.hero__text { position: absolute; inset: auto 5% 10% auto; max-width: 36rem; }</code></pre>
<p>The ratio is the reservation the Page speed series asked for. <code>object-fit: cover</code> crops the photograph to the band. The text sits in a color scheme class so the merchant's background and text stay a pair. If the text is hard to read on the photograph, the scheme's background goes behind the text block, not a one-off shadow.</p>
<p>The theme editor replaces the section node when the image changes. There is no script to reconnect.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Slow the network. The band should keep its height before the file arrives.</li>
<li>Swap the image in the editor. The new file should fill the same ratio.</li>
<li>Change the color scheme. The text block should pick up the new colors.</li>
</ol>

