---
title: "LiquidDoc, migrating, and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Maintaining"
heading: "Documenting with LiquidDoc, migrating, and a checklist"
lede: "A theme with forty blocks and sixty snippets needs to explain itself. LiquidDoc puts that explanation in the file, where editors and linters can use it."
description: "A theme with forty blocks and sixty snippets needs to explain itself. LiquidDoc puts that explanation in the file, where editors and linters can use it."
---
<h2>The <code>{% doc %}</code> tag</h2>
<p class="file">snippets/price.liquid</p>

<pre><code>{% doc %}
  Renders a product's price, with the compare-at price struck through when on sale.

  @param {product} product - The product to show
  @param {boolean} [show_unit_price] - Also show the unit price, if the product has one

  @example
  {% render 'price', product: product, show_unit_price: true %}
{% enddoc %}</code></pre>

<ul>
<li><strong>Nothing inside <code>{% doc %}</code> is rendered.</strong> Liquid inside it is parsed but not run.</li>
<li><strong><code>@param {type} name - description</code></strong> documents each input; square brackets mark it optional.</li>
<li><strong><code>@example</code></strong> shows how to call it.</li>
</ul>
<p>Shopify's docs say the tag powers code completion, linting and inline documentation in its tooling. So a developer typing <code>{% render 'price',</code> gets told which parameters exist, and a missing required one can be flagged before it ships.</p>
<h2>Migrating a section to theme blocks</h2>
<ol class="steps">
<li><strong>List the section's blocks</strong> and find which already exist as theme blocks (Heading, Text, Button usually do).</li>
<li><strong>Move the rest into <code>blocks/</code></strong>, private (<code>_</code>) if they only make sense in this section.</li>
<li><strong>Replace the loop</strong> with <code>{% content_for 'blocks' %}</code>, and the schema's block list with <code>"@theme"</code> or targeted types.</li>
<li><strong>Move fixed parts to static blocks</strong> if merchants should style but not remove them.</li>
<li><strong>Swap snippet arguments for <code>closest</code></strong> where blocks need a resource.</li>
<li><strong>Plan for existing content.</strong> Templates that used the old section's blocks need re-saving or a migration; test on a duplicate theme first.</li>
</ol>
<h2>A tag to watch</h2>
<p>Shopify has a developer preview of a <code>{% block %}</code> tag that lets a template render a theme block directly, with its settings given in code. It's a preview: check its status before using it in a client theme.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>Every block can be selected in the theme editor (it has <code>block.shopify_attributes</code>).</li>
<li>Public blocks appear in the picker where expected; private blocks only where targeted.</li>
<li>Presets create the full arrangement, with the right settings.</li>
<li>Static blocks can be hidden and restyled, but not removed or moved.</li>
<li>Blocks in a product grid show each card's own product, including app blocks.</li>
<li>Theme Check passes, including LiquidDoc warnings.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Reusable blocks go in <code>blocks/</code></strong>; a section supports theme blocks or its own, never both.</li>
<li><strong>Accept with <code>"@theme"</code>, <code>"@app"</code> or targeted types;</strong> render with <code>{% content_for 'blocks' %}</code>.</li>
<li><strong>Always output <code>{{ block.shopify_attributes }}</code>.</strong></li>
<li><strong>Presets</strong> make blocks pickable and can ship nested arrangements.</li>
<li><strong>Prefix one-parent blocks with <code>_</code>.</strong></li>
<li><strong>Static blocks</strong> for fixed parts; their <code>id</code> is a literal.</li>
<li><strong>Blocks don't take variables</strong>: use <code>closest</code>, and pass it down at every level.</li>
<li><strong>Document snippets and blocks with <code>{% doc %}</code>.</strong></li>
</ul>
<p>That's the series. Next on the path: <a href="../../accessibility/what-the-theme-is-responsible-for/">Accessibility</a>.</p>
