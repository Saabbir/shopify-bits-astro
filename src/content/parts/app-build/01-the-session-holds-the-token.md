---
title: "The session holds the token"
part: 1
eyebrow: "Part 1 of 7 · The app"
heading: "The session holds the token"
lede: "An app calls the Admin API with the session from shopify app dev. You do not paste an admin token into a file."
description: "The React Router app template signs in for you. The same development store from the GraphQL series is where it installs."
---
<h2>One app, from here through the extensions</h2>
<p>The Storefront page used a public token because a browser was calling. This series builds an embedded app. Shopify CLI creates the app, opens a tunnel, and the template's <code>authenticate.admin</code> attaches the session to every Admin API call. The tag you added in GraphiQL gets added again from this app, through that session.</p>
<p>You need the Shopify CLI (<code>shopify version</code> prints a version), Node.js, and the development store you already used. You also need to be the store owner, or a staff member on that store. The <a href="https://shopify.dev/docs/apps/build/scaffold-app">scaffold guide</a> is the command reference this series follows.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>In a terminal, run <code>shopify version</code>. If the command is missing, install the CLI with <code>npm install -g @shopify/cli@latest</code> and run it again.</li>
<li>Pick an empty parent folder. The next part creates the app as a new directory inside it.</li>
<li>Leave the development store's admin open in Chrome or Firefox.</li>
</ol>
