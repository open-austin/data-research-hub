const test = require('node:test');
const assert = require('node:assert');
const { labelsFor } = require('./intake-labels.cjs');

const issue = (o = {}) => `### Question\n\n${o.question || 'How many?'}\n\n### Topics\n\n${o.topics || 'Housing'}\n\n### Deliverable\n\n${o.deliverable || 'Map'}\n\n### Timeline\n\nNone\n\n### Who this affects\n\nPeople\n\n### References or resources\n\nNone given\n\n### Requested by\n\n${o.by || 'Resident'}\n\n`;

test('topics, deliverable and resident become labels', () => {
  assert.deepEqual(labelsFor(issue({ topics: 'Art & Culture, Housing' })), ['Art & Culture', 'Housing', 'Deliverable: Map', 'Resident Question']);
});
test('organizations get no resident label', () => {
  assert.deepEqual(labelsFor(issue({ by: 'Example Org' })), ['Housing', 'Deliverable: Map']);
});
test('"Not sure" answers add nothing', () => {
  assert.deepEqual(labelsFor(issue({ topics: 'Not sure', deliverable: 'Not sure yet', by: 'Other' })), []);
});
test('Windows line endings work', () => {
  assert.deepEqual(labelsFor(issue().replace(/\n/g, '\r\n')), ['Housing', 'Deliverable: Map', 'Resident Question']);
});
test('issues not from the form are ignored', () => {
  assert.deepEqual(labelsFor('Just a question'), []);
  assert.deepEqual(labelsFor(null), []);
});
