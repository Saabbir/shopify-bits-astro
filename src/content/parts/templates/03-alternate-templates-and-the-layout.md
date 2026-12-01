---
title: "Alternate templates and the layout"
part: 3
eyebrow: "Part 3 of 5 · Which file"
heading: "Alternate templates and the layout"
lede: "product.json is the default. product.preorder.json is an alternate, and a product uses it only when someone assigns that template in the admin. The layout key decides which document wraps it."
description: "An alternate template is a suffix on the filename. layout defaults to theme.liquid. layout false skips the layout, and the theme editor cannot customize that template."
---
<h2>The suffix is the alternate</h2>
<p>The Liquid series reads <code>template.name</code> and <code>template.suffix</code>. This is the file those values come from. <code>templates/product.json</code> has the name <code>product</code> and no suffix. <code>templates/product.preorder.json</code> has the name <code>product</code> and the suffix <code>preorder</code>.</p>
<p>The URL does not choose the alternate. The product, the collection, or the page has a template selected in the admin, and a blank selection means the default file. Two products can share <code>/products/...</code> and render different JSON files.</p>
<p class="file">templates/product.preorder.json</p>

<pre><code>{
  "sections": {
    "main": {
      "type": "main-product",
      "settings": { "show_vendor": false }
    }
  },
  "order": ["main"]
}</code></pre>

<p>A theme can hold 1,000 JSON templates. Past that, a new one will not save. A gift card, <code>robots.txt</code>, <code>agents.md</code>, <code>llms.txt</code>, and <code>llms-full.txt</code> cannot be JSON templates. Those stay Liquid files, because they are not pages a merchant builds out of sections.</p>
<h2>Which layout wraps it</h2>
<p><code>layout</code> is optional. When it is missing, the template renders through <code>layout/theme.liquid</code>. A name such as <code>password</code> renders <code>layout/password.liquid</code> instead, which is how the password page keeps its own document.</p>
<p class="file">templates/password.json</p>

<pre><code>{
  "layout": "password",
  "sections": {
    "main": { "type": "main-password" }
  },
  "order": ["main"]
}</code></pre>

<p><code>"layout": false</code> prints the template with no layout around it. That template cannot be customized in the theme editor, so it is the wrong choice for any page a merchant should be able to edit. A layout that does render a page still includes <code>content_for_header</code> and <code>content_for_layout</code>. <code>theme.liquid</code> cannot be saved without them.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Duplicate <code>product.json</code> as <code>product.preorder.json</code>. In the admin, assign Preorder to one product and leave another on the default.</li>
<li>Open both product URLs. Only the assigned product should use the alternate. <code>template.suffix</code> on that page should be <code>preorder</code>.</li>
<li>Set <code>"layout": false</code> on a copy and open the theme editor on that template. Customizing it should be unavailable. Remove the key.</li>
</ol>
