---
title: "Create the app"
part: 2
eyebrow: "Part 2 of 7 · Scaffold"
heading: "Create the app"
lede: "shopify app init builds a React Router app and registers it on your developer account. The template already knows how to sign in."
description: "Run shopify app init, choose the React Router template, and create it as a new app."
---
<h2>The prompts, in order</h2>
<p>From the empty parent folder:</p>
<pre><code>shopify app init</code></pre>
<ol class="steps">
<li>Log in when the CLI asks. Use the account that owns the development store.</li>
<li>Choose <strong>Build a React Router app</strong>.</li>
<li>If it asks for an organization, choose the one linked to that store.</li>
<li>When it asks whether to create this project as a new app on Shopify, choose <strong>Yes, create it as a new app</strong>.</li>
<li>Name it <code>bits-practice</code>.</li>
</ol>
<p>The CLI writes a directory, installs dependencies, and connects the folder to an app in the Dev Dashboard. You do not build an OAuth flow. <code>app/shopify.server.ts</code> exports <code>authenticate</code>. The home screen lives in <code>app/routes/app._index.tsx</code>, and it includes a <strong>Generate a product</strong> button. The same file already has the action that creates that product. Later parts add to that file. They do not replace the action.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Finish the prompts. The new directory should exist and <code>npm</code> should have finished installing.</li>
<li>Open the home route. You should find the words "Generate a product".</li>
<li>Do not commit <code>.env</code>. The CLI created it, and it holds the app's secret.</li>
</ol>
