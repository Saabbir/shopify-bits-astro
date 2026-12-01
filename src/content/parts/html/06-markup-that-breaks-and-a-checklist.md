---
title: "Markup that breaks, and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Checklist"
heading: "Markup that breaks, and a checklist"
lede: "The browser will repair invalid markup and keep rendering. The repair is a different tree from the one in the file, and the CSS and the events are then attached to elements you did not mean."
description: "Invalid nesting, duplicate ids, and skipped headings are repaired by the browser into a different tree. Check the document before shipping a section."
---
<h2>A paragraph cannot hold a div</h2>
<p>This looks fine in the section file. The parser closes the paragraph at the first <code>div</code>, so the blocks end up as siblings of an empty <code>p</code>, and any CSS aimed at <code>p div</code> matches nothing.</p>

<pre><code>&lt;p&gt;
  {%- for block in section.blocks -%}
    &lt;div {{ block.shopify_attributes }}&gt;{{ block.settings.text }}&lt;/div&gt;
  {%- endfor -%}
&lt;/p&gt;</code></pre>

<p>The wrapper is a <code>div</code>. The same trap is a heading, a link, or a button wrapped around a block loop that prints its own links and buttons.</p>
<h2>An id has to be unique on the page</h2>
<p>A homepage with two newsletter sections, both using <code>id="Email"</code>, means a label's <code>for</code> hits the first field only. The second label focuses the first input. Build the id from something unique to the instance.</p>

<pre><code>&lt;label for="Email-{{ section.id }}"&gt;{{ 'newsletter.label' | t }}&lt;/label&gt;
&lt;input id="Email-{{ section.id }}" type="email" name="contact[email]"&gt;</code></pre>

<p>Blocks repeat too. A block id is <code>Email-{{ section.id }}-{{ block.id }}</code>.</p>
<h2>Headings step down by one</h2>
<p>The main section has the page's <code>h1</code>. The next heading in that section, and the first heading of every other section, is an <code>h2</code>. A rich-text block that jumps to <code>h4</code> because the design looks small is a styling problem, solved in CSS, and the heading level stays honest.</p>
<h2>Before you ship a section</h2>
<ul>
<li><strong><code>content_for_header</code> and <code>content_for_layout</code> are in the layout.</strong> Theme Check fails the theme without them.</li>
<li><strong>The viewport meta does not lock zoom.</strong> <code>lang</code> is the shopper's locale. The skip link focuses <code>main</code>.</li>
<li><strong>There is one <code>h1</code>,</strong> inside <code>main</code>, and it is the page's subject. Later sections start at <code>h2</code>.</li>
<li><strong>Navigation is an <code>a</code> with an <code>href</code>.</strong> An action is a <code>button</code> with an explicit <code>type</code>.</li>
<li><strong>No button, link, or input sits inside a link or a button.</strong> The card link and the card's action are siblings.</li>
<li><strong>Every input has a label,</strong> the ids are unique per section and block, and an error is referenced with <code>aria-describedby</code>.</li>
<li><strong>Images from <code>image_tag</code> have width, height, and an alt.</strong> Decorative images have <code>alt: ''</code>. The first image of the page is eager.</li>
<li><strong>A disclosure is <code>details</code>.</strong> A window that takes over is <code>dialog</code> opened with <code>showModal()</code>.</li>
<li><strong>View the live DOM, not only the file,</strong> when a wrapper is a <code>p</code>, a heading, a link, or a button around a loop.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../css/where-theme-css-lives/">CSS</a>.</p>
