---
title: "Updating Horizon, handover, and a checklist"
part: 7
eyebrow: "Part 7 of 7 · Living with it"
heading: "Updating Horizon, handing over, and a checklist"
lede: "Horizon keeps improving: fixes, accessibility work, new platform features. A theme built the way this series describes can take those updates in an afternoon instead of a rebuild."
description: "Horizon keeps improving: fixes, accessibility work, new platform features. A theme built the way this series describes can take those updates in an afternoon instead of a rebuild."
---
<h2>The update routine</h2>
<ol class="steps">
<li><strong>Bring in the new Horizon</strong> on the vendor branch: pull from upstream, or pull a fresh Theme Store install with the CLI. Commit it as <code>Horizon vX.Y.Z</code>.</li>
<li><strong>Read Horizon's release notes</strong> and the diff between the old and new vendor commits. Note any renamed sections, blocks, settings or snippets.</li>
<li><strong>Merge <code>vendor/horizon</code> into <code>main</code>.</strong> Conflicts should only appear in your hotspots, because everything else custom lives in <code>custom-*</code> files.</li>
<li><strong>Re-check every hotspot</strong> in <code>docs/hotspots.md</code>, and every copied section in <code>docs/templates-map.md</code> against its new original.</li>
<li><strong>Check what you depend on</strong>: Horizon blocks and snippets your custom sections use, from <code>docs/changes.md</code>.</li>
<li><strong>Run Theme Check</strong>, then push to an unpublished staging theme with the client's real content.</li>
<li><strong>Test the money paths</strong>: product page, add to cart, drawer, checkout button, search, filters, on desktop and phone.</li>
<li><strong>Publish with a rollback ready</strong>: duplicate the live theme first, publish at a quiet time, and watch orders and errors for a day or two.</li>
</ol>
<p>Shopify's growth services team estimates two to four hours per update for a theme kept this way.</p>
<h2>Don't overwrite the merchant</h2>
<p>After launch, the merchant edits content in the theme editor, which changes <code>templates/*.json</code> and <code>config/settings_data.json</code> on the live theme. Before an update:</p>

<pre><code># Bring the merchant's latest content into your branch first
shopify theme pull --theme LIVE_THEME_ID --only "templates/*.json" --only "config/settings_data.json"
git commit -am "Sync merchant content before Horizon update"</code></pre>

<p>Or connect the live theme to a branch with Shopify's GitHub integration, which commits theme editor changes back to the branch so code and content stay in step. Either way, never push old JSON over a live store.</p>
<h2>Handing over</h2>
<ul>
<li><strong>The README</strong>: Horizon version, how to run it, where custom code lives.</li>
<li><strong>The three docs files</strong>: changes, hotspots, template map.</li>
<li><strong>A merchant guide</strong> to the custom sections: what each does, its settings, a screenshot.</li>
<li><strong>The licence position</strong>: the theme is for this merchant's own stores; it can't be resold or redistributed, and Horizon's copyright notice stays in the code.</li>
<li><strong>An update plan</strong>: who applies Horizon updates, and how often.</li>
</ul>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Horizon for one-merchant builds; Skeleton for anything you'll sell.</strong> Read the licence.</li>
<li><strong>A vendor branch with untouched Horizon</strong>, and the version in the README.</li>
<li><strong>Audit Figma first</strong>: configure, compose, extend, override, in that order.</li>
<li><strong>Brand tokens as settings</strong>; colour schemes and typography before CSS.</li>
<li><strong>All new files prefixed</strong>; one hook in <code>theme.liquid</code>; no edits to Horizon's CSS or JS.</li>
<li><strong>Custom sections built from theme blocks</strong>, reusing Horizon's text, button and colour schemes.</li>
<li><strong>Overrides from the bottom of the ladder</strong>; hotspots small, marked and logged.</li>
<li><strong>Scripts through app embeds and Customer Events.</strong></li>
<li><strong>Pull merchant content before deploying</strong>; never overwrite their JSON.</li>
<li><strong>Update Horizon regularly</strong>, on staging, with a rollback theme ready.</li>
</ul>
<p>That's the series. It ties the rest of the shelf together: every series before this one explains a piece of what Horizon gives you for free. That completes the theme path. Next on the path, level 11: <a href="../../graphql/a-query-asks-for-a-shape/">GraphQL</a>.</p>
