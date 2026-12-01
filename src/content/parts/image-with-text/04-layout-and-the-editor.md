---
title: "Layout and the editor"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "Layout and the editor"
lede: "The layout is CSS on the section, and the section still works after the theme editor reloads it."
description: "Columns, ratio, and the editor reload. JavaScript, if any, starts from a connected element."
---
<h2>Two columns, then one</h2>
<pre><code>.image-with-text { display: grid; gap: 24px; }
@media (min-width: 750px) {
  .image-with-text { grid-template-columns: 1fr 1fr; align-items: center; }
  .image-with-text--end &gt; :first-child { order: 2; }
}
.image-with-text img { width: 100%; height: auto; }</code></pre>
<p><code>order</code> moves the image visually. The heading stays first in the DOM, so keyboard order does not follow the visual swap into a trap. The A11y series is that rule. This section has no script, so an editor reload cannot break one.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>At a narrow width, the image should stack above the text, in DOM order.</li>
<li>At a wide width with position end, the image should sit on the end, and Tab should still reach the heading before the link.</li>
<li>Reload the section in the theme editor. The image and the heading should both come back.</li>
</ol>

