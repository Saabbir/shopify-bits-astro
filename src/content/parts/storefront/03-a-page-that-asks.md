---
title: "A page that asks"
part: 3
eyebrow: "Part 3 of 8 · The page"
heading: "A page that asks"
lede: "One HTML file posts a query to your store. Open it from a local server. A file opened from the desktop cannot call the API."
description: "storefront.html asks for the shop name with the public token and the 2026-10 endpoint."
---
<h2>The file you will keep adding to</h2>
<p class="file">storefront.html</p>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;title&gt;Storefront&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;pre id="out"&gt;Loading…&lt;/pre&gt;
  &lt;script&gt;
    const shop = "your-store.myshopify.com";
    const token = "PUBLIC_TOKEN";
    const endpoint = `https://${shop}/api/2026-10/graphql.json`;

    async function storefront(query, variables) {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Storefront-Access-Token": token
        },
        body: JSON.stringify({ query, variables })
      });
      const json = await response.json();
      if (!response.ok || json.errors) {
        document.querySelector("#out").textContent = JSON.stringify(json.errors || json, null, 2);
        throw new Error("Storefront request failed");
      }
      return json.data;
    }

    const query = `query { shop { name } }`;
    storefront(query).then((data) =&gt; {
      document.querySelector("#out").textContent = data.shop.name;
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<p>Replace <code>your-store.myshopify.com</code> with the development store's domain, and <code>PUBLIC_TOKEN</code> with the public token. In the folder that holds the file, run <code>python3 -m http.server</code> and open <code>http://127.0.0.1:8000/storefront.html</code>. Opening the file directly leaves the request with no origin the API will answer.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Serve the folder and open the page. The store name should replace "Loading…".</li>
<li>Change the token to the word <code>wrong</code> and reload. The page should show an error, not the name.</li>
<li>Put the public token back. The next part adds a product query to this same file.</li>
</ol>
