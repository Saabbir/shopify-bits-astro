---
title: "The shop's name"
part: 3
eyebrow: "Part 3 of 8 · First query"
heading: "The shop's name"
lede: "The first query asks for one field. The response comes back in the same shape, with your store's name filled in."
description: "Run query { shop { name } } in the GraphiQL app and read the JSON that comes back."
---
<h2>Run the smallest query</h2>
<p>Replace whatever is in the query pane with this, and run it.</p>
<pre><code>query {
  shop {
    name
  }
}</code></pre>
<p>The response looks like the query. <code>data</code> holds the answer. <code>shop</code> is the object you asked for. <code>name</code> is the field, and its value is the store's name from the admin.</p>
<pre><code>{
  "data": {
    "shop": {
      "name": "Your store's name"
    }
  }
}</code></pre>
<p>The operation kind is a query, which reads. Nothing in the admin changes when this runs. If the pane already has an example query, delete it first so you are running this one.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Run the query. The name in the response should match the store name in the admin.</li>
<li>Remove <code>name</code> and run it again. The app should refuse, because <code>shop</code> then asks for no fields.</li>
<li>Put <code>name</code> back. The next part asks for products in the same pane.</li>
</ol>
