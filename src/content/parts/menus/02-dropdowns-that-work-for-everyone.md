---
title: "Dropdowns that work for everyone"
part: 2
eyebrow: "Part 2 of 5 · Dropdowns"
heading: "Dropdowns that work for everyone"
lede: "Hover-only dropdowns lock out keyboard users and confuse touch screens. The pattern that works everywhere is a disclosure: a button that shows and hides a list of links."
description: "Hover-only dropdowns lock out keyboard users and confuse touch screens. The pattern that works everywhere is a disclosure: a button that shows and hides a list of links."
---
<h2>Disclosure, not "menu"</h2>
<p>It's tempting to add <code>role="menu"</code> to navigation. Don't: that role promises desktop-app behaviour (arrow keys only, no Tab) which site navigation doesn't have, and screen-reader users get confused. A plain list of links inside a <code>&lt;nav&gt;</code>, with buttons to open sub-lists, is the right pattern.</p>
<h2>The simplest version: <code>&lt;details&gt;</code></h2>
<p class="file">snippets/header-menu.liquid</p>

<pre><code>&lt;nav aria-label="Main"&gt;
  &lt;ul class="menu"&gt;
    {%- for link in section.settings.menu.links -%}
      &lt;li&gt;
        {%- if link.links.size &gt; 0 -%}
          &lt;details class="menu__dropdown"&gt;
            &lt;summary class="{% if link.child_active %}is-active{% endif %}"&gt;{{ link.title }}&lt;/summary&gt;
            &lt;ul&gt;
              {%- for child in link.links -%}
                &lt;li&gt;&lt;a href="{{ child.url }}" {% if child.current %}aria-current="page"{% endif %}&gt;{{ child.title }}&lt;/a&gt;&lt;/li&gt;
              {%- endfor -%}
            &lt;/ul&gt;
          &lt;/details&gt;
        {%- else -%}
          &lt;a href="{{ link.url }}" {% if link.current %}aria-current="page"{% endif %}&gt;{{ link.title }}&lt;/a&gt;
        {%- endif -%}
      &lt;/li&gt;
    {%- endfor -%}
  &lt;/ul&gt;
&lt;/nav&gt;</code></pre>

<p>That works with mouse, keyboard and touch, with no JavaScript. Dawn's header uses <code>&lt;details&gt;</code> the same way.</p>
<h2>The finishing touches (a little JavaScript)</h2>
<ul>
<li><strong>Only one open at a time.</strong> Opening "Shop" should close "Journal". Give the details elements the same <code>name</code> attribute and modern browsers do this for you; older ones need a few lines.</li>
<li><strong>Esc closes</strong> the open dropdown and returns focus to its summary.</li>
<li><strong>Click outside closes.</strong></li>
<li><strong>Hover, if the design wants it</strong>, on top: open on <code>pointerenter</code> for mouse pointers only, with a short delay so a diagonal mouse path doesn't flicker menus.</li>
</ul>

<pre><code>document.addEventListener('keydown', (event) =&gt; {
  if (event.key !== 'Escape') return;
  const open = document.querySelector('.menu__dropdown[open]');
  if (!open) return;
  open.removeAttribute('open');
  open.querySelector('summary').focus();
});</code></pre>

<h2>When the parent should be a link too</h2>
<p>If "Shop" must also go to <code>/collections/all</code>, a summary can't be both a link and a toggle. Use a link for the title and a separate small button beside it, labelled "Show Shop submenu", with <code>aria-expanded</code> toggled by script. Two targets, each doing one job.</p>
