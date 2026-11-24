---
title: "Patterns you'll build with it"
part: 5
eyebrow: "Part 5 of 6 · Patterns"
heading: "The patterns you'll build with it"
lede: "Once you see it, the Section Rendering API is everywhere in a modern theme. Here are the common uses side by side, then one built end to end."
description: "Once you see it, the Section Rendering API is everywhere in a modern theme. Here are the common uses side by side, then one built end to end."
---
<h2>One API, many features</h2>
<div class="tablewrap"><table>
<tr><th>Feature</th><th>URL it requests</th><th>Covered in</th></tr>
<tr><td>Variant picker</td><td><code>/products/…?variant=…&amp;section_id=</code></td><td>Part 3</td></tr>
<tr><td>Collection filters and sorting</td><td><code>/collections/…?filter.…&amp;sort_by=…&amp;section_id=</code></td><td>Part 3</td></tr>
<tr><td>"Load more" and infinite scroll</td><td><code>/collections/…?page=2&amp;section_id=</code></td><td>Below</td></tr>
<tr><td>Predictive search</td><td><code>/search/suggest?q=…&amp;section_id=</code></td><td><a href="../../search/predictive-search-the-dropdown/">Search, Part 2</a> and <a href="../../ajax/the-predictive-search-api/">Ajax API, Part 3</a></td></tr>
<tr><td>Cart drawer refresh</td><td>Bundled <code>sections</code> on <code>/cart/change.js</code></td><td><a href="../../cart/refreshing-the-drawer-in-one-request/">Cart API, Part 6</a></td></tr>
<tr><td>Recommendations</td><td><code>/recommendations/products?product_id=…&amp;section_id=</code></td><td><a href="../../upsells/rendering-them-with-a-section/">Upsells, Part 2</a></td></tr>
<tr><td>Quick view</td><td><code>/products/…?section_id=quick-view</code></td><td>Below</td></tr>
</table></div>
<h2>Built end to end: "Load more"</h2>
<p>A button under the product grid that adds the next page of products, without leaving the page.</p>
<h3>Step 1: let Liquid write the next URL</h3>
<p class="file">sections/main-collection.liquid</p>

<pre><code>{%- paginate collection.products by 24 -%}
  &lt;ul id="grid-{{ section.id }}"&gt;
    {%- for product in collection.products -%}
      &lt;li&gt;{%- render 'product-card', product: product -%}&lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;

  {%- if paginate.next -%}
    &lt;button id="more-{{ section.id }}"
            data-next="{{ paginate.next.url }}"
            data-section="{{ section.id }}"&gt;Load more&lt;/button&gt;
  {%- endif -%}
{%- endpaginate -%}</code></pre>

<p><code>paginate.next.url</code> already keeps the current filters and sorting, so you don't have to rebuild them.</p>
<h3>Step 2: fetch the next page of the same section</h3>
<p class="file">assets/load-more.js</p>

<pre><code>button.addEventListener('click', async () =&gt; {
  const { next, section } = button.dataset;
  button.disabled = true;

  const url = new URL(next, window.location.origin);
  url.searchParams.set('section_id', section);
  const html = await (await fetch(url)).text();
  const page = new DOMParser().parseFromString(html, 'text/html');

  // Add the new cards to the grid
  document.getElementById('grid-' + section).append(...page.getElementById('grid-' + section).children);

  // Replace the button with the new one (or remove it on the last page)
  const nextButton = page.getElementById('more-' + section);
  nextButton ? button.replaceWith(nextButton) : button.remove();
});</code></pre>

<p>Because the replaced button comes from the new page, it carries the <em>next</em> next URL. On the last page Liquid prints no button, so it disappears by itself. (Since the new button is a fresh element, attach the click handler with event delegation, or make it a custom element.)</p>
<h2>Quick view in one paragraph</h2>
<p>Make a small static section, say <code>sections/quick-view.liquid</code>, that shows a product's images, price and form. Then request <code>/products/{{ handle }}?section_id=quick-view</code> when the shopper clicks "Quick view" and put the HTML in a modal. The section sees the product from the URL, and the form inside it is a real product form, so add to cart works exactly as on the product page.</p>
