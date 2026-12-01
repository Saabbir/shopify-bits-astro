---
title: "What the section is for"
part: 1
eyebrow: "Part 1 of 5 · The job"
heading: "What the section is for"
lede: "An announcement bar is one line at the top of the header group, and a newsletter form when the merchant wants an address. Dismissing it is a click, so it does not shift the page on its own."
description: "The bar lives in the header group. The newsletter is a customer form. Dismiss is a button."
---
<h2>First in the header, still the shopper's choice</h2>
<p>The Page speed series put the announcement in the first HTML so the bar does not pop in later and move the page. Hiding it is a click. The bar comes back on the next visit, because Liquid cannot see the storage the click wrote, and a script that removes it after paint would move the page.</p>
<p>The newsletter is the customer form from the <a href="../../forms/the-newsletter-form/">Forms</a> series: <code>contact[email]</code> and <code>contact[tags]</code> set to <code>newsletter</code>.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Put the section in the header group, above the header. It should show on every template that uses that group.</li>
<li>Dismiss it. The bar should go away because of the click, and a reload should paint it again with the rest of the header.</li>
<li>Submit the newsletter with JavaScript off. Shopify should accept the address.</li>
</ol>

