---
title: "CSS, fonts and JavaScript"
part: 4
eyebrow: "Part 4 of 7 · Front-end weight"
heading: "CSS, fonts and JavaScript"
lede: "After the first byte and the main image, the browser's time goes on stylesheets, fonts and scripts. Most of the fixes are about order: what loads first, and what can wait."
description: "After the first byte and the main image, the browser's time goes on stylesheets, fonts and scripts. Most of the fixes are about order: what loads first, and what can wait."
---
<h2>The order in <code>&lt;head&gt;</code></h2>
<p>Shopify's guide says to put the base stylesheets, font preloads and the import map <em>above</em> <code>{{ content_for_header }}</code>, which brings in Shopify's and apps' scripts. Your page's essentials then start downloading before everything else.</p>

<pre><code>&lt;head&gt;
  {{ 'base.css' | asset_url | stylesheet_tag }}
  {%- render 'font-preloads' -%}
  &lt;script type="importmap"&gt;{ "imports": { … } }&lt;/script&gt;

  {{ content_for_header }}
&lt;/head&gt;</code></pre>

<h2>CSS</h2>
<ul>
<li><strong>Load what the first screen needs, normally.</strong> Only stylesheets for sections further down can load asynchronously.</li>
<li><strong>Fewer stylesheets.</strong> Each one adds style recalculation work, which hurts INP as well as loading.</li>
</ul>
<h2>Fonts</h2>
<ul>
<li><strong>Self-host on Shopify's CDN</strong>, or use system fonts and download nothing.</li>
<li><strong>Reduce the jump when the font swaps in</strong> with a fallback font tuned by <code>size-adjust</code>, so the text takes the same space before and after.</li>
</ul>

<pre><code>@font-face {
  font-family: "Body Fallback";
  src: local("Arial");
  size-adjust: 104%;          /* tune until the fallback matches the real font's width */
}
body { font-family: "Brand Serif", "Body Fallback", serif; }</code></pre>

<h2>JavaScript</h2>
<ul>
<li><strong><code>defer</code> everything that isn't critical.</strong> Use <code>async</code> only for independent third-party scripts where order doesn't matter.</li>
<li><strong>Load features when they're used.</strong> The quick view, the zoom dialog, the size chart: import their code when someone first clicks.</li>
<li><strong>Use import maps; don't ship your own <code>es-module-shims</code>.</strong> Shopify's guide notes it's already included.</li>
</ul>

<pre><code>document.addEventListener('click', async (event) =&gt; {
  const trigger = event.target.closest('[data-quick-view]');
  if (!trigger) return;
  event.preventDefault();
  const { openQuickView } = await import('quick-view');   // fetched on first use only
  openQuickView(trigger);
});</code></pre>

<h2>Responsiveness (INP)</h2>
<p>A tap feels slow when the main thread is busy. Shopify's guide recommends debouncing, throttling and yielding in event handlers. Earlier series already debounced search, filters and quantity inputs. For bigger jobs, hand control back to the browser so it can paint first:</p>

<pre><code>button.addEventListener('click', async () =&gt; {
  button.classList.add('is-loading');                         // show feedback immediately
  await new Promise((resolve) =&gt; setTimeout(resolve, 0));     // let the browser paint it
  await doTheHeavyWork();
});</code></pre>
