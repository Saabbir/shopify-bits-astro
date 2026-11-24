---
title: "Building the picker"
part: 3
eyebrow: "Part 3 of 6 · The picker"
heading: "Building the picker with <code>options_with_values</code>"
lede: "The new picker loops over options and their values, and every value already knows whether it's selected, whether it can be bought, and which variant it leads to."
description: "The new picker loops over options and their values, and every value already knows whether it's selected, whether it can be bought, and which variant it leads to."
---
<h2>The <code>product_option_value</code> object</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>id</code></td><td>The option value's ID. This is what you send back to Shopify (Part 4).</td></tr>
<tr><td><code>name</code></td><td>The label, like "Navy"</td></tr>
<tr><td><code>selected</code></td><td>Whether it's the current choice</td></tr>
<tr><td><code>available</code></td><td>Whether it can be bought, given the values chosen for the options <em>before</em> it</td></tr>
<tr><td><code>variant</code></td><td>The variant this value leads to with the other current choices, if one exists</td></tr>
<tr><td><code>swatch</code></td><td>Colour or image data, if set up (Color swatches series)</td></tr>
<tr><td><code>product_url</code></td><td>A different product's URL, for combined listings (Part 6); otherwise <code>nil</code></td></tr>
</table></div>
<h2>The markup</h2>
<p class="file">snippets/variant-picker.liquid</p>

<pre><code>&lt;variant-picker data-section-id="{{ section.id }}" data-url="{{ product.url }}"&gt;
  {%- for option in product.options_with_values -%}
    &lt;fieldset&gt;
      &lt;legend&gt;{{ option.name }}: &lt;span&gt;{{ option.selected_value }}&lt;/span&gt;&lt;/legend&gt;

      {%- for value in option.values -%}
        &lt;input type="radio"
               id="{{ section.id }}-{{ option.position }}-{{ forloop.index }}"
               name="{{ section.id }}-{{ option.name | handle }}"
               value="{{ value.name | escape }}"
               data-option-value-id="<mark>{{ value.id }}</mark>"
               data-product-url="{{ value.product_url }}"
               {% if value.selected %}checked{% endif %}
               {% unless value.available %}class="is-unavailable"{% endunless %}&gt;
        &lt;label for="{{ section.id }}-{{ option.position }}-{{ forloop.index }}"&gt;
          {{ value.name }}
          {%- unless value.available -%}&lt;span class="visually-hidden"&gt; – unavailable&lt;/span&gt;{%- endunless -%}
        &lt;/label&gt;
      {%- endfor -%}
    &lt;/fieldset&gt;
  {%- endfor -%}
&lt;/variant-picker&gt;</code></pre>

<p>No variant loop anywhere. Each radio carries its option value ID for Part 4, and the label tells screen-reader users when a choice can't be bought.</p>
<h2>"Available" is decided top-down</h2>
<p>This surprises people, so it's worth a slow read. Shopify's docs describe two ways of thinking about availability:</p>
<div class="tablewrap"><table>
<tr><th></th><th><code>option_value.available</code></th><th><code>variant.available</code></th></tr>
<tr><td>Model</td><td>Top-down</td><td>Adjacent</td></tr>
<tr><td>Means</td><td>Something below this choice can still be bought</td><td>This exact variant can be bought</td></tr>
</table></div>
<p>With Color, then Size: <strong>Navy</strong> is available if <em>any</em> Navy size is in stock. <strong>XL</strong> is judged against the colour already chosen: available only if Navy / XL can be bought. Each option is checked against the choices to its left.</p>
<p>That's why the order of options matters. Put the option shoppers choose first (usually Color) first in the admin.</p>
<h2>Don't disable unavailable buttons</h2>
<p>It's tempting to add <code>disabled</code> to unavailable values. Don't: a disabled radio can't be focused or chosen, so a shopper who wants XL can never switch to XL first and then find a colour that has it. Mark them visually (a strike-through) and announce them, but let people pick them. Part 5 shows what to do when the result is sold out.</p>
