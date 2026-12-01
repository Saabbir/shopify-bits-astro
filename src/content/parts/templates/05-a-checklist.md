---
title: "A template checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A template checklist"
lede: "Before a new page type is done, the URL, the template, and the layout should agree. The header should not have been copied into the template to make it look done."
description: "One JSON template per page type, header and footer in groups outside main, and an alternate only when a resource is assigned to it."
---
<h2>Before the page is done</h2>
<ul>
<li><strong><code>theme.liquid</code> includes <code>content_for_header</code> and <code>content_for_layout</code>.</strong> The file will not save without them.</li>
<li><strong>The header and the footer are section groups in the layout.</strong> They are outside <code>main</code>. They are not copied into each template.</li>
<li><strong>Each page type has one template, JSON or Liquid.</strong> <code>product.json</code> and <code>product.liquid</code> cannot both exist. Gift cards and <code>robots.txt</code> stay Liquid.</li>
<li><strong><code>order</code> lists the sections you mean to print.</strong> Ids are unique in the file. <code>type</code> is a section file that exists. There is at least one section, and no more than 25.</li>
<li><strong>The page's subject lives in one section inside <code>main</code>.</strong> The HTML series owns the single <code>h1</code>. The template does not add a second one in the header group.</li>
<li><strong>An alternate is a suffix, assigned in the admin.</strong> <code>product.preorder.json</code> does nothing until a product uses that template.</li>
<li><strong><code>layout</code> is omitted unless a page needs a different document.</strong> <code>false</code> skips the layout and cannot be customized in the theme editor.</li>
<li><strong><code>wrapper</code> and <code>custom_css</code> are left unset.</strong> <code>main</code> already wraps the template. Custom CSS belongs to the merchant.</li>
</ul>
<p>Next on the path: <a href="../../section-schema/the-section-file/">Sections and settings</a>.</p>
