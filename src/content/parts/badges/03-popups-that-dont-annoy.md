---
title: "Popups that don't annoy"
part: 3
eyebrow: "Part 3 of 5 · Popups"
heading: "Popups that don't annoy"
lede: "A newsletter popup the second the page loads, on every page, on a phone, is the fastest way to lose a shopper. A considerate popup still works and keeps the store usable."
description: "A newsletter popup the second the page loads, on every page, on a phone, is the fastest way to lose a shopper. A considerate popup still works and keeps the store usable."
---
<h2>The rules</h2>
<ul>
<li><strong>Not straight away.</strong> Wait until the shopper has seen something: a delay, a second page view, or scrolling halfway.</li>
<li><strong>Once.</strong> Closing it means "not now" for days, not until the next page.</li>
<li><strong>Never on top of the buying flow</strong>: not on the cart page, not while the cart drawer or quick view is open.</li>
<li><strong>Easy to close</strong>: a visible close button, Esc, and clicking outside.</li>
<li><strong>Not covering the screen on phones.</strong> A bottom sheet or a small banner is kinder, and search engines penalise intrusive interstitials on mobile.</li>
</ul>
<h2>A <code>&lt;dialog&gt;</code> with memory</h2>

<pre><code>const popup = document.getElementById('newsletter-popup');
const KEY = 'popup-seen';
const DAYS = Number(popup.dataset.days || 14);

function seenRecently() {
  try { return Date.now() - Number(localStorage.getItem(KEY) || 0) &lt; DAYS * 864e5; }
  catch (e) { return true; }                          // no storage: don't risk nagging
}

if (!seenRecently() &amp;&amp; !location.pathname.endsWith('/cart')) {
  setTimeout(() =&gt; {
    if (document.querySelector('dialog[open]')) return;   // something else is already open
    popup.showModal();
    try { localStorage.setItem(KEY, Date.now()); } catch (e) {}
  }, 8000);
}

popup.addEventListener('click', (event) =&gt; { if (event.target === popup) popup.close(); });</code></pre>

<p>The date is recorded when the popup is shown, not when it's closed, so a shopper who navigates away without closing it isn't shown it again on the next page. Clicking the backdrop counts as the dialog itself, which is why <code>event.target === popup</code> closes it.</p>
<p>The form inside is a newsletter form, which the next series, Forms and theme UI patterns, builds properly. If the shopper signs up, store a longer "seen" date, or never show it again.</p>
<div class="note"><strong>Consent</strong>In regions where Shopify's cookie banner asks for consent, a remembered "seen" date is a small preference. Many stores treat it as necessary for the popup to work at all; check the store's privacy setup, as in the Recently viewed series.</div>
