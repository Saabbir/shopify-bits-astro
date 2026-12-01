---
title: "The blog index"
part: 2
eyebrow: "Part 2 of 5 · The list"
heading: "The blog index"
lede: "Paginate blog.articles. Each row uses the title, the excerpt, the image, the author, and the date."
description: "paginate blog.articles. excerpt_or_content, image, author, and published_at."
---
<h2>A page of posts</h2>
<pre><code>&lt;h1&gt;{{ blog.title | escape }}&lt;/h1&gt;
{%- paginate blog.articles by section.settings.per_page -%}
  &lt;ul&gt;
    {%- for article in blog.articles -%}
      &lt;li&gt;
        &lt;a href="{{ article.url }}"&gt;
          {%- if article.image != blank -%}
            {{ article.image | image_tag: widths: '400, 800', sizes: '(min-width: 750px) 40vw, 100vw', loading: 'lazy' }}
          {%- endif -%}
          &lt;h2&gt;{{ article.title | escape }}&lt;/h2&gt;
        &lt;/a&gt;
        &lt;p&gt;{{ article.excerpt_or_content | strip_html | truncate: 160 }}&lt;/p&gt;
        &lt;p&gt;{{ article.author }} · {{ article.published_at | date: format: 'abbreviated_date' }}&lt;/p&gt;
      &lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
  {{ paginate | default_pagination }}
{%- endpaginate -%}</code></pre>
<p>The title inside the link is escaped. The excerpt is stripped of HTML before it is truncated, so a cut does not leave an open tag. The date uses a format name the translation can localize. <code>default_pagination</code> is the stand-in the Pagination series replaces, the same way it does on a collection.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>A blog with more posts than the page size should paginate.</li>
<li>An article with no image should still show its title.</li>
<li>The excerpt should be plain text, shorter than the full article.</li>
</ol>

