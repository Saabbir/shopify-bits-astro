---
title: "A product event"
part: 6
eyebrow: "Part 6 of 7 · An event"
heading: "A product event"
lede: "The app subscribes to product creation. The route is not inside the embedded layout. When you click Generate a product, the terminal prints the topic."
description: "Add a Product create subscription and a route that logs the delivery with authenticate.webhook."
---
<h2>The route sits outside the app layout</h2>
<p>Shopify delivers the event as a POST to your tunnel. The route that receives it must not live under the <code>app.</code> layout, because that layout expects an embedded admin session. Create a new file.</p>
<p class="file">app/routes/events.app.products.tsx</p>
<pre><code>import { authenticate } from "../shopify.server";

export const action = async ({ request }) =&gt; {
  const { shop, topic } = await authenticate.webhook(request);
  console.log(`Received ${topic} for ${shop}`);
  return new Response(null, { status: 200 });
};</code></pre>
<p><code>shopify.app.toml</code> already has an <code>[events]</code> block, including a subscription for variant price changes. Leave that subscription. Under the same <code>[events]</code> block, add a create subscription. The URI matches the route: dots in the filename are slashes, and this file is not under the <code>app.</code> layout.</p>
<pre><code>[[events.subscription]]
handle = "create_product_events"
topic = "Product"
actions = ["create"]
uri = "/events/app/products"</code></pre>
<p>Save. If <code>shopify app dev</code> is already running, it registers the subscription. If the CLI rejects the block, compare the keys with the <a href="https://shopify.dev/docs/apps/build/events/get-started">events getting-started guide</a>. Then click <strong>Generate a product</strong> on the app home. The terminal that is running <code>shopify app dev</code> should print the topic and the shop.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Save the TOML change with <code>shopify app dev</code> running. The CLI should finish without an error about the subscription.</li>
<li>Click Generate a product. The terminal should log the topic and the shop domain.</li>
<li>Reload the app home without generating a product. The terminal should stay quiet. The event is the create, not the page view.</li>
</ol>
