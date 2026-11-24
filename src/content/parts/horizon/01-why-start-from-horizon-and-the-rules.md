---
title: "Why start from Horizon, and the rules"
part: 1
eyebrow: "Part 1 of 7 · The decision"
heading: "Why start a client theme from Horizon, and the rules"
lede: "A Figma design for a merchant usually needs a dozen custom sections, and a hundred things that every store needs anyway: cart drawer, search, filters, swatches, accessibility. Horizon gives you the hundred. This series is about adding the dozen without losing that head start."
description: "A Figma design for a merchant usually needs a dozen custom sections, and a hundred things that every store needs anyway: cart drawer, search, filters, swatches, accessibility. Horizon gives you the hundred. This series is about adding the dozen without losing that head start."
---
<h2>What Horizon already handles</h2>
<p>Horizon is Shopify's flagship theme, built on theme blocks. Starting from it means these are already built, tested and kept accessible by Shopify:</p>
<div class="tablewrap"><table>
<tr><th>Area</th><th>Covered in this site's series</th></tr>
<tr><td>Theme blocks, nesting, static blocks, <code>closest</code></td><td>Theme blocks</td></tr>
<tr><td>Cart drawer, Ajax cart, bundled section rendering</td><td>The Cart API</td></tr>
<tr><td>Predictive search, filters, sorting, pagination</td><td>Search, Filtering and sorting, Pagination</td></tr>
<tr><td>Variant picker, swatches, product media</td><td>Variant switcher, Color swatches, Product media</td></tr>
<tr><td>Colour schemes, typography, spacing settings</td><td>Part 4 of this series</td></tr>
<tr><td>Header and footer section groups, menus</td><td>Menus and the header</td></tr>
</table></div>
<p>Your work becomes the part that's genuinely this merchant's: their sections, their look, their quirks.</p>
<h2>The licence: read this before you start</h2>
<p>Horizon's source comes with its own licence, and it decides what you may do with the result. In short:</p>
<ul>
<li><strong>You may</strong> use, modify and build on it, but only to develop themes that work with Shopify.</li>
<li><strong>You may not</strong> put a theme based on Horizon on the Shopify Theme Store, or sell or distribute it anywhere else, including your own website or other marketplaces.</li>
<li><strong>The client-work exception:</strong> you may deliver a Horizon-based theme directly to a merchant as part of a services engagement, for that merchant's own use in their own Shopify stores. It can't be marketed as a general product, and neither you nor the merchant may resell or redistribute it.</li>
<li><strong>Keep the copyright and permission notice</strong> in the code.</li>
</ul>
<p>The licence also says Shopify decides what counts as derived from Horizon, and that cosmetic changes or reorganising the code don't get around it. For a one-off build for one merchant, that's exactly the case the exception allows. For anything you hope to sell twice, start elsewhere.</p>
<h2>Horizon or Skeleton?</h2>
<div class="tablewrap"><table>
<tr><th>You're building</th><th>Start from</th><th>Why</th></tr>
<tr><td>A custom theme for one merchant, from their Figma</td><td><strong>Horizon</strong></td><td>Allowed by the services exception; saves months</td></tr>
<tr><td>A theme to sell on the Theme Store</td><td><strong>Skeleton theme</strong></td><td>Horizon-based themes aren't eligible; Shopify points Theme Store builders to Skeleton</td></tr>
<tr><td>A theme you'll reuse across several clients as a product</td><td><strong>Skeleton</strong>, or your own base</td><td>Redistribution isn't allowed under Horizon's licence</td></tr>
<tr><td>Small tweaks to a store already running Horizon from the Theme Store</td><td><strong>The installed theme</strong></td><td>Use settings, blocks and app embeds first; code edits stop automatic updates</td></tr>
</table></div>
<div class="note"><strong>You own the updates now</strong>Shopify only offers theme updates in the admin for themes installed from the Theme Store. A theme you build from Horizon's source and push with the CLI gets no automatic updates. Part 7 is about doing them yourself, and every choice in Parts 3 to 6 is about keeping that cheap.</div>
