---
title: "Blogs and lookbooks, and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Content pages"
heading: "Blogs and lookbooks, and a checklist"
lede: "This series ends with content: the store's journal, and the lookbook that ties products to pictures. Both reuse almost everything from earlier series."
description: "This series ends with content: the store's journal, and the lookbook that ties products to pictures. Both reuse almost everything from earlier series."
---
<h2>The blog listing</h2>
<p class="file">sections/main-blog.liquid</p>

<pre><code>{%- paginate blog.articles by 12 -%}
  &lt;h1&gt;{{ blog.title }}&lt;/h1&gt;

  {%- if blog.all_tags.size &gt; 0 -%}
    &lt;nav aria-label="Topics"&gt;
      &lt;a href="{{ blog.url }}" {% unless current_tags %}aria-current="page"{% endunless %}&gt;All&lt;/a&gt;
      {%- for tag in blog.all_tags -%}
        &lt;a href="{{ blog.url }}/tagged/{{ tag | handleize }}" {% if current_tags contains tag %}aria-current="page"{% endif %}&gt;{{ tag }}&lt;/a&gt;
      {%- endfor -%}
    &lt;/nav&gt;
  {%- endif -%}

  {%- for article in blog.articles -%}
    &lt;article&gt;
      {%- if article.image -%}
        {{ article.image | image_url: width: 900 | image_tag: sizes: '(min-width: 750px) 33vw, 100vw', loading: 'lazy' }}
      {%- endif -%}
      &lt;h2&gt;&lt;a href="{{ article.url }}"&gt;{{ article.title }}&lt;/a&gt;&lt;/h2&gt;
      &lt;time datetime="{{ article.published_at | date: '%Y-%m-%d' }}"&gt;{{ article.published_at | date: format: 'date' }}&lt;/time&gt;
      &lt;p&gt;{{ article.excerpt_or_content | strip_html | truncatewords: 30 }}&lt;/p&gt;
    &lt;/article&gt;
  {%- endfor -%}

  {%- render 'pagination', paginate: paginate -%}
{%- endpaginate -%}</code></pre>

<p>The pagination snippet is the one from the Pagination series. Tag links go to <code>/blogs/…/tagged/…</code>, which Shopify filters for you; <code>current_tags</code> says which one is active.</p>
<h2>Comments</h2>
<p>If the blog allows comments, the article template shows them with <code>article.comments</code> and a <code>{% form 'new_comment', article %}</code> form with <code>comment[author]</code>, <code>comment[email]</code> and <code>comment[body]</code> fields. On a moderated blog, tell people their comment will appear after review; otherwise they'll post it twice.</p>
<h2>Lookbooks</h2>
<p>A lookbook is a sequence of images with the products in them. You've already built the pieces:</p>
<ul>
<li><strong>Each look</strong> is an image-with-hotspots block from the Product media series (Part 6).</li>
<li><strong>The products under each look</strong> are a <code>product_list</code> block setting, rendered with the product card.</li>
<li><strong>Quick buy</strong> on those cards comes from the Quick buy series.</li>
<li><strong>A reusable lookbook</strong> across pages is a metaobject "Look" with an image and a product list, as in the Product content series.</li>
</ul>
<h2>Testing it properly</h2>
<ol class="steps">
<li>Contact form: submit empty, submit with a bad email, submit properly. Errors are clear; typed text survives; success is visible.</li>
<li>Newsletter in the footer: the success message is on screen after submitting.</li>
<li>Slideshow: swipe, arrow keys and buttons work; autoplay can be paused; nothing moves with reduced motion.</li>
<li>Turn JavaScript off: every section is visible.</li>
<li>Theme editor: animated sections show while editing.</li>
<li>Blog: tags filter, pagination keeps the tag, dates show in each language.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Contact form for messages</strong>; <code>contact[Label]</code> for extra fields; keep values on error.</li>
<li><strong>Customer form for newsletters</strong>, with a tag per source, and a visible success message.</li>
<li><strong>Visible labels on every field.</strong></li>
<li><strong>Slideshows on scroll snapping</strong>; autoplay only with pause, never with reduced motion.</li>
<li><strong>Content visible without animation</strong>; reveal once; nothing above the fold animates.</li>
<li><strong>Blogs paginate and filter by tag</strong> with Shopify's own URLs.</li>
<li><strong>Lookbooks reuse</strong> hotspots, product lists and quick buy.</li>
</ul>
<p>That's the series. That completes level 3. Next on the path, level 4: <a href="../../markets/markets-from-the-themes-side/">Markets, languages and RTL</a>.</p>
