---
title: "Roles, gradients, and contrast"
part: 4
eyebrow: "Part 4 of 5 · The preview"
heading: "Roles, gradients, and contrast"
lede: "The role map is the preview the merchant trusts. A gradient is a background value, not a channel list. Contrast is still the A11y series: the scheme just has to make the pair possible."
description: "Map role.text to the text color and role.background to the background. A gradient uses the color_background value. Text on its background needs the contrast from the A11y series."
---
<h2>The preview reads the roles</h2>
<p><code>role.text</code> and <code>role.background</code> are required. The button roles are required too. They do not change which setting Liquid reads. They change the preview in the picker, and they are what the editor uses when it warns that a scheme is hard to read. Map <code>text</code> to the color that is actually drawn as text, and <code>on_primary_button</code> to the label that sits on <code>primary_button</code>.</p>
<p>A <code>color_background</code> can be a gradient. <code>.rgb</code> is the solid color. The gradient string is the setting itself. Inside the scheme's rule, after the custom properties, a scheme that has a gradient paints with it. A solid scheme keeps the shared rule, <code>background: rgb(var(--color-background))</code>.</p>
<pre><code>{%- if scheme.settings.background_gradient != blank -%}
  background: {{ scheme.settings.background_gradient }};
{%- endif -%}</code></pre>
<div class="note"><strong>The pair has to be readable</strong>The A11y series holds the ratios: 4.5 to 1 for text, 3 to 1 for large text and for the button's boundary. A white label on a white button is a scheme problem, and the role map is what lets the editor point at it. Fix the scheme. The section should not invent a second text color to compensate.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set a scheme's text and background to the same hex. The editor's scheme preview should flag the contrast. Restore a dark text on a light background.</li>
<li>Add a gradient on one scheme and leave another solid. The gradient scheme's band should show the gradient. The solid scheme should show the flat background.</li>
<li>Put the button label color on the button background. The label should disappear into the button. Point <code>on_primary_button</code> at <code>button_label</code> and the preview pill should show the label again.</li>
</ol>
