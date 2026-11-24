---
title: "Testing other markets, and a checklist"
part: 6
eyebrow: "Part 6 of 6 · Testing"
heading: "Testing other markets, and a checklist"
lede: "You can't test a German, Arabic, US-dollar storefront by looking at an English one. Switch into each market on purpose, and look for the specific things that break."
description: "You can't test a German, Arabic, US-dollar storefront by looking at an English one. Switch into each market on purpose, and look for the specific things that break."
---
<h2>Getting into another market</h2>
<ul>
<li><strong>Use the theme's own selector</strong> (Part 2). It's the real path shoppers take.</li>
<li><strong>Visit the market's URL</strong> directly, like <code>/fr</code> or <code>/en-us</code>, when markets use subfolders.</li>
<li><strong>Check you're where you think</strong>: print <code>localization.country.iso_code</code> and <code>request.locale.iso_code</code> in a temporary debug block, or check <code>/cart.js</code>'s <code>currency</code>.</li>
</ul>
<h2>What to look for</h2>
<ol class="steps">
<li><strong>Every English word is gone</strong> in another language: buttons, error messages, empty states, JavaScript messages.</li>
<li><strong>Long words fit.</strong> German labels can be much longer than English ones; check buttons and the header on a phone.</li>
<li><strong>Prices</strong> use the market's currency everywhere: cards, product page, drawer, upsells, recently viewed, sticky bar.</li>
<li><strong>Ajax requests stay in the market</strong>: add to cart, filters and section updates don't switch back to the default language.</li>
<li><strong>RTL</strong>: the layout mirrors, arrows point the right way, prices aren't scrambled, drawers slide from the correct side.</li>
<li><strong>Plurals</strong>: "1 item" and "2 items", and the extra forms in languages that have them.</li>
<li><strong>Dates</strong>: custom date formats exist in every locale file, so no Liquid errors.</li>
<li><strong>Selectors</strong>: languages shown in their own names; a single-country store shows no country picker.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Prices through <code>| money</code></strong>, URLs from routes, never hard-coded.</li>
<li><strong>The localization form</strong> with <code>country_code</code> and <code>language_code</code>, and a real submit button.</li>
<li><strong>Suggest a market, never force one.</strong></li>
<li><strong>Every theme word from a locale file</strong> with <code>t</code>; plurals with <code>count</code>; <code>_html</code> for markup.</li>
<li><strong>Never compare or match on translated text.</strong></li>
<li><strong><code>lang</code> and <code>dir</code> on <code>&lt;html&gt;</code></strong>.</li>
<li><strong>Logical CSS properties</strong>, mirrored directional icons, <code>&lt;bdi&gt;</code> for prices.</li>
<li><strong>Test each market</strong> through its own selector and URL.</li>
</ul>
<p>That's the series. That completes level 4. Next on the path, level 5: <a href="../../blocks/section-blocks-vs-theme-blocks/">Theme blocks</a>.</p>
