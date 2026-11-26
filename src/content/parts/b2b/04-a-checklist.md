---
title: "A B2B checklist"
part: 4
eyebrow: "Part 4 of 4 · Checklist"
heading: "A B2B checklist"
lede: "The theme's B2B work is small: know the location, let the customer change it, and trust the prices Liquid already resolved."
description: "The theme's B2B work is small: know the location, let the customer change it, and trust the prices Liquid already resolved."
---
<h2>Before you ship it</h2>
<ul>
<li><strong>Gate on <code>customer.b2b?</code></strong>, not on "someone is logged in" and not on the company name.</li>
<li><strong>Show <code>current_company</code> and <code>current_location</code></strong>, escaped, in the header and the cart.</li>
<li><strong>Offer <code>url_to_set_as_current</code></strong> for every location where <code>current?</code> is false, and only when there is more than one.</li>
<li><strong>Treat a location switch like a market switch.</strong> Prices and quantity rules are re-read from Liquid. Nothing important stays in a JavaScript variable.</li>
<li><strong>Print <code>variant.price | money</code></strong> and the quantity objects. Don't reimplement the catalog discount.</li>
<li><strong>Hide public prices only when the merchant asked for a closed store.</strong> Use <code>routes.account_login_url</code> for the prompt.</li>
<li><strong>Location-specific copy comes from a metafield</strong> on <code>current_location</code>.</li>
</ul>
<p>Selling plans are next. Quantity rules read the objects this location has already selected.</p>
<p>That's the series. Next on the path: <a href="../../plans/what-a-selling-plan-is/">Selling plans</a>.</p>
