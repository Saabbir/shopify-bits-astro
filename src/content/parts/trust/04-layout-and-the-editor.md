---
title: "A list, a row, a row of marks"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "A list, a row, a row of marks"
lede: "Questions stack. Quotes and logos sit in a wrapping row. Selecting a block in the editor outlines that block because of shopify attributes."
description: "Questions stack. Logos wrap. shopify_attributes is already on each block."
---
<h2>Stack the questions, wrap the marks</h2>
<pre><code>.trust__logos { display: flex; flex-wrap: wrap; gap: 24px; align-items: center; }
.trust__logos img { height: 32px; width: auto; }
details { border-block-end: 1px solid rgb(var(--color-foreground) / 0.2); }
summary { cursor: pointer; padding: 12px 0; }</code></pre>
<p>The logo height is fixed and the width is automatic, so a wide mark and a square mark sit on one line without you cropping them into squares. The disclosure border uses the scheme color with an alpha, the space-separated <code>.rgb</code> the color scheme series prints.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Add six logos. They should wrap, and none should overflow.</li>
<li>Select a question in the editor. The outline should be on that question.</li>
<li>Change the color scheme. The divider should follow the text color.</li>
</ol>

