---
title: "The public token"
part: 2
eyebrow: "Part 2 of 8 · The token"
heading: "The public token"
lede: "The Headless channel creates the tokens. You turn on product reading and cart writing, and you copy the public token into a note, not into a theme."
description: "Install the Headless channel, create a storefront, and enable the two unauthenticated scopes this page needs."
---
<h2>Create the storefront</h2>
<p>Install the <a href="https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/getting-started">Headless channel</a> from the Shopify App Store onto the development store. On installation, click <strong>Create storefront</strong>. Shopify shows a public access token and a private access token.</p>
<p>Write the private token somewhere that is not a code file. You will not paste it in this series. Copy the public token. You will paste that one into the page.</p>
<p>Then set the permissions the page needs:</p>
<ol class="steps">
<li>In the admin, open the Headless sales channel. If it is not in the sidebar, use search.</li>
<li>Open the storefront you just created.</li>
<li>Beside Storefront API permissions, click <strong>Edit</strong>.</li>
<li>Turn on <code>unauthenticated_read_product_listings</code> and <code>unauthenticated_write_checkouts</code>. Save.</li>
</ol>
<p>The first scope lets the page read products. The second lets it create a cart and read <code>checkoutUrl</code>. Leave the other permissions off.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Confirm the Headless channel is installed and one storefront exists.</li>
<li>Confirm those two permissions are saved on that storefront.</li>
<li>Confirm the public token is copied, and the private token is not in the folder you made in part 1.</li>
</ol>
