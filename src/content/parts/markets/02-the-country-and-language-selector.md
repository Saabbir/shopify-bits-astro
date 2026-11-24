---
title: "The country and language selector"
part: 2
eyebrow: "Part 2 of 6 · Selectors"
heading: "The country and language selector"
lede: "The little \"United Kingdom (GBP £) · English\" control in the footer is a form. Submit it, and Shopify switches the shopper's country and language and sends them back to the same page."
description: "The little \"United Kingdom (GBP £) · English\" control in the footer is a form. Submit it, and Shopify switches the shopper's country and language and sends them back to the same page."
---
<h2>The localization form</h2>
<p class="file">snippets/localization-form.liquid</p>

<pre><code>{%- form 'localization', id: 'localization-form' -%}
  {%- if localization.available_countries.size &gt; 1 -%}
    &lt;label for="country-select"&gt;Country/region&lt;/label&gt;
    &lt;select id="country-select" name="country_code"&gt;
      {%- for country in localization.available_countries -%}
        &lt;option value="{{ country.iso_code }}" {% if country.iso_code == localization.country.iso_code %}selected{% endif %}&gt;
          {{ country.name }} ({{ country.currency.iso_code }} {{ country.currency.symbol }})
        &lt;/option&gt;
      {%- endfor -%}
    &lt;/select&gt;
  {%- endif -%}

  {%- if localization.available_languages.size &gt; 1 -%}
    &lt;label for="language-select"&gt;Language&lt;/label&gt;
    &lt;select id="language-select" name="language_code"&gt;
      {%- for language in localization.available_languages -%}
        &lt;option value="{{ language.iso_code }}" lang="{{ language.iso_code }}"
                {% if language.iso_code == localization.language.iso_code %}selected{% endif %}&gt;
          {{ language.endonym_name | capitalize }}
        &lt;/option&gt;
      {%- endfor -%}
    &lt;/select&gt;
  {%- endif -%}

  &lt;button type="submit"&gt;Update&lt;/button&gt;
{%- endform -%}</code></pre>

<ul>
<li><strong><code>{% form 'localization' %}</code></strong> posts to <code>/localization</code> with the fields Shopify expects: <code>country_code</code> and <code>language_code</code>.</li>
<li><strong>Languages in their own words</strong>: <code>endonym_name</code> gives "Deutsch", not "German", so a German speaker on an English page can find it. The <code>lang</code> attribute helps screen readers pronounce it.</li>
<li><strong>Hide selectors with one option.</strong> A single-country store doesn't need a country picker.</li>
<li><strong>A real submit button.</strong> Auto-submitting on change is fine as an extra, but a select that reloads the page while someone arrows through it with the keyboard is unusable.</li>
</ul>
<h2>Suggest, don't force</h2>
<p>A visitor from France on the UK site might want French prices. Shopify can suggest a country and language from the browser's settings and IP address with <code>browsing_context_suggestions.json</code>. Use it for a polite banner, never a forced redirect.</p>

<pre><code>const response = await fetch('/browsing_context_suggestions.json');
const { suggestions } = await response.json();
// e.g. show "Shop in France (EUR €)?" with a button that submits the localization form</code></pre>

<p>Shopify's guide warns that detection from IP addresses can be wrong, especially behind a VPN, and advises against blocking visitors from browsing in another context. Some stores also have Shopify redirect visitors automatically; check the store's setup so the banner doesn't fight it.</p>
