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
  for (const [bad, pattern] of [
    [null, /Invalid topology collections/],
    [{}, /Invalid topology collections/],
    [{ ...network, buses: Array.from({ length: 129 }, (_, i) => ({ id: `B${i}` })) }, /Invalid topology collections/],
    [{ ...network, buses: [null] }, /Invalid component ID/],
    [{ ...network, buses: [{ id: 'A' }, { id: 'A' }] }, /Invalid component ID/],
    [{ ...network, loads: [{ id: 'L', bus_id: 'missing' }] }, /Unknown bus/],
    [{ ...network, buses: [] }, /Invalid switchroom/],
    [{ ...network, switchroom: { ...network.switchroom, length_mm: Infinity } }, /Invalid switchroom/],
    [{ ...network, switchroom: { ...network.switchroom, length_mm: '6000' } }, /Invalid switchroom/],
    [{ ...network, switchroom: { ...network.switchroom, length_mm: 0 } }, /Invalid switchroom/],
    [{ ...network, switchroom: { ...network.switchroom, length_mm: 1000001 } }, /Invalid switchroom/],
  ]) assert.throws(() => readTopology(bad), { message: pattern });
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
  assert.equal(
    escapeHtml('AC <west> & "B" \'C\''),
    'AC &lt;west&gt; &amp; &quot;B&quot; &#39;C&#39;'
  );
});
