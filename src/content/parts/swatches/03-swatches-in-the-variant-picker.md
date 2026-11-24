---
title: "Swatches in the variant picker"
part: 3
eyebrow: "Part 3 of 5 · Product page"
heading: "Swatches in the variant picker"
lede: "A swatch is just a radio button that looks like a colour. Keep it a real radio and you get keyboard support, screen-reader support and the variant switching from the last series for free."
description: "A swatch is just a radio button that looks like a colour. Keep it a real radio and you get keyboard support, screen-reader support and the variant switching from the last series for free."
---
<h2>Swap the label, keep the input</h2>
<p>Take the picker from the Variant switcher series and change only what's inside the label, for options that have swatches:</p>
<p class="file">snippets/variant-picker.liquid</p>

<pre><code>{%- for option in product.options_with_values -%}
  {%- assign has_swatches = false -%}
  {%- if option.values.first.swatch -%}{%- assign has_swatches = true -%}{%- endif -%}

  &lt;fieldset class="{% if has_swatches %}picker--swatches{% endif %}"&gt;
    &lt;legend&gt;{{ option.name }}: &lt;span&gt;{{ option.selected_value }}&lt;/span&gt;&lt;/legend&gt;
    {%- for value in option.values -%}
      &lt;input type="radio" class="visually-hidden" id="…" name="…"
             data-option-value-id="{{ value.id }}" {% if value.selected %}checked{% endif %}&gt;
      &lt;label for="…" title="{{ value.name | escape }}"
             class="{% unless value.available %}is-unavailable{% endunless %}"&gt;
        {%- if has_swatches -%}
          {%- render 'swatch', swatch: value.swatch, label: value.name -%}
          &lt;span class="visually-hidden"&gt;{{ value.name }}{% unless value.available %} – unavailable{% endunless %}&lt;/span&gt;
        {%- else -%}
          {{ value.name }}
        {%- endif -%}
      &lt;/label&gt;
    {%- endfor -%}
  &lt;/fieldset&gt;
{%- endfor -%}</code></pre>

<p>Whether an option shows swatches is decided by the data (does the first value have one?), not by its name. It works for Color, Colour, Couleur, Finish, or anything else the merchant connects.</p>
<h2>Never colour alone</h2>
<p>About one in twelve men has some form of colour blindness, and every screen-reader user hears nothing from a circle of colour. Three habits cover it:</p>
<ul>
<li><strong>Name the chosen value in the legend</strong>: "Color: Navy". Everyone sees the answer in words.</li>
<li><strong>Keep the name in the label</strong> as visually hidden text, so it's read out.</li>
<li><strong>Show selected and unavailable states with shape, not just colour</strong>: a ring for selected, a diagonal line for unavailable.</li>
</ul>

<pre><code>.picker--swatches input:checked + label .swatch { outline: 2px solid currentColor; outline-offset: 2px; }
.picker--swatches input:focus-visible + label .swatch { outline: 3px solid Highlight; outline-offset: 3px; }
.picker--swatches .is-unavailable .swatch {
  background-image: linear-gradient(to top right, transparent 47%, currentColor 47% 53%, transparent 53%), var(--swatch-bg);
  opacity: .6;
}</code></pre>

<h2>Everything else already works</h2>
<p>Because the inputs are the same radios with the same <code>data-option-value-id</code>, the <code>&lt;variant-picker&gt;</code> element from the Variant switcher series fetches, swaps and updates the URL exactly as before. The legend's "Color: Navy" comes back updated in the new HTML too.</p>
