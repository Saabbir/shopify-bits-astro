---
title: "Filtering without a reload"
part: 5
eyebrow: "Part 5 of 6 · Instant updates"
heading: "Filtering without a page reload"
lede: "The form from Part 3 works, but each tick reloads the whole page. With the Section Rendering API, the same URL comes back as just the grid and the filters."
description: "The form from Part 3 works, but each tick reloads the whole page. With the Section Rendering API, the same URL comes back as just the grid and the filters."
---
<h2>The flow</h2>
<div class="flow">
<div class="step"><b>1. Tick</b>A checkbox changes.</div>
<div class="arrow">→</div>
<div class="step"><b>2. Build the URL</b>From the form's fields.</div>
<div class="arrow">→</div>
<div class="step"><b>3. Fetch</b>That URL plus <code>section_id</code>.</div>
<div class="arrow">→</div>
<div class="step"><b>4. Swap</b>Grid, counts, active pills.</div>
<div class="arrow">→</div>
<div class="step"><b>5. Push</b>The URL into history.</div>
</div>
<h2>The code</h2>
<p class="file">assets/facets.js</p>

<pre><code>class FacetsForm extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector('form');
    this.form.addEventListener('input', this.debounced());
    this.form.addEventListener('submit', (event) =&gt; { event.preventDefault(); this.apply(); });
    this.addEventListener('click', (event) =&gt; {
      const link = event.target.closest('a.pill, a[data-clear]');
      if (!link) return;
      event.preventDefault();
      this.render(new URL(link.href).search);
    });
  }

  debounced() {
    let timer;
    return () =&gt; { clearTimeout(timer); timer = setTimeout(() =&gt; this.apply(), 400); };
  }

  apply() {
    const params = new URLSearchParams(new FormData(this.form));
    for (const [key, value] of [...params]) if (value === '') params.delete(key);   // skip empty price inputs
    this.render('?' + params.toString());
  }

  async render(search, push = true) {
    const sectionId = this.dataset.sectionId;
    this.controller?.abort();
    this.controller = new AbortController();
    this.setAttribute('aria-busy', 'true');

    const params = new URLSearchParams(search);
    params.set('section_id', sectionId);
    const url = `${window.location.pathname}?${params}`;
    try {
      const html = await (await fetch(url, { signal: this.controller.signal })).text();
      const page = new DOMParser().parseFromString(html, 'text/html');
      for (const selector of ['#product-grid', '#active-facets', '#facet-groups', '#results-count']) {
        const next = page.querySelector(selector);
        if (next) document.querySelector(selector)?.replaceWith(next);
      }
      if (push) history.pushState({ search }, '', window.location.pathname + search);
    } catch (error) {
      if (error.name !== 'AbortError') window.location.search = search;   // fall back to a normal load
    } finally {
      this.removeAttribute('aria-busy');
    }
  }
}
customElements.define('facets-form', FacetsForm);

window.addEventListener('popstate', (event) =&gt; {
  document.querySelector('facets-form')?.render(event.state?.search ?? window.location.search, false);
});</code></pre>

<h3>Why each piece is there</h3>
<ul>
<li><strong>Debounce.</strong> Ticking three colours quickly sends one request, not three. Typing a price doesn't fire on every digit.</li>
<li><strong>Pills and "Clear all" are links</strong> with Shopify's ready-made <code>url_to_remove</code>; we just fetch their URL instead of following it.</li>
<li><strong>Swap the filter groups too.</strong> The counts change with every filter, so the old ones would lie.</li>
<li><strong><code>pushState</code> and <code>popstate</code>.</strong> Each filter change is a step the shopper may want to undo with Back.</li>
<li><strong>If anything fails, do a normal load</strong> of the same URL. The page still works.</li>
</ul>
<h2>Keep focus where it was</h2>
<p>Replacing <code>#facet-groups</code> also replaces the checkbox the shopper just clicked. Remember its <code>id</code> before the swap and focus it again after, as in the Section Rendering series. And keep the open <code>&lt;details&gt;</code> groups open: either re-apply <code>open</code> after the swap, or swap only the lists inside the groups.</p>
<p>Finally, announce the result for screen readers: put the result count in an element with <code>aria-live="polite"</code> so "18 products" is read out after each change.</p>
