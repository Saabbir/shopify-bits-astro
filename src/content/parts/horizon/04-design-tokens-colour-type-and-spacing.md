---
title: "Design tokens: colour, type and spacing"
part: 4
eyebrow: "Part 4 of 7 · The look"
heading: "Design tokens: colour, type and spacing"
lede: "Figma's styles and variables should become theme settings the merchant can see and change, not hard-coded values in CSS. Horizon already has the settings; your job is mapping the design onto them."
description: "Figma's styles and variables should become theme settings the merchant can see and change, not hard-coded values in CSS. Horizon already has the settings; your job is mapping the design onto them."
---
<h2>Colour</h2>
<p>Horizon groups colours into <strong>colour schemes</strong>: a background, text and button colours that travel together, which any section or block can switch to. Recent Horizon versions add Shopify's newer <strong>colour palette</strong> setting, a single grid of brand colours that applies across the theme.</p>
<ol class="steps">
<li>List the colour combinations in Figma: "cream page, brown text", "dark band, white text", "accent card".</li>
<li>Make each one a colour scheme in the theme editor, named after its use.</li>
<li>In custom sections, offer the same <code>color_scheme</code> setting Horizon uses, so the merchant picks from the same list everywhere.</li>
</ol>
<p>Because schemes are applied as CSS custom properties on a class, custom CSS that uses those variables changes automatically when the merchant changes a scheme. Read Horizon's colour scheme snippet for the exact variable names in your version, rather than guessing.</p>
<h2>Type</h2>
<p>Map Figma's text styles onto Horizon's typography settings: body and heading fonts with <code>font_picker</code>, sizes and presets. If the brand uses a font that isn't in Shopify's font library, upload it to the theme's <code>assets/</code> as a self-hosted font, which Page speed performance recommends anyway, and register it in your own stylesheet.</p>
<h2>Your own stylesheet, with one hook</h2>
<p>Never edit Horizon's CSS files. Put everything in your own file, loaded from one snippet, connected to the layout by one line:</p>
<p class="file">layout/theme.liquid (the only edit)</p>

<pre><code>  {{ content_for_header }}
  {%- render 'custom-globals' -%}   {%- comment -%} CUSTOM: see docs/hotspots.md {%- endcomment -%}
&lt;/head&gt;</code></pre>

<p class="file">snippets/custom-globals.liquid</p>

<pre><code>{%- comment -%} Everything custom that every page needs. {%- endcomment -%}
{{ 'custom-base.css' | asset_url | stylesheet_tag }}
&lt;script src="{{ 'custom-base.js' | asset_url }}" type="module" defer&gt;&lt;/script&gt;</code></pre>

<p class="file">assets/custom-base.css</p>

<pre><code>/* ---- Brand tokens not covered by theme settings ---- */
:root {
  --custom-radius-card: 14px;
  --custom-space-section: clamp(48px, 8vw, 120px);
}

/* ---- Scoped overrides: always behind a custom class ---- */
.custom-ingredients .group-block { gap: var(--custom-space-section); }</code></pre>

<ul>
<li><strong>One line in <code>theme.liquid</code></strong> is the whole footprint in Horizon's layout. It's a single, documented hotspot.</li>
<li><strong>Prefix your variables</strong> (<code>--custom-…</code>) so they never collide with Horizon's.</li>
<li><strong>Use Horizon's variables</strong> for colours and fonts, so merchant changes flow through.</li>
<li><strong>Scope every override</strong> to your own classes. A bare <code>.button { … }</code> in your file changes every button in Horizon, and breaks silently when Horizon renames something.</li>
</ul>
<div class="note"><strong>Mind the order</strong>Page speed performance recommends base stylesheets above <code>content_for_header</code>. For a small custom stylesheet that overrides Horizon, loading it just after is a reasonable trade, since it must come after Horizon's CSS. Keep it small, and move heavy section CSS into the sections themselves.</div>
