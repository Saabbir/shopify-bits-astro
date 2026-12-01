---
title: "Layout shift"
part: 5
eyebrow: "Part 5 of 7 · CLS"
heading: "Layout shift"
lede: "CLS is the distance the page jumps while it loads, when the shopper did not ask it to move. A hero that grows into place, a banner that appears above the header, and a font that reflows the title are the usual jumps on a theme."
description: "Reserve a ratio for images and heroes, keep banners in the first HTML, and use the font fallback from the previous part so text does not reflow."
---
<h2>A jump the shopper did not cause</h2>
<p>A shift counts when content moves without a tap or a click just before it. Opening a dialog is the shopper's action. An announcement bar that arrives a second later, and pushes the hero down, is the theme's. The measuring part is where the number comes from. This part is how a theme stops producing it.</p>
<h2>Reserve the space before the file arrives</h2>
<p><code>image_tag</code> writes <code>width</code> and <code>height</code>, which is the ratio the browser holds. A rule of <code>width: 100%; height: auto</code> keeps that ratio. A rule that sets only the width, on an <code>img</code> with neither attribute, leaves the browser at height 0 until the file arrives, and the title below it drops.</p>
<p class="file">assets/base.css</p>

<pre><code>.hero { aspect-ratio: 16 / 9; }
.hero img { width: 100%; height: 100%; object-fit: cover; }
.card__media { aspect-ratio: 3 / 4; }
.card__media img { width: 100%; height: 100%; object-fit: cover; }</code></pre>

<p>The ratio on the box matters most when the image is a background, or when a slider starts with no height and then measures its slides in JavaScript. Give the track a ratio in CSS. The slides can load after that. A slider that waits for its script before it has a height is a jump on every page that uses it.</p>
<h2>Banners belong in the first HTML</h2>
<p>An announcement bar rendered by Liquid, in the header group, occupies its space from the first paint. The same bar injected by an app or a script, above the header, shifts everything under it. If the bar is part of the design, print it. If an app must inject one, leave a slot of a known height rather than letting the app invent the height after load.</p>
<p>Dismissing the bar is a click, so the collapse that follows is the shopper's. The arrival of the bar is not.</p>
<div class="note"><strong>Fonts are the other reflow</strong>Part 4 tunes a fallback with <code>size-adjust</code> so the title takes the same space before the brand font arrives. A fallback that is much narrower still shifts the heading, and CLS records it. The fallback is the layout fix. <code>font-display</code> only decides whether the text is invisible while it waits.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Throttle the network and reload a product page. The title under the image should not drop when the image arrives.</li>
<li>Remove the <code>aspect-ratio</code> from a hero that is a CSS background and reload. The sections below it should jump. Put the ratio back.</li>
<li>In the Performance panel, record a load. Shifts that remain should be ones you can name: a late app banner, not the theme's own image.</li>
</ol>
