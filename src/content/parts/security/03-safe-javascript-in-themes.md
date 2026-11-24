---
title: "Safe JavaScript in themes"
part: 3
eyebrow: "Part 3 of 5 · JavaScript"
heading: "Safe JavaScript in themes"
lede: "Liquid escaping only protects what Liquid prints. Once JavaScript builds HTML from strings, the same problem comes back, and a few browser features have their own traps."
description: "Liquid escaping only protects what Liquid prints. Once JavaScript builds HTML from strings, the same problem comes back, and a few browser features have their own traps."
---
<h2><code>innerHTML</code> with data is the danger</h2>

<pre><code><span class="del">// A cart line from cart.js: properties may contain anything a shopper typed
row.innerHTML = `&lt;p&gt;${item.properties.Engraving}&lt;/p&gt;`;</span>

<span class="add">// Treat it as text
const p = document.createElement('p');
p.textContent = item.properties.Engraving;
row.append(p);</span></code></pre>

<p><code>textContent</code> can never create elements, whatever the string contains. It's the JavaScript twin of <code>| escape</code>.</p>
<p>Section rendering (and every series that used it) avoids most of this: the HTML is built by Liquid, where your escaping already happened, and JavaScript only moves it into place.</p>
<h2>Data from the browser is untrusted too</h2>
<p><code>localStorage</code>, the URL's query string and the hash can all be changed by whoever is at the keyboard, or by a crafted link. The Recently viewed series stored handles; before using one, check it looks like a handle and encode it:</p>

<pre><code>const safe = handles.filter((h) =&gt; /^[a-z0-9-]+$/i.test(h));
fetch(`${window.Shopify.routes.root}products/${encodeURIComponent(handle)}?section_id=product-card-fragment`);</code></pre>

<h2>Messages between windows</h2>
<p>If the theme listens for <code>postMessage</code> (from a video embed, a reviews widget, an app's iframe), check who sent it. Shopify's guide says to compare <code>event.origin</code> with an exact value, check <code>event.source</code>, and never post sensitive data to <code>*</code>:</p>

<pre><code>window.addEventListener('message', (event) =&gt; {
  if (event.origin !== 'https://widgets.example-reviews.com') return;
  if (event.source !== reviewsFrame.contentWindow) return;
  // now it's safe to read event.data
});</code></pre>

<h2>Never run fetched code</h2>
<p>"Load the config from our server and run it" turns that server into a way to change any store that uses the theme. Shopify's guide says to never run fetched configuration as code: fetch data, never behaviour. No <code>eval</code>, no <code>new Function</code>, no script URLs built from data.</p>
