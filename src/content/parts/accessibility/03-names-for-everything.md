---
title: "Names for everything"
part: 3
eyebrow: "Part 3 of 7 · Names"
heading: "Every control needs a name that survives CSS"
lede: "A magnifying-glass icon is not a name. A placeholder is not a label. Screen readers, and anyone who can't see the icon, get the accessible name and nothing else."
description: "A magnifying-glass icon is not a name. A placeholder is not a label. Screen readers, and anyone who can't see the icon, get the accessible name and nothing else."
---
<h2>Where the name comes from</h2>
<div class="tablewrap"><table>
<tr><th>Control</th><th>Give it a name with</th></tr>
<tr><td>A text field</td><td>A <code>&lt;label for&gt;</code> tied to the input's <code>id</code>. The Forms series covers this</td></tr>
<tr><td>An icon button</td><td><code>aria-label</code>, from a locale key: "Search", "Close", "Decrease quantity"</td></tr>
<tr><td>A link</td><td>Text that says where it goes. "Click here" doesn't</td></tr>
<tr><td>An image that carries meaning</td><td><code>alt</code> with that meaning</td></tr>
<tr><td>A decorative image or icon next to text</td><td><code>alt=""</code>, or <code>aria-hidden="true"</code> on the icon</td></tr>
</table></div>
<p class="file">snippets/icon-button.liquid</p>

<pre><code>&lt;button type="button" aria-label="{{ 'general.search.search' | t }}"&gt;
  &lt;svg aria-hidden="true" focusable="false" width="20" height="20"&gt;…&lt;/svg&gt;
&lt;/button&gt;</code></pre>

<p>The SVG is hidden because the button already has the name. Hiding the button's only name, or adding a second <code>aria-label</code> that repeats it, is the usual slip. <code>focusable="false"</code> keeps an old browser from stopping inside the icon.</p>
<h2>Names that JavaScript destroys</h2>
<p>Replacing a button's contents with a spinner is fine if the accessible name stays. Replacing the whole button with a <code>&lt;div&gt;</code>, or emptying an <code>aria-live</code> region that was the name, is not. The cart count in the header is a good test: the visible number can change, and the button's name should become "Cart, 2 items" rather than staying "Cart" forever.</p>
<div class="note"><strong>Locale files, including these strings</strong>"Close" and "Search" get translated with everything else. An English <code>aria-label</code> on a French store is a bug the Markets series already warned about, just one you can't see.</div>
