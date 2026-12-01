---
title: "What to fix first"
part: 3
eyebrow: "Part 3 of 4 · The order"
heading: "What to fix first"
lede: "Errors that break the editor or the layout come before suggestions about style. Silencing a check is a last step, and the reason is written next to the silence."
description: "Fix errors in the layout, the schema, and the images before you disable a check."
---
<h2>The layout, then the schema, then the rest</h2>
<p>A theme that does not render, or that the editor cannot open, is the first group: a missing <code>content_for_layout</code>, a schema that is not JSON, a JSON template with Liquid in it. Then the checks that make the page slower or less reliable: a parser-blocking script, a remote asset, an image with no dimensions. Then deprecations, such as <code>include</code>.</p>
<p>When a check does not apply, the file can disable that one check on that line:</p>
<pre><code>{% # theme-check-disable ImgWidthAndHeight %}
&lt;img src="{{ 'mark.svg' | asset_url }}" alt=""&gt;
{% # theme-check-enable ImgWidthAndHeight %}</code></pre>
<p>An SVG that has no intrinsic box is a real reason. Disabling the check for a whole folder, because the report was long, hides the next real offense. Write the reason in a sentence above the disable, and enable the check again on the next line.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Run the report and fix every error in layout/theme.liquid before opening a section file.</li>
<li>Disable a check around one SVG, with the check enabled on the following line.</li>
<li>Run the command again. The disabled line should be quiet, and the rest of the file should still be checked.</li>
</ol>

