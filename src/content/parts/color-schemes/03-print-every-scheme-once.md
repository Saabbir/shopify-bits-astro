---
title: "Print every scheme once"
part: 3
eyebrow: "Part 3 of 5 · The variables"
heading: "Print every scheme once"
lede: "Each scheme becomes one class of custom properties, written once for the whole theme. A section joins a scheme by adding that class. A card inside it can join a different one."
description: "Loop settings.color_schemes in one snippet and write .color-scheme-id variables. Sections add the class. Print .rgb directly so the theme editor can preview it."
---
<h2>One snippet, every palette</h2>
<p>Writing the variables inside every section repeats the same CSS for every instance. The loop belongs in one snippet, rendered from the layout. <code>settings</code> is global, so the snippet does not need the scheme passed in.</p>
<p class="file">snippets/color-schemes.liquid</p>

<pre><code>{% style %}
  {%- for scheme in settings.color_schemes -%}
    .color-{{ scheme.id }} {
      --color-background: {{ scheme.settings.background.rgb }};
      --color-foreground: {{ scheme.settings.text.rgb }};
      --color-button: {{ scheme.settings.button.rgb }};
      --color-button-label: {{ scheme.settings.button_label.rgb }};
      {%- if scheme.settings.background_gradient != blank -%}
        --gradient-background: {{ scheme.settings.background_gradient }};
      {%- endif -%}
    }
  {%- endfor -%}
{% endstyle %}</code></pre>

<p class="file">layout/theme.liquid</p>

<pre><code>{% render 'color-schemes' %}</code></pre>

<pre><code>.banner {
  background: rgb(var(--color-background));
  color: rgb(var(--color-foreground));
}
.banner__button {
  background: rgb(var(--color-button));
  color: rgb(var(--color-button-label));
}</code></pre>

<p>The rules stay in <code>{% stylesheet %}</code> or <code>base.css</code>, with no Liquid in them. The section only adds the class:</p>
<pre><code>&lt;div class="banner color-{{ section.settings.color_scheme.id }}"&gt;</code></pre>

<p>Custom properties inherit, so the heading and the button inside that element use the scheme. A card that should stay light on a dark band repeats the same variable names on itself, with a different scheme class. The inner values win for that card and its children.</p>
<div class="note"><strong>Print <code>.rgb</code> straight through</strong>In the theme editor, a color inside <code>{% style %}</code> is previewed live. A filter on <code>.rgb</code>, such as replacing the spaces, runs on that preview token and the swatch stops updating. The channel list is already space-separated. <code>rgb(var(--color-foreground) / 0.7)</code> is how a border takes an alpha.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Render the snippet from the layout and give two sections different schemes. Each should show its own background, from the same CSS rules.</li>
<li>Change a scheme's text color in the theme settings. Every section using that scheme should update, without editing the sections.</li>
<li>Put a card inside the dark section and give the card the light scheme's class. The card should be light. The band around it should stay dark.</li>
</ol>
