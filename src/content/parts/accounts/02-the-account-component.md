---
title: "The account component"
part: 2
eyebrow: "Part 2 of 4 · The component"
heading: "The shopify-account component"
lede: "One element in the header opens sign-in for a guest and an account sheet for someone already signed in. Shopify renders the sheet. You place it and match it to the theme."
description: "One element in the header opens sign-in for a guest and an account sheet for someone already signed in. Shopify renders the sheet. You place it and match it to the theme."
---
<h2>Place it in both headers</h2>
<p>The component has to be in the desktop header and the mobile drawer. A guest sees sign-in (passwordless, Shop, and the social providers the store turned on). A signed-in customer sees their initial or Shop picture, then links such as Orders and Profile.</p>
<p class="file">sections/header.liquid</p>

<pre><code>{%- if shop.customer_accounts_enabled -%}
  &lt;shopify-account menu="{{ section.settings.customer_account_menu }}"&gt;&lt;/shopify-account&gt;
{%- endif -%}</code></pre>

<pre><code>{
  "type": "link_list",
  "id": "customer_account_menu",
  "label": "Customer account menu",
  "default": "customer-account-main-menu"
}</code></pre>

<p><code>customer-account-main-menu</code> is the menu customer accounts already use, so the sheet and the account pages list the same links. The merchant reorders it under Content → Menus, the same menus as the <a href="../../menus/menus-are-link-lists/">Menus series</a>. On a store still using legacy accounts, the avatar links straight to the sign-in page instead of opening the sheet.</p>
<h2>What you may restyle</h2>
<p>Shopify can update the component without a theme release, so the sheet's structure isn't yours to rebuild. Colour, type and the signed-out icon are.</p>
<p class="file">sections/header.liquid</p>

<pre><code>&lt;style&gt;
  shopify-account {
    --shopify-account-color-text: var(--color-foreground);
    --shopify-account-color-background: var(--color-background);
    --shopify-account-color-accent: var(--color-button);
    --shopify-account-font-body: var(--font-body);
    --shopify-account-signed-in-avatar-size: 36px;
  }
&lt;/style&gt;</code></pre>

<p>The signed-out avatar can be replaced with a slot, using an image that has a real <code>alt</code>:</p>

<pre><code>&lt;shopify-account menu="{{ section.settings.customer_account_menu }}"&gt;
  &lt;span slot="signed-out-avatar"&gt;
    &lt;img src="{{ 'account.svg' | asset_url }}" alt="{{ 'customer.account' | t }}" width="24" height="24"&gt;
  &lt;/span&gt;
&lt;/shopify-account&gt;</code></pre>

<div class="note"><strong>Don't restyle the sign-in buttons into a different product</strong>The sheet's sign-in options are Shopify's. Matching colour and type is the brief. Rebuilding the buttons is how a store loses Shop sign-in on the next update.</div>
