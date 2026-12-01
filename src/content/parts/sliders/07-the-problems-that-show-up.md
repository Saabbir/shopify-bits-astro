---
title: "The problems that show up"
part: 7
eyebrow: "Part 7 of 8 · Failure"
heading: "The problems that show up"
lede: "Loop mode clones slides, so it clones ids, form fields, and shopify attributes. A product form does not go inside a looping slide. A drag should not become a click."
description: "Loop clones duplicate ids and forms. Reserve a ratio. Re-create the instance when the Section Rendering API replaces the node. Do not paginate a collection inside the carousel."
---
<h2>Clones are real nodes</h2>
<p>Swiper's loop copies slides and inserts the copies beside the originals. A copied <code>id</code> is a duplicate. A copied <code>name="id"</code> can submit the wrong variant. A copied <code>shopify_attributes</code> makes the theme editor select the clone. Keep the product form, the quick-buy button, and any field with a name out of a looping slide. A card that only links can loop. A card that buys cannot.</p>
<p>A drag that ends over a link will navigate. Set a small threshold, and cancel the click when the pointer moved. Images use the ratio from the Page speed series, on the slide, before Swiper measures anything. A track with no height until the script runs is the layout shift that series already named.</p>
<div class="note"><strong>The node you built is gone</strong>The Section Rendering API replaces the section's HTML. The old element disconnects, which destroys the instance, and the new element connects, which creates one. A slider started from <code>DOMContentLoaded</code> does not get that second life. Nested carousels need their own elements, or the inner drag fights the outer one. A collection does not paginate inside a carousel. The Pagination series moves through a collection. The carousel moves through a short list.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Turn loop on and inspect the slides. Duplicated ids should show up. Move any form out of the slide and confirm the duplicates are gone.</li>
<li>Drag a card a few pixels and release. The product page should not open. A click with no drag should still open it.</li>
<li>Re-render the section from the theme editor. Arrows should work on the new node, and the console should not show two Swipers on the old one.</li>
</ol>

