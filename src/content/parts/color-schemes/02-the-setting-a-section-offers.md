---
title: "The setting a section offers"
part: 2
eyebrow: "Part 2 of 5 · The picker"
heading: "The setting a section offers"
lede: "The section does not ask for a background and a text color. It asks which scheme to use. The value is the scheme object, and printing it on its own prints the id."
description: "A color_scheme setting returns the scheme object. Print it and you get the id. Colors are on scheme.settings. The setting is nil until the group exists in the theme data."
---
<h2>One picker, the whole set</h2>
<p class="file">sections/multicolumn.liquid</p>

<pre><code>{
  "type": "color_scheme",
  "id": "color_scheme",
  "label": "Color scheme",
  "default": "scheme-1"
}</code></pre>

<p><code>{{ section.settings.color_scheme }}</code> prints the id, the same way a collection setting prints a handle. The colors are on <code>.settings</code>, named by the definition: <code>section.settings.color_scheme.settings.background</code> and <code>.text</code>. A <code>color</code> entry has <code>.rgb</code>, the space-separated channels from the CSS series. A <code>color_background</code> entry prints a background value, a hex or a gradient.</p>
<p>The same setting works on a block and in the theme settings. It does not work on an app block. An app block drawn inside a section inherits the variables the section already set, which is the next part.</p>
<div class="note"><strong>Nil until the group has data</strong>With no <code>color_scheme_group</code> saved in <code>settings_data.json</code>, the setting is nil. An empty or unknown value falls back to the setting's <code>default</code>, then to the first scheme in the group. Read colors only after a blank check, the same way a collection setting is checked.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the setting to a section and choose the dark scheme in the editor. Print <code>section.settings.color_scheme</code>. The page should show that scheme's id.</li>
<li>Print <code>section.settings.color_scheme.settings.text</code>. It should be the text color from that scheme, not from the section.</li>
<li>Remove the group from the theme settings and reload the editor. The picker should have nothing to offer, and the setting should be blank.</li>
</ol>
