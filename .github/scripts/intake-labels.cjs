// Turns the answers in a form-created issue into labels. Headings come from the "GitHub issue body" calculation in the Fillout form, so renaming one there means renaming it here.
const TOPICS = ['Art & Culture', 'Digital Equity', 'Education', 'Health', 'Housing', 'Justice', 'Transportation', 'General'];
const DELIVERABLES = ['Dataset', 'Map', 'Dashboard', 'Data analysis', 'Data visualization', 'Advising', 'Other'];

// Free-text answers can contain anything, including headings, so each section is read from its fixed position: Topics and Deliverable are the first match after Question, and Requested by is the last.
function labelsFor(body) {
  const text = (body || '').replace(/\r\n/g, '\n');
  const head = text.match(/\n### Topics\n+([^\n]*)\n+### Deliverable\n+([^\n]*)\n+### Timeline\n/);
  if (!text.startsWith('### Question\n') || !head) return [];
  const topics = head[1].split(',').map((topic) => topic.trim());
  const labels = TOPICS.filter((topic) => topics.includes(topic));
  const deliverable = head[2].trim();
  if (DELIVERABLES.includes(deliverable)) labels.push(`Deliverable: ${deliverable}`);
  const requestedBy = text.slice(text.lastIndexOf('\n### Requested by\n') + 1).split('\n').slice(1).join('\n').trim();
  if (requestedBy === 'Resident') labels.push('Resident Question');
  return labels;
}

module.exports = { labelsFor };
