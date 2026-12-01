---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "Each menu setting can be blank. A blank menu renders no column. Payment icons follow the shop's enabled types."
description: "link_list settings, a newsletter checkbox, and enabled_on the footer group."
---
<h2>Menus the merchant picks</h2>
<pre><code>{% schema %}
{
  "name": "Footer",
  "enabled_on": { "groups": ["footer"] },
  "settings": [
    { "type": "link_list", "id": "menu", "label": "Menu", "default": "footer" },
    { "type": "link_list", "id": "menu_2", "label": "Second menu" },
    { "type": "checkbox", "id": "show_payments", "label": "Show payment icons", "default": true }
  ]
}
{% endschema %}</code></pre>
<p>A <code>link_list</code> with a default of <code>footer</code> uses that menu handle when the theme is installed, if the menu exists. A second menu with no default stays blank, and a blank list renders no heading and no links. Do not print an empty column.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Leave the second menu empty. One column should show.</li>
<li>Point the first menu at a menu with three links. Three links should show.</li>
<li>Turn payment icons off. The row of marks should disappear. The copyright should stay.</li>
</ol>

