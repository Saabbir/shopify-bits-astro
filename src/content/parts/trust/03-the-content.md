---
title: "Questions, quotes, and logos"
part: 3
eyebrow: "Part 3 of 5 · Content"
heading: "Questions, quotes, and logos"
lede: "Questions are details and summary. Quotes are a blockquote. Logos use image_tag, with an empty alt when the name is next to the image."
description: "No button in the summary. Escape the quote. Decorative logos get an empty alt."
---
<h2>The three loops</h2>
<pre><code>{%- for block in section.blocks -%}
  &lt;div {{ block.shopify_attributes }}&gt;
    {%- case block.type -%}
      {%- when 'question' -%}
        {%- if block.settings.heading != blank -%}
          &lt;details&gt;
            &lt;summary&gt;{{ block.settings.heading | escape }}&lt;/summary&gt;
            {{ block.settings.text }}
          &lt;/details&gt;
        {%- endif -%}
      {%- when 'quote' -%}
        {%- if block.settings.quote != blank -%}
          &lt;blockquote&gt;
            &lt;p&gt;{{ block.settings.quote | escape }}&lt;/p&gt;
            {%- if block.settings.name != blank -%}
              &lt;footer&gt;{{ block.settings.name | escape }}&lt;/footer&gt;
            {%- endif -%}
          &lt;/blockquote&gt;
        {%- endif -%}
      {%- when 'logo' -%}
        {%- if block.settings.image != blank -%}
          {{ block.settings.image | image_tag:
               widths: '120, 240',
               loading: 'lazy',
               alt: block.settings.name | default: '' }}
        {%- endif -%}
    {%- endcase -%}
  &lt;/div&gt;
{%- endfor -%}</code></pre>
<p>The answer is richtext, so it is not escaped. The question, the quote, and the name are plain text, so they are. A logo whose name is the alt does not also need a visible caption. If you print the name beside the image, pass <code>alt: ''</code> so a screen reader does not hear it twice.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Open a question with the keyboard. Enter or Space on the summary should toggle it.</li>
<li>Confirm there is no button inside the summary.</li>
<li>A logo with a name used as alt should not repeat the name in text next to it.</li>
</ol>

