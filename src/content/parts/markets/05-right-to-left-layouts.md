---
title: "Right-to-left layouts"
part: 5
eyebrow: "Part 5 of 6 · RTL"
heading: "Right-to-left layouts"
lede: "Arabic, Hebrew, Persian and Urdu read from right to left. The whole layout should mirror: the logo on the right, arrows pointing the other way, text aligned right. Modern CSS does most of it, if the theme lets it."
description: "Arabic, Hebrew, Persian and Urdu read from right to left. The whole layout should mirror: the logo on the right, arrows pointing the other way, text aligned right. Modern CSS does most of it, if the theme lets it."
---
<h2>Step 1: set the direction</h2>

<pre><code>{%- liquid
  assign rtl_languages = 'ar,he,fa,ur,ps,ckb,yi,dv' | split: ','
  assign base_language = request.locale.iso_code | split: '-' | first
  assign direction = 'ltr'
  if rtl_languages contains base_language
    assign direction = 'rtl'
  endif
-%}
&lt;html lang="{{ request.locale.iso_code }}" dir="{{ direction }}"&gt;</code></pre>

<p><code>dir="rtl"</code> on the root flips the browser's sense of "start" and "end" for the whole page. Splitting on <code>-</code> handles regional tags like <code>ar-SA</code>.</p>
<h2>Step 2: write CSS in "start" and "end"</h2>
<p>CSS logical properties describe layout in terms of reading direction rather than physical sides, so one stylesheet works both ways:</p>
<div class="tablewrap"><table>
<tr><th>Instead of</th><th>Write</th></tr>
<tr><td><code>margin-left</code>, <code>margin-right</code></td><td><code>margin-inline-start</code>, <code>margin-inline-end</code></td></tr>
<tr><td><code>padding-left: 1rem</code></td><td><code>padding-inline-start: 1rem</code></td></tr>
<tr><td><code>left: 0</code></td><td><code>inset-inline-start: 0</code></td></tr>
<tr><td><code>text-align: left</code></td><td><code>text-align: start</code></td></tr>
<tr><td><code>border-left</code></td><td><code>border-inline-start</code></td></tr>
<tr><td><code>width</code>, <code>height</code></td><td><code>inline-size</code>, <code>block-size</code> (optional, but consistent)</td></tr>
</table></div>
<p>Flexbox and grid already follow the direction: <code>justify-content: flex-start</code> means "the start", which is the right side in RTL. That's why themes built with them flip almost for free, and themes full of <code>float: left</code> need many overrides.</p>
<h2>Step 3: the things CSS can't guess</h2>
<ul>
<li><strong>Directional icons</strong>: "next" arrows and chevrons should point the other way. Mirror them with <code>[dir="rtl"] .icon-arrow { transform: scaleX(-1); }</code>. Don't mirror logos, play buttons or checkmarks.</li>
<li><strong>Sliders and carousels</strong>: "next" moves the other way. Scroll-snap carousels follow <code>dir</code>; JavaScript ones need to read it.</li>
<li><strong>Numbers, prices, SKUs and code</strong> stay left-to-right inside right-to-left text. Wrapping a price in <code>&lt;bdi&gt;</code> keeps it from being scrambled by its neighbours.</li>
<li><strong>The Sticky header and drawers</strong>: a menu drawer that slides from the left should slide from the right. If it's positioned with <code>inset-inline-start</code>, it already does.</li>
</ul>
<div class="note"><strong>Check your own work</strong>Even with logical properties, test every template in an RTL language. Hard-coded transforms, absolute positioning and JavaScript that measures <code>left</code> all hide in corners of a theme.</div>
