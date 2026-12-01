---
title: "App blocks and theme blocks"
part: 2
eyebrow: "Part 2 of 4 · Blocks"
heading: "App blocks and theme blocks"
lede: "A section accepts theme blocks or its own blocks. To accept app blocks it lists @app. It does not list both a private block list and theme blocks."
description: "The blocks array includes @app. A section does not mix its own blocks with theme blocks."
---
<h2>Leave a slot</h2>
<pre><code>"blocks": [
  { "type": "@app" }
]</code></pre>
<p>That section can hold app blocks and nothing else you defined. A section that already has its own blocks, such as multicolumn, can add <code>{ "type": "@app" }</code> beside the column block. What it cannot do is also accept theme blocks. The <a href="../../blocks/section-blocks-vs-theme-blocks/">Theme blocks</a> series is the rule: a section uses its own blocks, or <code>@theme</code>, and those two are not combined. <code>@app</code> can sit with the section's own blocks.</p>
<p>Inside the loop, <code>@app</code> has no branch you write. Shopify renders the app's markup when the block type is the app's. Your loop still prints <code>block.shopify_attributes</code> on the wrapper so the editor can select it.</p>
<pre><code>{%- for block in section.blocks -%}
  &lt;div {{ block.shopify_attributes }}&gt;
    {%- case block.type -%}
      {%- when 'column' -%}
        ...
      {%- when '@app' -%}
        {%- render block -%}
    {%- endcase -%}
  &lt;/div&gt;
{%- endfor -%}</code></pre>
<p>When the section's blocks are only <code>@theme</code> and <code>@app</code>, <code>{% content_for 'blocks' %}</code> renders both, and you do not write the case. Color scheme settings are not available inside an app block. The app inherits the CSS variables the color scheme series printed on an ancestor.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add @app to a section that has its own blocks. An app block should be offered.</li>
<li>Select the app block in the editor. The wrapper with shopify attributes should be the target.</li>
<li>Confirm the app's text uses the section's color variables rather than a scheme setting of its own.</li>
</ol>

