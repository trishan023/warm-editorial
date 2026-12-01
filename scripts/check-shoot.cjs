// Runs scripts/shoot.cjs (copied from the design source) and fails if any of its checks report a problem:
// token parity, horizontal overflow, hit areas under 44px, 200% text overflow, or page errors.
// Usage: node scripts/check-shoot.cjs   (env: WE_BASE_URL to test a served copy, CHROME_PATH, WE_SHOTS output dir)
const { spawnSync } = require('child_process');
const path = require('path');
const r = spawnSync(process.execPath, [path.join(__dirname, 'shoot.cjs')], { encoding: 'utf8', env: process.env });
process.stdout.write(r.stdout || ''); process.stderr.write(r.stderr || '');
const problems = [];
if (r.status !== 0) problems.push(`shoot.cjs exited ${r.status}`);
for (const line of (r.stdout || '').split('\n')) {
  if (/PARITY FAIL|OVERFLOW|\bERR\b/.test(line)) problems.push(line);
  const m = line.match(/(\{"overflow".*\})/);
  if (m) { const c = JSON.parse(m[1]); if (c.overflow.length || c.small.length) problems.push(line); }
}
if (!/token parity ok/.test(r.stdout || '')) problems.push('token parity line missing');
if (problems.length) { console.error('\nshoot checks failed:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('\nshoot checks: all ok');
