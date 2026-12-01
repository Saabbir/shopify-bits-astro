---
title: "The cascade, and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Checklist"
heading: "The cascade, and a checklist"
lede: "App CSS arrives uninvited, unlayered, and often later than yours. A theme that needs <code>!important</code> to look right has already lost, because the next app can write <code>!important</code> too."
description: "Keep theme selectors to one class so app CSS and the next section can override them. Reserve !important for a documented fight with an app."
---
<h2>One class is enough</h2>
<p>A selector like <code>.section .card .card__title a</code> wins by accident, and then a merchant setting or a block-level rule cannot override it without matching that weight. One class, aimed at the element that should change, loses on purpose when something more specific arrives.</p>

<pre><code>.card__title { margin: 0; overflow-wrap: anywhere; }
.button { background: rgb(var(--color-foreground)); color: rgb(var(--color-background)); }</code></pre>

<p><code>@layer</code> is the formal version of the same idea. Unlayered CSS beats layered CSS. App embeds inject unlayered CSS, so a theme whose entire stylesheet sits in <code>@layer theme</code> lets every app rule win, including the ones that leak out of the app's widget onto the theme's buttons. Keep the theme's base unlayered and short. Use a layer for resets and for styles you explicitly want an app, or a merchant's custom CSS, to be able to beat.</p>

<pre><code>@layer reset {
  h1, h2, p { margin: 0; }
}</code></pre>

<h2>When <code>!important</code> is honest</h2>
<p>Once, for a property an app sets inline or with <code>!important</code> on a theme element, and with a comment that names the app and the property. A theme full of <code>!important</code> has no such list. It has a specificity contest.</p>
<h2>Before you ship the stylesheet</h2>
<ul>
<li><strong>Theme-wide rules are in one asset,</strong> linked from the layout head. Section rules that never change are in <code>{% stylesheet %}</code>. Setting values are in <code>{% style %}</code>, on <code>#shopify-section-{{ section.id }}</code>.</li>
<li><strong>No Liquid sits inside <code>{% stylesheet %}</code>.</strong></li>
<li><strong>Colors and column counts are custom properties,</strong> printed only when the setting has a value.</li>
<li><strong>Grids use <code>minmax(0, 1fr)</code>,</strong> and cards have <code>min-width: 0</code>, so a long title cannot widen the column.</li>
<li><strong>A narrow screen reduces the columns</strong> even when the merchant asked for four.</li>
<li><strong>Spacing and alignment use logical properties,</strong> so <code>dir="rtl"</code> flips them.</li>
<li><strong><code>body</code> uses <code>overflow-x: clip</code></strong> if any section breaks out with <code>100vw</code>. Sticky headers still stick.</li>
<li><strong>Headings use <code>clamp</code>.</strong> <code>:focus-visible</code> draws a ring. <code>:focus { outline: none }</code> is paired with that ring, never used alone.</li>
<li><strong>Looping motion is off under <code>prefers-reduced-motion: reduce</code>.</strong></li>
<li><strong>Selectors are one class.</strong> Each <code>!important</code> names the app it exists to beat.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../liquid/output-tags-and-whitespace/">Liquid</a>.</p>
