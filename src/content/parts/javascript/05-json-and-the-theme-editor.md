---
title: "JSON, and the theme editor"
part: 5
eyebrow: "Part 5 of 6 · The editor"
heading: "JSON, and the theme editor"
lede: "Liquid cannot run inside <code>{% javascript %}</code>, and the theme editor replaces a section without reloading the page. The data crosses the boundary as JSON in the markup. The new markup is announced with <code>shopify:section:load</code>."
description: "Pass settings to JavaScript as JSON printed by Liquid. shopify:section:load fires when the editor replaces a section. shopify:section:unload is where timers are cleared."
---
<h2>The data lives in the markup</h2>
<p>A <code>script</code> with <code>type="application/json"</code> is not executed. Liquid renders it with the section, and <code>json</code> quotes strings and escapes them. The deferred script reads <code>textContent</code> and parses it. This is the same <code>json</code> filter as the Liquid series, aimed at a script instead of a data attribute.</p>
<p class="file">sections/slideshow.liquid</p>

<pre><code>&lt;script type="application/json" data-slideshow-state&gt;
  {
    "speed": {{ section.settings.speed | json }},
    "autoplay": {{ section.settings.autoplay | json }}
  }
&lt;/script&gt;</code></pre>

<pre><code>function readState(section) {
  const node = section.querySelector('[data-slideshow-state]');
  if (!node) return null;
  return JSON.parse(node.textContent);
}</code></pre>

<p>A data attribute is enough for one number. JSON is for several values, or a value that contains quotes. Parsing <code>innerHTML</code> instead of <code>textContent</code> decodes the JSON twice and throws.</p>
<h2>The editor does not fire <code>DOMContentLoaded</code> again</h2>
<p>On the storefront the deferred script finds the sections that are already in the document and starts them. In the editor, changing a setting removes that section and inserts a new one. The new one never existed when the script first ran. <code>shopify:section:load</code> fires on the new section element, and it bubbles. <code>shopify:section:unload</code> fires on the old one, before it is removed.</p>

<pre><code>function start(section) {
  const state = readState(section);
  if (!state || !state.autoplay) return;
  section._timer = setInterval(() => advance(section), state.speed);
}

function stop(section) {
  clearInterval(section._timer);
}

document.querySelectorAll('.shopify-section').forEach(start);
document.addEventListener('shopify:section:load', (event) =&gt; start(event.target));
document.addEventListener('shopify:section:unload', (event) =&gt; stop(event.target));</code></pre>

<p><code>shopify:block:select</code> fires when the merchant selects a block. Its target is the block, which is how a slideshow can move to the slide they are editing. The Web components series puts <code>start</code> and <code>stop</code> on the element itself, so the editor's remove-and-insert calls them without a document listener.</p>
<div class="note"><strong><code>section:load</code> is not the first run</strong>Opening the storefront does not fire it. A script that only listens for <code>shopify:section:load</code> works in the editor, after the first edit, and does nothing for a shopper. Start the sections that are already on the page, and listen for the event for the ones the editor creates later.</div>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Print the speed setting into the JSON script and read it back. It should match the setting, including after you change it in the editor.</li>
<li>Start an interval only inside <code>shopify:section:load</code>. On the storefront, before any edit, the slideshow should not be running. Add the initial <code>querySelectorAll</code> so it does.</li>
<li>Change the setting three times and count the intervals. Without <code>shopify:section:unload</code> clearing the previous one, the slide should start advancing faster. Clear it and the speed should stay what the setting says.</li>
</ol>
