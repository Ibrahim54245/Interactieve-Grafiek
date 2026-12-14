import test from 'node:test';
import assert from 'node:assert/strict';
import { validateQuickscan } from '../validation.js';

const validItems = Array.from({ length: 11 }, (_, index) => ({
  topicId: index + 1,
  chance: (index % 3) + 1,
  consequence: ((index + 1) % 3) + 1
}));

test('accepts a complete quickscan and trims header values', () => {
  const result = validateQuickscan({
    horaReference: '  HORA-12  ',
    processName: '  Onderwijsproces  ',
    items: validItems
  });

  assert.equal(result.error, undefined);
  assert.deepEqual(result.value, {
    horaReference: 'HORA-12',
    processName: 'Onderwijsproces',
    items: validItems
  });
});

test('rejects missing, duplicate, or out-of-range topic answers', () => {
  assert.match(validateQuickscan({ processName: 'P', items: validItems.slice(1) }).error, /11 thema/);

  const duplicate = [...validItems];
  duplicate[10] = { ...duplicate[10], topicId: 1 };
  assert.match(
    validateQuickscan({ processName: 'P', items: duplicate }).error,
    /ontbreekt of komt meer dan één keer/
  );

  const invalidChance = [...validItems];
  invalidChance[0] = { ...invalidChance[0], chance: 4 };
  assert.match(
    validateQuickscan({ processName: 'P', items: invalidChance }).error,
    /Kans moet een getal/
  );
});
