---
title: "Third-party scripts and the supply chain"
part: 4
eyebrow: "Part 4 of 5 · Third parties"
heading: "Third-party scripts and the supply chain"
lede: "Every script on the storefront can read the page, change the cart and rewrite the checkout button. A script from someone else's server is trusting that server forever."
description: "Every script on the storefront can read the page, change the cart and rewrite the checkout button. A script from someone else's server is trusting that server forever."
---
<h2>What can go wrong: a real example</h2>
<p>In June 2024, security researchers reported that <code>cdn.polyfill.io</code>, a script service used by more than 100,000 websites, had started serving malicious code after the domain changed hands. Sites that loaded it from that address were redirecting their own visitors to scam pages, without changing a line of their own code.</p>
<p>Nothing about the sites had changed. The script at the end of a URL they trusted had.</p>
<h2>Make scripts something you control</h2>
<ul>
<li><strong>Self-host when you can.</strong> A library copied into <code>assets/</code> only changes when you change it.</li>
<li><strong>Pin versions</strong> when you load from a CDN: <code>…/library@4.2.1/…</code>, never "latest".</li>
<li><strong>Add Subresource Integrity</strong> to CDN scripts, which Shopify's security guide recommends. If the file changes, the browser refuses it:</li>
</ul>

<pre><code>&lt;script src="https://cdn.example.com/library@4.2.1/library.min.js"
        integrity="sha384-…"
        crossorigin="anonymous" defer&gt;&lt;/script&gt;</code></pre>

<ul>
<li><strong>Keep the list short.</strong> Shopify's advice for dependencies is "fewer, pinned, reviewed". Every script is something to audit.</li>
</ul>
<h2>App scripts</h2>
<p>Apps used to add storefront code with "script tags", which Shopify's guide notes load code merchants can't see or turn off. Shopify is deprecating them in favour of theme app extensions (app embeds and app blocks), and says apps should stop relying on script tags by March 1, 2027. App embeds show up in the theme editor, where the merchant can see them and switch them off. That visibility is a security feature.</p>
<div class="note"><strong>Leftovers</strong>Older apps often pasted code into <code>theme.liquid</code> or added snippets, and uninstalling the app doesn't remove them. Every script with no living owner is a script nobody is watching. Search the theme for domains you don't recognise and remove what's no longer needed.</div>
<h2>Shopify's own safety net</h2>
<p>Shopify's security guide describes the Content Security Policy it serves as reducing the damage an attack can do, and is explicit that it's a backstop, not a control to rely on. The escaping and script hygiene in this series are still your job.</p>
