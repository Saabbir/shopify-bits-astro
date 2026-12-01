---
title: "A color scheme checklist"
part: 5
eyebrow: "Part 5 of 5 · Checklist"
heading: "A color scheme checklist"
lede: "The merchant edits a scheme once. Every section that names it follows. The usual break is a section that still has its own background picker, or a class that was never written."
description: "One color_scheme_group, a color_scheme picker on the section, one loop that writes the classes, and roles that match the colors the page actually paints."
---
<h2>Before a section picks a color</h2>
<ul>
<li><strong>The group lives in <code>settings_schema.json</code>.</strong> Its id is what Liquid loops: <code>settings.color_schemes</code>. Definitions are <code>color</code> or <code>color_background</code>.</li>
<li><strong>Roles match the colors that are painted.</strong> <code>text</code> is the text. <code>background</code> is the background. <code>on_primary_button</code> is the button label. The preview and the contrast warning both read this map.</li>
<li><strong>Sections and blocks offer <code>color_scheme</code>, with a default id that exists.</strong> Printing the setting prints the id. Colors are on <code>.settings</code>. The setting is nil until the group has saved data. App blocks do not get this setting. They inherit the section's variables.</li>
<li><strong>Every scheme is printed once, from the layout.</strong> The class is <code>color-</code> plus the scheme id. Solid colors use <code>.rgb</code> with no filter, so the editor can preview them. A gradient is the <code>color_background</code> value, used as <code>background</code>.</li>
<li><strong>Shared rules read the variables.</strong> <code>rgb(var(--color-background))</code> and <code>rgb(var(--color-foreground))</code>. A nested element that needs a different scheme repeats the class. It does not get a private palette.</li>
<li><strong>Text on its background meets the A11y ratios.</strong> 4.5 to 1 for text, 3 to 1 for large text and control boundaries. Change the scheme, not the section.</li>
</ul>
<p>That's the set the Horizon build reuses instead of inventing new pickers. Next on the path: <a href="../../menus/menus-are-link-lists/">Menus and the header</a>.</p>
