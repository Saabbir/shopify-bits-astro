---
title: "Landmarks, headings, and the skip link"
part: 2
eyebrow: "Part 2 of 7 · The page"
heading: "Landmarks, headings, and the skip link"
lede: "A screen reader can jump to the main content, or to the next heading, only if those things exist. The HTML series put them in the layout. This part is the check that they are still there once the sections are filled in."
description: "One main, a skip link that focuses it, and one h1 that names the page. Later sections start at h2, and CSS does not invent the heading level."
---
<h2>Four landmarks, and one main</h2>
<p>The header, the navigation, the main content, and the footer are how someone skips a region. <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code> carry those roles. A second <code>&lt;main&gt;</code>, from a section that wrapped itself in one, means the skip link and the shortcut no longer agree on where the content is.</p>
<p class="file">layout/theme.liquid</p>

<pre><code>&lt;a class="skip-link" href="#MainContent"&gt;{{ 'accessibility.skip_to_content' | t }}&lt;/a&gt;
{% sections 'header-group' %}
&lt;main id="MainContent" tabindex="-1"&gt;
  {{ content_for_layout }}
&lt;/main&gt;
{% sections 'footer-group' %}</code></pre>

<p>The first Tab on the page is the skip link, and activating it focuses <code>main</code>. <code>tabindex="-1"</code> is what makes that focus possible without putting <code>main</code> in the tab order. The HTML series built this. A section that adds its own skip link, or a search input with a positive <code>tabindex</code>, takes the first stop away.</p>
<h2>One h1, then h2</h2>
<p>The <code>h1</code> is the page's subject, inside <code>main</code>: the product title, the collection title, the article title. The logo is a link, not a heading. A rich-text section whose setting is called "heading" and whose tag is hard-coded to <code>h1</code> gives the homepage a second one, and the product page a competitor for the product title.</p>
<p>Later sections start at <code>h2</code>. A block that jumps to <code>h4</code> because the type looks small is a CSS problem. The level stays honest, and the size lives in the stylesheet. Do not skip from <code>h1</code> to <code>h3</code>.</p>
<div class="note"><strong>A heading setting can choose its level</strong>When a merchant stacks sections, the first section on a template can be the <code>h1</code> and the rest <code>h2</code>. A select setting with <code>h1</code> and <code>h2</code> is enough. Default it to <code>h2</code>, and let the main section of the template own the <code>h1</code> in its own file.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Tab once from the top of a product page. The skip link should be first, and activating it should focus <code>main</code>, not the first menu item.</li>
<li>Search the rendered page for <code>h1</code>. There should be one, and it should be the product title.</li>
<li>Add a rich-text section under the product. Its first heading should be an <code>h2</code>.</li>
</ol>
