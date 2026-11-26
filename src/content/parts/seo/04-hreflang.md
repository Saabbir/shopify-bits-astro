---
title: "hreflang"
part: 4
eyebrow: "Part 4 of 5 · Languages"
heading: "hreflang is already in content_for_header"
lede: "Search engines use hreflang to pick the language and region of a page. On a store with Markets, Shopify writes those tags for you. A second set in the theme fights the first."
description: "Search engines use hreflang to pick the language and region of a page. On a store with Markets, Shopify writes those tags for you. A second set in the theme fights the first."
---
<h2>Where the tags come from</h2>
<p>Rendering <code>{{ content_for_header }}</code> in <code>layout/theme.liquid</code> is what outputs them. They follow each market's languages and domains, they use a region tag like <code>fr-ca</code> for a country market and a language tag like <code>fr</code> for a broader one, and they stay in step with <code>canonical_url</code> from Part 2. Adding a market in the admin updates the tags. The theme doesn't.</p>
<p>The <a href="../../markets/markets-from-the-themes-side/">Markets series</a> is the rest of internationalisation: the selector, the locale files, translated content and right-to-left layout. This part is only the search-engine half, and the theme's correct contribution is usually nothing.</p>
<h2>When a theme adds its own</h2>
<p>Duplicate tags are the failure mode. If an app or an old snippet also prints <code>hreflang</code>, turn one of them off. Automatic tags are switched off in the admin under Online store → Preferences, in Social sharing and SEO. You'd do that when:</p>
<ul>
<li>the theme or an app already emits a complete set, or</li>
<li>you have to point at another Shopify store on another domain, which Markets can't describe.</li>
</ul>
<p>A hand-written set has to come from <code>localization</code>, not from a list of domains and handles in the layout. Handles differ by language, and the layout runs on every page, so a hard-coded <code>/products/linen-overshirt</code> is wrong on the French product and wrong on the homepage. Each localized URL also has to canonicalise to itself, which is another reason to prefer the automatic tags that are already tied to <code>canonical_url</code>.</p>
<div class="note"><strong>Check the source</strong>On a translated product page, view source and search for <code>hreflang</code>. One set, matching the markets you configured, means the theme should not add more.</div>
