---
title: "Animation that respects people"
part: 4
eyebrow: "Part 4 of 5 · Motion"
heading: "Animation that respects people"
lede: "A fade-in as sections scroll into view makes a theme feel polished. Done badly, it hides content, delays everything, and makes some people feel ill. Three rules make it safe."
description: "A fade-in as sections scroll into view makes a theme feel polished. Done badly, it hides content, delays everything, and makes some people feel ill. Three rules make it safe."
---
<h2>Rule 1: content is visible without the animation</h2>
<p>A common bug: sections start at <code>opacity: 0</code> and wait for JavaScript to reveal them. If the script fails or is slow, the page is blank. Only hide things once you know the script is running:</p>

<pre><code>&lt;html class="no-js"&gt; … &lt;script&gt;document.documentElement.classList.replace('no-js', 'js');&lt;/script&gt;</code></pre>

<pre><code>@media (prefers-reduced-motion: no-preference) {
  .js .reveal:not(.is-visible) { opacity: 0; transform: translateY(16px); }
  .js .reveal { transition: opacity .5s ease, transform .5s ease; }
}</code></pre>

<h2>Rule 2: reduced motion means reduced motion</h2>
<p>Some people get dizzy or nauseous from motion and set "reduce motion" in their system settings. Everything in the CSS above sits inside <code>prefers-reduced-motion: no-preference</code>, so for them, sections simply appear. Many themes also add a theme setting, "Reveal sections on scroll", so the merchant can turn the effect off for everyone.</p>
<h2>Rule 3: reveal once, and early</h2>

<pre><code>const observer = new IntersectionObserver((entries) =&gt; {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);          // once is enough
  }
}, { rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('.reveal').forEach((el) =&gt; observer.observe(el));</code></pre>

<ul>
<li><strong>Unobserve after revealing</strong>, so scrolling back up doesn't replay everything.</li>
<li><strong>Never animate the first screen.</strong> The hero, header and main product image should be there immediately; animating them delays the page's most important paint.</li>
<li><strong>Show everything in the theme editor.</strong> In <code>request.design_mode</code>, skip the effect, or merchants editing a section at the bottom of the page see it blank.</li>
</ul>
<h2>Sections added later</h2>
<p>The theme editor adds and re-renders sections without reloading the page, and so does section rendering. Observe new <code>.reveal</code> elements when they arrive, for example in a custom element's <code>connectedCallback</code>, or listen for the editor's <code>shopify:section:load</code> event.</p>
