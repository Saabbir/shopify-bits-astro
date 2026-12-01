---
title: "The explorer on your store"
part: 2
eyebrow: "Part 2 of 8 · The app"
heading: "The explorer on your store"
lede: "Shopify's GraphiQL app runs a query against your development store. You install it once, with access to products, and open it from Apps."
description: "Install the GraphiQL app with read_products and write_products, then open it from the admin."
---
<h2>Install it on this store</h2>
<p>Open <a href="https://shopify.dev/docs/apps/build/apis/graphql-admin/api-exploration/admin-graphiql-explorer">GraphiQL for the Admin API</a> and use <strong>Install the GraphiQL app</strong>. That link is <a href="https://shopify-graphiql-app.shopifycloud.com/">Shopify's GraphiQL app</a>. Choose the development store from the previous part.</p>
<p>The install screen lists access scopes. Turn on <code>read_products</code> and <code>write_products</code>. Leave the other scopes off. This series reads a product and adds one tag. A scope you do not need, especially an orders scope, can make the install fail.</p>
<p>After it installs, in the Shopify admin go to <strong>Apps</strong> and open <strong>Shopify GraphiQL App</strong>. The left side is the query. The right side is the response. A Docs button lists every field the API will accept.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Install the app on the development store, with the two product scopes and no others.</li>
<li>Open it from Apps. You should see an empty query pane and a place for the result.</li>
<li>Open Docs and search for <code>shop</code>. <code>name</code> should be one of its fields. That is the field the next part asks for.</li>
</ol>
