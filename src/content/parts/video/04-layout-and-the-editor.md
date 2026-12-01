---
title: "A reserved frame"
part: 4
eyebrow: "Part 4 of 5 · Layout"
heading: "A reserved frame"
lede: "The frame is 16 / 9. The poster fills it. A heading above the frame is escaped."
description: "aspect-ratio 16 / 9. object-fit cover on the poster."
---
<h2>Hold the space</h2>
<pre><code>.video { position: relative; aspect-ratio: 16 / 9; }
.video video, .video img { width: 100%; height: 100%; object-fit: cover; }</code></pre>
<p>The heading, when it is set, is an <code>h2</code> above the frame: <code>{{ section.settings.heading | escape }}</code>. The frame does not use <code>overflow: hidden</code> as a way to hide a layout shift. The ratio does that job.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Slow the network. The heading and the frame should hold their place.</li>
<li>Change the video in the editor. The new poster should replace the old one.</li>
<li>Confirm the page still has a single h1. The video heading is an h2.</li>
</ol>

