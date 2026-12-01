---
title: "Two kinds of error"
part: 6
eyebrow: "Part 6 of 8 · Errors"
heading: "Two kinds of error"
lede: "A field the API does not have fails before the query runs. A mutation that runs and cannot do the work returns userErrors, with data still in the response."
description: "A bad field produces errors. tagsAdd on a missing product returns userErrors and a null node."
---
<h2>A field that is not in the schema</h2>
<p>Ask for a field <code>shop</code> does not have.</p>
<pre><code>query {
  shop {
    namee
  }
}</code></pre>
<p>GraphiQL underlines it before you run, because Docs and the schema agree there is no <code>namee</code>. If you run it anyway, the response has an <code>errors</code> list and no <code>data</code>. The query never reached your store. Fix the field name. The shop name query from part 3 works again.</p>
<h2>A mutation that ran, and could not finish</h2>
<p>Put the query pane back to a mutation, and point it at a product id that does not exist. Use your real query structure with this variables JSON.</p>
<pre><code>mutation addTags($id: ID!, $tags: [String!]!) {
  tagsAdd(id: $id, tags: $tags) {
    node {
      id
    }
    userErrors {
      message
    }
  }
}</code></pre>
<pre><code>{
  "id": "gid://shopify/Product/12345",
  "tags": ["bits-practice"]
}</code></pre>
<p>This one runs. The response still has <code>data</code>. <code>node</code> is null, and <code>userErrors</code> contains a message that the product does not exist. That list is how you know the mutation was understood and then refused. An empty <code>userErrors</code> list is the success case, which is the next part. Check <code>userErrors</code> every time you write a mutation. A response that only shows <code>data</code> can still have failed.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Run the <code>namee</code> query. Confirm the response has <code>errors</code> and no shop name.</li>
<li>Run <code>tagsAdd</code> with the fake id. <code>userErrors</code> should explain that the product does not exist, and <code>node</code> should be null.</li>
<li>Open the product in the admin. Its tags should be unchanged, because the mutation refused.</li>
</ol>
