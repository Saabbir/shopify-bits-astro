---
title: "Back button, SEO and a checklist"
part: 5
eyebrow: "Part 5 of 5 · The rest"
heading: "The Back button, search engines, and a checklist"
lede: "Two things decide whether paginated pages feel solid: coming back to the right place, and every product being reachable by a plain link."
description: "Two things decide whether paginated pages feel solid: coming back to the right place, and every product being reachable by a plain link."
---
<h2>Coming back to the right place</h2>
<p>The shopper loads three pages, opens a product, then presses Back. What happens depends on the browser:</p>
<ul>
<li><strong>If the page comes back from the browser's memory</strong> (the back/forward cache), everything is as they left it. Nothing to do.</li>
<li><strong>If it's loaded again</strong>, only the first page's HTML arrives, and the scroll position points into nothing.</li>
</ul>
<p>For the second case, remember the state when they leave:</p>

<pre><code>// Before leaving the page
window.addEventListener('pagehide', () =&gt; {
  sessionStorage.setItem('plp:' + location.pathname + location.search, JSON.stringify({
    pages: loadedPageUrls,              // every "next" URL you fetched
    scroll: window.scrollY
  }));
});

// On load
(async () =&gt; {
  const saved = JSON.parse(sessionStorage.getItem('plp:' + location.pathname + location.search) || 'null');
  if (!saved) return;
  history.scrollRestoration = 'manual';  // we'll scroll ourselves once the pages are back
  for (const url of saved.pages) await loadPage(url);
  window.scrollTo(0, saved.scroll);
})();</code></pre>

<p>Using <code>sessionStorage</code> keeps it to this tab, and keying it by the full URL means a different filter or sort starts fresh.</p>
<h2>Every product needs a real link</h2>
<p>Search engines don't press buttons or scroll. If page 2 is only reachable through JavaScript, the products on it may never be found. Keep real <code>&lt;a href="?page=2"&gt;</code> links in the HTML, even if JavaScript hides them or turns them into "Load more". Parts 2 and 3 already do: the button is a link underneath.</p>
<h2>Testing it properly</h2>
<ol class="steps">
<li>Page through a collection with filters and a sort: both survive every page.</li>
<li>Change a filter on page 3: you're back on page 1.</li>
<li>Open <code>?page=999</code>: a friendly message, not a blank grid.</li>
<li>"Load more" with the keyboard: focus lands on the first new product.</li>
<li>Load three pages, open a product, press Back: same products, same place.</li>
<li>Turn JavaScript off: plain page links still reach every product.</li>
<li>With infinite scroll: the footer is reachable.</li>
</ol>
<h2>Your checklist for next time</h2>
<ul>
<li><strong>Wrap long loops in <code>paginate</code></strong>; page size 1 to 250, up to the 25,000th item.</li>
<li><strong>The page is <code>?page=N</code></strong> (or <code>paginate.page_param</code> for setting lists).</li>
<li><strong>Build pagers from <code>paginate.parts</code></strong> with <code>aria-current</code> and <code>window_size</code>.</li>
<li><strong>Use Shopify's URLs</strong>; they keep filters and sort.</li>
<li><strong>"Load more" moves focus and announces the count.</strong></li>
<li><strong>Infinite scroll switches to a button</strong> after a few pages.</li>
<li><strong>Remember loaded pages and scroll</strong> for the Back button.</li>
<li><strong>Keep real page links in the HTML</strong> for search engines and no-JavaScript.</li>
</ul>
<p>That's the series. That completes level 6. Next on the path, level 7: <a href="../../stock/what-a-theme-knows-about-stock/">Stock and pickup availability</a>.</p>
