---
title: "Logical properties and full bleed"
part: 4
eyebrow: "Part 4 of 6 · Direction"
heading: "Logical properties and full bleed"
lede: "Physical directions are a second stylesheet waiting to happen. <code>margin-left</code> is the wrong side as soon as the page is right to left. And a hero that uses <code>100vw</code> is a horizontal scrollbar waiting for a desktop."
description: "Use logical properties so right-to-left layouts flip with the dir attribute. A full-bleed section that uses 100vw overflows by the scrollbar width."
---
<h2>Write toward the writing direction</h2>
<p>The Markets series sets <code>dir</code> on the document. CSS that says <code>left</code> and <code>right</code> ignores it. The logical equivalents follow the writing direction, so one stylesheet covers both.</p>
<div class="tablewrap"><table>
<tr><th>Physical</th><th>Logical</th></tr>
<tr><td><code>margin-left</code>, <code>margin-right</code></td><td><code>margin-inline-start</code>, <code>margin-inline-end</code></td></tr>
<tr><td><code>padding-left</code> and <code>padding-right</code> together</td><td><code>padding-inline</code></td></tr>
<tr><td><code>left</code> / <code>right</code> when positioning</td><td><code>inset-inline-start</code> / <code>inset-inline-end</code></td></tr>
<tr><td><code>text-align: left</code></td><td><code>text-align: start</code></td></tr>
</table></div>

<pre><code>.icon { margin-inline-end: 8px; }
.card { padding-inline: 16px; text-align: start; }
.skip-link { inset-inline-start: 8px; }</code></pre>

<p>Top and bottom stay physical until the writing mode itself changes. <code>margin-block</code> is there when you want it. A theme almost always wants the inline axis first, because that is the axis <code>dir</code> flips.</p>
<h2>Full bleed, without the sideways scroll</h2>
<p>This is the usual breakout, and it is a few pixels too wide. <code>100vw</code> includes the scrollbar. The page then scrolls sideways by that scrollbar's width.</p>

<pre><code>.hero {
  width: 100vw;
  margin-inline-start: calc(50% - 50vw);
}</code></pre>

<p><code>overflow-x: hidden</code> on <code>body</code> clips the spill and also breaks <code>position: sticky</code> on the header, because <code>hidden</code> makes <code>body</code> a scroll container. <code>clip</code> clips the spill and leaves sticky alone.</p>

<pre><code>body { overflow-x: clip; }</code></pre>

<p>A section that is already as wide as the page does not need the breakout. The breakout is for a section inside a padded container that still has to reach the edges. Prefer that section sitting outside the padded container when the template allows it. The clip is the safety net for the sections that cannot.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set <code>dir="rtl"</code> on <code>html</code> in the browser. Icons that used <code>margin-inline-end</code> should flip. Icons that used <code>margin-right</code> stay put.</li>
<li>Give the page a tall product grid so a vertical scrollbar exists, then add the <code>100vw</code> breakout. The sideways scroll should appear, and <code>overflow-x: clip</code> on <code>body</code> should remove it.</li>
<li>With the clip in place, scroll. A sticky header should still stick.</li>
</ol>
