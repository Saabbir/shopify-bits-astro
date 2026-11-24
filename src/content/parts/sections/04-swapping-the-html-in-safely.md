---
title: "Swapping the HTML in safely"
part: 4
eyebrow: "Part 4 of 6 · Putting it on the page"
heading: "Swapping the HTML in, without breaking anything"
lede: "Getting the HTML is the easy half. Putting it on the page so that buttons still work, focus stays put and an old response can't overwrite a new one takes a little care."
description: "Getting the HTML is the easy half. Putting it on the page so that buttons still work, focus stays put and an old response can't overwrite a new one takes a little care."
---
<h2>The basic swap</h2>
<p class="file">assets/section-swap.js</p>

<pre><code>function swap(html, selector) {
  const fresh = new DOMParser().parseFromString(html, 'text/html');
  const next = fresh.querySelector(selector);
  const current = document.querySelector(selector);
  if (next &amp;&amp; current) current.replaceWith(next);
}

swap(html, '#price-' + sectionId);
swap(html, '#buy-buttons-' + sectionId);</code></pre>

<p><code>DOMParser</code> turns the HTML string into a document you can search, without putting anything on the page yet. Then you pick exactly the parts that changed and replace only those.</p>
<h2>Four things that go wrong</h2>
<h3>1. Scripts in the new HTML don't run</h3>
<p>A <code>&lt;script&gt;</code> that arrives this way is inserted but never executed. That's a browser rule, not a Shopify one. If the old section relied on an inline script to attach click handlers, the new copy is dead.</p>
<p>The fix Dawn uses: put behaviour in <strong>custom elements</strong>. A <code>&lt;quantity-input&gt;</code> defined once with <code>customElements.define</code> comes to life by itself every time a new one is inserted, no script needed.</p>
<h3>2. Open things snap shut</h3>
<p>Replace the whole drawer, accordion or modal and its "open" state goes with it. Replace the <em>inside</em> instead: the list of lines, the price, the button. Keep the element that holds the state.</p>
<h3>3. Focus is lost</h3>
<p>If the shopper was using the keyboard and the focused button is replaced, focus jumps back to the top of the page. Remember what was focused and put it back:</p>

<pre><code>const focusedId = document.activeElement?.id;
swap(html, '.drawer__inner');
if (focusedId) document.getElementById(focusedId)?.focus();</code></pre>

<p>That only works if the focusable elements have stable <code>id</code>s, so give them one in the Liquid.</p>
<h3>4. An old answer arrives last</h3>
<p>The shopper clicks S, then quickly L. If the S response is slower, it lands second and the page shows S. It's the same race as the double click in the Cart series. Cancel the old request when a new one starts:</p>

<pre><code>let controller;

async function renderVariant(url) {
  controller?.abort();                     // cancel the previous request
  controller = new AbortController();
  try {
    const response = await fetch(url, { signal: controller.signal });
    const html = await response.text();
    swap(html, '#price-' + sectionId);
  } catch (error) {
    if (error.name !== 'AbortError') throw error;
  }
}</code></pre>

<h2>Keep the address bar honest</h2>
<p>If the page changed because of a choice the shopper made (a variant, a filter, a page number), update the URL too. Then reload, share and Back all show the same thing:</p>

<pre><code>const pageUrl = new URL(window.location.href);
pageUrl.searchParams.set('variant', variantId);
history.replaceState({}, '', pageUrl);</code></pre>

<p>Use <code>replaceState</code> for small changes like a variant, and <code>pushState</code> when the shopper would expect Back to undo the step, like moving through filtered pages.</p>
<div class="note"><strong>Recap</strong>Parse with <code>DOMParser</code>, replace only the parts that changed, put behaviour in custom elements, restore focus, cancel stale requests and update the URL.</div>
