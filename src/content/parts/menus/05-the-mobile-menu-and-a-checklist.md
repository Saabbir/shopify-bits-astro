---
title: "The mobile menu, and a checklist"
part: 5
eyebrow: "Part 5 of 5 · Mobile"
heading: "The mobile menu drawer, and a checklist"
lede: "On a phone, the whole menu moves into a drawer. Nested levels become panels that slide in, and the drawer needs everything a modal needs: focus inside, Esc to close, the page behind it inert."
description: "On a phone, the whole menu moves into a drawer. Nested levels become panels that slide in, and the drawer needs everything a modal needs: focus inside, Esc to close, the page behind it inert."
---
<h2>Use <code>&lt;dialog&gt;</code></h2>

<pre><code>&lt;button type="button" aria-controls="menu-drawer" aria-label="Menu" data-open-drawer&gt;☰&lt;/button&gt;

&lt;dialog id="menu-drawer" class="menu-drawer" aria-label="Menu"&gt;
  &lt;button type="button" data-close aria-label="Close menu"&gt;✕&lt;/button&gt;
  &lt;nav aria-label="Main"&gt;
    {%- render 'menu-drawer-list', links: section.settings.menu.links -%}
  &lt;/nav&gt;
  &lt;div class="menu-drawer__footer"&gt;
    {%- render 'localization-form' -%}   {%- comment -%} Markets series {%- endcomment -%}
    &lt;a href="{{ routes.account_url }}"&gt;Account&lt;/a&gt;
  &lt;/div&gt;
&lt;/dialog&gt;</code></pre>

<p><code>showModal()</code> gives you the focus trap, Esc and an inert page behind, for free; the Quick buy series uses the same element for its quick view. Style <code>.menu-drawer</code> to slide in from the side, and return focus to the menu button when it closes.</p>
<h2>Nested levels as panels</h2>
<p>Each level with children gets a button that opens a panel listing the children, with a "Back" button at the top. Again, <code>&lt;details&gt;</code> does most of it:</p>

<pre><code>{%- for link in links -%}
  &lt;li&gt;
    {%- if link.links.size &gt; 0 -%}
      &lt;details class="drawer-panel"&gt;
        &lt;summary&gt;{{ link.title }} &lt;span aria-hidden="true"&gt;›&lt;/span&gt;&lt;/summary&gt;
        &lt;div class="drawer-panel__content"&gt;
          &lt;button type="button" class="drawer-panel__back"&gt;‹ Back&lt;/button&gt;
          &lt;a href="{{ link.url }}"&gt;All {{ link.title }}&lt;/a&gt;
          &lt;ul&gt;{%- render 'menu-drawer-list', links: link.links -%}&lt;/ul&gt;
        &lt;/div&gt;
      &lt;/details&gt;
    {%- else -%}
      &lt;a href="{{ link.url }}"&gt;{{ link.title }}&lt;/a&gt;
    {%- endif -%}
  &lt;/li&gt;
{%- endfor -%}</code></pre>

<p>The snippet renders itself for each level, so it handles any depth Shopify's menus allow. The "All Clothing" link solves Part 2's problem: the parent is a toggle, and its page is still one tap away.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>Keyboard only: Tab through the header, open each dropdown with Enter, close with Esc; focus returns to the toggle.</li>
<li>Screen reader: the current page is announced as current; dropdowns announce expanded/collapsed.</li>
<li>Touch: dropdowns open on tap, not stuck on hover.</li>
<li>Mega menu: images only load when it opens; a promo shows under the right item.</li>
<li>Scroll down: the header hides; scroll up: it returns; jump to <code>#reviews</code>: the heading isn't covered.</li>
<li>Phone: the drawer traps focus, Back works on every level, Esc closes it.</li>
<li>Rename a menu item: check promo blocks still match.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Pick menus with a <code>link_list</code> setting</strong>, not hard-coded handles.</li>
<li><strong>Use <code>current</code> for <code>aria-current</code>, <code>active</code>/<code>child_active</code> for highlights.</strong></li>
<li><strong>Disclosure pattern, not <code>role="menu"</code>.</strong> <code>&lt;details&gt;</code> is a great start.</li>
<li><strong>Esc closes, one open at a time, hover only as an extra.</strong></li>
<li><strong>Mega menu layout from <code>link.levels</code>; images from <code>link.object</code>, lazy.</strong></li>
<li><strong>Sticky header: hide on scroll down, never while focused, expose <code>--header-height</code>.</strong></li>
<li><strong>Mobile drawer: <code>&lt;dialog&gt;</code>, panels per level, "All …" links.</strong></li>
</ul>
<p>That's the series. That completes level 1. Next on the path, level 2: <a href="../../cart/what-a-cart-really-is/">The Cart API</a>.</p>
