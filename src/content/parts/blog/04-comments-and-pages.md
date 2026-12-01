---
title: "Comments and pages"
part: 4
eyebrow: "Part 4 of 5 · Comments"
heading: "Comments and pages"
lede: "Comments render when the article allows them. The form is form 'new_comment'. A page is a title and page.content."
description: "article.comments, form new_comment, and page.content left as HTML."
---
<h2>A comment form, and a plain page</h2>
<pre><code>{%- if blog.comments_enabled? -%}
  {%- paginate article.comments by 10 -%}
    {%- for comment in article.comments -%}
      &lt;p&gt;{{ comment.author | escape }} · {{ comment.content | escape }}&lt;/p&gt;
    {%- endfor -%}
  {%- endpaginate -%}
  {%- form 'new_comment', article -%}
    {{ form.errors | default_errors }}
    &lt;label for="CommentAuthor"&gt;{{ 'blogs.comments.name' | t }}&lt;/label&gt;
    &lt;input id="CommentAuthor" type="text" name="comment[author]"&gt;
    &lt;label for="CommentEmail"&gt;{{ 'blogs.comments.email' | t }}&lt;/label&gt;
    &lt;input id="CommentEmail" type="email" name="comment[email]"&gt;
    &lt;label for="CommentBody"&gt;{{ 'blogs.comments.message' | t }}&lt;/label&gt;
    &lt;textarea id="CommentBody" name="comment[body]"&gt;&lt;/textarea&gt;
    &lt;button type="submit"&gt;{{ 'blogs.comments.post' | t }}&lt;/button&gt;
  {%- endform -%}
{%- endif -%}</code></pre>
<p>The names are <code>comment[author]</code>, <code>comment[email]</code>, and <code>comment[body]</code>. The form is posted to the article. Comments are enabled on the blog, so the flag is <code>blog.comments_enabled?</code>, which is in scope on the article template. The author and the body are escaped because a comment is someone else's text. When comments are disabled, the branch renders nothing.</p>
<p>A page is shorter:</p>
<pre><code>&lt;h1&gt;{{ page.title | escape }}&lt;/h1&gt;
{{ page.content }}</code></pre>
<p><code>page.content</code> is HTML from the page editor. Do not escape it. A page has no comments and no product.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>On an article with comments enabled, submit the form. The comment should enter the blog's moderation.</li>
<li>On an article with comments disabled, the form should be absent.</li>
<li>On a page, the body should match the admin, including its paragraphs.</li>
</ol>

