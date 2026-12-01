---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "A blank message hides the bar. The newsletter is a checkbox the merchant turns on. The section is offered in the header group."
description: "enabled_on the header group. A blank text setting renders nothing."
---
<h2>A line, or nothing</h2>
<pre><code>{%- if section.settings.text != blank -%}
  &lt;div class="announcement" data-announcement&gt;
    &lt;p&gt;{{ section.settings.text | escape }}&lt;/p&gt;
    &lt;button type="button" data-announcement-close&gt;{{ 'accessibility.close' | t }}&lt;/button&gt;
  &lt;/div&gt;
{%- endif -%}
{% schema %}
{
  "name": "Announcement",
  "enabled_on": { "groups": ["header"] },
  "settings": [
    { "type": "text", "id": "text", "label": "Text", "default": "Free shipping over a set amount" },
    { "type": "checkbox", "id": "newsletter", "label": "Show newsletter signup", "default": false }
  ]
}
{% endschema %}</code></pre>
<p><code>enabled_on</code> with a group and no templates offers the section in that group only. A blank text setting means the merchant cleared the message. Render nothing. An empty bar still takes height if you leave the wrapper.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Clear the text. The bar should take no height.</li>
<li>Confirm the section is not offered on a product template's body.</li>
<li>Turn the newsletter on. The form should appear under the line.</li>
</ol>

