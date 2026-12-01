---
title: "The poster and the player"
part: 3
eyebrow: "Part 3 of 5 · The player"
heading: "The poster and the player"
lede: "video_tag builds the poster from the preview image when you pass image_size. The play control is a button. Autoplay is muted and only when both the setting and the motion preference allow it."
description: "image_size draws the poster from preview_image. Gate autoplay on the setting and prefers-reduced-motion."
---
<h2>Show a frame, then play</h2>
<pre><code>{%- if section.settings.video != blank -%}
  &lt;div class="video"&gt;
    {{ section.settings.video | video_tag:
         image_size: '1200x',
         controls: true,
         muted: true,
         autoplay: section.settings.autoplay }}
    &lt;button type="button" data-video-play&gt;{{ 'sections.video.play' | t }}&lt;/button&gt;
  &lt;/div&gt;
{%- endif -%}</code></pre>
<p><code>image_size</code> is what draws the poster, and the picture it uses is the file's <code>preview_image</code>. You do not pass that drop to a poster attribute. The frame is a real image with a ratio. <code>controls: true</code> keeps the browser's own controls, which are keyboard accessible. The extra play button is <code>type="button"</code> and calls <code>play()</code> on the video. Autoplay is muted. A script removes the <code>autoplay</code> attribute when <code>matchMedia('(prefers-reduced-motion: reduce)').matches</code> is true, and it does that before play, from the element's <code>connectedCallback</code> if you wrap it. Do not wait for <code>DOMContentLoaded</code>. The editor reloads the section.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>The poster should be visible before the video file finishes.</li>
<li>The play control should be a button, with a translated name.</li>
<li>With autoplay on and reduced motion off, the video should start muted. With reduced motion on, it should wait.</li>
</ol>

