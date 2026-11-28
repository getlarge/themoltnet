import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { monitorRequestBody } from '../lib/monitor-body.mjs';

const base = {
  name: 'Example monitor',
  notifierIds: [],
  previousNames: ['Old name'],
};

describe('monitorRequestBody', () => {
  it('gives the notifier IDs to a monitor marked notify: true', () => {
    // Arrange
    const def = { ...base, notify: true };

    // Act
    const body = monitorRequestBody(def, ['n1', 'n2']);

    // Assert
    assert.deepEqual(body.notifierIds, ['n1', 'n2']);
  });

  it('sends an empty notifier list to unmarked and notify: false monitors', () => {
    // Arrange
    const unmarked = { ...base };
    const optedOut = { ...base, notify: false };

    // Act
    const bodies = [unmarked, optedOut].map((def) =>
      monitorRequestBody(def, ['n1']),
    );

    // Assert
    for (const body of bodies) assert.deepEqual(body.notifierIds, []);
  });

  it('leaves live notifiers untouched when no notifier IDs are supplied', () => {
    // Arrange
    const def = { ...base, notify: true };

    // Act
    const body = monitorRequestBody(def, []);

    // Assert
    assert.equal('notifierIds' in body, false);
  });

  it('strips local metadata before the body reaches Axiom', () => {
    // Arrange
    const def = {
      ...base,
      notify: true,
      enabled: true,
      disabledReason: 'unused',
    };

    // Act
    const body = monitorRequestBody(def, ['n1']);

    // Assert
    for (const field of [
      'notify',
      'previousNames',
      'enabled',
      'disabledReason',
    ])
      assert.equal(field in body, false, field);
    assert.equal(body.name, 'Example monitor');
  });
});
