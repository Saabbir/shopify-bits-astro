---
title: "Schema and the empty state"
part: 2
eyebrow: "Part 2 of 5 · Empty"
heading: "Schema and the empty state"
lede: "No video and no URL is a sentence. Autoplay is a checkbox that defaults to off."
description: "A video setting and a video_url setting. Empty when both are blank."
---
<h2>Two ways to point at a video</h2>
<pre><code>{%- if section.settings.video == blank and section.settings.video_url == blank -%}
  &lt;p&gt;{{ 'sections.video.empty' | t }}&lt;/p&gt;
{%- endif -%}
{% schema %}
{
  "name": "Video",
  "settings": [
    { "type": "video", "id": "video", "label": "Video" },
    { "type": "video_url", "id": "video_url", "label": "YouTube or Vimeo", "accept": ["youtube", "vimeo"] },
    { "type": "checkbox", "id": "autoplay", "label": "Autoplay without sound", "default": false },
    { "type": "text", "id": "heading", "label": "Heading" }
  ],
  "presets": [{ "name": "Video" }]
}
{% endschema %}</code></pre>
<p>A <code>video</code> setting is a file in the shop's files. It has no default. <code>video_url</code> accepts the hosts you list. If both are set, play the hosted file and ignore the URL, so one section has one source.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Leave both empty. The sentence should show and no player should.</li>
<li>Add a URL only. The poster area should still reserve a ratio.</li>
<li>Add a hosted file as well. The hosted file should be the one that plays.</li>
</ol>

