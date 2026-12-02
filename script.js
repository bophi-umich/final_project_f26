/* script.js — stub for eats.html and activities.html (linked with `defer`).
   Nothing here changes the page yet except stopping the form from reloading it.
   We'll build the real interactions later. */
'use strict';

/* TODO 1: hardcode your data as an array of objects (one per card), e.g.
   const eats = [
     { name: 'sample ramen spot', cuisine: 'japanese', area: 'kerrytown', rating: 4, note: '...' },
   ];
   const activities = [
     { name: 'morning run', type: 'running', minutes: 30, effort: 3, note: '...' },
   ]; */

/* TODO 2: renderCards(list) — build one <article class="card"> per object and
   put them in #card-grid (use textContent, not innerHTML, for user text). */

/* TODO 3: filterCards() — read the select/search values and keep matching items. */

/* TODO 4: sortCards() — array.sort() by rating / name / minutes, etc. */

/* TODO 5: update #results-status with e.g. "showing 3 of 4 eats"
   (it is aria-live="polite", so screen readers announce it). */

/* TODO 6 (stretch): localStorage favorites — remember hearted cards between visits;
   use a real <button aria-pressed="true|false"> for each heart. */

/* Harmless for now: keep the filter form from reloading the page on submit. */
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('filter-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
    });
  }
});
