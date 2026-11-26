import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Exercise the maintained, trusted documentation example itself, not a copied implementation.
// This tests opaque sRGB arithmetic only; it does not render a UI or audit accessibility.
const text = fs.readFileSync(new URL('../references/color-system.md', import.meta.url), 'utf8');
const sample = [...text.matchAll(/```js\r?\n([\s\S]*?)\r?\n```/g)].map(match => match[1]).find(code => code.includes('function luminance(hex)') && code.includes('function contrast(a, b)'));
assert.ok(sample, 'Maintained contrast example must be present');
const logs = [], context = { console: { log: value => logs.push(value) } };
new vm.Script(sample).runInNewContext(context, { timeout: 1000 });

test('opaque black and white have the known maximum contrast', () => {
  assert.equal(context.contrast('#000000', '#ffffff'), 21);
});
test('identical opaque colors have unit contrast', () => {
  for (const color of ['#000000', '#ffffff', '#345678']) assert.equal(context.contrast(color, color), 1);
});
test('foreground/background order does not change the ratio', () => {
  assert.equal(context.contrast('#123456', '#abcdef'), context.contrast('#abcdef', '#123456'));
});
test('hex letter case does not change the ratio', () => {
  assert.equal(context.contrast('#ABCDEF', '#123456'), context.contrast('#abcdef', '#123456'));
});
test('a value just below the normal-text threshold is not rounded into a pass', () => {
  const ratio = context.contrast('#777777', '#ffffff');
  assert.ok(ratio > 4.47 && ratio < 4.48); assert.equal(ratio >= 4.5, false);
});
test('malformed, shorthand, alpha and unsupported color syntaxes are rejected', () => {
  for (const value of ['#fff', '#ffffffff', 'red', 'rgb(0,0,0)', '#gggggg', '', null, 123, ['#ffffff'], { toString: () => '#ffffff' }]) assert.throws(() => context.luminance(value), /six-digit sRGB hex/);
});
test('luminance remains within its expected bounds for boundary colors', () => {
  assert.equal(context.luminance('#000000'), 0); assert.equal(context.luminance('#ffffff'), 1);
  assert.equal(context.luminance('#ff0000'), 0.2126); assert.equal(context.luminance('#00ff00'), 0.7152); assert.equal(context.luminance('#0000ff'), 0.0722);
});
test('the documented example actually emits a finite contrast ratio', () => {
  assert.equal(logs.length, 1); assert.ok(Number.isFinite(logs[0]) && logs[0] >= 1 && logs[0] <= 21);
});
