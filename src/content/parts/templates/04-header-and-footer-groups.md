---
title: "Header and footer groups"
part: 4
eyebrow: "Part 4 of 5 · Groups"
heading: "Header and footer groups"
lede: "The header is not a section tag in the layout. It is a JSON file of sections, rendered by the sections tag, and the merchant can reorder it without touching a template."
description: "header-group.json and footer-group.json live in sections and are rendered from the layout. They are not part of content_for_layout. Each group holds up to 25 sections."
---
<h2>A group is a list, same as a template</h2>
<p>The file lives next to the section files, and the tag names it without <code>.json</code>.</p>
<p class="file">sections/header-group.json</p>

<pre><code>{
  "type": "header",
  "name": "Header",
  "sections": {
    "announcement": { "type": "announcement-bar" },
    "header": { "type": "header" }
  },
  "order": ["announcement", "header"]
}</code></pre>

<p class="file">layout/theme.liquid</p>

<pre><code>{% sections 'header-group' %}
&lt;main id="MainContent" tabindex="-1"&gt;
  {{ content_for_layout }}
&lt;/main&gt;
{% sections 'footer-group' %}</code></pre>

<p><code>type</code> is <code>header</code>, <code>footer</code>, <code>aside</code>, or a custom type written <code>custom.</code> plus a name of your own. <code>name</code> is required and stays under 50 characters. Most themes need the header and the footer, and nothing else. A group can be empty, and it still needs both <code>sections</code> and <code>order</code>.</p>
<p>The limits match a template: 25 sections, 50 blocks each. Ids are alphanumeric and unique inside the group. You cannot reuse a section instance from <code>product.json</code> here. It is a different list. <code>"disabled": true</code> keeps a section in the file, and in the editor, without printing it.</p>
<div class="note"><strong><code>section</code> is one file. <code>sections</code> is the group</strong><code>{% section 'header' %}</code> renders a single section at that spot. The merchant cannot add an announcement bar beside it, or drag it. <code>{% sections 'header-group' %}</code> renders the list, and the theme editor can add, remove, and reorder. The Page speed series wants that announcement bar in the first HTML. This file is where it goes, above the header section, not injected later by a script.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the announcement section to <code>header-group.json</code> ahead of <code>header</code> in <code>order</code>. It should show on the home page, a collection, and a product.</li>
<li>View source. The announcement should be before <code>&lt;main</code>, not inside it.</li>
<li>In the theme editor, hide that section. The JSON should gain <code>"disabled": true</code>, and the bar should disappear without the section being deleted.</li>
</ol>
