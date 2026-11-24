---
title: "Privacy, performance and a checklist"
part: 4
eyebrow: "Part 4 of 4 · The rest"
heading: "Privacy, performance, and a checklist"
lede: "A browsing history is personal data, even when it never leaves the device. And six requests is fine; sixty is not."
description: "A browsing history is personal data, even when it never leaves the device. And six requests is fine; sixty is not."
---
<h2>Respect consent</h2>
<p>In regions where Shopify's cookie banner asks for consent, remembering a shopper's browsing is a "preferences" use. Shopify's Customer Privacy API tells you whether it's allowed:</p>

<pre><code>function canRemember() {
  const privacy = window.Shopify?.customerPrivacy;
  // If the API isn't loaded, fall back to the store's own choice; many themes then skip recording
  return privacy ? privacy.preferencesProcessingAllowed() : true;
}

if (canRemember()) recordView(handle);</code></pre>

<p>The API has to be loaded first with <code>Shopify.loadFeatures</code>, and it fires a <code>visitorConsentCollected</code> event when the shopper makes a choice. Check what the store's consent setup needs before deciding the fallback.</p>
<p>Give shoppers control too: a small "Clear" link under the row that empties the list.</p>

<pre><code>clearButton.addEventListener('click', () =&gt; {
  try { localStorage.removeItem('recently-viewed'); } catch (e) {}
  section.hidden = true;
});</code></pre>

<h2>Keep it light</h2>
<ul>
<li><strong>Show 4 to 6.</strong> Each card is a request; more cards mean more requests.</li>
<li><strong>Fetch late</strong>, when the row is near the screen (Part 3).</li>
<li><strong>Keep the fragment section tiny</strong>: just the card snippet.</li>
<li><strong>Lazy-load the card images</strong>; the card snippet should already do this below the fold.</li>
</ul>
<p>You may find "one request" tricks online that search for several handles at once. They rely on search syntax that isn't documented for this. The Search series showed what happens when undocumented behaviour changes: stick to the documented product URL.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>First visit: the section is invisible on every page.</li>
<li>View four products: the row appears, newest first, without the current product.</li>
<li>Delete one of those products in the admin: it disappears from the row and from storage.</li>
<li>Switch language: the cards come back translated.</li>
<li>In the theme editor: placeholder cards show.</li>
<li>In a region that requires consent, decline preferences: nothing is recorded.</li>
<li>Click "Clear": the row disappears and stays gone on reload.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Store handles in <code>localStorage</code></strong>, newest first, capped, inside <code>try</code>/<code>catch</code>.</li>
<li><strong>Render with real cards</strong> from a tiny section on each product URL.</li>
<li><strong>Fetch in parallel with <code>allSettled</code></strong>, drop and forget missing products.</li>
<li><strong>Exclude the current product</strong>; hide the row until there's something to show.</li>
<li><strong>Placeholders in <code>request.design_mode</code>.</strong></li>
<li><strong>Fetch when near the screen</strong>; show 4 to 6.</li>
<li><strong>Check consent</strong> with the Customer Privacy API, and offer "Clear".</li>
</ul>
<p>That's the series. Next on the path: <a href="../../badges/product-badges/">Badges, banners and countdowns</a>.</p>
