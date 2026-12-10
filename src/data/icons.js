// Maps a module or capability slug to an icon name in components/Icon.astro.
const byslug = {
  inventory: 'inventory',
  procurement: 'procurement',
  assets: 'assets',
  'asset-management': 'assets',
  'configuration-management': 'configuration-management',
  tickets: 'tickets',
  'service-desk': 'tickets',
  'enterprise-resource-planning': 'enterprise-resource-planning',
  'procurement-and-enterprise-planning': 'procurement',
  'programming-interface': 'api',
};
export const iconFor = (slug) => byslug[slug] ?? 'layers';

// Which product mock suits each module page.
const visualBy = {
  inventory: 'stock',
  procurement: 'approval',
  assets: 'record',
  'configuration-management': 'graph',
  tickets: 'tickets',
  'enterprise-resource-planning': 'budget',
};
export const visualFor = (slug) => visualBy[slug] ?? 'stock';

// Splits "Implemented: counted stock, ..." into a short label and the rest.
export function splitStatus(text) {
  const m = /^([^:]{3,28}):\s*(.*)$/.exec(text);
  if (m) return { label: m[1], rest: m[2].charAt(0).toUpperCase() + m[2].slice(1) };
  return { label: 'In progress', rest: text };
}
