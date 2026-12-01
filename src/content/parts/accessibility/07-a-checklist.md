---
title: "An A11y checklist"
part: 7
eyebrow: "Part 7 of 7 · Checklist"
heading: "An A11y checklist"
lede: "Run this on a component that does not have a series of its own yet. The header, the product form, a dialog, and the cart drawer are the four places it usually fails."
description: "Keyboard, names, focus, dialogs, form errors, contrast, target size, reduced motion, and a single announcement. Checkout will not fix these."
---
<h2>Before you ship it</h2>
<ul>
<li><strong>The first Tab is the skip link,</strong> and it focuses <code>main</code>. There is one <code>h1</code>, inside <code>main</code>, and later sections start at <code>h2</code>.</li>
<li><strong>Tab through the header, a product form, a dialog, and the cart drawer</strong> with the mouse unplugged. Focus is always visible. The order matches the HTML, not a flex <code>order</code> that disagrees with it.</li>
<li><strong>Icon buttons have an <code>aria-label</code> from a locale file.</strong> Decorative icons are <code>aria-hidden</code>. Inputs have labels. Placeholders do not count.</li>
<li><strong>New overlays are <code>&lt;dialog&gt;</code> with <code>showModal()</code>.</strong> Closing returns focus to the opener. A cart swap moves focus back inside the drawer.</li>
<li><strong>Errors are text, tied to the field</strong> with <code>aria-describedby</code> and <code>aria-invalid</code>. A busy button keeps its name.</li>
<li><strong>Text contrast is 4.5 to 1,</strong> or 3 to 1 for large text and control boundaries. Icon buttons and quantity controls are at least 24 pixels, and the ones people tap constantly are closer to 44.</li>
<li><strong>Autoplay pauses, and <code>prefers-reduced-motion</code> disables the motion.</strong> The content is on the page either way.</li>
<li><strong>Cart and filter updates that matter are announced once,</strong> in a polite live region, using the visible sentence. Errors use <code>role="alert"</code>.</li>
</ul>
<p>That's the series. Next on the path: <a href="../../performance/measuring-the-right-things/">Page speed performance</a>.</p>
