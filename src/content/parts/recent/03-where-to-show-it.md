---
title: "Where to show it"
part: 3
eyebrow: "Part 3 of 4 · Placement"
heading: "Where to show it"
lede: "The same row works in several places, each with its own small rule: which product to leave out, when to fetch, and what to do in the theme editor."
description: "The same row works in several places, each with its own small rule: which product to leave out, when to fetch, and what to do in the theme editor."
---
<h2>A section merchants can place</h2>
<p class="file">sections/recently-viewed.liquid</p>

<pre><code>&lt;recently-viewed data-limit="{{ section.settings.limit }}"
                 data-exclude="{{ product.handle }}"
                 {% if request.design_mode %}data-preview{% endif %} hidden&gt;
  &lt;h2&gt;{{ section.settings.heading }}&lt;/h2&gt;
  &lt;ul class="grid"&gt;&lt;/ul&gt;
&lt;/recently-viewed&gt;

{% schema %}
{
  "name": "Recently viewed",
  "settings": [
    { "type": "text", "id": "heading", "label": "Heading", "default": "Recently viewed" },
    { "type": "range", "id": "limit", "label": "Products to show", "min": 2, "max": 8, "step": 1, "default": 4 }
  ],
  "presets": [{ "name": "Recently viewed" }]
}
{% endschema %}</code></pre>

<ul>
<li><strong><code>data-exclude</code></strong>: on a product page, <code>product.handle</code> is the current product; on other pages it's empty. Never recommend the page you're on.</li>
<li><strong><code>hidden</code> until filled.</strong> A first-time visitor has no history, so the section stays invisible instead of showing an empty heading.</li>
<li><strong><code>request.design_mode</code></strong> is true in the theme editor, where the merchant has no history either. Show placeholder cards there, so they can see and style the section.</li>
</ul>
<h2>Fetch when it's about to be seen</h2>

<pre><code>class RecentlyViewed extends HTMLElement {
  connectedCallback() {
    new IntersectionObserver(async ([entry], observer) =&gt; {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const handles = readList().filter((h) =&gt; h !== this.dataset.exclude).slice(0, Number(this.dataset.limit));
      if (!handles.length) return;
      const cards = await fetchCards(handles);
      if (!cards.length) return;
      this.querySelector('ul').innerHTML = cards.map((card) =&gt; `&lt;li&gt;${card}&lt;/li&gt;`).join('');
      this.hidden = false;
    }, { rootMargin: '0px 0px 400px 0px' }).observe(this.parentElement);
  }
}
customElements.define('recently-viewed', RecentlyViewed);</code></pre>

<p>It observes the parent, because a <code>hidden</code> element has no size and would never "intersect".</p>
<h2>Good places for it</h2>
<div class="tablewrap"><table>
<tr><th>Where</th><th>Why</th></tr>
<tr><td>Bottom of the product page</td><td>Comparing: "which of those was better?"</td></tr>
<tr><td>Empty cart</td><td>"Your cart is empty" becomes "here's what you were looking at"</td></tr>
<tr><td>404 page</td><td>A dead end turns into a way back</td></tr>
<tr><td>Search with no results</td><td>Something to click instead of nothing</td></tr>
</table></div>
