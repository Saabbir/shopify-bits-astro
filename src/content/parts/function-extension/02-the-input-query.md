---
title: "The input query"
part: 2
eyebrow: "Part 2 of 4 · The query"
heading: "The input query"
lede: "The function only sees what the input query asks for. It cannot call the network, read a file, or check the clock."
description: "Read the generated input query and the function file, and leave them as the CLI wrote them."
---
<h2>Read what the CLI asked for</h2>
<p>Open the <code>.graphql</code> file in <code>extensions/bits-discount</code>. The fields are camelCase. That query runs before your JavaScript, and the JavaScript receives the result. If a field is a union, the query has to ask for <code>__typename</code> before it asks for that type's fields. The generated query already does this where it needs to.</p>
<p>Open the <code>.js</code> file. It returns the object the target expects. There is no <code>fetch</code> in it. Adding one would not run: a function has no network, no filesystem, and no current time. Anything you want at runtime has to be in the input query, or on the discount the merchant configures in the admin.</p>
<p>Do not rename the query file to <code>input.graphql</code>. The CLI named it after the target, and the build looks for that name.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Read the query and name one field it asks for, out loud or in a note beside the file.</li>
<li>Read the JavaScript and find the object it returns. That object is the function's whole output.</li>
<li>Search the function file for <code>fetch</code>. It should not be there.</li>
</ol>
