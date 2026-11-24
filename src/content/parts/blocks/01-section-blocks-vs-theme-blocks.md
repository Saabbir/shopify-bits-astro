---
title: "Section blocks vs. theme blocks"
part: 1
eyebrow: "Part 1 of 6 · The basics"
heading: "Section blocks vs. theme blocks"
lede: "For years, blocks lived inside sections: a slideshow's slides, a product page's buy button. Newer themes move blocks into their own files, so one block can be used in any section and blocks can sit inside other blocks."
description: "For years, blocks lived inside sections: a slideshow's slides, a product page's buy button. Newer themes move blocks into their own files, so one block can be used in any section and blocks can sit inside other blocks."
---
<h2>Two kinds of block</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Section blocks</th><th>Theme blocks</th></tr>
<tr><td>Defined in</td><td>The section's own <code>{% schema %}</code></td><td>Their own file in <code>blocks/</code>, like <code>blocks/text.liquid</code></td></tr>
<tr><td>Usable in</td><td>Only that section</td><td>Any section or block that accepts them</td></tr>
<tr><td>Can contain blocks</td><td>No</td><td>Yes: theme blocks nest</td></tr>
<tr><td>Rendered with</td><td>A <code>for block in section.blocks</code> loop and a <code>case</code></td><td><code>{% content_for 'blocks' %}</code></td></tr>
</table></div>
<p>Most series on this site used section blocks (collapsible tabs, menu promos, hotspots), because that's what most existing themes have. Shopify's newer reference theme, Horizon, is built almost entirely from theme blocks, and new themes increasingly follow it.</p>
<h2>Why it matters</h2>
<p>With section blocks, a "Text" block written for the image banner can't be reused in the featured collection; each section copies its own. With theme blocks, there's one <code>blocks/text.liquid</code>, and every section that accepts theme blocks can use it. Fix it once, and it's fixed everywhere.</p>
<p>Nesting changes what merchants can build: a "Group" block containing a heading, a text block and two buttons, arranged in the theme editor without a developer.</p>
<h2>A section that accepts theme blocks</h2>
<p class="file">sections/custom-section.liquid</p>

<pre><code>&lt;div class="custom-section"&gt;
  {% content_for 'blocks' %}
&lt;/div&gt;

{% schema %}
{
  "name": "Custom section",
  "blocks": [{ "type": "@theme" }, { "type": "@app" }],
  "presets": [{ "name": "Custom section" }]
}
{% endschema %}</code></pre>

<ul>
<li><strong><code>"@theme"</code></strong> accepts any theme block from the <code>blocks/</code> folder.</li>
<li><strong><code>"@app"</code></strong> accepts app blocks, so apps can add things here too.</li>
<li><strong><code>{% content_for 'blocks' %}</code></strong> renders the blocks the merchant added, in the order saved in the JSON template. No loop, no <code>case</code>.</li>
</ul>
<div class="note"><strong>One or the other</strong>Shopify's docs are clear that a section either defines its own blocks or supports theme blocks, never both. Converting a section is all or nothing.</div>
