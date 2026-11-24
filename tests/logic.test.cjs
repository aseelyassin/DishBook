const assert = require('node:assert/strict');
const { test } = require('node:test');
const { recipeFormSchema } = require('../src/schemas/recipeSchema.js');
const { mockRecipes } = require('../src/data/mockRecipes.js');
const { filterRecipes } = require('../src/utils/filterRecipes.js');
const { loadRecipes, saveRecipes, STORAGE_KEY } = require('../src/utils/recipeStore.js');

function memoryStorage(initial = null) {
  let raw = initial;
  return { getItem: async () => raw, setItem: async (key, value) => { assert.equal(key, STORAGE_KEY); raw = value; }, read: () => raw };
}
const form = { name: 'Toast', category: 'Breakfast', minutes: '5', difficulty: 'Easy', ingredients: ' bread \n\n butter ', instructions: ' Toast bread. \n\n Spread butter. ', notes: '' };

test('recipe validation trims blank lines and rejects bad time or missing fields', () => {
  const parsed = recipeFormSchema.parse(form);
  assert.deepEqual(parsed.ingredients, ['bread', 'butter']);
  assert.deepEqual(parsed.instructions, ['Toast bread.', 'Spread butter.']);
  assert.equal(parsed.minutes, 5);
  for (const minutes of ['', '0', '-1', '1.5', 'abc', 'Infinity']) assert.equal(recipeFormSchema.safeParse({ ...form, minutes }).success, false);
  for (const patch of [{ name: '   ' }, { ingredients: '\n ' }, { instructions: '' }, { category: 'Other' }, { difficulty: '' }]) assert.equal(recipeFormSchema.safeParse({ ...form, ...patch }).success, false);
});
test('search matches ingredients, ignores case, and combines with category', () => {
  assert.equal(filterRecipes(mockRecipes, ' CHICKEN ', 'Lunch')[0].id, 'shawarma');
  assert.equal(filterRecipes(mockRecipes, 'tahini', 'All')[0].id, 'hummus');
  assert.equal(filterRecipes(mockRecipes, 'tahini', 'Dinner').length, 0);
  assert.equal(filterRecipes([], '', 'All').length, 0);
});
test('first launch seeds data and a saved empty collection stays empty', async () => {
  const storage = memoryStorage();
  assert.equal((await loadRecipes(storage, mockRecipes)).length, 6);
  await saveRecipes(storage, []);
  assert.equal(storage.read(), '[]');
  assert.deepEqual(await loadRecipes(storage, mockRecipes), []);
});

test('the saved list preserves recipe IDs and edits after reopening', async () => {
  const storage = memoryStorage('[]');
  const recipe = { ...mockRecipes[0], name: 'My Shawarma' };
  await saveRecipes(storage, [recipe]);
  assert.deepEqual(await loadRecipes(storage, mockRecipes), [recipe]);
  await saveRecipes(storage, []);
  assert.deepEqual(await loadRecipes(storage, mockRecipes), []);
});

test('corrupt data and read failures never overwrite saved values', async () => {
  for (const raw of ['not json', '{}', '[{"id":"bad"}]']) {
    const storage = memoryStorage(raw);
    await assert.rejects(loadRecipes(storage, mockRecipes));
    assert.equal(storage.read(), raw);
  }

  let writes = 0;
  const storage = {
    getItem: async () => { throw new Error('read failed'); },
    setItem: async () => { writes++; },
  };
  await assert.rejects(loadRecipes(storage, mockRecipes));
  assert.equal(writes, 0);
});

test('a failed save keeps the previous list and a later save can succeed', async () => {
  let raw = '[]';
  let fail = true;
  const storage = {
    getItem: async () => raw,
    setItem: async (_, value) => {
      if (fail) throw new Error('disk full');
      raw = value;
    },
  };
  await assert.rejects(saveRecipes(storage, [mockRecipes[0]]));
  assert.equal(raw, '[]');
  fail = false;
  await saveRecipes(storage, [mockRecipes[1]]);
  assert.deepEqual(await loadRecipes(storage, mockRecipes), [mockRecipes[1]]);
});
