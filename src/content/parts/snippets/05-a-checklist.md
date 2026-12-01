---
title: "A snippet checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A snippet checklist"
lede: "The card is done when a collection grid, a search result, and a recommendation can render it unchanged. The usual break is a value the snippet hoped to find in scope."
description: "Quote the snippet name, pass product and show_vendor, keep the button beside the link, and render the same product-card from every product list."
---
<h2>Before the snippet is shared</h2>
<ul>
<li><strong>The file is in <code>snippets/</code>, and the tag quotes the name.</strong> The extension stays off the tag. A variable is not a filename.</li>
<li><strong>Every value the snippet needs is a parameter.</strong> <code>product</code>, <code>show_vendor</code>, and <code>eager</code> arrive on the tag. The card does not read <code>section.settings</code>.</li>
<li><strong>A nested snippet is passed what it needs.</strong> <code>rating</code> receives <code>product</code> again. An assign inside the card stays in the card.</li>
<li><strong>The link wraps the image and the title.</strong> The quick-add button is a sibling. The image alt falls back to the title. The price goes through <code>money</code> unchanged.</li>
<li><strong><code>eager</code> or the snippet's own <code>forloop.first</code> loads the first card.</strong> The rest use <code>loading: 'lazy'</code>.</li>
<li><strong>Collection, search, and recommendations render <code>product-card</code>.</strong> The caller owns the list, the limit, and the empty state. The snippet owns the markup.</li>
</ul>
<p>That's the card the later grids already call. Next on the path: <a href="../../blocks/section-blocks-vs-theme-blocks/">Theme blocks</a>.</p>
