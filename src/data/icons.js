// Which product mock screen and which colour field suit each module or capability page.
const visualBy = {
  inventory: 'stock',
  procurement: 'approval',
  assets: 'record',
  'configuration-management': 'graph',
  tickets: 'tickets',
  'enterprise-resource-planning': 'budget',
};
export const visualFor = (slug) => visualBy[slug] ?? 'stock';

const toneBy = {
  inventory: 'amber',
  procurement: 'coral-soft',
  assets: 'amber-soft',
  'configuration-management': 'coral',
  tickets: 'amber',
  'enterprise-resource-planning': 'coral-soft',
};
export const toneFor = (slug) => toneBy[slug] ?? 'amber';

// Splits "Implemented: counted stock, ..." into a short label and the rest.
export function splitStatus(text) {
  const m = /^([^:]{3,28}):\s*(.*)$/.exec(text);
  if (m) return { label: m[1], rest: m[2].charAt(0).toUpperCase() + m[2].slice(1) };
  return { label: 'In progress', rest: text };
}
