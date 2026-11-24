---
title: "A sticky header"
part: 4
eyebrow: "Part 4 of 5 · Sticky header"
heading: "A sticky header that gets out of the way"
lede: "A header that follows you down the page keeps search and the cart close. One that covers a third of a phone screen is a nuisance. The usual compromise: hide on scroll down, show on scroll up."
description: "A header that follows you down the page keeps search and the cart close. One that covers a third of a phone screen is a nuisance. The usual compromise: hide on scroll down, show on scroll up."
---
<h2>Step 1: just sticky</h2>

<pre><code>.header-wrapper { position: sticky; top: 0; z-index: 10; }</code></pre>

<p>In Online Store 2.0 themes the header usually sits in a section group, so the sticky element is the group's wrapper, not the header section inside it.</p>
<h2>Step 2: hide on the way down</h2>

<pre><code>const header = document.querySelector('.header-wrapper');
let lastY = window.scrollY;
let ticking = false;

window.addEventListener('scroll', () =&gt; {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() =&gt; {
    const y = window.scrollY;
    const goingDown = y &gt; lastY &amp;&amp; y &gt; header.offsetHeight;
    header.classList.toggle('is-hidden', goingDown &amp;&amp; !header.contains(document.activeElement));
    lastY = y;
    ticking = false;
  });
}, { passive: true });</code></pre>

<pre><code>.header-wrapper { transition: transform .25s ease; }
.header-wrapper.is-hidden { transform: translateY(-100%); }
@media (prefers-reduced-motion: reduce) { .header-wrapper { transition: none; } }</code></pre>

<ul>
<li><strong><code>requestAnimationFrame</code></strong> runs the check at most once per frame, however fast the scroll events arrive.</li>
<li><strong>Never hide while something inside has focus</strong>, such as an open menu or the search box.</li>
<li><strong>Not at the very top</strong>: the header stays until you've scrolled past its own height.</li>
</ul>
<h2>Step 3: tell the rest of the page how tall it is</h2>
<p>Anchor links (<code>#reviews</code>) and other sticky elements (a filter bar, a sticky add-to-cart bar, covered in the Quick buy series) need to know the header's height, which changes between phone and desktop and when an announcement bar is dismissed:</p>

<pre><code>new ResizeObserver(([entry]) =&gt; {
  document.documentElement.style.setProperty('--header-height', entry.borderBoxSize[0].blockSize + 'px');
}).observe(header);</code></pre>

<pre><code>html { scroll-padding-top: var(--header-height, 0px); }
.facets-bar { position: sticky; top: var(--header-height, 0px); }</code></pre>

<p><code>scroll-padding-top</code> stops the header covering the heading you jumped to, with no JavaScript in the jump itself.</p>
