---
title: "How a script loads"
part: 2
eyebrow: "Part 2 of 6 · Loading"
heading: "How a script loads"
lede: "A script in the layout with no <code>defer</code> stops the browser from reading the rest of the page. Shopify's own <code>{% javascript %}</code> tag is already deferred, and it runs once per file, not once per section on the page."
description: "Theme scripts use defer or type=module. The javascript tag is one bundle per file type, injected with defer, with no Liquid inside it, and it runs once per file."
---
<h2>A shared file, deferred</h2>
<p>A script the whole theme uses lives in <code>assets</code> and is loaded from the layout. <code>defer</code> lets the browser finish reading the HTML, then runs the script in order, before <code>DOMContentLoaded</code>. The <code>script_tag</code> filter omits <code>defer</code>, so the parser stops at it.</p>
<p class="file">layout/theme.liquid</p>

<pre><code>&lt;script src="{{ 'theme.js' | asset_url }}" defer&gt;&lt;/script&gt;</code></pre>

<p><code>type="module"</code> is deferred too, and it has its own scope. <code>document.currentScript</code> is <code>null</code> inside a module, so a module cannot ask "which tag loaded me" the way a classic script can. Use it when the file imports other theme files. A single file that only talks to the DOM does not need to be a module.</p>
<h2>The section tag is a bundle</h2>
<p><code>{% javascript %}</code> belongs to the section, block, or snippet file. Each file may contain one. Liquid inside it is not rendered, and a <code>{{ }}</code> left in the script is a syntax error, not a value. Shopify wraps each tag in its own function, then collects them into one deferred file per kind of file: <code>scripts.js</code> for sections, <code>block-scripts.js</code> for blocks, <code>snippet-scripts.js</code> for snippets. Those files are injected from <code>content_for_header</code>.</p>
<p class="file">sections/slideshow.liquid</p>

<pre><code>&lt;div class="slideshow" data-speed="{{ section.settings.speed }}"&gt;&lt;/div&gt;

{% javascript %}
  document.querySelectorAll('.slideshow').forEach((slideshow) =&gt; {
    const speed = Number(slideshow.dataset.speed);
  });
{% endjavascript %}</code></pre>

<p>The bundle runs once for the file, however many times the merchant added the section. A <code>querySelector</code> that reads <code>dataset.speed</code> sees the first slideshow only, and the second one keeps the wrong speed. <code>querySelectorAll</code> is the loop that matches the number of sections on the page. The value that differs per instance is a data attribute printed by Liquid, outside the tag.</p>
<div class="note"><strong>Styles are trimmed to the page. This script bundle is not described that way</strong>The stylesheet tag is reduced to the files the page actually renders. The javascript tag is concatenated and injected from <code>content_for_header</code>. Keep what you put in it small. A library that only one section needs is the carousel series, loaded with that section, not a second copy in the layout.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>In the layout, find every <code>script</code> for a theme asset that has neither <code>defer</code> nor <code>type="module"</code>. Add <code>defer</code>.</li>
<li>Add the same section twice with two different speed settings. A <code>querySelector</code> should report the first speed twice. <code>querySelectorAll</code> should report both.</li>
<li>Put <code>{{ section.settings.speed }}</code> inside <code>{% javascript %}</code> and open the editor. The script should fail, because that tag never renders Liquid.</li>
</ol>
