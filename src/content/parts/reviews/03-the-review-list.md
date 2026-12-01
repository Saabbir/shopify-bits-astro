---
title: "The review list"
part: 3
eyebrow: "Part 3 of 4 · The list"
heading: "Let the app render the written reviews"
lede: "A summary is a number you can draw. A review list is pagination, photos, replies and moderation. That stays in the app's block."
description: "A summary is a number you can draw. A review list is pagination, photos, replies and moderation. That stays in the app's block."
---
<h2>Place a block, don't paste a script</h2>
<p>Review apps ship a theme app block. The merchant adds it to the product section, under the rating snippet from Part 2. The theme gives it a region and gets out of the way. Pasting the app's <code>&lt;div&gt;</code> and script into <code>main-product.liquid</code> is how stores end up with two widgets and a script the <a href="../../performance/apps-third-parties-and-a-checklist/">Page speed performance</a> series then has to delete.</p>
<p>If the app writes the standard <code>reviews</code> metafields, you already have the stars. If it doesn't, the block is the whole feature, and the card shows no stars until you confirm another metafield. Look the namespace up. Don't guess <code>reviews</code> for an app that uses a different one.</p>
<h2>What the theme still decides</h2>
<ul>
<li><strong>Where the summary sits</strong> on the card and next to the price.</li>
<li><strong>Where the block sits</strong> on the product page, usually under the description.</li>
<li><strong>Empty state.</strong> No metafield and no block means you render nothing. "Be the first to review" is the app's line, inside its block, because the form that accepts a review is the app's too.</li>
</ul>
<div class="note"><strong>One summary</strong>If the app block also prints stars, you now have two averages that can disagree for a moment while the script loads. Keep the theme's snippet, and choose an app block that is the list rather than a second summary. If the app only offers a combined widget, drop the theme snippet on that page and keep it on the cards.</div>
