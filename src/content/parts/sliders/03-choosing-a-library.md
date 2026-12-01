---
title: "Choosing a library"
part: 3
eyebrow: "Part 3 of 8 · One library"
heading: "Choosing a library"
lede: "A theme picks one carousel library. Swiper is the one this series builds. Embla, Splide, and the older names are how you recognize a theme you inherited."
description: "One library per theme. Swiper covers loop, thumbs, fade, and breakpoints. Embla and Splide are the alternatives. Slick and Flickity are what older themes used."
---
<h2>One, and the script stays in the theme</h2>
<div class="tablewrap"><table>
<tr><th>Library</th><th>Why it comes up</th></tr>
<tr><td>Swiper</td><td>Loop, thumbs, fade, breakpoints, pagination. This series builds it</td></tr>
<tr><td>Embla</td><td>Small and headless. The theme already has its own buttons and dots</td></tr>
<tr><td>Splide</td><td>Defaults that sit closer to the keyboard rules in the A11y series</td></tr>
<tr><td>Slick, Flickity, Glide, Keen Slider</td><td>What older themes, including early Dawn, shipped. Recognize them. Do not add a second one</td></tr>
</table></div>
<p>Horizon ships its own slideshow script. A client theme on Horizon uses that, which the Horizon series points at. A theme you are building from an empty folder uses one of the rows above, not all of them.</p>
<div class="note"><strong>The file lives in assets</strong>A script tag pointed at a CDN is a remote asset, and the Page speed series already refused it. Commit the script and the CSS into <code>assets/</code> and load them from the sections that contain the element. A page with no carousel should not download it.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Search the theme for <code>slick</code>, <code>flickity</code>, <code>swiper</code>, and <code>embla</code>. More than one of them is two libraries.</li>
<li>Confirm the file is under <code>assets/</code>, not a URL on another host.</li>
<li>Open a page with no carousel. The carousel script should be absent from the network panel.</li>
</ol>

