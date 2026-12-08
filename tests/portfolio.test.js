import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { personalInfo, socialLinks, projects, certificates } from '../src/data/portfolioData.js';

const publicFile = (p) => new URL(`../public${p}`, import.meta.url);

test('personal info has a name and a valid email', () => {
  assert.ok(personalInfo.name.length > 0);
  assert.match(personalInfo.emails.primary, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
});

test('resume file exists in public folder', () => {
  assert.ok(existsSync(publicFile(personalInfo.resumeUrl)));
});

test('social links use https', () => {
  for (const url of Object.values(socialLinks)) assert.ok(url.startsWith('https://'), url);
});

test('every project has a unique id, title and GitHub link', () => {
  const ids = projects.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of projects) {
    assert.ok(p.title);
    assert.ok(p.links.github.startsWith('https://github.com/'));
  }
});

test('every certificate badge and certificate file exists', () => {
  for (const c of certificates.featured) {
    assert.ok(existsSync(publicFile(c.badge)), `missing ${c.badge}`);
    assert.ok(existsSync(publicFile(c.certUrl)), `missing ${c.certUrl}`);
  }
});
