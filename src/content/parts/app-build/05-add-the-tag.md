---
title: "Add the tag"
part: 5
eyebrow: "Part 5 of 7 · A write"
heading: "Add the tag"
lede: "A form on the home page posts a product id. The action runs tagsAdd with the same session. The tag shows up in the admin, the way it did from GraphiQL."
description: "Post a product id to an action that calls tagsAdd with the bits-practice tag."
---
<h2>The action uses the id from the form</h2>
<p class="file">app/routes/app._index.tsx</p>
<p>The action already creates a product when Generate a product is clicked. Keep that code. At the top of the action, after <code>authenticate.admin</code>, read the form and return early only when it posted a product id. An empty post, which is what the Generate button sends, falls through to the product it already creates.</p>
<pre><code>const { admin } = await authenticate.admin(request);
const form = await request.formData();
const id = String(form.get("id") || "");
if (id) {
  const response = await admin.graphql(
    `#graphql
    mutation addTags($id: ID!, $tags: [String!]!) {
      tagsAdd(id: $id, tags: $tags) {
        userErrors { message }
      }
    }`,
    { variables: { id, tags: ["bits-practice"] } }
  );
  const json = await response.json();
  return { userErrors: json.data.tagsAdd.userErrors };
}</code></pre>
<p>The product id is the <code>gid://shopify/Product/…</code> string from the GraphQL series, or the id of the product you generated. <code>shopify.app.toml</code> already lists <code>write_products</code>. If the mutation is denied, add <code>read_products</code> beside it, restart <code>shopify app dev</code>, and approve the extra access.</p>
<p>In the component, import <code>Form</code> and <code>useActionData</code> from <code>react-router</code>. Put this form above the Generate button:</p>
<pre><code>&lt;Form method="post"&gt;
  &lt;input name="id" placeholder="gid://shopify/Product/…" /&gt;
  &lt;button type="submit"&gt;Add tag&lt;/button&gt;
&lt;/Form&gt;</code></pre>
<p>Under the form, read <code>const actionData = useActionData&lt;typeof action&gt;()</code> and print <code>actionData?.userErrors</code>. An empty list means the tag was added. Open the product in the admin and look at its tags. The Generate button still posts with no id, so it still creates a product.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Paste a real product id and submit. <code>userErrors</code> should be an empty list.</li>
<li>Open that product in the admin. <code>bits-practice</code> should be one of its tags.</li>
<li>Submit the id <code>gid://shopify/Product/12345</code>. <code>userErrors</code> should say the product does not exist, the same message GraphiQL returned.</li>
</ol>
