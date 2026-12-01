---
title: "One product and its id"
part: 4
eyebrow: "Part 4 of 8 · The id"
heading: "One product and its id"
lede: "A list of products is a connection. You ask for the first few, take one id, and keep it. Every later part uses that same id."
description: "Query products(first: 5) for id, title, and handle, and copy one product id."
---
<h2>Ask for five, keep one id</h2>
<p>Products come back as a connection. <code>first: 5</code> is how many nodes you want. Each node is a product. The fields inside <code>nodes</code> are the only ones the response will contain.</p>
<pre><code>query {
  products(first: 5) {
    nodes {
      id
      title
      handle
    }
  }
}</code></pre>
<p>An <code>id</code> looks like <code>gid://shopify/Product/1234567890</code>. That whole string is the id. The number at the end is the same product you see in the admin URL, and the <code>gid://</code> prefix is part of what you copy. A title alone will not find the product in the next query.</p>
<p>This query needs the <code>read_products</code> scope from the install. If the response says the access is denied, reinstall the app with that scope turned on and run the query again.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Run the query. You should see up to five products, each with an id, a title, and a handle.</li>
<li>Copy the id of the product you created, or any product whose title you recognize. Keep it somewhere you can paste from.</li>
<li>In the admin, open that product. The number in the admin URL should be the number at the end of the id.</li>
</ol>
