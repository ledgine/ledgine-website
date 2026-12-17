export const modules = [
  {
    slug: 'inventory',
    name: 'Inventory',
    glyph: 'I',
    line: 'Counted stock, locations and stores on one record.',
    summary:
      'Know what you hold, where it sits and when it needs reordering. Consumables, spares and kit are counted against locations, and every movement is an entry in the ledger.',
    does: [
      'Counted consumables and serialised items side by side, with par levels and reorder points',
      'Departmental stores and loans, so a shelf, a cage or a van each have their own authorised view',
      'Receiving, moving, counting and writing off as ledger events, never silent edits',
      'Barcode and label support for the people doing the counting',
    ],
    connects: 'A received purchase order creates stock; a service request draws it down; an asset record can be built from either.',
    status: 'Implemented: counted stock, stores, locations and loans.',
  },
  {
    slug: 'procurement',
    name: 'Procurement',
    glyph: 'P',
    line: 'Requisition to receipt, with the budget in view.',
    summary:
      'Supplier catalogs, requisitions, approvals and purchase orders that land directly on the records they create. What was bought, why, against which budget, and what arrived.',
    does: [
      'Supplier catalogs and quotes, with price history kept as ledger entries',
      'Requisitions and approvals with explicit authority and a recorded decision',
      'Purchase orders, partial receipts and three-way matching against invoices',
      'Budgets and commitments visible at the point of request',
    ],
    connects: 'Receipts create inventory and assets with their purchase, warranty and cost already attached.',
    status: 'Built: suppliers, requisitions, orders, receipts, invoices and a three-way match report, with requests for quotation, supplier scorecards, returns and landed cost through the programming interface. Budget control and warehouse valuation are on the roadmap.',
  },
  {
    slug: 'assets',
    name: 'Asset management',
    glyph: 'A',
    line: 'Every device, licence and contract from purchase to retirement.',
    summary:
      'Computers, phones, printers, accessories, components and licence seats, with assignment, checkout and checkin, audits, maintenance and end-of-life, kept against the people and places they belong to.',
    does: [
      'Lifecycle states from ordered to retired, with who moved it and why',
      'Checkout and checkin, loans, audits and maintenance schedules',
      'Warranties, leases, support terms and renewal reminders',
      'Licence seats and software entitlements assigned to people and devices',
      'Import and reconcile from an existing asset system without losing history',
    ],
    connects: 'An asset is a configuration item as well: the same record carries its dependencies, owner and cost.',
    status: 'Implemented: devices, assignment, lifecycle, licences and seats, audits with due queues, and relationships. Depreciation and kits are on the roadmap.',
  },
  {
    slug: 'configuration-management',
    name: 'Configuration management database',
    glyph: 'C',
    line: 'Infrastructure and its dependencies, traceable end to end.',
    summary:
      'Racks, servers, hypervisors, switches, access points and the cables between them, linked to the applications and services that depend on them. Place a device on a floor plan or in a rack elevation and follow a path through the network.',
    does: [
      'Buildings, rooms, closets, racks and placements, with floor plans and rack elevations',
      'Named ports and cable connections, so a path is traceable from wall jack to switch',
      'Hosts, guests and services, with ownership, backup and monitoring context',
      'Dependency views that show what is affected before a change goes ahead',
      'Sensitive topology protected across maps, search, exports and the programming interface',
    ],
    connects: 'Change control reads the dependency graph; tickets point at the configuration items they concern.',
    status: 'Implemented: locations, racks, cables, relationships and event history, plus virtual routing and forwarding domains, address prefixes and network addresses. Virtual local area networks, power and circuits are on the roadmap.',
  },
  {
    slug: 'tickets',
    name: 'Tickets and service',
    glyph: 'T',
    line: 'Requests and changes attached to the things they concern.',
    summary:
      'Requests, incidents and changes that reference real assets, locations and people rather than free text. Approvals and outcomes are recorded where the affected records can see them.',
    does: [
      'Requests, incidents and change records linked to the assets and services involved',
      'Approval flows with explicit authority and a recorded decision',
      'Service catalog and fulfilment steps that draw on inventory and procurement',
      'Two-way integration with an existing service desk during migration',
    ],
    connects: 'Fulfilling a request can check out an asset, draw stock, or raise a purchase, in one traceable chain.',
    status: 'Foundation built: change records, and service requests with priorities and response targets, and problem records with incident lineage, through the programming interface. Catalogue and escalation are on the roadmap.',
  },
  {
    slug: 'enterprise-resource-planning',
    name: 'Enterprise resource planning',
    glyph: 'E',
    line: 'The commercial record behind what you hold and run.',
    summary:
      'Parties, contracts, budgets and commercial records that share identity with the operational records they relate to. Ledgine grows toward enterprise resource planning from the operations side, so cost and commitment are never a separate copy.',
    does: [
      'Parties, suppliers and agreements as first-class records',
      'Budgets, commitments and cost allocation by department',
      'Contracts and renewals tied to the assets and services they cover',
      'Export and integration with the finance system you already trust',
    ],
    connects: 'The same purchase that created the stock and the asset carries the commercial record.',
    status: 'Contracts, renewals and budget reporting by cost centre are built. Wider enterprise resource planning is planned.',
  },
];
