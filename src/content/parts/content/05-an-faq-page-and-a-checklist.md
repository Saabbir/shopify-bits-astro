---
title: "An FAQ page, and a checklist"
part: 5
eyebrow: "Part 5 of 5 · FAQ"
heading: "An FAQ page from metaobjects, and a checklist"
lede: "An FAQ written into a page's rich text becomes a wall of text nobody maintains. As metaobjects, each question is an entry the merchant can add, edit and reuse."
description: "An FAQ written into a page's rich text becomes a wall of text nobody maintains. As metaobjects, each question is an entry the merchant can add, edit and reuse."
---
<h2>The setup</h2>
<ol class="steps">
<li>A metaobject definition <strong>FAQ</strong> (<code>faq</code>) with <code>question</code> (single line text), <code>answer</code> (rich text) and <code>topic</code> (single line text, with a fixed list of choices: Shipping, Returns, Sizing).</li>
<li>Storefront access on.</li>
<li>One entry per question.</li>
</ol>
<h2>Listing every entry</h2>
<p class="file">sections/faq.liquid</p>

<pre><code>{%- assign topics = 'Shipping,Returns,Sizing' | split: ',' -%}
{%- for topic in topics -%}
  &lt;h2&gt;{{ topic }}&lt;/h2&gt;
  {%- for item in metaobjects.faq.values -%}
    {%- if item.topic.value != topic -%}{%- continue -%}{%- endif -%}
    &lt;details&gt;
      &lt;summary&gt;{{ item.question.value }}&lt;/summary&gt;
      {{ item.answer | metafield_tag }}
    &lt;/details&gt;
  {%- endfor -%}
{%- endfor -%}</code></pre>

<p><code>metaobjects.faq.values</code> is every FAQ entry. A plain loop goes through up to 50; for more, wrap it in <code>paginate</code>, which allows up to 250 per page. If the definition is set up as publishable, draft entries are skipped automatically.</p>
<p>A better version moves the topic list into a section setting, so the merchant controls the order without code.</p>
<h2>Reusing answers on product pages</h2>
<p>Give products a metafield <code>custom.faqs</code> of type <strong>list of metaobject references</strong> to FAQ, and the same entries appear under "Questions" on the product, with one source of truth:</p>

<pre><code>{%- for item in product.metafields.custom.faqs.value -%}
  &lt;details&gt;&lt;summary&gt;{{ item.question.value }}&lt;/summary&gt;{{ item.answer | metafield_tag }}&lt;/details&gt;
{%- endfor -%}</code></pre>

<h2>Testing it properly</h2>
<ol class="steps">
<li>A product with every metafield filled, and one with none: the second shows no empty headings, tabs or buttons.</li>
<li>Change a shared size chart once: every product using it updates.</li>
<li>A product type with a fallback chart: it shows without its own metafield.</li>
<li>Turn off storefront access on a definition: the section disappears cleanly, not with errors.</li>
<li>Rich text with a table and a list: <code>metafield_tag</code> renders them properly.</li>
<li>The nutrition table with a screen reader: headers are announced with each value.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Metafield for one product's data; metaobject for shared or structured content.</strong></li>
<li><strong>Agree namespace, key and type</strong> with the client, as definitions in the admin.</li>
<li><strong>Always read <code>.value</code></strong>, and use <code>metafield_tag</code> for rich text.</li>
<li><strong>Turn on storefront access</strong> for metaobject definitions the theme reads.</li>
<li><strong>Prefer dynamic sources</strong> so merchants can wire content without code.</li>
<li><strong>Hide anything empty</strong>: tabs, buttons, headings.</li>
<li><strong>Mind the limits</strong>: 50 entries in a plain loop, 250 per page with <code>paginate</code>, 20 handles per page.</li>
<li><strong>Use real tables and <code>&lt;details&gt;</code></strong> for structured content.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../media/media-not-just-images/">Product media</a>.</p>
