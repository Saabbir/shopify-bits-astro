---
title: "Numbered pagination done well"
part: 2
eyebrow: "Part 2 of 5 · Numbered pages"
heading: "Numbered pagination, done well"
lede: "<code>default_pagination</code> works, but you can't style it much. Building your own from <code>paginate.parts</code> takes a few lines and gets accessibility right."
description: "default_pagination works, but you can't style it much. Building your own from paginate.parts takes a few lines and gets accessibility right."
---
<h2>The markup</h2>
<p class="file">snippets/pagination.liquid</p>

<pre><code>{%- if paginate.pages &gt; 1 -%}
  &lt;nav class="pagination" aria-label="Pagination"&gt;
    {%- if paginate.previous -%}
      &lt;a href="{{ paginate.previous.url }}" rel="prev"&gt;&lt;span aria-hidden="true"&gt;←&lt;/span&gt; Previous&lt;/a&gt;
    {%- endif -%}

    &lt;ol&gt;
      {%- for part in paginate.parts -%}
        &lt;li&gt;
          {%- if part.is_link -%}
            &lt;a href="{{ part.url }}"&gt;{{ part.title }}&lt;/a&gt;
          {%- elsif part.title == paginate.current_page -%}
            &lt;a aria-current="page" aria-disabled="true"&gt;{{ part.title }}&lt;/a&gt;
          {%- else -%}
            &lt;span&gt;{{ part.title }}&lt;/span&gt;   {%- comment -%} the "…" gap {%- endcomment -%}
          {%- endif -%}
        &lt;/li&gt;
      {%- endfor -%}
    &lt;/ol&gt;

    {%- if paginate.next -%}
      &lt;a href="{{ paginate.next.url }}" rel="next"&gt;Next &lt;span aria-hidden="true"&gt;→&lt;/span&gt;&lt;/a&gt;
    {%- endif -%}
  &lt;/nav&gt;
{%- endif -%}</code></pre>

<p>Each <code>part</code> is either a link (<code>is_link</code>), the current page, or the "…" that stands for hidden pages. <code>aria-current="page"</code> tells screen readers which page this is.</p>
<h2>How many numbers to show</h2>
<p>On page 12 of 40, showing all 40 numbers is too much, especially on a phone. The <code>window_size</code> option controls how many page numbers appear around the current one; the rest collapse into "…":</p>

<pre><code>{%- paginate collection.products by 24, <mark>window_size: 1</mark> -%}</code></pre>

<p>That gives something like <code>1 … 11 12 13 … 40</code>.</p>
<h2>The links keep everything else</h2>
<p><code>part.url</code>, <code>paginate.next.url</code> and the rest keep the page's other parameters, so filters and sort survive. That's why the filter series could ignore pagination: changing a filter drops the page (filter URLs remove it), and changing the page keeps the filters.</p>
<h2>Beyond the last page</h2>
<p>Someone opens an old link to <code>?page=9</code> after the collection shrank to 4 pages. The loop is empty. Say so, and offer the way back:</p>

<pre><code>{%- if collection.products.size == 0 and paginate.current_page &gt; 1 -%}
  &lt;p&gt;There's nothing on this page any more.&lt;/p&gt;
  &lt;a href="{{ collection.url }}"&gt;Back to the first page&lt;/a&gt;
{%- endif -%}</code></pre>
