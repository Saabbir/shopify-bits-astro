---
title: "Usage, ingredients and nutrition"
part: 4
eyebrow: "Part 4 of 5 · Structured content"
heading: "Usage, ingredients and nutrition"
lede: "Beauty and food stores live on structured product information. Store it as structured data, and the theme can lay it out properly instead of printing one blob of text."
description: "Beauty and food stores live on structured product information. Store it as structured data, and the theme can lay it out properly instead of printing one blob of text."
---
<h2>Ingredients: a list, not a paragraph</h2>
<p>A metafield <code>custom.ingredients</code> of type <strong>list of single line text</strong>:</p>

<pre><code>{%- assign ingredients = product.metafields.custom.ingredients.value -%}
{%- if ingredients.size &gt; 0 -%}
  &lt;h3&gt;Ingredients&lt;/h3&gt;
  &lt;p&gt;{{ ingredients | join: ', ' }}.&lt;/p&gt;
{%- endif -%}</code></pre>

<p>Because it's a list, the theme decides the presentation: a sentence, bullets, or allergens in bold (with a second list metafield of allergens to compare against).</p>
<h2>Usage: numbered steps</h2>

<pre><code>{%- assign steps = product.metafields.custom.how_to_use.value -%}
{%- if steps.size &gt; 0 -%}
  &lt;ol class="usage-steps"&gt;
    {%- for step in steps -%}&lt;li&gt;{{ step }}&lt;/li&gt;{%- endfor -%}
  &lt;/ol&gt;
{%- endif -%}</code></pre>

<h2>Nutrition: a list of metaobjects</h2>
<p>A nutrition panel has rows with several values each. That's a metaobject <strong>Nutrient</strong> (fields <code>name</code>, <code>amount</code>, <code>daily_value</code>) and a product metafield <code>custom.nutrition</code> of type <strong>list of metaobject references</strong>:</p>

<pre><code>{%- assign nutrients = product.metafields.custom.nutrition.value -%}
{%- if nutrients.size &gt; 0 -%}
  &lt;table class="nutrition"&gt;
    &lt;caption&gt;Nutrition per 100 g&lt;/caption&gt;
    &lt;thead&gt;&lt;tr&gt;&lt;th scope="col"&gt;Nutrient&lt;/th&gt;&lt;th scope="col"&gt;Amount&lt;/th&gt;&lt;th scope="col"&gt;% daily value&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;
    &lt;tbody&gt;
      {%- for row in nutrients -%}
        &lt;tr&gt;
          &lt;th scope="row"&gt;{{ row.name.value }}&lt;/th&gt;
          &lt;td&gt;{{ row.amount.value }}&lt;/td&gt;
          &lt;td&gt;{{ row.daily_value.value }}&lt;/td&gt;
        &lt;/tr&gt;
      {%- endfor -%}
    &lt;/tbody&gt;
  &lt;/table&gt;
{%- endif -%}</code></pre>

<p>A real <code>&lt;table&gt;</code> with a caption and header scopes reads properly in a screen reader, which a grid of divs never does.</p>
<h2>Measurements come with units</h2>
<p>Metafield types like weight, volume and dimension return a measurement: <code>.value.value</code> is the number and <code>.value.unit</code> the unit. Print both, and the shopper never has to guess grams or ounces:</p>

<pre><code>{{ product.metafields.custom.net_weight.value.value }} {{ product.metafields.custom.net_weight.value.unit }}</code></pre>

<div class="note"><strong>Accuracy is the merchant's job</strong>Ingredients, allergens and nutrition can carry legal weight. The theme should show exactly what's stored, never invent defaults, and hide a section entirely rather than show it half-filled.</div>
