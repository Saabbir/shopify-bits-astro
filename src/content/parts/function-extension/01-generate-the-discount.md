---
title: "Generate the discount"
part: 1
eyebrow: "Part 1 of 4 · The function"
heading: "Generate the discount"
lede: "A Shopify Function is another extension on this app. You generate the Discount one. The older order, product, and shipping discount APIs are not this series."
description: "Generate a Discount function named bits-discount with JavaScript."
---
<h2>Discount, and the language</h2>
<p>From the <code>bits-practice</code> directory:</p>
<pre><code>shopify app generate extension --template discount --flavor vanilla-js --name bits-discount</code></pre>
<p>If the CLI does not recognize that template, run <code>shopify app generate extension</code> and choose <strong>Discount</strong>. Do not choose Order Discount, Product Discount, or Shipping Discount. Those three are deprecated. Name it <code>bits-discount</code> and choose JavaScript when it asks for a language.</p>
<p>The CLI writes <code>extensions/bits-discount</code>. Inside it, a GraphQL file is the input query, and a JavaScript file is the function. You do not deploy the app. <code>shopify app dev</code> is how this series previews it.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Generate the function. <code>extensions/bits-discount</code> should contain a <code>.graphql</code> file and a <code>.js</code> file.</li>
<li>Open <code>shopify.extension.toml</code> and read the target. It should be a Discount target, such as one that generates cart line discounts.</li>
<li>Leave both generated files unchanged for the next part. You are about to read them, not replace them.</li>
</ol>
