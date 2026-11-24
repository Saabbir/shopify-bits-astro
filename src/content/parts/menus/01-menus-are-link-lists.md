---
title: "Menus are link lists"
part: 1
eyebrow: "Part 1 of 5 · The basics"
heading: "Menus are link lists"
lede: "Every navigation bar, footer column and mega menu starts as a menu the merchant builds in the admin. In Liquid, it's a list of links, each of which can hold more links."
description: "Every navigation bar, footer column and mega menu starts as a menu the merchant builds in the admin. In Liquid, it's a list of links, each of which can hold more links."
---
<h2>Where menus come from</h2>
<p>Merchants build menus under Content → Menus: "Main menu", "Footer", and any others. The theme doesn't hard-code a menu's name; a section setting of type <code>link_list</code> lets the merchant pick one in the theme editor:</p>
<p class="file">sections/header.liquid (schema)</p>

<pre><code>{ "type": "link_list", "id": "menu", "label": "Menu", "default": "main-menu" }</code></pre>

<pre><code>{%- assign menu = section.settings.menu -%}
{%- for link in menu.links -%}
  &lt;a href="{{ link.url }}"&gt;{{ link.title }}&lt;/a&gt;
{%- endfor -%}</code></pre>

<p>A setting returns the menu itself. You'll also see <code>linklists['main-menu']</code> in older themes, which reaches a menu by handle. The setting is better: the merchant can switch menus without code.</p>
<h2>The <code>link</code> object</h2>
<div class="tablewrap"><table>
<tr><th>Property</th><th>What it holds</th></tr>
<tr><td><code>title</code>, <code>url</code></td><td>The label and where it goes</td></tr>
<tr><td><code>links</code></td><td>Its child links, for dropdowns</td></tr>
<tr><td><code>levels</code></td><td>How many levels of children sit below it</td></tr>
<tr><td><code>current</code></td><td>This link's URL is the current page</td></tr>
<tr><td><code>active</code></td><td>The current page is this URL or somewhere inside it</td></tr>
<tr><td><code>child_active</code>, <code>child_current</code></td><td>The same, for one of its children</td></tr>
<tr><td><code>type</code></td><td>What it points to: <code>collection_link</code>, <code>product_link</code>, <code>page_link</code>, <code>http_link</code>…</td></tr>
<tr><td><code>object</code></td><td>The thing it points to: the actual collection, product, page or metaobject</td></tr>
</table></div>
<p>Shopify's docs give an example of <code>active</code>: on <code>/blog/potion-notions/new-potions-for-spring</code>, both that article's link and the blog's link are active. That's what lets the "Journal" item stay highlighted while you read an article.</p>
<h2>Marking the current page</h2>

<pre><code>&lt;a href="{{ link.url }}" {% if link.current %}aria-current="page"{% endif %}
   class="{% if link.active or link.child_active %}is-active{% endif %}"&gt;{{ link.title }}&lt;/a&gt;</code></pre>

<p><code>aria-current="page"</code> goes only on the exact page; the visual highlight can cover the whole section of the site.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>In a dev store's main menu, nest two collections under "Shop".</li>
<li>Print each link's <code>title</code>, <code>levels</code> and <code>links.size</code>. "Shop" has <code>levels</code> of 1 and two children.</li>
<li>Open one of those collections and print <code>link.child_active</code> for "Shop": it's <code>true</code>.</li>
</ol>
