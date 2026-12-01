---
title: "A section checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A section checklist"
lede: "The file renders, the editor can add it, and a cleared setting leaves a sensible page. The wrapper, the ids, and the preset are the usual reasons a new section looks blank."
description: "One schema, unique setting ids, escaped text, unescaped richtext, shopify attributes on each block, and a preset before the section is offered in the editor."
---
<h2>Before the section is done</h2>
<ul>
<li><strong>One <code>{% schema %}</code>, and it is valid JSON.</strong> It is not nested in another tag. <code>name</code> is the editor title. <code>tag</code> is the wrapper, and the page already has its <code>main</code> from the layout.</li>
<li><strong>Setting ids are unique in the section.</strong> Block setting ids are unique in that block. <code>header</code> and <code>paragraph</code> have <code>content</code> and no id.</li>
<li><strong>Text is escaped. Richtext is left as HTML.</strong> A richtext <code>default</code> is wrapped in a <code>&lt;p&gt;</code>. A range has numeric <code>min</code>, <code>max</code>, and <code>default</code>. A select default is one of its values.</li>
<li><strong>A collection, product, or image setting is checked for blank.</strong> Printing a collection setting on its own prints the handle. <code>image_tag</code> keeps the merchant's alt and focal point.</li>
<li><strong>Each block carries <code>block.shopify_attributes</code>.</strong> The loop branches on <code>block.type</code>. <code>max_blocks</code> is at most 50.</li>
<li><strong>A preset exists if the merchant should add the section.</strong> Its blocks use types the schema defines. A static <code>{% section %}</code> shares one settings bag, so a repeatable section is added from the template instead.</li>
<li><strong>Where it can be added is deliberate.</strong> With neither key, it is offered on every template and in every group. <code>enabled_on</code> is the allowlist, and a side you leave out of it is offered nowhere. <code>disabled_on</code> removes the templates or groups you name. <code>limit</code> is <code>1</code> or <code>2</code>.</li>
</ul>
<p>Next on the path: <a href="../../snippets/a-file-you-can-render/">Snippets and the product card</a>.</p>
