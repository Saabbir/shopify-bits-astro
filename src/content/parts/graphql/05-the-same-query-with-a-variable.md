---
title: "The same query with a variable"
part: 5
eyebrow: "Part 5 of 8 · Variables"
heading: "The same query with a variable"
lede: "The product id moves out of the query and into a variables box. The query stays the same when you ask about a different product."
description: "Pass $id as an ID! variable and read one product, including its first variants."
---
<h2>The query names the variable</h2>
<p>The query declares <code>$id</code>, and says it is an <code>ID!</code>. The <code>!</code> means the variable is required. <code>product(id: $id)</code> uses it. The value lives in the variables pane, as JSON, under the same name.</p>
<pre><code>query ProductById($id: ID!) {
  product(id: $id) {
    id
    title
    handle
    variants(first: 10) {
      nodes {
        id
        title
      }
    }
  }
}</code></pre>
<pre><code>{
  "id": "gid://shopify/Product/PASTE_YOUR_ID"
}</code></pre>
<p>Paste the id you copied, including <code>gid://shopify/Product/</code>. The variants come back as another connection. Ten is enough for this product. Each variant has its own id, which is a <code>gid://shopify/ProductVariant/…</code> string, separate from the product id.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Put the query in the query pane and the JSON in the variables pane. Run it. The title should be the product you copied.</li>
<li>Change the id in the variables to a second product from the previous list, and run it again. The query text should stay put.</li>
<li>Delete the variables and run it. The app should stop you, because <code>$id</code> is required and has no value.</li>
</ol>
