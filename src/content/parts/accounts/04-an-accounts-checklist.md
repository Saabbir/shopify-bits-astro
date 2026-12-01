---
title: "An accounts checklist"
part: 4
eyebrow: "Part 4 of 4 · Checklist"
heading: "An accounts checklist"
lede: "New themes don't include the customers folder. They include one component, and they read customer when someone is signed in."
description: "New themes don't include the customers folder. They include one component, and they read customer when someone is signed in."
---
<h2>Before you ship it</h2>
<ul>
<li><strong>No new <code>customers/*.liquid</code> templates.</strong> Those are the legacy accounts. Maintaining an old theme is different from adding them back.</li>
<li><strong>Render <code>shopify-account</code> only when <code>shop.customer_accounts_enabled</code></strong>, in the desktop header and the mobile drawer.</li>
<li><strong>Point <code>menu</code> at <code>customer-account-main-menu</code></strong> by default, and let the merchant pick another link list.</li>
<li><strong>Restyle with the component's CSS variables and the signed-out slot.</strong> Leave the sign-in buttons alone.</li>
<li><strong>Greet with <code>customer.first_name</code></strong>, escaped, and send wholesale shoppers to <code>routes.account_login_url</code>.</li>
<li><strong>Order history and addresses stay on the account pages</strong> the sheet links to.</li>
</ul>
<p>That's the series. That completes level 8. Next on the path, level 9: <a href="../../markets/markets-from-the-themes-side/">Markets, languages and RTL</a>.</p>
