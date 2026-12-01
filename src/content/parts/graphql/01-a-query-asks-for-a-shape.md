---
title: "A query asks for a shape"
part: 1
eyebrow: "Part 1 of 8 · The shape"
heading: "A query asks for a shape"
lede: "Liquid already printed the product on the page. A GraphQL query asks the Admin API for a shape, and the answer contains the fields you named."
description: "A development store with one product, and a query that names the fields you want back."
---
<h2>The answer matches the question</h2>
<p>A query is a list of fields. Shopify fills in the ones you named and leaves the rest out. Ask for a product's title and you get the title. Ask for the title and the handle and you get both, nested the way you nested them.</p>
<pre><code>query {
  shop {
    name
  }
}</code></pre>
<p>That query asks for one field, <code>name</code>, on the <code>shop</code>. The response is the same shape, with the store's name in that spot. The Ajax series already drew the line this series stands on: theme JavaScript uses the Ajax API, and the Admin API stays on a server or in a tool that holds a token. The tool for this series is the GraphiQL app, on a development store. No token goes in a theme file.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Use the development store you have been previewing themes on. If you do not have one, create one from your Partner account, with the sample products Shopify offers.</li>
<li>In the admin, open Products and confirm at least one product is there. Add one if the list is empty, and give it a title you will recognize.</li>
<li>Leave that admin tab open. The next part installs the app that will run the query.</li>
</ol>
