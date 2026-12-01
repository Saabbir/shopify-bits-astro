---
title: "The page the theme owns"
part: 1
eyebrow: "Part 1 of 6 · The document"
heading: "The page the theme owns"
lede: "A Shopify theme does not own the whole response. It owns the document around the sections: the language, the head, the skip link, and a single main."
description: "The layout file owns the language, the head, the skip link, and a single main. Sections supply the h1."
---
<h2>One layout wraps every page</h2>
<p>Every storefront URL is rendered through <code>layout/theme.liquid</code>. The product, the collection, and the cart arrive later, through <code>content_for_layout</code>. The layout's job is the document those sections sit in.</p>
<p class="file">layout/theme.liquid</p>

<pre><code>&lt;!doctype html&gt;
&lt;html lang="{{ request.locale.iso_code }}"&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
    &lt;title&gt;{{ page_title }}&lt;/title&gt;
    {{ content_for_header }}
  &lt;/head&gt;
  &lt;body&gt;
    &lt;a class="skip-link" href="#MainContent"&gt;{{ 'accessibility.skip_to_content' | t }}&lt;/a&gt;
    {% sections 'header-group' %}
    &lt;main id="MainContent" tabindex="-1"&gt;
      {{ content_for_layout }}
    &lt;/main&gt;
    {% sections 'footer-group' %}
  &lt;/body&gt;
&lt;/html&gt;</code></pre>

<p><code>lang</code> comes from the shopper's locale, so a screen reader picks the right voice. <code>charset</code> is the first thing in <code>head</code>. The viewport meta lets the layout use the phone's width. Leave zoom alone: <code>maximum-scale</code> and <code>user-scalable=no</code> stop people enlarging the text.</p>
<div class="note"><strong><code>content_for_header</code> is required</strong>Shopify replaces that object with the scripts the shop, the apps, and the theme editor need. Theme Check fails a layout that omits it. The same is true of <code>content_for_layout</code>, which is where the template's sections are printed.</div>
<h2>The skip link has to be able to land</h2>
<p><code>tabindex="-1"</code> on <code>main</code> lets the skip link move focus there. Without it, activating the link scrolls the page and leaves focus on the link, so the next Tab starts over in the header.</p>
<p class="file">assets/base.css</p>

<pre><code>.skip-link {
  position: absolute;
  left: 8px;
  top: 8px;
  transform: translateY(-150%);
  background: #fff;
  color: #111;
}
.skip-link:focus { transform: none; }</code></pre>

<h2>The layout has no <code>h1</code></h2>
<p>The main section of the template owns the one <code>h1</code>: the product title, the collection title, the page title. The logo in the header is a link. Later sections on the same page start at <code>h2</code>. A second <code>h1</code> in an announcement bar or a footer makes the page's real title ambiguous.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>View the source of any Shopify store and find <code>Shopify.shop</code> or a script from <code>cdn.shopify.com</code>. The layout did not write that tag by hand. <code>content_for_header</code> did.</li>
<li>Tab once from the top of the page. The first stop should be "Skip to content", and activating it should land inside <code>main</code>.</li>
<li>Search the source for <code>&lt;h1</code>. There should be one, and it should be the page's subject, inside <code>main</code>.</li>
</ol>
