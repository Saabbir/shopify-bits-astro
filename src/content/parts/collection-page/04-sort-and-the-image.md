---
title: "Sort and the image"
part: 4
eyebrow: "Part 4 of 5 · Chrome"
heading: "Sort and the image"
lede: "Sort is a select of collection.sort_options that submits to the same collection URL. The image is collection.image, with a ratio reserved before the file arrives."
description: "collection.sort_options builds the sort select. collection.image uses image_tag. Filters and pagination stay in their own series."
---
<h2>Sort submits the collection</h2>
<p>Each option's value is a sort key Shopify already understands, such as <code>best-selling</code> or <code>price-ascending</code>. The current one is <code>collection.sort_by</code>.</p>
<pre><code>&lt;form&gt;
  &lt;label for="Sort-{{ section.id }}"&gt;{{ 'collections.sorting.title' | t }}&lt;/label&gt;
  &lt;select id="Sort-{{ section.id }}" name="sort_by"&gt;
    {%- for option in collection.sort_options -%}
      &lt;option value="{{ option.value }}" {% if option.value == collection.sort_by %}selected{% endif %}&gt;
        {{ option.name | escape }}
      &lt;/option&gt;
    {%- endfor -%}
  &lt;/select&gt;
&lt;/form&gt;</code></pre>
<p>Submitting the form reloads the collection with <code>sort_by</code> in the query. The Filters series shares this URL with <code>filter</code> parameters. A script can submit the select on change. Without the script, a submit button does the same job.</p>
<pre><code>{%- if collection.image != blank -%}
  {{ collection.image | image_tag:
       widths: '600, 1200, 1800',
       sizes: '100vw',
       loading: 'eager',
       fetchpriority: 'high' }}
{%- endif -%}</code></pre>
<p>Give the image a ratio in CSS, the way the Page speed series does for a hero. The collection image is the candidate for the largest paint on this page, so it loads eager. The cards below it do not.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Change the sort and submit. The URL should gain <code>sort_by</code>, and the first card should change when the order changes.</li>
<li>Set a collection image and reload. The <code>img</code> should have width and height, and it should not be lazy.</li>
<li>Remove the collection image. The title and the grid should still render, with no broken image.</li>
</ol>
