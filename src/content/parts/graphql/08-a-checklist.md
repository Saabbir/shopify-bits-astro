---
title: "A GraphQL checklist"
part: 8
eyebrow: "Part 8 of 8 · Checklist"
heading: "A GraphQL checklist"
lede: "You can ask for a shape, pass an id as a variable, tell a query error from userErrors, and see a tag you added show up on the product."
description: "The explorer, the product id, variables, the two errors, and a mutation you can see in the admin."
---
<h2>Before you leave the explorer</h2>
<ul>
<li><strong>The store is a development store with a product</strong>, and the GraphiQL app is installed with <code>read_products</code> and <code>write_products</code>.</li>
<li><strong>A query names the fields.</strong> The response follows that shape. <code>shop { name }</code> returns the store name.</li>
<li><strong>A product id is the whole <code>gid://shopify/Product/…</code> string.</strong> You copied it from <code>products(first: 5)</code>.</li>
<li><strong>The id sits in variables</strong>, and the query refers to <code>$id</code>.</li>
<li><strong>A field the schema does not have comes back as <code>errors</code></strong>, with no <code>data</code>.</li>
<li><strong>A mutation that ran and was refused comes back as <code>userErrors</code></strong>, and you read that list before you trust <code>node</code>.</li>
<li><strong><code>tagsAdd</code> with your id added <code>bits-practice</code></strong>, and the admin shows it.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../storefront/what-the-shopper-can-see/">The Storefront API</a>. That series runs a query from a page, with a public storefront token. The token can see what a shopper can see. It does not add tags.</p>
