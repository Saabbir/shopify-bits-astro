---
title: "Presets and where it can go"
part: 4
eyebrow: "Part 4 of 5 · The editor"
heading: "Presets and where it can go"
lede: "A preset is the entry in Add section, already filled with a heading and a few columns. enabled_on and disabled_on decide which templates and which groups offer it."
description: "A section needs a preset before the theme editor can add it. enabled_on is the allowlist. disabled_on is the denylist. A section uses one of them. limit is 1 or 2."
---
<h2>The preset is what gets added</h2>
<p>Without a preset, the section can still be written into a JSON template by hand, and the merchant cannot add or remove it. The template series covered that. A preset gives the editor a name to list and a starting set of blocks.</p>
<pre><code>"presets": [
  {
    "name": "Multicolumn",
    "category": "Text",
    "settings": { "heading": "Columns", "columns": 3 },
    "blocks": [
      { "type": "column" },
      { "type": "column" },
      { "type": "column" }
    ]
  }
]</code></pre>

<p><code>name</code> is required. <code>category</code> groups presets in the picker. Uncategorized presets are listed first, and names inside a category are alphabetical. Those <code>settings</code> and <code>blocks</code> are the new instance. Switching to another preset later does not rewrite <code>text</code>, <code>image_picker</code>, or <code>collection</code> settings that are already saved.</p>
<div class="note"><strong>A preset and a static section do different jobs</strong>A section with a preset is added from the editor, and each addition has its own settings. <code>{% section 'multicolumn' %}</code> renders it statically, and every static use of that filename shares one set of settings. The schema <code>default</code> object is for a static section you expect to install onto other themes. A section that ships with the theme puts its starting values on each setting's own <code>default</code>.</div>
<h2>Where the merchant is allowed to add it</h2>
<p>With neither <code>enabled_on</code> nor <code>disabled_on</code>, the section can be added on any template and in any section group. A section uses one of the two.</p>
<p><code>disabled_on</code> is the denylist. Everything is allowed except what you name. A column grid stays off the header, and stays available on pages and in the footer:</p>
<pre><code>"disabled_on": { "groups": ["header"] }</code></pre>
<p><code>enabled_on</code> is the allowlist. Only what you name is offered. Leave <code>templates</code> out and it is offered on no template. Leave <code>groups</code> out and it is offered in no group. A header section that should never appear in a page body says so:</p>
<pre><code>"enabled_on": { "groups": ["header"] }</code></pre>
<p><code>limit</code> accepts <code>1</code> or <code>2</code>. A header section uses <code>1</code>, so the merchant cannot stack a second one. Group types are <code>header</code>, <code>footer</code>, <code>aside</code>, and <code>custom.</code> plus the name from the group file. <code>"*"</code> means all templates, or all groups.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the preset, then add Multicolumn from the theme editor on the homepage. <code>index.json</code> should gain three column blocks.</li>
<li>Open the header group and try to add Multicolumn. With <code>disabled_on</code> set to the header, it should be absent from that picker and present on a page.</li>
<li>Set <code>"limit": 1</code> and add the section once. A second add on the same template should be refused.</li>
</ol>
