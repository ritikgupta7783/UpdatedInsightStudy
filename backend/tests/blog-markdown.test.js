import test from 'node:test';
import assert from 'node:assert/strict';
import { renderMarkdown } from '../src/lib/blogMarkdown.js';

test('escapes raw HTML instead of rendering it', () => {
  const html = renderMarkdown('<script>alert(1)</script>');
  assert.doesNotMatch(html, /<script/i);
  assert.match(html, /&lt;script&gt;/);
});

test('renders fenced code as escaped text', () => {
  const fence = String.fromCharCode(96).repeat(3);
  const html = renderMarkdown(fence + '\n<img src=x onerror=alert(1)>\n' + fence);
  assert.doesNotMatch(html, /<img/i);
  assert.match(html, /&lt;img/);
});

test('does not create links for javascript URLs', () => {
  const html = renderMarkdown('[unsafe](javascript:alert(1))');
  assert.doesNotMatch(html, /href=/i);
});
