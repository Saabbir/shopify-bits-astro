---
title: "Auditing the Figma design"
part: 3
eyebrow: "Part 3 of 7 · Planning"
heading: "Auditing the Figma design against Horizon"
lede: "Before writing code, go through every frame in Figma and decide how each piece will be built. Most of a design turns out to be configuration, not code. The pieces that really are new become your build list."
description: "Before writing code, go through every frame in Figma and decide how each piece will be built. Most of a design turns out to be configuration, not code. The pieces that really are new become your build list."
---
<h2>Four ways to build anything</h2>
<p>For every component in the design, take the first option that works:</p>
<div class="flow">
<div class="step"><b>1. Configure</b>Horizon's settings, colour schemes, typography.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Compose</b>Existing Horizon sections and blocks, arranged and saved as presets.</div>
<div class="arrow">→</div>
<div class="step"><b>3. Extend</b>A new custom section or block, in your own files.</div>
<div class="arrow">→</div>
<div class="step"><b>4. Override</b>Change Horizon's own code, as a documented last resort.</div>
</div>
<p>Each step down costs more now and more at every future update. A design system with twelve custom sections and zero overrides is cheap to maintain. One with three overrides in Horizon's cart code is not.</p>
<h2>The audit table</h2>
<p>Make one row per component. A spreadsheet is fine; it becomes the project's build list and the client's sign-off document.</p>
<div class="tablewrap"><table>
<tr><th>Figma component</th><th>Build as</th><th>Notes</th></tr>
<tr><td>Brand colours, buttons, links</td><td>1. Configure</td><td>Colour schemes or palette (Part 4)</td></tr>
<tr><td>Hero with heading, text, two buttons</td><td>2. Compose</td><td>Horizon's hero section with blocks; save as a preset</td></tr>
<tr><td>"Pairs well with" on product page</td><td>2. Compose</td><td>Horizon's product recommendations, complementary</td></tr>
<tr><td>Ingredient tiles with icons</td><td>3. Extend</td><td>New section + private tile block (Part 5)</td></tr>
<tr><td>Store locator map</td><td>3. Extend, or an app</td><td>Needs an API key, so likely an app (Theme security series)</td></tr>
<tr><td>Different product card layout</td><td>2 or 3</td><td>Rearrange Horizon's card blocks first; custom block only if needed</td></tr>
<tr><td>Cart drawer with gift message</td><td>2, then 3</td><td>Horizon's drawer, plus a custom block for the message</td></tr>
</table></div>
<h2>Questions to ask the designer</h2>
<ul>
<li><strong>What does the merchant need to change themselves?</strong> Every editable thing becomes a setting or a block. Everything fixed is simpler to build.</li>
<li><strong>What happens on a phone?</strong> Figma often has desktop and mobile frames, but not the sizes in between.</li>
<li><strong>What are the states?</strong> Hover, focus, sold out, loading, empty, error, very long titles, no image.</li>
<li><strong>Which differences from Horizon matter?</strong> A designer who drew a cart drawer from scratch may be happy with Horizon's once it's restyled. Asking saves days.</li>
<li><strong>Are the colours and fonts a system?</strong> Named Figma styles or variables map cleanly to theme settings; one-off hex values don't.</li>
</ul>
<div class="note"><strong>Show, don't promise</strong>Before building custom sections, configure Horizon with the brand's colours and fonts on a dev store and show the client. Many "custom" components disappear once people see the real theme in their brand.</div>
