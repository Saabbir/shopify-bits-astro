---
title: "Building the picker"
part: 3
eyebrow: "Part 3 of 6 · The picker"
heading: "Building the purchase options picker"
lede: "The picker is a set of radio buttons inside the product form: \"One-time purchase\", then one option per plan. Behind it sits one hidden input that carries the chosen plan's ID."
description: "The picker is a set of radio buttons inside the product form: \"One-time purchase\", then one option per plan. Behind it sits one hidden input that carries the chosen plan's ID."
---
<div class="drawer options" aria-hidden="true">
<div class="head"><span>Purchase options</span></div>
<div class="line"><div>One-time purchase</div><span class="qty">£15.00</span></div>
<div class="line"><div><span class="tag">subscribe and save</span>Every 2 weeks · save 10%</div><span class="qty">£13.50</span></div>
<div class="line"><div><span class="tag">subscribe and save</span>Every 4 weeks · save 10%</div><span class="qty">£13.50</span></div>
</div>
<h2>The one field that matters</h2>
<p>Whatever the picker looks like, add to cart only needs one thing: an input named <code>selling_plan</code> inside the product form, holding the plan ID. Empty means one-time purchase.</p>

<pre><code>&lt;input type="hidden" name="<mark>selling_plan</mark>" value="690123456"&gt;</code></pre>

<p>Because it's a normal form field, <code>new FormData(form)</code> picks it up, so the Ajax add-to-cart from the Cart series sends it without any changes.</p>
<h2>The picker</h2>
<p class="file">snippets/purchase-options.liquid</p>

<pre><code>{%- assign variant = product.selected_or_first_available_variant -%}

{%- if variant.selling_plan_allocations.size &gt; 0 -%}
  {%- liquid
    assign first_plan_id = variant.selling_plan_allocations.first.selling_plan.id
    if product.selected_selling_plan
      assign chosen = product.selected_selling_plan.id
    elsif product.requires_selling_plan
      assign chosen = first_plan_id
    else
      assign chosen = ''
    endif
  -%}

  &lt;fieldset class="purchase-options"&gt;
    &lt;legend&gt;Purchase options&lt;/legend&gt;

    {%- unless product.requires_selling_plan -%}
      &lt;label&gt;
        &lt;input type="radio" name="purchase-option-{{ section.id }}" value=""
               {% if chosen == '' %}checked{% endif %}&gt;
        One-time purchase · {{ variant.price | money }}
      &lt;/label&gt;
    {%- endunless -%}

    {%- for group in product.selling_plan_groups -%}
      {%- assign allocations = variant.selling_plan_allocations | where: 'selling_plan_group_id', group.id -%}
      {%- if allocations.size == 0 -%}{%- continue -%}{%- endif -%}
      &lt;p class="purchase-options__group"&gt;{{ group.name }}&lt;/p&gt;
      {%- for allocation in allocations -%}
        &lt;label&gt;
          &lt;input type="radio" name="purchase-option-{{ section.id }}"
                 value="{{ allocation.selling_plan.id }}"
                 {% if allocation.selling_plan.id == chosen %}checked{% endif %}&gt;
          {{ allocation.selling_plan.name }} · {{ allocation.price | money }}
        &lt;/label&gt;
      {%- endfor -%}
    {%- endfor -%}
  &lt;/fieldset&gt;

  &lt;input type="hidden" name="selling_plan" value="{{ chosen }}"&gt;
{%- endif -%}</code></pre>

<p>A few choices in there are worth naming:</p>
<ul>
<li><strong>Options come from the variant's allocations</strong>, not straight from the groups. A plan that isn't available for this variant simply doesn't appear.</li>
<li><strong>No one-time option when the product requires a plan</strong>, and the first plan is chosen for the shopper.</li>
<li><strong>The radios aren't called <code>selling_plan</code>.</strong> They're named per section so two product forms on one page don't fight, and the hidden input is the single thing submitted.</li>
<li><strong>A plan from the URL wins.</strong> If someone links to <code>?selling_plan=690123456</code>, that plan is pre-selected (Part 6).</li>
</ul>
<h2>Keeping the hidden input in step</h2>
<p class="file">assets/purchase-options.js</p>

<pre><code>document.addEventListener('change', (event) =&gt; {
  const radio = event.target;
  if (!radio.name?.startsWith('purchase-option-')) return;

  const form = radio.closest('form');
  form.querySelector('input[name="selling_plan"]').value = radio.value;
});</code></pre>

<p>Put the snippet <em>inside</em> the product form (the <code>{% form 'product' %}</code> from the Cart series), or give the hidden input a <code>form="…"</code> attribute pointing at it. An input outside the form is silently ignored, and the shopper ends up with a one-time purchase.</p>
<div class="note"><strong>Make the choice obvious</strong>Shopify's subscription UX guidelines ask for a clear hierarchy: the saving, the plan options and the terms should all be easy to see. Use a real <code>&lt;fieldset&gt;</code> and <code>&lt;legend&gt;</code> so screen readers announce the group too.</div>
