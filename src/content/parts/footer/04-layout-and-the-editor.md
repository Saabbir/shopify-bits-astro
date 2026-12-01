---
title: "A row of columns"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "A row of columns"
lede: "The menus sit in a wrapping row. The localization wrapper is the last region, so Markets can fill it without a layout change."
description: "A wrapping flex or grid. One region reserved for the market selector."
---
<h2>Columns, then the legal line</h2>
<pre><code>.footer__menus { display: flex; flex-wrap: wrap; gap: 32px; }
.footer__menus nav { flex: 1 1 12rem; }
.footer__legal { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }</code></pre>
<p>The footer is a <code>footer</code> landmark when the section schema <code>tag</code> is <code>footer</code>, or when you write the element yourself inside the section. The section file's schema can set <code>"tag": "footer"</code>. Do that once. A second <code>footer</code> element inside it would nest landmarks.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set the schema tag to footer and remove any footer element you had written inside.</li>
<li>Narrow the window. The columns should wrap, and the copyright should stay readable.</li>
<li>The market selector, once the Markets series adds it, should sit in the legal row.</li>
</ol>

