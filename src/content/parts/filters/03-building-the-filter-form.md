---
title: "Building the filter form"
part: 3
eyebrow: "Part 3 of 6 · The form"
heading: "Building the filter form"
lede: "Links work, but most designs want checkboxes and a price range. The trick is to make it a plain GET form: its fields are named so that submitting it produces exactly the filter URL."
description: "Links work, but most designs want checkboxes and a price range. The trick is to make it a plain GET form: its fields are named so that submitting it produces exactly the filter URL."
---
<h2>A GET form makes the URL for you</h2>
<p>A form with <code>method="get"</code> turns its fields into URL parameters. Name each checkbox with the filter's <code>param_name</code> and give it the value's <code>value</code>, and submitting the form builds <code>?filter.v.option.color=Navy&amp;…</code> by itself.</p>
<p class="file">snippets/facets.liquid (trimmed)</p>

<pre><code>&lt;form id="facets" action="{{ collection.url }}" method="get"&gt;
  {%- for filter in collection.filters -%}
    &lt;details {% if filter.active_values.size &gt; 0 %}open{% endif %}&gt;
      &lt;summary&gt;{{ filter.label }}&lt;/summary&gt;

      {%- case filter.type -%}
        {%- when 'list' -%}
          {%- for value in filter.values -%}
            &lt;label&gt;
              &lt;input type="checkbox" name="{{ value.param_name }}" value="{{ value.value }}"
                     {% if value.active %}checked{% endif %}
                     {% if value.count == 0 and value.active == false %}disabled{% endif %}&gt;
              {{ value.label }} ({{ value.count }})
            &lt;/label&gt;
          {%- endfor -%}

        {%- when 'boolean' -%}
          {%- for value in filter.values -%}
            &lt;label&gt;
              &lt;input type="checkbox" name="{{ value.param_name }}" value="{{ value.value }}" {% if value.active %}checked{% endif %}&gt;
              {{ value.label }}
            &lt;/label&gt;
          {%- endfor -%}

        {%- when 'price_range' -%}
          &lt;label&gt;From
            &lt;input type="number" name="{{ filter.min_value.param_name }}" min="0" max="{{ filter.range_max | divided_by: 100.0 | ceil }}"
                   value="{% if filter.min_value.value %}{{ filter.min_value.value | money_without_currency | remove: ',' }}{% endif %}"&gt;
          &lt;/label&gt;
          &lt;label&gt;To
            &lt;input type="number" name="{{ filter.max_value.param_name }}" min="0" max="{{ filter.range_max | divided_by: 100.0 | ceil }}"
                   value="{% if filter.max_value.value %}{{ filter.max_value.value | money_without_currency | remove: ',' }}{% endif %}"&gt;
          &lt;/label&gt;
      {%- endcase -%}
    &lt;/details&gt;
  {%- endfor -%}

  &lt;input type="hidden" name="sort_by" value="{{ collection.sort_by | default: collection.default_sort_by }}"&gt;
  &lt;button type="submit"&gt;Apply&lt;/button&gt;
&lt;/form&gt;</code></pre>

<h3>The small details that matter</h3>
<ul>
<li><strong>Disable empty values</strong>, but never an active one: a value with 0 results that's already ticked must stay clickable so it can be unticked.</li>
<li><strong>Price values in the URL are in normal units</strong> (<code>gte=20</code> means 20.00), while Liquid's money values are in the smallest unit. Shopify's own example formats them with <code>money_without_currency</code> and strips the thousands separator.</li>
<li><strong>Keep the sort.</strong> A hidden <code>sort_by</code> stops filtering from resetting the order.</li>
<li><strong>On the search page</strong>, also keep the terms: <code>&lt;input type="hidden" name="q" value="{{ search.terms | escape }}"&gt;</code>.</li>
</ul>
<h2>Active filters and "Clear all"</h2>

<pre><code>{%- for filter in collection.filters -%}
  {%- for value in filter.active_values -%}
    &lt;a class="pill" href="{{ value.url_to_remove }}"&gt;{{ filter.label }}: {{ value.label }} ✕&lt;/a&gt;
  {%- endfor -%}
  {%- if filter.type == 'price_range' and filter.min_value.value or filter.max_value.value -%}
    &lt;a class="pill" href="{{ filter.url_to_remove }}"&gt;
      {{ filter.min_value.value | default: 0 | money }} – {{ filter.max_value.value | default: filter.range_max | money }} ✕
    &lt;/a&gt;
  {%- endif -%}
{%- endfor -%}
&lt;a href="{{ collection.url }}?sort_by={{ collection.sort_by }}"&gt;Clear all&lt;/a&gt;</code></pre>

<p>"Clear all" goes back to the collection, keeping the sort, which is the pattern Shopify's own guide uses.</p>
<p>At this point everything works without JavaScript, with a full page load per change. Part 5 makes it instant.</p>
