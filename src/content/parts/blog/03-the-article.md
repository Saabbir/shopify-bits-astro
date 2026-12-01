---
title: "The article"
part: 3
eyebrow: "Part 3 of 5 · The post"
heading: "The article"
lede: "The article page has one h1, the article image, and the content. The content is HTML the merchant wrote, so it is not escaped."
description: "article.title, article.image, article.content, and article.excerpt."
---
<h2>One post</h2>
<pre><code>&lt;article&gt;
  &lt;h1&gt;{{ article.title | escape }}&lt;/h1&gt;
  &lt;p&gt;{{ article.author }} · {{ article.published_at | date: format: 'abbreviated_date' }}&lt;/p&gt;
  {%- if article.image != blank -%}
    {{ article.image | image_tag: widths: '600, 1200', sizes: '100vw', loading: 'eager', fetchpriority: 'high' }}
  {%- endif -%}
  {{ article.content }}
&lt;/article&gt;</code></pre>
<p><code>article.content</code> is the body, already HTML. Escaping it would show the tags. The image is the likely largest paint on this template, so it is eager. On a blog index, the same image is one of many, and it stays lazy. Tags, if you list them, are <code>article.tags</code>, and each tag links to the blog URL filtered by that tag.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>The article title should be the only h1.</li>
<li>The body should render as formatted text, not as visible tags.</li>
<li>The hero image on the article should be eager. The same image on the index should be lazy.</li>
</ol>

