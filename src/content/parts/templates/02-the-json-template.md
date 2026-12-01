---
title: "The JSON template"
part: 2
eyebrow: "Part 2 of 5 · The template"
heading: "The JSON template"
lede: "A JSON template is a list of section instances and the order to print them. It is data. Liquid in that file is a syntax error, and so is a comment."
description: "templates/product.json lists section ids, types, and order. The type is a filename. The id is alphanumeric. A theme cannot also have product.liquid."
---
<h2>Sections, then the order</h2>
<p>The file needs a <code>sections</code> object and an <code>order</code> array. <code>order</code> is the sequence inside <code>content_for_layout</code>. A section that is in <code>sections</code> and missing from <code>order</code> is not printed. An id in <code>order</code> that is not in <code>sections</code> is an error.</p>
<p class="file">templates/product.json</p>

<pre><code>{
  "sections": {
    "main": {
      "type": "main-product",
      "settings": {
        "show_vendor": true
      }
    },
    "recommendations": {
      "type": "product-recommendations"
    }
  },
  "order": ["main", "recommendations"]
}</code></pre>

<p><code>type</code> is the section filename without <code>.liquid</code>. <code>main</code> is the instance id. It has to be unique in this file, and it does not have to match the filename, so the same <code>main-product</code> section can be the <code>main</code> instance here and a different id on another template. <code>settings</code> is what the merchant saved for this instance. A setting you leave out uses the default from the section schema, which is a later series.</p>
<p>A template can hold 25 sections. Each of those sections can hold 50 blocks. There is no markup between the sections, so the space between the product and the recommendations is CSS, or it is empty.</p>
<div class="note"><strong>One file, one format</strong>If <code>templates/product.liquid</code> exists, you cannot add <code>templates/product.json</code>. Shopify will not keep both. JSON is the one merchants can reorder in the theme editor. A section with no preset can still be written into this file by hand, and the merchant cannot add or remove that section in the editor. Presets belong to the section file.</div>
<h2>What you leave out</h2>
<p>Leave <code>wrapper</code> unset. The layout already wraps these sections in <code>main</code>. A wrapper of <code>main</code> on the template puts a second <code>main</code> inside the first.</p>
<p>Leave <code>custom_css</code> alone. The theme editor stores a merchant's custom CSS on the section instance under that key. The theme does not invent it, and it does not rewrite it.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>In the theme editor, drag the recommendations section above the product. <code>order</code> in <code>product.json</code> should list <code>recommendations</code> first.</li>
<li>Add a <code>//</code> comment to the JSON and try to save. The file should be rejected. Remove the comment.</li>
<li>Change the recommendations <code>type</code> to a filename that is not in the <code>sections</code> folder. Saving should fail, because a template cannot point at a section the theme does not have. Put <code>product-recommendations</code> back.</li>
</ol>
