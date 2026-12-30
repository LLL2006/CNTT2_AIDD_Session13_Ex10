import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {filterRoomsByCapacity, parseMinCapacity} from '../src/roomFilter.js';

describe('roomFilter helpers', () => {
  const sampleRooms = [
    {id: 1, name: 'Phòng A', capacity: 4},
    {id: 2, name: 'Phòng B', capacity: 8},
    {id: 3, name: 'Phòng C', capacity: 12},
  ];

  it('treats empty or whitespace input as no filter', () => {
    assert.deepEqual(parseMinCapacity(''), {valid: true, minCapacity: null, error: ''});
    assert.deepEqual(parseMinCapacity('   '), {valid: true, minCapacity: null, error: ''});
    assert.equal(filterRoomsByCapacity(sampleRooms, null).length, 3);
  });

  it('parses positive integers and filters rooms with capacity >= minCapacity', () => {
    const parsed = parseMinCapacity(' 8 ');
    assert.deepEqual(parsed, {valid: true, minCapacity: 8, error: ''});

    const filtered = filterRoomsByCapacity(sampleRooms, parsed.minCapacity);
    assert.deepEqual(
      filtered.map((room) => room.name),
      ['Phòng B', 'Phòng C'],
    );
  });

  it('rejects negative numbers, zero, text, decimals, and unsafe integers with an error', () => {
    for (const bad of ['-5', '0', 'abc', '2.5', '999999999999999999999']) {
      const result = parseMinCapacity(bad);
      assert.equal(result.valid, false, `Expected ${bad} to be invalid`);
      assert.equal(result.minCapacity, null);
      assert.ok(result.error.length > 0);
    }
  });

  it('returns empty array when no room meets the minimum capacity', () => {
    assert.deepEqual(filterRoomsByCapacity(sampleRooms, 20), []);
  });
});
