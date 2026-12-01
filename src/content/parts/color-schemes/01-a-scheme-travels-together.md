---
title: "A scheme travels together"
part: 1
eyebrow: "Part 1 of 5 · The group"
heading: "A scheme travels together"
lede: "A section that offers five separate color pickers makes the merchant rebuild the same palette on every section. A color scheme is that palette, edited once, and chosen by name."
description: "color_scheme_group lives in settings_schema.json. It defines the colors that belong together: background, text, button, and button label."
---
<h2>One definition, many saved palettes</h2>
<p>The CSS series printed a single color setting onto one section. A scheme is the set. The group is declared once, in the theme settings, and the merchant can save several of them: a light page, a dark band, an accent card.</p>
<p class="file">config/settings_schema.json</p>

<pre><code>{
  "name": "Colors",
  "settings": [
    {
      "type": "color_scheme_group",
      "id": "color_schemes",
      "definition": [
        { "type": "color", "id": "background", "label": "Background", "default": "#FFFFFF" },
        { "type": "color_background", "id": "background_gradient", "label": "Background gradient" },
        { "type": "color", "id": "text", "label": "Text", "default": "#121212" },
        { "type": "color", "id": "button", "label": "Button", "default": "#121212" },
        { "type": "color", "id": "button_label", "label": "Button label", "default": "#FFFFFF" }
      ],
      "role": {
        "background": { "solid": "background", "gradient": "background_gradient" },
        "text": "text",
        "primary_button": "button",
        "on_primary_button": "button_label",
        "primary_button_border": "button",
        "secondary_button": "background",
        "on_secondary_button": "text",
        "secondary_button_border": "text",
        "links": "text",
        "icons": "text"
      }
    }
  ]
}</code></pre>

<p>The group can only live in <code>settings_schema.json</code>. Its id, <code>color_schemes</code>, is the object Liquid loops later. Each entry in <code>definition</code> is a <code>color</code> or a <code>color_background</code>. <code>role</code> tells the theme editor which of those entries is the background, the text, and the button in the little preview. Part 4 is why a wrong role makes that preview lie.</p>
<div class="note"><strong>The id has to match a saved scheme</strong>A section's default, such as <code>scheme-1</code>, is the id of a scheme in the theme settings. An id that matches nothing falls through to the first scheme in the group. Open the color settings and use an id that is actually there.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add the group and open the theme editor's color settings. You should be able to add a second scheme and edit its background and text.</li>
<li>Change the background of the first scheme. The preview swatch beside it should change with it.</li>
<li>Point <code>role.text</code> at <code>button</code> and look at the preview again. The sample text should pick up the button color. Point it back at <code>text</code>.</li>
</ol>
