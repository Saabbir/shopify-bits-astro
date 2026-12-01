---
title: "A checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A checklist"
lede: "The blog lists articles, the article renders one post and an optional comment form, and a page renders page.content."
description: "Three templates, escaped titles, raw content, a comment form with the comment field names."
---
<h2>Before the three templates ship</h2>
<ul>
<li><strong>The blog paginates <code>blog.articles</code>.</strong> Titles are escaped. Excerpts are stripped before they are cut.</li>
<li><strong>The article has one h1</strong> and prints <code>article.content</code> as HTML. Its image is eager.</li>
<li><strong>Comments use <code>form 'new_comment', article</code></strong> and the <code>comment[author]</code>, <code>comment[email]</code>, and <code>comment[body]</code> names, and only when comments are enabled.</li>
<li><strong>A page prints <code>page.title</code> and <code>page.content</code>.</strong> The content is HTML.</li>
</ul>

<p>Next on the path: <a href="../../apps/where-an-app-can-render/">Where apps are allowed to render</a>.</p>
