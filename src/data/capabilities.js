// Capability pages. Status is what the programming interface on main serves today, measured against the
// public capability matrices: 'available' = served and tested, 'partial' = a foundation
// exists but the workflow is incomplete, 'roadmap' = not built yet. Never list a planned
// feature as available.
export const asOf = '16 December 2026';

export const statusLabel = { available: 'Available', partial: 'Partial', roadmap: 'Roadmap' };

export const capabilities = [
  {
    slug: 'asset-management',
    name: 'Asset management',
    short: 'Asset management',
    glyph: 'A',
    moduleSlug: 'assets',
    line: 'Devices, licences and stock from purchase to retirement, with custody history on every item.',
    summary:
      'Track devices, licence seats, accessories and consumables through checkout, audit, maintenance and retirement. Every movement is an entry in the ledger, so the question “who had this, and when” always has an answer.',
    compare: 'Snipe-IT',
    groups: [
      {
        heading: 'Custody and lifecycle',
        rows: [
          ['Checkout and checkin', 'available', 'Check out to a person, a location or another item, with due date and condition in and out. Past loans can be imported, and each item keeps an immutable loan history. Bulk checkout, checkin, move and retire are supported.'],
          ['Status labels and stages', 'available', 'Stages, groups and colours, with a navigation flag.'],
          ['Requestable assets', 'available', 'A requestable flag on models and items, with a request queue.'],
          ['Maintenance records', 'available', 'Type, supplier, warranty flag, dates, cost, notes and files per item.'],
          ['Companies, suppliers, manufacturers, departments, locations', 'available', 'Parties, suppliers, departments, manufacturers and a location tree.'],
        ],
      },
      {
        heading: 'Audits',
        rows: [
          ['Audit records', 'available', 'Immutable audit records with observed location, condition and a note. Audit history can be imported.'],
          ['Audit intervals and due queue', 'available', 'A class can set the months between audits. The programming interface lists items that are due or overdue and returns summary counts for a dashboard.'],
          ['Audit reminders', 'roadmap', 'A reminder route for items coming due.'],
        ],
      },
      {
        heading: 'Licences, stock and components',
        rows: [
          ['Licences and seats', 'available', 'Licences under contracts, seats assigned to a person or an asset and reassignable, expiry and termination dates, minimum free seats, a sealed product key and seat history.'],
          ['Counted stock', 'available', 'Receive, consume, transfer and adjust, with reorder levels, fits-model links and store requests.'],
          ['Accessories and components', 'partial', 'Counted stock covers them as quantities. Checking an accessory out to a person, installing a component in an asset, or returning part of a quantity is on the roadmap.'],
          ['Predefined kits', 'roadmap', 'A named bundle of models, licences and stock checked out in one action.'],
        ],
      },
      {
        heading: 'Money, fields and records',
        rows: [
          ['Purchase cost, date, warranty, end of life', 'available', 'Recorded on items and models, and filterable by warranty, lease and end of life.'],
          ['Depreciation', 'roadmap', 'Schedules, book value on reads and a depreciation report.'],
          ['Custom fields', 'partial', 'Typed per-class fields (text, number, date, true or false, choice, web address, network address, hardware address) with sensitivity. Reusable named fieldsets, multi-select and validated or unique fields are on the roadmap.'],
          ['Agreements and acceptance', 'partial', 'An agreement ledger with a generated signed document, signature and decline. Class-level agreement text and an unaccepted-assets queue are on the roadmap.'],
          ['Labels and barcodes', 'available', 'Label stock and fields with square barcode and Code 128 settings, rendered by the web app.'],
        ],
      },
      {
        heading: 'Import, reporting and notifications',
        rows: [
          ['Import from an existing asset system', 'available', 'A migration importer for Snipe-IT exports with a dry-run plan. Generic spreadsheet-file import with column mapping and update-existing is on the roadmap.'],
          ['Reporting', 'partial', 'Dashboard summary, counts, item filters and a list of items due for audit. Depreciation, expiring-licence and unaccepted reports, and export of an item list to a spreadsheet file, are on the roadmap.'],
          ['Webhooks and notifications', 'available', 'Durable event subscriptions with signed webhooks, plus Teams and email routes.'],
        ],
      },
    ],
    fit: 'An asset here is also a configuration item and a purchased thing: the same record carries its custody history, its dependencies, its contract and its cost.',
  },
  {
    slug: 'configuration-management',
    name: 'Configuration management, data centre and address management',
    short: 'Configuration management',
    glyph: 'C',
    moduleSlug: 'configuration-management',
    line: 'Locations, racks, cables and dependencies, with network address space on the same records.',
    summary:
      'Model where things are, what they connect to and what depends on them. The physical and relationship model is real and useful today; network address management covers routing domains, prefixes and addresses, and several NetBox-level areas are still on the roadmap.',
    compare: 'NetBox',
    groups: [
      {
        heading: 'Places and hardware',
        rows: [
          ['Sites and locations', 'partial', 'One location tree (site, building, floor, room, area, storage) with address, manager and domain scoping. Regions, site groups, time zone and autonomous system numbers are not modelled.'],
          ['Racks and placement', 'partial', 'Racks with capacity and placements (rack unit, face, depth, outside the rack units), with occupancy enforced. Rack roles, reservations and groups are not modelled.'],
          ['Devices', 'partial', 'Items with class, model, manufacturer, status and tracking. Virtual chassis is not modelled.'],
          ['Device types, modules and bays', 'roadmap', 'Component templates, module types, module bays and device bays.'],
          ['Power', 'roadmap', 'Panels, feeds, power ports and outlets, and capacity.'],
        ],
      },
      {
        heading: 'Connectivity',
        rows: [
          ['Interfaces', 'partial', 'Owned interfaces with kind, hardware address, speed and maximum transmission unit. Virtual local area network mode and tagging, and parent, link aggregation and bridge relationships, are not modelled.'],
          ['Cables and paths', 'partial', 'Two-ended cables, terminations, passive mappings and a bounded trace. Multi-termination and front and rear ports are not modelled.'],
          ['Circuits and providers', 'roadmap', 'Providers, circuit types, circuits and terminations.'],
        ],
      },
      {
        heading: 'Network address management',
        rows: [
          ['Virtual routing and forwarding', 'available', 'Routing domains with a unique name and an optional route distinguisher. Recording one configures nothing.'],
          ['Address prefixes', 'available', 'Address blocks per routing domain or global space with status and pool flag. Parent, child count and child coverage are derived from containment on read, so they cannot disagree with the prefixes.'],
          ['Network addresses', 'available', 'Host addresses per routing domain or global space, with status, role, a recorded name and assignment to a device interface. A device has at most one primary address per address family.'],
          ['Address ranges and free space', 'roadmap', 'Ranges, and finding the next free prefix or address.'],
          ['Virtual local area networks and groups', 'roadmap', 'Site scoping and prefix association.'],
        ],
      },
      {
        heading: 'Dependencies, history and extension',
        rows: [
          ['Typed relations and dependency graphs', 'available', 'Typed relations, reviewed relationship proposals, a topology summary and a bounded dependency graph.'],
          ['Change history', 'available', 'Immutable events, exact replay, as-of reads of an item and its placement, and change records with approvals and rollback.'],
          ['Custom fields', 'available', 'Typed custom fields and record definitions.'],
          ['Automation', 'partial', 'Durable event subscriptions and bulk import. Saved filters and export templates are not built.'],
          ['Virtualization', 'roadmap', 'Items and logical relations can describe virtual machines today; there is no cluster or virtual machine model yet.'],
          ['Tags and config contexts', 'roadmap', 'First-class tags, and hierarchical rendered context data.'],
        ],
      },
    ],
    fit: 'Prefixes record declared address space. They do not prove that a network is configured, that an address is in use, or that name lookup and address assignment agree; those stay with their own systems until a reconciled cutover is decided.',
  },
  {
    slug: 'procurement-and-enterprise-planning',
    name: 'Procurement and enterprise resource planning',
    short: 'Procurement',
    glyph: 'P',
    moduleSlug: 'procurement',
    line: 'Requisition to receipt to invoice, with contracts and renewals on the same records.',
    summary:
      'The purchasing chain is built end to end: requisition, order, vendor loop, receipt and invoice, with a three-way match report. Budgets, cost centres and approval rules are partial, and Ledgine is not a general ledger accounting system.',
    compare: 'ERPNext',
    groups: [
      {
        heading: 'Purchasing',
        rows: [
          ['Suppliers and supplier accounts', 'available', 'A supplier master with accounts.'],
          ['Requisition to purchase order', 'available', 'Requisitions are promoted to purchase orders.'],
          ['Vendor order loop', 'available', 'An order is sent, and the supplier response is recorded.'],
          ['Receipts', 'available', 'Receipts against an order, partial shipments and unreceive.'],
          ['Invoice capture', 'available', 'Invoices against an order and its receipts.'],
          ['Three-way match', 'available', 'A read-only report comparing what an invoice bills with what the order lines ordered and what was received, with a bounded fixed and percentage tolerance and a reason for each exception.'],
          ['Budgets', 'partial', 'A fiscal-year allocation ledger, an order budget check, and a report of budget, commitments, invoices and what remains by cost centre. Control on overrun is on the roadmap.'],
          ['Cost centres', 'partial', 'Free text on requisitions and orders, and dimension sets that are not yet enforced.'],
          ['Approvals', 'partial', 'Payment-request, store and change approvals on shared task mechanics. Amount-based rules on requisitions are on the roadmap.'],
          ['Request for quotation', 'partial', 'Requests with lines, invited suppliers, recorded quotes, a comparison that marks the lowest quote on every line, and an award. Served by the programming interface; the web app has no screen for it yet.'],
          ['Supplier scorecard', 'available', 'On-time delivery, quantity accuracy, price variance and invoice match rate by supplier, read from the orders, receipts and invoices already recorded.'],
          ['Supplier returns and landed cost', 'partial', 'Returns against received order lines with the credit expected, and freight, duty and other costs spread across those lines. Served by the programming interface; the web app has no screen for either yet.'],
        ],
      },
      {
        heading: 'Stock',
        rows: [
          ['Stock items and levels per location', 'available', 'Counted stock with per-location levels.'],
          ['Movements', 'available', 'Receive, consume, transfer and adjust, with row locking.'],
          ['Reorder', 'available', 'Reorder level and reorder quantity, a low-stock filter, and a report that counts quantities already on open order lines and suggests an order.'],
          ['Warehouses, reservations, lots and valuation', 'partial', 'A hierarchical location tree and item audits for tracked items. Reservations, batch and serial handling, first-in-first-out or average valuation and count sessions are on the roadmap.'],
        ],
      },
      {
        heading: 'Contracts',
        rows: [
          ['Contract register', 'available', 'Contracts with dated terms, files and asset links.'],
          ['Renewals and notices', 'available', 'A renewal keeps the preceding term. Notice days are recorded, and renewal reminders can be previewed and sent.'],
          ['Renewal pipeline and spend', 'available', 'Active terms coming up for renewal with their notice dates, and invoiced spend against contract value.'],
        ],
      },
    ],
    fit: 'Procurement here is not a separate system: a received order line creates stock or an asset with its purchase, warranty and cost already attached. General ledger, payroll, manufacturing and human resources are not part of the current roadmap; teams that need them keep a finance system, and Ledgine is designed to exchange records with it.',
  },
  {
    slug: 'service-desk',
    name: 'Service desk',
    short: 'Service desk',
    glyph: 'T',
    moduleSlug: 'tickets',
    line: 'Change records are built; service requests have a foundation.',
    summary:
      'Change control, the heart of information technology service management (ITSM), is implemented with plans, approvals, steps and rollback. A native service-request foundation is in place: priorities with response and resolution targets, requests that name the items they affect, and problem records that link incidents to the changes that fix them. A catalogue and escalation are still ahead.',
    compare: 'a typical service desk',
    groups: [
      {
        heading: 'Change control',
        rows: [
          ['Change records', 'available', 'Plan, approval, rejection, apply, step reporting and verification, retry, cancel and rollback, each recorded as events.'],
          ['Decision evidence', 'available', 'A read-only projection of the evidence behind an approval decision for changes and payment requests.'],
        ],
      },
      {
        heading: 'Service requests',
        rows: [
          ['Requests with a state machine', 'partial', 'A numbered request with requester, assignee and the states new, in progress, on hold, resolved, closed and cancelled, available through the programming interface.'],
          ['Priorities with response and resolution targets', 'partial', 'Four priorities per domain. Due times are copied onto a request when it is made, so editing a policy never moves a request already running.'],
          ['Links to assets and configuration items', 'partial', 'A request can name up to fifty affected items. It never changes them.'],
          ['Tickets from an outside system', 'available', 'Documents rendered from an outside ticket system can be read alongside the records they concern.'],
          ['Breach state and escalation', 'partial', 'Each request reports whether its response and resolution targets were met or missed, and overdue requests can be listed. Escalation is on the roadmap.'],
          ['Service catalogue', 'roadmap', 'A catalogue of requestable services with fulfilment steps. The existing store catalogue is for goods.'],
          ['Incident, problem and change lineage', 'partial', 'Problem records with a root cause and workaround, the incidents that raised them and the changes that fix them, readable from the problem or from an asset. Served by the programming interface; the web app has no screen for it yet.'],
        ],
      },
    ],
    fit: 'The design goal is that fulfilling a request can check out an asset, draw stock or raise a purchase in one traceable chain. Today that chain exists in pieces; the request side is new.',
  },
  {
    slug: 'programming-interface',
    name: 'Programming interface, command line and assistant connector',
    short: 'Programming interface',
    glyph: '{ }',
    moduleSlug: null,
    line: 'One contract. The web app, the command-line tool, the assistant connector and your scripts all use it.',
    summary:
      'Ledgine is built around its programming interface. Every client uses the same OpenAPI contract and the same permissions, and no client has private server logic. The command-line tool and the assistant connector are deliberately small today.',
    compare: null,
    groups: [
      {
        heading: 'Programming interface',
        rows: [
          ['Web programming interface with an OpenAPI contract', 'available', 'Versioned under /api/v1, with hundreds of documented operations. The contract is still a draft of v1 and can change.'],
          ['Authentication', 'available', 'Any OpenID Connect provider, or scoped access keys limited to domains and roles.'],
          ['Permissions you can inspect', 'partial', 'Access is enforced in the programming interface, and a caller can ask who it was admitted as. Reading who else has access to a record, with the reason, is built for some records and designed for the rest.'],
          ['Safe concurrent writes', 'available', 'Writes carry the version observed, so two people cannot silently overwrite each other.'],
          ['Event history and as-of reads', 'available', 'Per-item events, tailing reads, and reading an item as it stood at an earlier moment.'],
          ['Event subscriptions and webhooks', 'available', 'Durable per-consumer delivery with cursors, retries, dead letters and signed webhooks.'],
          ['Adapters for other systems', 'partial', 'The adapter framework, source identities and field authority are implemented. Individual vendor adapters are separate processes, and the core ships none.'],
          ['Read-only mode', 'available', 'A switch that refuses every write, for public demonstrations.'],
        ],
      },
      {
        heading: 'Command-line tool',
        rows: [
          ['The ledgine command-line tool', 'partial', 'Lookups, lists, history and administration: assets, audits, stock, network prefixes and addresses, people, classes, statuses, locations, models, domains, sites, branding, summaries and counts. Table output by default and structured output with --json. Most commands read; only a few write.'],
          ['Sign-in', 'available', 'An access key, an OpenID Connect access token, or an Entra device-code login. Credentials come from the environment or a helper command, never from the config file.'],
          ['Procurement, contract, change and service commands', 'partial', 'Reads for quotation requests, supplier returns, landed cost, scorecards, invoice matching, cost centres, contract renewals and problems, and approving or rejecting changes and payment requests. Raising purchases and service requests is not covered.'],
        ],
      },
      {
        heading: 'Assistant connector for agents',
        rows: [
          ['Read-only tools', 'available', 'The connector uses the Model Context Protocol and offers thirty-three tools across assets and their history, audits, stock, network prefixes and addresses, quotation requests, supplier returns, invoice matching, cost centres, contract renewals, problems and reference lists. Annotated read-only, and bounded in page size and graph depth.'],
          ['Same permissions as people', 'available', 'The connector holds one configured credential and has no database access of its own, so an agent sees only what that credential may see.'],
          ['Proposing and making changes', 'roadmap', 'No tool performs checkout, updates or other mutations today.'],
        ],
      },
      {
        heading: 'Other clients',
        rows: [
          ['Web app', 'available', 'A Next.js web application over the same programming interface.'],
          ['Native Mac, iOS and Windows apps', 'roadmap', 'Present as early scaffolds. Lookup, scanning, audit and receiving are planned.'],
        ],
      },
    ],
    fit: 'Anything the web app can configure should be reachable through the programming interface, the assistant connector and the command-line tool alike.',
  },
];

export function counts(cap) {
  const c = { available: 0, partial: 0, roadmap: 0 };
  for (const g of cap.groups) for (const r of g.rows) c[r[1]]++;
  return c;
}
