---
title: "The rating metafield"
part: 2
eyebrow: "Part 2 of 5 · Preview"
heading: "The rating metafield"
lede: "The generated block reads a product metafield. You create that definition, set a value on one product, and add the block in the theme editor."
description: "Create the demo.avg_rating integer metafield, set it, and preview the app block."
---
<h2>What the sample expects</h2>
<p>In the development store admin, open <strong>Settings → Custom data → Products</strong> and add a definition:</p>
<div class="tablewrap"><table>
<thead><tr><th>Field</th><th>Value</th></tr></thead>
<tbody>
<tr><td>Name</td><td>Average rating</td></tr>
<tr><td>Namespace and key</td><td><code>demo.avg_rating</code></td></tr>
<tr><td>Type</td><td>Integer</td></tr>
</tbody>
</table></div>
<p>Open one product and set that metafield to a number, such as <code>4</code>. Then, from the app directory, start <code>shopify app dev</code> if it is not running. The CLI prints a theme-editor URL. Open it. The preview uses a host theme, and the command can upload Dawn when you have not named one. In the editor, add the app's block to a product section and save.</p>
<p>The block should show the rating you stored. This preview works in Chrome. The <a href="https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/build">theme app extension tutorial</a> is the page this part follows.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set <code>demo.avg_rating</code> on one product.</li>
<li>Open the theme editor from the CLI output and add the app block.</li>
<li>The rating on the product should match the number you stored. A product with no value should not show a made-up rating.</li>
</ol>
