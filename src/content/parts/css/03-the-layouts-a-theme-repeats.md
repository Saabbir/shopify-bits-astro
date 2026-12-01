---
title: "The layouts a theme repeats"
part: 3
eyebrow: "Part 3 of 6 · Layout"
heading: "The layouts a theme repeats"
lede: "Most sections are one of three layouts: a row that spaces itself out, a grid of cards, or a stack. The bugs are the long word that blows out a column, and the grid that refuses to become two columns on a phone."
description: "A header is a flex row, a product list is a grid with minmax(0, 1fr), and a small screen reduces the column count. Long titles must be allowed to wrap."
---
<h2>The header is a row</h2>
<p class="file">assets/base.css</p>

<pre><code>.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.header__nav { display: flex; gap: 16px; }</code></pre>

<p><code>gap</code> replaces the margin on every child. A child that should take the leftover room, usually the nav or the search field, gets <code>flex: 1</code> and <code>min-width: 0</code>, so a long menu can shrink instead of pushing the cart icon off the page.</p>
<h2>The product list is a grid</h2>

<pre><code>.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}
@media (max-width: 749px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}</code></pre>

<p><code>minmax(0, 1fr)</code> is the whole fix for a card that overflows. The default minimum is <code>auto</code>, which means "as wide as my longest unbreakable word." A product title with a long URL, or a price that is nowrap, then widens its column and the row overflows. <code>min-width: 0</code> on the card lets the title wrap.</p>

<pre><code>.card { min-width: 0; }
.card__title { overflow-wrap: anywhere; }</code></pre>

<h2>The section itself stacks</h2>
<p>Heading, text, image, button. That is a grid with one column and a gap, which is the rich-text section and the text half of image-with-text.</p>

<pre><code>.stack { display: grid; gap: 12px; justify-items: start; }</code></pre>

<p><code>justify-items: start</code> keeps a button as wide as its label. The default stretch makes every button full width, which is what you want in the mobile menu and rarely what you want under a heading.</p>
<div class="note"><strong>The column count comes from the setting</strong>Part 2 stored <code>--columns</code> on the section. The shared rule reads it: <code>repeat(var(--columns, 4), minmax(0, 1fr))</code>. The media query is allowed to ignore the merchant's desktop choice and force two columns on a narrow screen. A four-column grid on a 360px phone is the setting being obeyed too literally.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Give a product a title with one long unbroken string. The card column should stay equal with the others, and the title should wrap.</li>
<li>Set the grid to four columns, then narrow the window. It should drop to two without a horizontal scroll.</li>
<li>In a stacked section, confirm the button is only as wide as its label on desktop, and decide deliberately if the mobile layout should stretch it.</li>
</ol>
