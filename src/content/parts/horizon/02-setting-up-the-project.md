---
title: "Setting up the project"
part: 2
eyebrow: "Part 2 of 7 · Setup"
heading: "Setting up the project"
lede: "The most important decision is made on day one: keeping Horizon's code and your code apart, so a future Horizon update is a merge, not an archaeology project."
description: "The most important decision is made on day one: keeping Horizon's code and your code apart, so a future Horizon update is a merge, not an archaeology project."
---
<h2>Get the source</h2>
<p>Horizon's README describes cloning the repository and adding it as an upstream remote to pull in later changes:</p>

<pre><code>git clone https://github.com/Shopify/horizon.git acme-theme
cd acme-theme
git remote rename origin upstream          # Horizon is now "upstream"
git remote add origin git@github.com:your-agency/acme-theme.git
git checkout -b vendor/horizon             # untouched Horizon code lives here
git checkout -b main                       # your work starts here
git push -u origin vendor/horizon main</code></pre>

<div class="note"><strong>Check the repository is current</strong>In May 2026 the public repository lagged behind the Theme Store version and was briefly archived; Shopify staff said the archiving was a mistake and that updates should continue there. Before you start, compare the repository's latest version with the one on the Theme Store. If the repository is behind, install the latest Horizon from the Theme Store on a development store and pull it with <code>shopify theme pull</code> into your <code>vendor/horizon</code> branch instead.</div>
<h2>The branch model</h2>
<div class="tablewrap"><table>
<tr><th>Branch</th><th>Holds</th><th>Rule</th></tr>
<tr><td><code>vendor/horizon</code></td><td>Unmodified Horizon, one commit per version</td><td>Never edit; only replace with a newer Horizon</td></tr>
<tr><td><code>main</code></td><td>Horizon plus your customisations</td><td>What gets deployed</td></tr>
<tr><td><code>feature/…</code></td><td>One section or change at a time</td><td>Merged into <code>main</code> after review</td></tr>
</table></div>
<p>Shopify's own growth services team describes the same idea: an untouched upstream branch per Horizon version, a custom production branch, short-lived feature branches, and a tag per release.</p>
<h2>Write down where you started</h2>
<p class="file">README.md</p>

<pre><code># Acme theme

Based on Shopify Horizon v4.1.3 (see vendor/horizon).
Built for Acme Ltd under a services engagement; not for redistribution.

Custom code: every file starting with custom-  (see docs/changes.md)
Edited Horizon files: docs/hotspots.md
Template → section map: docs/templates-map.md</code></pre>

<p>Those three docs files will matter at update time (Part 7). Start them now, empty, and add a line every time you touch something.</p>
<h2>Stores and themes</h2>
<ul>
<li><strong>Build on a development store</strong> with realistic products, or as a collaborator on the client's store using an unpublished theme.</li>
<li><strong><code>shopify theme dev</code></strong> for day-to-day work, with hot reload.</li>
<li><strong><code>shopify theme check</code></strong> on every commit; Horizon's own repository runs Theme Check the same way.</li>
<li><strong>Protect the merchant's content.</strong> Once the client starts editing in the theme editor, their changes live in <code>config/settings_data.json</code> and <code>templates/*.json</code>. Add those to <code>.shopifyignore</code> for routine pushes, so you never overwrite their work.</li>
</ul>

<pre><code># .shopifyignore (after the client starts editing content)
config/settings_data.json
templates/*.json
sections/*.json</code></pre>
