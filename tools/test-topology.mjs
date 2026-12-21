import assert from 'node:assert/strict';
import test from 'node:test';
import { escapeHtml, readTopology } from '../public/labs/volt-kernel/assets/app.js';

const network = {
  switchroom: { length_mm: 6000, width_mm: 5000, height_mm: 3000 },
  buses: [{ id: 'A' }], cables: [], loads: [], capacitors: [], breakers: [],
  utilities: [], generators: [], transformers: [],
};

test('accepts both exported topology formats', () => {
  assert.equal(readTopology(network), network);
  assert.equal(readTopology({ network }), network);
});

test('rejects unbounded, malformed and disconnected input', () => {
  for (const bad of [
    null, {}, { ...network, buses: [] }, { ...network, buses: [null] },
    { ...network, buses: [{ id: 'A' }, { id: 'A' }] },
    { ...network, loads: [{ id: 'L', bus_id: 'missing' }] },
    { ...network, buses: Array(129).fill({ id: 'A' }) },
    { ...network, switchroom: { ...network.switchroom, length_mm: Infinity } },
  ]) assert.throws(() => readTopology(bad));
});

test('rejects empty and null bus references', () => {
  for (const bad of [
    { ...network, loads: [{ id: 'L', bus_id: '' }] },
    { ...network, loads: [{ id: 'L', bus_id: null }] },
    { ...network, cables: [{ id: 'C', from_bus: 'A', to_bus: '' }] },
    { ...network, breakers: [{ id: 'B', bus_id: 'A', downstream_bus_id: '' }] },
  ]) assert.throws(() => readTopology(bad), { message: /Unknown bus/ });
});

test('keeps engineering labels literal in HTML text and attributes', () => {
  assert.equal(escapeHtml('AC <west> & "B"'), 'AC &lt;west&gt; &amp; &quot;B&quot;');
});
