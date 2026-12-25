import test from 'node:test';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const require = createRequire(new URL('../../tfpphotographers/apps/web/package.json', import.meta.url));
const { chromium, expect } = require('@playwright/test');

test('maintained policy UI retains disabled rules and policy version through actual builder edits', async () => {
  const html = await readFile(new URL('../../tfp-moderation-service/tooling/folder_moderation_policy_reviewer.html', import.meta.url), 'utf8');
  const policy = 'id: browser-proof\nversion: 2\ndefault_outcome: APPROVED\nstages:\n  - id: main\n    stop_on_match: true\n    rules:\n      - id: disabled\n        enabled: false\n        when: true\n        outcome: REJECTED\n';
  const data = { rows: [{ fileName: 'synthetic-contract', outcome: 'APPROVED', rawEnvelope: { score: .1 } }], defaultPolicy: policy };
  const server = createServer((request, response) => {
    if (request.url === '/favicon.ico') { response.writeHead(204); response.end(); return; }
    response.setHeader('Content-Type', request.url === '/tool' ? 'text/html; charset=utf-8' : 'application/json');
    response.end(request.url === '/tool' ? html : JSON.stringify(data));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    await page.goto(`http://127.0.0.1:${server.address().port}/tool`);
    await page.locator('#json-upload').setInputFiles({ name: 'contract-fixture.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) });
    await page.locator('#policy-input').fill(policy); await page.locator('#apply-btn').click();
    await expect(page.locator('#c-new-approved')).toHaveText('1');
    await page.locator('#builder-policy-id').fill('edited-policy');
    await expect(page.locator('#policy-input')).toHaveValue(/enabled: false/);
    await expect(page.locator('#policy-input')).toHaveValue(/version: 2/);
    await expect(page.locator('#c-new-approved')).toHaveText('1');
    await expect(page.locator('#c-new-rejected')).toHaveText('0');
    await page.locator('#policy-input').fill(policy.replace('enabled: false', 'enabled: true')); await page.locator('#apply-btn').click();
    await expect(page.locator('#c-new-rejected')).toHaveText('1');
    await page.locator('#policy-input').fill(policy.replace('stop_on_match: true', 'stop_on_match: false')); await page.locator('#apply-btn').click();
    await expect(page.locator('#status-err')).toContainText('stop_on_match');
    expect(errors).toEqual([]);
  } finally {
    await browser?.close(); server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
