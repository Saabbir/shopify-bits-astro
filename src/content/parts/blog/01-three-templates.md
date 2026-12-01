---
title: "Three templates"
part: 1
eyebrow: "Part 1 of 5 · The pages"
heading: "Three templates"
lede: "A blog, an article, and a page are three templates. The blog lists articles. The article is one post. A page is the content the merchant wrote for a URL that is not a product or a collection."
description: "blog.json, article.json, and page.json. Each has one main section."
---
<h2>A list, a post, and a page</h2>
<p>The Forms series used a blog as a lookbook, which is a blog whose articles are images. This series is the objects those templates read. <code>templates/blog.json</code> renders <code>blog.articles</code>. <code>templates/article.json</code> renders one <code>article</code>. <code>templates/page.json</code> renders <code>page.title</code> and <code>page.content</code>. None of these is a product, so none of them includes the product form.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open the blog URL. The heading should be the blog title, and the list should be its articles.</li>
<li>Open an article. The heading should be the article title.</li>
<li>Open a page from the navigation. The body should be page.content.</li>
</ol>

