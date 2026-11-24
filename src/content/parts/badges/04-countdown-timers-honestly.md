---
title: "Countdown timers, honestly"
part: 4
eyebrow: "Part 4 of 5 · Countdowns"
heading: "Countdown timers, honestly"
lede: "\"Sale ends in 03:12:45.\" A countdown is only useful if it's true: the deadline is real, the time zone is right, and the timer agrees with the discount that actually ends."
description: "\"Sale ends in 03:12:45.\" A countdown is only useful if it's true: the deadline is real, the time zone is right, and the timer agrees with the discount that actually ends."
---
<h2>The deadline comes from the merchant</h2>
<p>Store the end time somewhere structured. A metaobject <strong>Promotion</strong> with a <code>ends_at</code> field of type date and time is ideal, because the admin gives the merchant a proper date picker and the value carries a time zone.</p>

<pre><code>{%- assign promo = metaobjects.promotion['black-friday'] -%}
{%- if promo and promo.ends_at.value -%}
  &lt;countdown-timer data-ends="{{ promo.ends_at.value | date: '%Y-%m-%dT%H:%M:%S%z' }}"&gt;
    Sale ends {{ promo.ends_at.value | date: format: 'date_at_time' }}
  &lt;/countdown-timer&gt;
{%- endif -%}</code></pre>

<p>The ISO date with its offset (<code>%z</code>) means the browser converts it correctly wherever the shopper is. And the text inside is a real, readable sentence for anyone without JavaScript. (Custom date formats like <code>date_at_time</code> must exist in every locale file, or Shopify shows a Liquid error for that language.)</p>
<h2>The browser decides if it's over</h2>
<p>A rendered page can be served for a while after it was made. So don't let Liquid decide whether the sale has ended; let the browser compare with its own clock:</p>

<pre><code>class CountdownTimer extends HTMLElement {
  connectedCallback() {
    this.ends = new Date(this.dataset.ends.replace(/([+-]\d{2})(\d{2})$/, '$1:$2'));   // +0100 → +01:00
    if (isNaN(this.ends)) return;
    this.tick();
    this.timer = setInterval(() =&gt; this.tick(), 1000);
  }
  disconnectedCallback() { clearInterval(this.timer); }
  tick() {
    const left = this.ends - Date.now();
    if (left &lt;= 0) { clearInterval(this.timer); this.hidden = true; return; }
    const h = Math.floor(left / 36e5), m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
    this.innerHTML = `Sale ends in &lt;span aria-hidden="true"&gt;${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}&lt;/span&gt;` +
      `&lt;span class="visually-hidden"&gt;${h} hours and ${m} minutes&lt;/span&gt;`;
  }
}
customElements.define('countdown-timer', CountdownTimer);</code></pre>

<ul>
<li><strong>Hide it at zero.</strong> A timer stuck on 00:00:00 looks broken.</li>
<li><strong>Screen readers get a calm version</strong> that doesn't change every second, and the element isn't a live region.</li>
<li><strong>Clear the interval</strong> when the element is removed, for example when a section is re-rendered.</li>
</ul>
<div class="note"><strong>The timer doesn't end the sale</strong>The discount itself must end in the Shopify admin, as an automatic discount with an end date, or a price change scheduled for that time. Agree the exact end time with the merchant and use it in both places. A countdown that resets for every visitor, or runs out while prices stay the same, misleads shoppers and can break consumer protection law.</div>
