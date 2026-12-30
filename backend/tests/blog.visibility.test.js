import test from 'node:test';
import assert from 'node:assert/strict';
import { publicBlogFilter } from '../src/lib/blogFilters.js';

test('public blog filter only selects published posts', () => {
  const now = new Date('2026-12-30T10:00:00.000Z');
  const filter = publicBlogFilter(now);
  assert.equal(filter.status, 'published');
  assert.equal(filter.publishedAt.$lte, now);
});

test('future scheduled posts are excluded by the public publish-date boundary', () => {
  const now = new Date('2026-12-30T10:00:00.000Z');
  const filter = publicBlogFilter(now);
  const future = new Date('2026-12-31T10:00:00.000Z');
  assert.equal(future <= filter.publishedAt.$lte, false);
});
