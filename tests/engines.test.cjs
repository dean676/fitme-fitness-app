const test = require('node:test');
const assert = require('node:assert/strict');
global.window = global;
require('../engines.js');
const E = global.FitmeEngine;
const profile = {
  age: 26, sex: 'male', height_cm: 168, weight_kg: 80,
  activity_level: 'moderate', experience_level: 'beginner',
  training_days_per_week: 4, equipment: ['dumbbells'],
  primary_goal: 'body_recomposition', dietary_pattern: 'balanced',
  food_budget: 'budget', food_preferences: ['eggs', 'rice'],
  allergies: [], limitations: 'None'
};

test('creates a distinct workout schedule for 2–6 training days', () => {
  for (const days of [2, 3, 4, 5, 6]) {
    const plan = E.generateWorkoutPlan({ ...profile, training_days_per_week: days }, 1);
    assert.equal(plan.sessions.length, days);
    assert.ok(plan.sessions.every(s => s.exercises.length > 0));
  }
});

test('supports all eight fitness goals', () => {
  for (const goal of Object.keys(E.GOALS)) {
    const plan = E.generateWorkoutPlan({ ...profile, primary_goal: goal }, 1);
    assert.equal(plan.goal, goal);
    assert.ok(plan.sessions.length > 0);
  }
});

test('changes calorie estimates by goal and withholds targets for minors', () => {
  const cut = E.calculateNutrition({ ...profile, primary_goal: 'fat_loss' });
  const gain = E.calculateNutrition({ ...profile, primary_goal: 'build_muscle' });
  const minor = E.calculateNutrition({ ...profile, age: 16 });
  assert.ok(cut.calories < gain.calories);
  assert.equal(minor.calories, null);
  assert.equal(minor.protein, null);
});

test('filters plant-based meals and declared allergens', () => {
  const plan = E.generateMealPlan({ ...profile, dietary_pattern: 'vegan', allergies: ['peanut', 'soy'] }, E.calculateNutrition(profile));
  const foods = plan.meals.flatMap(m => m.items);
  assert.ok(foods.every(x => !(x.allergens || []).some(a => ['peanuts', 'soy'].includes(a))));
  assert.ok(foods.some(x => /monggo|tokwa/i.test(x.name)));
});

test('applies basic shoulder limitation exclusions', () => {
  const plan = E.generateWorkoutPlan({ ...profile, limitations: 'Shoulder injury; avoid overhead movements' }, 1);
  assert.ok(plan.sessions.every(s => s.exercises.every(x => !/shoulder press|lateral raise|overhead/i.test(x.n))));
});

test('waits for three check-ins before trend-based guidance', () => {
  const one = E.adaptFromProgress({}, [{ recorded_on: '2026-12-01', weight_kg: 80 }], 'fat_loss');
  const three = E.adaptFromProgress({}, [
    { recorded_on: '2026-11-15', weight_kg: 80 },
    { recorded_on: '2026-11-22', weight_kg: 79.8 },
    { recorded_on: '2026-11-29', weight_kg: 79.5 }
  ], 'fat_loss');
  assert.match(one.adjustment, /three weekly check-ins/i);
  assert.equal(three.weightChangePercent, -0.63);
});
