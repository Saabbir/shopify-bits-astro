---
title: "Generate the extension"
part: 1
eyebrow: "Part 1 of 5 · The block"
heading: "Generate the extension"
lede: "shopify app generate extension adds a theme app extension to bits-practice. The CLI writes the Liquid. You do not start a new extension by hand."
description: "From the app directory, generate a theme app extension named bits-theme."
---
<h2>Same app, new directory</h2>
<p>Stop is optional. From the <code>bits-practice</code> directory:</p>
<pre><code>shopify app generate extension</code></pre>
<p>Choose <strong>Theme app extension</strong>. Name it <code>bits-theme</code>. The CLI adds <code>extensions/bits-theme/</code> with <code>blocks</code>, <code>assets</code>, <code>snippets</code>, and <code>shopify.extension.toml</code>. The generated block is a product rating. It reads a product metafield, and the next part creates that metafield so the sample has something to show.</p>
<p>The theme path already covered where an app is allowed to render: a block the merchant places, or an embed. This extension is that block, owned by the app you just installed.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Generate the extension. <code>extensions/bits-theme/blocks</code> should contain a Liquid file.</li>
<li>Open that file. You should see a rating, and a metafield in the <code>demo</code> namespace.</li>
<li>Leave the generated files in place. The next part fills the metafield the sample expects.</li>
</ol>
