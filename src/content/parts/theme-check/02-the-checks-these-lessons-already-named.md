---
title: "The checks these lessons already named"
part: 2
eyebrow: "Part 2 of 4 · The names"
heading: "The checks these lessons already named"
lede: "The offenses in this path have check names. Matching the name to the lesson keeps the report from being a pile of unfamiliar words."
description: "ImgWidthAndHeight, ParserBlockingScript, RemoteAsset, DeprecatedTag, UndefinedObject, ValidSchema, ContentForHeaderModification."
---
<h2>A name for each rule</h2>
<div class="tablewrap"><table>
<thead><tr><th>Check</th><th>What it is pointing at</th></tr></thead>
<tbody>
<tr><td><code>ImgWidthAndHeight</code></td><td>An image without a width and height. <code>image_tag</code> writes both.</td></tr>
<tr><td><code>ParserBlockingScript</code></td><td>A script in the layout that blocks parsing. Theme scripts are deferred through <code>content_for_header</code>.</td></tr>
<tr><td><code>RemoteAsset</code></td><td>A stylesheet or script loaded from another host. Libraries live in <code>assets/</code>.</td></tr>
<tr><td><code>DeprecatedTag</code></td><td><code>include</code>. The replacement is <code>render</code>.</td></tr>
<tr><td><code>UndefinedObject</code></td><td>A variable that was never assigned, often a typo, or an assign a snippet cannot see.</td></tr>
<tr><td><code>ValidSchema</code> and <code>ValidJSON</code></td><td>A schema that is not JSON, or a JSON template with a comment or a trailing comma.</td></tr>
<tr><td><code>ContentForHeaderModification</code></td><td><code>content_for_header</code> captured, edited, or printed more than the layout requires.</td></tr>
</tbody>
</table></div>
<p>Missing <code>content_for_header</code> or <code>content_for_layout</code> is reported too. The layout series put both in <code>theme.liquid</code>. A check name you have not met yet is still a real report. Read the line it names before you silence it.</p>
<h2>Try it yourself</h2>
<ol class="steps">
<li>Remove the width from an image tag by hand. ImgWidthAndHeight should name that file.</li>
<li>Put a script tag in the layout head. ParserBlockingScript should name it.</li>
<li>Add a comment inside a JSON template. ValidJSON should name the template.</li>
</ol>

