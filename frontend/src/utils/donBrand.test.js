import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const text = (p) => readFileSync(path.join(root, p), 'utf8');

test('Don Transportation Mail identity is used on login, inbox and browser chrome', () => {
  const login = text('src/components/LoginPage.jsx');
  const sidebar = text('src/components/Sidebar.jsx');
  const html = text('index.html');
  const app = text('src/components/MailApp.jsx');
  assert.match(login, /<LogoMark size=\{72\}/);
  assert.match(login, /The Don Transportation Services \(Pty\) Ltd/);
  assert.match(text('src/components/LogoMark.jsx'), /src="\/don-icon-white\.png"/);
  assert.match(sidebar, /Don Transportation Mail/);
  assert.match(html, /<title>Don Transportation Mail<\/title>/);
  assert.match(app, /document\.title = 'Don Transportation Mail'/);
});

test('Don artwork drives static and unread-count favicons', () => {
  const themes = text('src/themes.js');
  assert.match(themes, /img\.src = '\/don-icon-white\.png'/);
  assert.match(themes, /_drawBadge\(ctx, count\)/);
  for (const asset of ['don-logo.png', 'don-icon-white.png']) {
    assert.ok(existsSync(path.join(root, 'public', asset)), asset);
  }
});

test('PWA identity and default UI palette use Don Transportation Mail brand', async () => {
  const manifest = JSON.parse(text('public/manifest.json'));
  const { THEMES, getInitialTheme } = await import('../themes.js');
  assert.equal(manifest.name, 'Don Transportation Mail');
  assert.equal(manifest.short_name, 'Don Transportation Mail');
  assert.equal(manifest.theme_color, '#101114');
  assert.deepEqual(manifest.icons.map(icon => icon.sizes), ['1254x1254']);
  assert.equal(getInitialTheme(), 'gtd');
  assert.equal(THEMES.gtd.vars['--accent'], '#a66b00');
  assert.match(text('src/styles/khulamail.css'), /--accent:\s*#a66b00/);
  assert.match(text('index.html'), /don-icon-white\.png/);
});
