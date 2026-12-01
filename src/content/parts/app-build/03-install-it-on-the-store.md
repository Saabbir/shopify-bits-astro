---
title: "Install it on the store"
part: 3
eyebrow: "Part 3 of 7 · Dev"
heading: "Install it on the store"
lede: "shopify app dev opens a tunnel and a preview. You install the app on the development store and see the template's first page inside the admin."
description: "Run shopify app dev, press p, install the app, and click Generate a product."
---
<h2>Leave this terminal running</h2>
<pre><code>cd bits-practice
shopify app dev</code></pre>
<p>The CLI creates the local database and a tunnel. With the server running, press <code>p</code>. The preview opens in the browser and asks you to install the app on the development store. Click <strong>Install app</strong>. The home page is the template's page, inside the Shopify admin.</p>
<p>Click <strong>Generate a product</strong>. A product appears in the store. That proves the session can write. Leave the terminal running. The later parts edit files, and this process reloads them. If you stop it, start it again from the app directory before you test.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Press <code>p</code>, install, and land on the app home inside the admin.</li>
<li>Generate a product. Find that product under Products in the admin.</li>
<li>Confirm the terminal is still running <code>shopify app dev</code>.</li>
</ol>
