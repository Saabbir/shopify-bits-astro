---
title: "Surviving a section reload"
part: 4
eyebrow: "Part 4 of 5 · The editor"
heading: "Surviving a section reload"
lede: "The dialog listener is delegated from document, once. A section reload must not add a second listener or lose the one that opens the dialog."
description: "Delegate the quick-buy click from document. Do not bind it inside shopify:section:load."
---
<h2>The card gets replaced</h2>
<p>Featured collection and the collection page both re-render when the editor, a filter, or a cart refresh replaces their section. A listener attached to each button dies with the node. The Web components series already delegates from <code>document</code> with <code>closest</code>, and it does it once, outside <code>shopify:section:load</code>.</p>
<pre><code>if (!window.__quickBuyBound) {
  window.__quickBuyBound = true;
  document.addEventListener('click', (event) =&gt; {
    const button = event.target.closest('[data-quick-buy]');
    if (!button) return;
    event.preventDefault();
    openQuickBuy(button);
  });
}</code></pre>
<p>The flag lives on <code>window</code> because a section script can run again when the section is re-injected. <code>{% javascript %}</code> runs once per file on a full page load. A script you inject with the section does not. The flag covers both.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open quick buy, close it, and change a filter so the grid reloads. The button on the new card should still open the dialog.</li>
<li>Open it twice from the same card. Only one dialog should exist.</li>
<li>In the theme editor, change the collection. Quick buy on the new cards should still open.</li>
</ol>

