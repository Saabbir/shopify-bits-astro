---
title: "Checkout, secrets and a checklist"
part: 5
eyebrow: "Part 5 of 5 · The edges"
heading: "Checkout, secrets, and a checklist"
lede: "The theme can't touch checkout any more, which is why attackers go after the storefront in front of it. And anything in a theme file is public, so secrets never belong there."
description: "The theme can't touch checkout any more, which is why attackers go after the storefront in front of it. And anything in a theme file is public, so secrets never belong there."
---
<h2>Where the theme ends</h2>
<p>Shopify Plus stores used to customise checkout with <code>checkout.liquid</code>. It stopped working for the information, shipping and payment pages on August 13, 2024, and for the thank-you and order status pages, along with script tags and "additional scripts" there, on August 28, 2025. Checkout is now customised only through checkout extensions, which run in a sandbox the theme can't reach.</p>
<p>That's good for security, and it changes what attacks look like. If attackers can't edit checkout, they try to stop the shopper reaching it:</p>
<ul>
<li><strong>A hijacked checkout button</strong> that sends shoppers to a look-alike checkout on another domain.</li>
<li><strong>A fake payment form</strong> injected into the cart page or drawer.</li>
<li><strong>A script that watches form fields</strong> on the storefront, like login or newsletter inputs.</li>
</ul>
<h2>Checks that catch most of it</h2>
<ol class="steps">
<li><strong>The checkout button goes to Shopify.</strong> The cart form posts to <code>/cart</code> with <code>name="checkout"</code>, or links to <code>/checkout</code>. Nothing should send shoppers to another domain.</li>
<li><strong>Search the theme</strong> for <code>eval(</code>, <code>atob(</code>, <code>new Function</code>, <code>document.createElement('script')</code> and long encoded strings. Each needs an explanation.</li>
<li><strong>List every external domain</strong> in <code>src=</code> and <code>fetch(</code> calls, and match each to an app or service someone is responsible for.</li>
<li><strong>Compare with a known-good copy.</strong> Keep the theme in git, so an unexpected change shows up as a diff. The theme code editor also keeps older versions of each file.</li>
<li><strong>Review who can edit the theme</strong>: staff permissions, collaborator accounts and apps with theme access.</li>
</ol>
<h2>No secrets in theme files</h2>
<p>Shopify's guide warns that theme assets, bundles and source maps are readable by anyone, and automated scanners search them for credentials. So:</p>
<ul>
<li><strong>Never an Admin API token</strong>, a private app key, or a third-party secret key.</li>
<li><strong>Public keys only</strong>, the kind a service documents as safe to expose (a public analytics ID, a publishable key).</li>
<li><strong>Check source maps</strong> before uploading built JavaScript: they can contain original code and comments.</li>
<li>If a feature needs a secret, it needs a server: an app or app proxy, not theme code.</li>
</ul>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Liquid doesn't escape for you.</strong> <code>escape</code> for HTML, <code>json</code> in scripts, <code>url_encode</code> in URLs, <code>metafield_tag</code> for rich text.</li>
<li><strong>Quote every attribute</strong>; validate full URLs from settings.</li>
<li><strong>Treat search terms, properties, notes and form values as hostile.</strong></li>
<li><strong><code>textContent</code>, not <code>innerHTML</code></strong>, for data in JavaScript.</li>
<li><strong>Check <code>postMessage</code> origins</strong>; never run fetched code.</li>
<li><strong>Few, pinned, self-hosted or SRI-protected scripts</strong>; remove leftovers.</li>
<li><strong>Prefer app embeds to pasted app code.</strong></li>
<li><strong>Checkout links go to Shopify</strong>; audit for injected scripts and unknown domains.</li>
<li><strong>No secrets in themes.</strong></li>
</ul>
<p>That's the series. Next on the path: <a href="../../performance/measuring-the-right-things/">Performance and Core Web Vitals</a>.</p>
