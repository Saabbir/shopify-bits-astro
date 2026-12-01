---
title: "An app checklist"
part: 7
eyebrow: "Part 7 of 7 · Checklist"
heading: "An app checklist"
lede: "The app is installed, the home page reads the shop name, a form adds a tag, and a product create prints in the terminal. The same app is what the next series extends."
description: "Session, install, shop name, tagsAdd, and a product-create event, before the theme extension."
---
<h2>Before you generate an extension</h2>
<ul>
<li><strong><code>shopify app dev</code> is running</strong> from the <code>bits-practice</code> directory, and the app is installed on the development store.</li>
<li><strong>The home page shows the shop name</strong> from <code>admin.graphql</code> in the loader.</li>
<li><strong>The form adds <code>bits-practice</code></strong> to a real product, and the missing-product id returns <code>userErrors</code>.</li>
<li><strong>The event route is <code>app/routes/events.app.products.tsx</code></strong>, and the create subscription sits under the <code>[events]</code> block the template already had.</li>
<li><strong>Generating a product logs the topic</strong> in the dev terminal.</li>
<li><strong><code>.env</code> is not committed.</strong></li>
</ul>
<p>That's the series. That completes level 12. Next on the path, level 13: <a href="../../theme-extension/generate-the-extension/">A theme app extension</a>. You do not start a second app. The block shows up in the theme editor, which is the surface the theme path already described.</p>
