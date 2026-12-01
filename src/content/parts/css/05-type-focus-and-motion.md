---
title: "Type, focus, and motion"
part: 5
eyebrow: "Part 5 of 6 · Reading"
heading: "Type, focus, and motion"
lede: "Type that only works at one window width, a focus ring that somebody removed, and motion the shopper cannot stop are the same kind of bug. The page looks finished and a group of shoppers cannot use it."
description: "Size type with clamp, keep a focus ring with focus-visible, and turn looping motion off under prefers-reduced-motion."
---
<h2>One heading, a range of widths</h2>
<p><code>clamp</code> takes a floor, a preferred size, and a ceiling. The heading grows with the viewport and stops at both ends, so a phone is not stuck with the desktop size and a wide monitor is not stuck with a headline that fills the room.</p>
<p class="file">assets/base.css</p>

<pre><code>h1 { font-size: clamp(2rem, 5vw, 3.5rem); line-height: 1.1; }</code></pre>

<p>Line height on a heading can be tight. Line height on a paragraph should stay loose enough to read, around 1.5. Set that on the body once, and let sections inherit it.</p>
<h2>The focus ring is the keyboard's cursor</h2>
<p><code>outline: none</code> on <code>:focus</code> removes the only indicator a keyboard user has. <code>:focus-visible</code> is the outline for people who need it, and it stays quiet for a mouse click.</p>

<pre><code>:focus { outline: none; }
:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}</code></pre>

<p><code>currentColor</code> follows the text colour of the section, including the custom property from part 2, so a dark section and a light section each get a ring that shows up. The HTML series made the skip link focusable. This is what makes that focus visible.</p>
<h2>Motion that must be willing to stop</h2>
<p>A marquee, an entrance that hides the content until it runs, and a smooth scroll the shopper did not ask for all belong behind one query. The query turns the motion off. The content is on the page either way.</p>

<pre><code>@media (prefers-reduced-motion: reduce) {
  .marquee { animation: none; }
  html { scroll-behavior: auto; }
}</code></pre>

<p>The A11y series uses this same query for slideshow autoplay and announcements. Anything new that moves on its own has to pass it. An animation that runs once, to make a disclosure open, is a different decision from an animation that loops forever.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Resize from a phone width to a wide window. The <code>h1</code> should grow and then stop at the ceiling.</li>
<li>Tab from the skip link through the header. Every stop needs a visible ring. Click the same controls with a mouse. The ring does not have to appear on the click.</li>
<li>In the operating system's reduced-motion setting, reload. The marquee should be still, and the text should be readable.</li>
</ol>
