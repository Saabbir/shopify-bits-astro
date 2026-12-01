---
title: "Image beside the form"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "Image beside the form"
lede: "The image and the form sit in two columns from 750px up. The form stays a form after the editor reloads the section."
description: "A two-column grid. No script is required for the no-JS form."
---
<h2>The form does not need the slider</h2>
<pre><code>.featured-product { display: grid; gap: 24px; }
@media (min-width: 750px) {
  .featured-product { grid-template-columns: 1fr 1fr; align-items: start; }
}</code></pre>
<p>There is no carousel here unless the product's media is a gallery, which is the Product media series on the product template. This section shows one image. Reloading the section in the editor re-renders the form from Liquid, so the selected variant comes back from <code>selected_or_first_available_variant</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>At a wide width, the image and the form should sit side by side.</li>
<li>Change the product in the editor. The new title and the new form should replace the old ones.</li>
<li>Tab to the add button. It should be a submit button, and the heading blocks should come before it.</li>
</ol>

