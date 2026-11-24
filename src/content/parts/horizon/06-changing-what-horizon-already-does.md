---
title: "Changing what Horizon already does"
part: 6
eyebrow: "Part 6 of 7 · Overrides"
heading: "Changing what Horizon already does"
lede: "Sometimes the design really does need Horizon's own header, product page or cart to behave differently. There's a ladder of ways to do it, from harmless to expensive. Climb only as high as you must."
description: "Sometimes the design really does need Horizon's own header, product page or cart to behave differently. There's a ladder of ways to do it, from harmless to expensive. Climb only as high as you must."
---
<h2>The override ladder</h2>
<div class="tablewrap"><table>
<tr><th>Rung</th><th>How</th><th>Update cost</th></tr>
<tr><td>1. Settings and blocks</td><td>Theme editor, presets</td><td class="good">None</td></tr>
<tr><td>2. Scoped CSS</td><td>In <code>custom-base.css</code>, behind your own class or a section's</td><td class="good">Low: re-check visually</td></tr>
<tr><td>3. Add, don't change</td><td>A custom block inside Horizon's section (if it accepts <code>@theme</code>)</td><td class="good">Low</td></tr>
<tr><td>4. Copy the section</td><td>Duplicate as <code>custom-main-product.liquid</code>, point the template at it</td><td>Medium: you now maintain that section</td></tr>
<tr><td>5. Edit Horizon's file</td><td>A small marked change, logged as a hotspot</td><td class="bad">High: re-apply on every update</td></tr>
</table></div>
<h2>Rung 4: copying a section</h2>
<p>When the product page needs a different structure, copy Horizon's section to a custom file and point the JSON template at it:</p>
<p class="file">templates/product.json (excerpt)</p>

<pre><code>"sections": {
  "main": {
    "type": "<mark>custom-main-product</mark>",
    "blocks": { … }
  }
}</code></pre>

<p>Horizon's original stays untouched and keeps receiving updates. Your copy doesn't, so after each Horizon update, compare the new original with your copy and bring over fixes you want. Record the pairing in <code>docs/templates-map.md</code>.</p>
<h2>Rung 5: editing Horizon's file</h2>
<p>If it must be done, make it small and loud:</p>

<pre><code>{%- comment -%} CUSTOM START: gift message (docs/hotspots.md #3) {%- endcomment -%}
{%- render 'custom-gift-message', cart: cart -%}
{%- comment -%} CUSTOM END {%- endcomment -%}</code></pre>

<ul>
<li><strong>Insert a render call; don't rewrite logic.</strong> Your code lives in a custom snippet; the hotspot is one line.</li>
<li><strong>Mark both ends</strong> with the same searchable words, so a merge conflict is obvious.</li>
<li><strong>Log it</strong> in <code>docs/hotspots.md</code>: file, reason, and what to check after updates.</li>
</ul>
<h2>JavaScript: extend from outside</h2>
<p>Horizon's front end is built from custom elements. You can't redefine an element that's already registered, and editing Horizon's JavaScript files is the most expensive kind of hotspot. Instead:</p>
<ul>
<li><strong>Write your own custom elements</strong> for your own components, in <code>custom-*.js</code> files.</li>
<li><strong>React to Horizon from outside.</strong> Look in Horizon's assets for the events it dispatches (search for <code>dispatchEvent</code>, for example around cart updates) and listen for them, rather than changing the code that sends them.</li>
<li><strong>Prefer the platform.</strong> Section rendering, the Cart API and <code>closest</code> work the same whatever Horizon's internals do.</li>
</ul>
<h2>Scripts and tracking</h2>
<p>Analytics, chat widgets and pixels don't belong in Horizon's layout. Shopify's growth services guidance is to load third-party scripts through app embeds and to use Customer Events and native pixel integrations first, falling back to your <code>custom-globals</code> snippet only when necessary. App embeds survive theme switches and updates; pasted code doesn't.</p>
