---
title: "Your own line"
part: 3
eyebrow: "Part 3 of 5 · A change"
heading: "Your own line"
lede: "You add the product title above the rating the generator wrote. The block is on a product template, so product is the product the merchant is editing."
description: "Print product.title in the generated app block and confirm it in the theme editor."
---
<h2>One line in the generated block</h2>
<p>Open the Liquid file in <code>extensions/bits-theme/blocks</code>. Above the rating markup the generator wrote, add:</p>
<pre><code>&lt;p&gt;{{ product.title }}&lt;/p&gt;</code></pre>
<p>Save. The dev server rebuilds the extension. In the theme editor, the block should show that product's title and then the rating. If the title is blank, the block is on a template that has no product. Move it to the product template.</p>
<p>You are editing the extension, not the theme. The merchant's theme file stays as it was. Removing the app later removes the block, which is the point of shipping it this way.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the paragraph and save. The editor preview should show the product title.</li>
<li>Switch the editor to a different product that also has <code>demo.avg_rating</code> set. The title should change with the product.</li>
<li>Confirm you did not paste the block into a theme file under <code>sections/</code>.</li>
</ol>
