import test from 'node:test';
import assert from 'node:assert/strict';
import { sourceHarness } from './source-harness.mjs';

const { collectAttention: collectInVm } = sourceHarness().load('./attention-card');
// The card runs in its own VM realm; copy results out so deepEqual compares plain values.
const collectAttention = (...args) => JSON.parse(JSON.stringify(collectInVm(...args)));
const st = (entity_id, state, friendly_name) => ({ entity_id, state, attributes: friendly_name ? { friendly_name } : {} });
const hass = {
  states: {
    'binary_sensor.front_door': st('binary_sensor.front_door', 'on', 'Front door'),
    'binary_sensor.car_low': st('binary_sensor.car_low', 'on', 'Car low'),
    'binary_sensor.filter_due': st('binary_sensor.filter_due', 'on', 'Filter due'),
    'binary_sensor.fridge_open': st('binary_sensor.fridge_open', 'off', 'Fridge open'),
    'input_boolean.washer_full': st('input_boolean.washer_full', 'on', 'Washer'),
    'binary_sensor.plugged': st('binary_sensor.plugged', 'off', 'Plugged in'),
  },
  entities: {
    'binary_sensor.filter_due': { labels: ['attention_soon'] },
    'binary_sensor.front_door': { labels: ['attention_urgent'] },
    'binary_sensor.car_low': { labels: ['attention_urgent', 'attention_soon'] },
    'binary_sensor.fridge_open': { labels: ['attention_urgent'] },
    'input_boolean.washer_full': { labels: [] },
  },
};
const ids = items => items.map(i => i.entity);

test('label entities that are on are collected, urgent first, off ones skipped', () => {
  const items = collectAttention({ labels: { urgent: 'attention_urgent', soon: 'attention_soon' } }, hass);
  assert.deepEqual(ids(items), ['binary_sensor.front_door', 'binary_sensor.car_low', 'binary_sensor.filter_due']);
  assert.deepEqual(items.map(i => i.level), ['urgent', 'urgent', 'soon']);
  assert.equal(items[0].name, 'Front door');
});

test('explicit entries override display but keep the label level; non-labelled entries default to soon', () => {
  const items = collectAttention({
    labels: { urgent: 'attention_urgent' },
    entities: [
      { entity: 'binary_sensor.front_door', name: 'Door is open', level: 'soon', tap_action: { action: 'none' } },
      'input_boolean.washer_full',
    ],
  }, hass);
  assert.deepEqual(ids(items), ['binary_sensor.front_door', 'binary_sensor.car_low', 'input_boolean.washer_full']);
  assert.equal(items[0].name, 'Door is open');
  assert.equal(items[0].level, 'urgent');
  assert.deepEqual(items[0].tap_action, { action: 'none' });
  assert.equal(items[2].level, 'soon');
});

test('active_state lets an off state count, and label names resolve through the lookup', () => {
  const items = collectAttention({
    labels: { soon: 'Attention · soon' },
    entities: [{ entity: 'binary_sensor.plugged', active_state: 'off', level: 'urgent', name: 'Plug in the car' }],
  }, hass, l => ({ 'Attention · soon': 'attention_soon' })[l] ?? l);
  assert.deepEqual(ids(items), ['binary_sensor.plugged', 'binary_sensor.filter_due', 'binary_sensor.car_low']);
});

test('missing entities and empty config produce nothing', () => {
  assert.deepEqual(collectAttention({ entities: ['binary_sensor.nope'] }, hass), []);
  assert.deepEqual(collectAttention({}, hass), []);
});
