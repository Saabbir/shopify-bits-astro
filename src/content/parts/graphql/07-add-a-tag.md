---
title: "Add a tag"
part: 7
eyebrow: "Part 7 of 8 · A mutation"
heading: "Add a tag"
lede: "The same mutation, with the product id you copied, adds one tag. The response includes the product's tags, and the admin shows the same tag."
description: "Run tagsAdd with your product id and read the tags back on the Product."
---
<h2>Write, then read the result</h2>
<p>Keep the mutation from the previous part. Change the variables to your product id. Ask for the title and the tags on the product, so the response shows the work.</p>
<pre><code>mutation addTags($id: ID!, $tags: [String!]!) {
  tagsAdd(id: $id, tags: $tags) {
    node {
      id
      ... on Product {
        title
        tags
      }
    }
    userErrors {
      message
    }
  }
}</code></pre>
<pre><code>{
  "id": "gid://shopify/Product/PASTE_YOUR_ID",
  "tags": ["bits-practice"]
}</code></pre>
<p><code>... on Product</code> is there because <code>node</code> is a generic object. The product fields are available once you say the node is a product. <code>userErrors</code> should be an empty list. <code>tags</code> should include <code>bits-practice</code> plus any tags the product already had. Adding the same tag again is safe. The list stays the list.</p>
<p>This is the write. <code>write_products</code> is the scope that allows it. If the response denies access, add that scope on the GraphiQL app and run the mutation again.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Run the mutation with your id. <code>userErrors</code> should be empty, and <code>tags</code> should include <code>bits-practice</code>.</li>
<li>Open the product in the admin and refresh. The tag should be on the product.</li>
<li>Run the <code>ProductById</code> query from the variables part on the same id. The title should match the mutation's title. The query reads. The mutation wrote.</li>
</ol>
