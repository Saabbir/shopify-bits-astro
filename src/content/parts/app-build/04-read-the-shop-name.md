---
title: "Read the shop name"
part: 4
eyebrow: "Part 4 of 7 · A query"
heading: "Read the shop name"
lede: "The home route already has a loader. You add the shop query there, using the admin client the session provides, and print the name on the page."
description: "Call admin.graphql from the existing loader and show shop.name on the app home."
---
<h2>Add the query to the loader that is already there</h2>
<p class="file">app/routes/app._index.tsx</p>
<p>The loader already calls <code>authenticate.admin(request)</code> and returns <code>null</code>. That call is what attaches the session. You do not read <code>.env</code> for a token. Replace <code>return null</code> with the shop query:</p>
<pre><code>const { admin } = await authenticate.admin(request);
const response = await admin.graphql(
  `#graphql
  query {
    shop { name }
  }`
);
const json = await response.json();
return { shopName: json.data.shop.name };</code></pre>
<p>Leave the action that generates a product as it is. In the component, import <code>useLoaderData</code> from <code>react-router</code>, read <code>const { shopName } = useLoaderData&lt;typeof loader&gt;()</code>, and print <code>shopName</code> in a paragraph above the Generate button. Save. The dev server reloads the page.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Reload the app home. The store name should be on the page, above the button the template shipped.</li>
<li>Confirm you did not paste an access token into the route.</li>
<li>Generate a product still works. The loader change did not remove that button.</li>
</ol>
