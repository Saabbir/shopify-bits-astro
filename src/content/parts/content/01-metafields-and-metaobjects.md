---
title: "Metafields and metaobjects"
part: 1
eyebrow: "Part 1 of 5 · The basics"
heading: "Metafields and metaobjects"
lede: "A product has a title, a description and a price. Everything else a client asks for (care instructions, a size chart, ingredients, an FAQ) lives in metafields and metaobjects."
description: "A product has a title, a description and a price. Everything else a client asks for (care instructions, a size chart, ingredients, an FAQ) lives in metafields and metaobjects."
---
<h2>Two ideas</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Metafield</th><th>Metaobject</th></tr>
<tr><td>Is</td><td>One extra field on something that exists: a product, a variant, a collection</td><td>Your own content type, with its own fields and entries</td></tr>
<tr><td>Example</td><td>A product's "Care instructions"</td><td>"Size chart", with a title, a table and an image</td></tr>
<tr><td>Belongs to</td><td>One product</td><td>Nothing; many products can point to the same entry</td></tr>
<tr><td>In Liquid</td><td><code>product.metafields.custom.care</code></td><td><code>metaobjects.size_chart['shirts']</code>, or through a reference metafield</td></tr>
</table></div>
<p>They work best together: a product metafield of type "metaobject reference" points at one size chart, so twenty shirts share one chart, and fixing a typo fixes it everywhere.</p>
<h2>Reading a metafield</h2>

<pre><code>{{ product.metafields.custom.care_instructions.value }}</code></pre>

<p><code>custom</code> is the namespace, <code>care_instructions</code> the key. Always add <code>.value</code>: it gives you the value in a useful form. For a single line of text that's a string; for a list it's an array; for a product reference it's a real product object; for a metaobject reference it's the metaobject.</p>
<div class="tablewrap"><table>
<tr><th>Metafield type</th><th><code>.value</code> gives</th><th>Output with</th></tr>
<tr><td>Single line text</td><td>A string</td><td><code>{{ … .value }}</code></td></tr>
<tr><td>Rich text</td><td>Structured content</td><td><code>{{ metafield | metafield_tag }}</code></td></tr>
<tr><td>List of single line text</td><td>An array</td><td><code>{{ … .value | join: ', ' }}</code></td></tr>
<tr><td>File (image)</td><td>An image</td><td><code>image_url</code> + <code>image_tag</code></td></tr>
<tr><td>Product, or list of products</td><td>Product objects</td><td>Loop and render cards</td></tr>
<tr><td>Metaobject reference</td><td>A metaobject</td><td>Read its fields</td></tr>
</table></div>
<h2>Merchants first, code second</h2>
<div class="note"><strong>Definitions, not guesswork</strong>Merchants create metafield and metaobject <em>definitions</em> in the admin (Settings → Metafields and metaobjects). A definition fixes the type, so the admin shows the right editor and the theme always gets the same shape. Agree the namespace, key and type with the client before writing Liquid.</div>
<p>For metaobjects to be readable in the theme, their definition needs storefront access turned on. If a metaobject prints nothing, check that first.</p>
