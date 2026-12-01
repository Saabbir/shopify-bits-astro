---
title: "What Theme Check is"
part: 1
eyebrow: "Part 1 of 4 · The command"
heading: "What Theme Check is"
lede: "Theme Check reads the theme and reports the mistakes the earlier series already named. You run it before you hand the theme over. It is not a Theme Store review."
description: "shopify theme check reports offenses. The Theme Store submission list stays out of this path."
---
<h2>A report, from the files</h2>
<p>Install the Shopify CLI and, in the theme directory, run:</p>
<pre><code>shopify theme check</code></pre>
<p>The command prints a file, a line, and a check name. A check with a severity of error is something the theme does that conflicts with the platform. A suggestion is a fix worth making. The command does not submit the theme anywhere, and it does not replace reading the page in a browser.</p>
<p>This path does not cover the Theme Store's own checklist. A client theme and a Theme Store theme are graded differently. Theme Check is the part that applies to both.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Run shopify theme check in a theme that still has an include tag. DeprecatedTag should point at that line.</li>
<li>Fix the line and run the command again. That offense should be gone.</li>
<li>Confirm the command finishes without sending the theme to a review queue.</li>
</ol>

