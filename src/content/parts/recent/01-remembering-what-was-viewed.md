---
title: "Remembering what was viewed"
part: 1
eyebrow: "Part 1 of 4 · The basics"
heading: "Remembering what was viewed"
lede: "Shopify has no \"recently viewed\" API. The browser remembers, the theme renders. This part is the remembering: a short list of product handles, kept tidy."
description: "Shopify has no \"recently viewed\" API. The browser remembers, the theme renders. This part is the remembering: a short list of product handles, kept tidy."
---
<h2>Where to keep it</h2>
<p>The list only matters to this shopper on this device, so it belongs in the browser's <code>localStorage</code>. No server, no cookie sent with every request, and nothing for the merchant to set up.</p>
<div class="tablewrap"><table>
<tr><th>Option</th><th>Lasts</th><th>Sent to the server?</th><th>Verdict</th></tr>
<tr><td><code>localStorage</code></td><td>Until cleared</td><td>No</td><td class="good">Use this</td></tr>
<tr><td><code>sessionStorage</code></td><td>Until the tab closes</td><td>No</td><td>Too short for "come back tomorrow"</td></tr>
<tr><td>A cookie</td><td>You choose</td><td>Yes, with every request</td><td>Wasteful for this</td></tr>
</table></div>
<h2>What to store</h2>
<p>Store <strong>handles</strong>, nothing else. Not titles, not prices, not images: those change, and Part 2 fetches them fresh anyway. A handle is enough to build the product's URL.</p>
<h2>Recording a view</h2>
<p class="file">snippets/recently-viewed-record.liquid (on the product template)</p>

<pre><code>&lt;script&gt;
  (() =&gt; {
    const KEY = 'recently-viewed';
    const MAX = 12;
    const handle = {{ product.handle | json }};
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || '[]').filter((h) =&gt; h !== handle);
      list.unshift(handle);                      // newest first
      localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
    } catch (error) {
      // storage is full, blocked, or in a private mode that refuses it: carry on without it
    }
  })();
&lt;/script&gt;</code></pre>

<ul>
<li><strong><code>| json</code></strong> prints the handle as a safe JavaScript string, quotes and all.</li>
<li><strong>Remove, then add to the front</strong>, so viewing a product again moves it to the top instead of duplicating it.</li>
<li><strong>Cap the list.</strong> Twelve is plenty; you'll show fewer.</li>
<li><strong><code>try</code>/<code>catch</code></strong> because storage can throw. The feature must fail quietly.</li>
</ul>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the snippet to a dev store's product template and view three products.</li>
<li>In the console: <code>JSON.parse(localStorage.getItem('recently-viewed'))</code>. Three handles, newest first.</li>
<li>View the first product again: it moves to the front, and the list stays three long.</li>
</ol>
