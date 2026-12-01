---
title: "Attributes and properties"
part: 3
eyebrow: "Part 3 of 6 · Data"
heading: "Attributes and properties"
lede: "An attribute is the string Liquid printed into the tag. A property is the live value the class holds after it has connected. Mixing them up is how a quantity maximum of <code>\"12\"</code> gets compared to the number 12 and loses."
description: "Attributes and data attributes are strings from the HTML. Properties are the element's live state. observedAttributes reports an attribute that changes in place."
---
<h2>Liquid writes strings</h2>
<p><code>min</code>, <code>max</code>, <code>step</code>, and <code>data-ends</code> arrive as strings, because that is all an attribute can hold. <code>dataset</code> is the map of <code>data-*</code> attributes, still strings. <code>Number</code> is the conversion when you need to do arithmetic yourself. The quantity input does not need that conversion for stepping: <code>stepUp</code> and <code>stepDown</code> read <code>min</code>, <code>max</code>, and <code>step</code> from the input element.</p>
<p class="file">snippets/quantity-input.liquid</p>

<pre><code>&lt;quantity-input&gt;
  &lt;button type="button" name="minus"&gt;−&lt;/button&gt;
  &lt;input type="number" name="quantity" value="{{ rule.min }}"
         min="{{ rule.min }}" step="{{ rule.increment }}"
         {% if rule.max %}max="{{ rule.max }}"{% endif %}&gt;
  &lt;button type="button" name="plus"&gt;+&lt;/button&gt;
&lt;/quantity-input&gt;</code></pre>

<p>The Quantity rules series is where <code>rule.min</code>, <code>rule.max</code>, and <code>rule.increment</code> come from. This series is the element that steps them. With no rule, the defaults are a minimum of 1 and a step of 1, so the same tag works for a normal product.</p>
<h2>A property is not the attribute</h2>
<p><code>this.input</code> is a property. It points at the input found in <code>connectedCallback</code>. It is not in the HTML. <code>this.timer</code> on the countdown is the same kind of value: the class remembers it, and <code>disconnectedCallback</code> uses it.</p>
<p>When an attribute on the custom element itself changes without replacing the element, <code>attributeChangedCallback</code> runs, and only for names listed in <code>observedAttributes</code>.</p>

<pre><code>class CountdownTimer extends HTMLElement {
  static observedAttributes = ['data-ends'];

  attributeChangedCallback() {
    this.ends = new Date(this.dataset.ends);
  }
}</code></pre>

<p>A section reload rarely takes that path. The editor builds a new element, so <code>connectedCallback</code> reads the new attribute. <code>observedAttributes</code> is for a value you change in place, on an element you kept. The Section Rendering series tells you to keep the element that holds the state and replace the inside. If that element is the custom element, update an attribute on it instead of destroying it.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Set <code>max="6"</code> on the quantity input and press plus from 6. <code>stepUp</code> should leave the value at 6.</li>
<li>Log <code>typeof this.dataset.ends</code> on the countdown. It should be <code>"string"</code> until you pass it to <code>new Date</code>.</li>
<li>Add <code>data-ends</code> to <code>observedAttributes</code>, change the attribute from the console with <code>setAttribute</code>, and confirm <code>attributeChangedCallback</code> runs without replacing the element.</li>
</ol>
