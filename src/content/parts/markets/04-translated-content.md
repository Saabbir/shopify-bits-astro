---
title: "Translated content"
part: 4
eyebrow: "Part 4 of 6 · Store content"
heading: "Translated content"
lede: "Locale files cover the theme's own words. Product titles, descriptions, metafields, menus and section text are the merchant's content, translated in the admin. The theme's job is to print them in a way that picks up the translation."
description: "Locale files cover the theme's own words. Product titles, descriptions, metafields, menus and section text are the merchant's content, translated in the admin. The theme's job is to print them in a way that picks up the translation."
---
<h2>Two kinds of words</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Theme words</th><th>Store content</th></tr>
<tr><td>Examples</td><td>"Add to cart", "Sold out"</td><td>Product titles, descriptions, metafields, menus, section settings</td></tr>
<tr><td>Translated in</td><td>Locale files</td><td>The admin, usually with Shopify's Translate &amp; Adapt app</td></tr>
<tr><td>Theme prints with</td><td><code>{{ 'key' | t }}</code></td><td>Normal Liquid: <code>{{ product.title }}</code>, <code>{{ section.settings.heading }}</code></td></tr>
</table></div>
<p>The good news: if you print store content through Liquid, translations just work. <code>product.title</code> is already French on the French site.</p>
<h2>Ways themes accidentally break translation</h2>
<ul>
<li><strong>Comparing text.</strong> <code>{% if option.name == 'Color' %}</code> fails in French, where the option is "Couleur". Decide from data instead, as the Color swatches series did with <code>option.values.first.swatch</code>.</li>
<li><strong>Matching menu titles.</strong> The mega menu promo from the Menus series matches by title; on a translated site, the title is translated too. Match by <code>link.handle</code> or use a link setting instead.</li>
<li><strong>Building URLs from handles.</strong> Handles can be translated per language; <code>product.url</code> already has the right one, plus the language prefix.</li>
<li><strong>Text in images.</strong> A banner with words baked into the picture can't be translated. Put text in settings, over the image.</li>
<li><strong>JavaScript-built content</strong> from JSON, as warned in the Ajax API series: you'd have to translate it all over again.</li>
</ul>
<h2>Search engines</h2>
<p>When a store publishes several languages, Shopify adds the alternate-language links search engines use, as long as the theme outputs <code>{{ content_for_header }}</code> in the layout, which every theme must. Set the page language too:</p>

<pre><code>&lt;html lang="{{ request.locale.iso_code }}"&gt;</code></pre>

<p>That one attribute tells browsers, screen readers and translation tools which language the page is in.</p>
