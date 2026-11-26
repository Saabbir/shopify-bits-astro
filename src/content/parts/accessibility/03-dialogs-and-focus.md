---
title: "Dialogs and focus"
part: 3
eyebrow: "Part 3 of 4 · Focus"
heading: "Open, trap, and give focus back"
lede: "A drawer that opens without moving focus might as well be invisible to a keyboard. A drawer that closes and drops focus at the top of the page is how people lose their place."
description: "A drawer that opens without moving focus might as well be invisible to a keyboard. A drawer that closes and drops focus at the top of the page is how people lose their place."
---
<h2>Use dialog</h2>
<p>The quick view, the mobile menu and a pickup list are the same problem. <code>&lt;dialog&gt;</code> with <code>showModal()</code> moves focus inside, keeps Tab in the dialog, and closes on Escape. Building that yourself with a <code>&lt;div role="dialog"&gt;</code> means you now own the bugs. The <a href="../../quickbuy/the-quick-view-modal/">Quick view series</a> uses the element. New overlays should too.</p>
<p class="file">assets/dialog.js</p>

<pre><code>const opener = document.querySelector('[data-open-dialog]');
const dialog = document.querySelector('[data-dialog]');

opener.addEventListener('click', () => dialog.showModal());
dialog.addEventListener('close', () => opener.focus());</code></pre>

<p><code>close</code> fires for Escape, for <code>dialog.close()</code>, and for a close button that calls it. Putting focus back on the button that opened the dialog is the whole fix for "where did I go?".</p>
<h2>The cart drawer is the stressful case</h2>
<p>It updates while it's open, because the Section Rendering series swaps its HTML. The swap deletes the focused element. After you replace the markup, move focus to the drawer itself (give the drawer <code>tabindex="-1"</code>) or to the new close button. Leaving focus on <code>document.body</code> means the next Tab starts from the top of the page, behind the drawer.</p>
<div class="note"><strong>Don't add role="menu" to a list of links</strong>The Menus series made this call for the header. A menu role expects arrow keys. A list of links expects Tab. Pick the one you actually implemented.</div>
<p>Part 4 is motion and the announcements that should happen when the cart count changes and nobody can see it.</p>
