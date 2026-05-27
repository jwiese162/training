/**
 * NexusCRM — Mock Data Store
 * Seed data lives here. localStorage-saved contacts are merged in at runtime.
 * Both contacts.html and accounts.html import this file.
 *
 * WHY localStorage instead of cookies:
 * Browsers block document.cookie reads/writes on the file:// protocol (local
 * dev). localStorage works on both file:// and https:// (GitHub Pages).
 */

// ─────────────────────────────────────────────
//  Storage helpers  (localStorage)
// ─────────────────────────────────────────────
const CookieStore = {
  set(name, value) {
    try {
      localStorage.setItem(name, JSON.stringify(value));
    } catch (e) {
      console.warn('NexusCRM: localStorage write failed', e);
    }
  },
  get(name) {
    try {
      const raw = localStorage.getItem(name);
      if (raw === null) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  },
  remove(name) {
    try {
      localStorage.removeItem(name);
    } catch (e) {
      console.warn('NexusCRM: localStorage remove failed', e);
    }
  }
};

// ─────────────────────────────────────────────
//  Seed Accounts
// ─────────────────────────────────────────────
const SEED_ACCOUNTS = [
  {
    id: 'acc-001',
    name: 'Meridian Corp',
    industry: 'Technology',
    type: 'Customer',
    employees: 2400,
    revenue: '$320M',
    phone: '+1 (415) 882-3300',
    website: 'meridian-corp.com',
    city: 'San Francisco',
    state: 'CA',
    owner: 'Laura M.',
    rating: 'Hot',
    since: '2021-03-12',
    seed: true
  },
  {
    id: 'acc-002',
    name: 'TechAxis Inc.',
    industry: 'Software',
    type: 'Customer',
    employees: 870,
    revenue: '$95M',
    phone: '+1 (512) 447-9100',
    website: 'techaxis.io',
    city: 'Austin',
    state: 'TX',
    owner: 'Kyle T.',
    rating: 'Warm',
    since: '2022-07-01',
    seed: true
  },
  {
    id: 'acc-003',
    name: 'Horizon Systems',
    industry: 'Cloud Infrastructure',
    type: 'Customer',
    employees: 1200,
    revenue: '$180M',
    phone: '+1 (206) 553-7200',
    website: 'horizonsys.com',
    city: 'Seattle',
    state: 'WA',
    owner: 'Jacob A.',
    rating: 'Hot',
    since: '2020-11-08',
    seed: true
  },
  {
    id: 'acc-004',
    name: 'Apex Global',
    industry: 'Analytics',
    type: 'Prospect',
    employees: 530,
    revenue: '$62M',
    phone: '+1 (312) 900-4411',
    website: 'apexglobal.ai',
    city: 'Chicago',
    state: 'IL',
    owner: 'Jacob A.',
    rating: 'Warm',
    since: '2023-02-14',
    seed: true
  },
  {
    id: 'acc-005',
    name: 'NovaTech Ltd.',
    industry: 'Manufacturing',
    type: 'Prospect',
    employees: 3800,
    revenue: '$740M',
    phone: '+1 (713) 244-8800',
    website: 'novatech-ltd.com',
    city: 'Houston',
    state: 'TX',
    owner: 'Laura M.',
    rating: 'Cold',
    since: '2023-09-30',
    seed: true
  },
  {
    id: 'acc-006',
    name: 'Pinnacle Tech',
    industry: 'Hardware',
    type: 'Lead',
    employees: 290,
    revenue: '$28M',
    phone: '+1 (617) 730-2255',
    website: 'pinnacletech.co',
    city: 'Boston',
    state: 'MA',
    owner: 'Kyle T.',
    rating: 'Warm',
    since: '2024-01-05',
    seed: true
  },
  {
    id: 'acc-007',
    name: 'Luminary AI',
    industry: 'Artificial Intelligence',
    type: 'Prospect',
    employees: 145,
    revenue: '$18M',
    phone: '+1 (628) 200-9988',
    website: 'luminary.ai',
    city: 'San Francisco',
    state: 'CA',
    owner: 'Jacob A.',
    rating: 'Hot',
    since: '2024-04-22',
    seed: true
  },
  {
    id: 'acc-008',
    name: 'Granite Capital',
    industry: 'Financial Services',
    type: 'Lead',
    employees: 680,
    revenue: '$115M',
    phone: '+1 (212) 555-0190',
    website: 'granitecap.com',
    city: 'New York',
    state: 'NY',
    owner: 'Laura M.',
    rating: 'Cold',
    since: '2024-03-17',
    seed: true
  }
];

// ─────────────────────────────────────────────
//  Seed Contacts
// ─────────────────────────────────────────────
const SEED_CONTACTS = [
  {
    id: 'con-001',
    firstName: 'Sarah',
    lastName: 'Chen',
    title: 'VP of Engineering',
    email: 's.chen@apexglobal.ai',
    phone: '+1 (312) 900-4422',
    accountId: 'acc-004',
    accountName: 'Apex Global',
    city: 'Chicago',
    state: 'IL',
    status: 'Active',
    owner: 'Jacob A.',
    lastActivity: '2026-05-27',
    seed: true
  },
  {
    id: 'con-002',
    firstName: 'Marcus',
    lastName: 'Webb',
    title: 'Director of IT',
    email: 'm.webb@pinnacletech.co',
    phone: '+1 (617) 730-2260',
    accountId: 'acc-006',
    accountName: 'Pinnacle Tech',
    city: 'Boston',
    state: 'MA',
    status: 'New',
    owner: 'Jacob A.',
    lastActivity: '2026-05-25',
    seed: true
  },
  {
    id: 'con-003',
    firstName: 'Priya',
    lastName: 'Nair',
    title: 'Chief Product Officer',
    email: 'p.nair@luminary.ai',
    phone: '+1 (628) 200-9901',
    accountId: 'acc-007',
    accountName: 'Luminary AI',
    city: 'San Francisco',
    state: 'CA',
    status: 'Active',
    owner: 'Kyle T.',
    lastActivity: '2026-05-26',
    seed: true
  },
  {
    id: 'con-004',
    firstName: 'David',
    lastName: 'Osei',
    title: 'Head of Procurement',
    email: 'd.osei@granitecap.com',
    phone: '+1 (212) 555-0191',
    accountId: 'acc-008',
    accountName: 'Granite Capital',
    city: 'New York',
    state: 'NY',
    status: 'New',
    owner: 'Laura M.',
    lastActivity: '2026-05-24',
    seed: true
  },
  {
    id: 'con-005',
    firstName: 'Tina',
    lastName: 'Morales',
    title: 'CTO',
    email: 't.morales@stratocloud.com',
    phone: '+1 (469) 880-3344',
    accountId: null,
    accountName: 'StratoCloud',
    city: 'Dallas',
    state: 'TX',
    status: 'Active',
    owner: 'Laura M.',
    lastActivity: '2026-05-23',
    seed: true
  },
  {
    id: 'con-006',
    firstName: 'James',
    lastName: 'Liu',
    title: 'Software Architect',
    email: 'j.liu@vectorsoft.io',
    phone: '+1 (503) 221-8870',
    accountId: null,
    accountName: 'VectorSoft',
    city: 'Portland',
    state: 'OR',
    status: 'Inactive',
    owner: 'Kyle T.',
    lastActivity: '2026-04-30',
    seed: true
  },
  {
    id: 'con-007',
    firstName: 'Elena',
    lastName: 'Voss',
    title: 'VP of Sales',
    email: 'e.voss@orbitsystems.com',
    phone: '+1 (720) 933-5500',
    accountId: null,
    accountName: 'Orbit Systems',
    city: 'Denver',
    state: 'CO',
    status: 'Active',
    owner: 'Jacob A.',
    lastActivity: '2026-05-22',
    seed: true
  },
  {
    id: 'con-008',
    firstName: 'Ryan',
    lastName: 'Flores',
    title: 'Account Executive',
    email: 'r.flores@meridian-corp.com',
    phone: '+1 (415) 882-3355',
    accountId: 'acc-001',
    accountName: 'Meridian Corp',
    city: 'San Francisco',
    state: 'CA',
    status: 'Active',
    owner: 'Laura M.',
    lastActivity: '2026-05-27',
    seed: true
  },
  {
    id: 'con-009',
    firstName: 'Aisha',
    lastName: 'Patel',
    title: 'Operations Manager',
    email: 'a.patel@horizonsys.com',
    phone: '+1 (206) 553-7210',
    accountId: 'acc-003',
    accountName: 'Horizon Systems',
    city: 'Seattle',
    state: 'WA',
    status: 'Active',
    owner: 'Jacob A.',
    lastActivity: '2026-05-20',
    seed: true
  },
  {
    id: 'con-010',
    firstName: 'Carlos',
    lastName: 'Reyes',
    title: 'CFO',
    email: 'c.reyes@novatech-ltd.com',
    phone: '+1 (713) 244-8812',
    accountId: 'acc-005',
    accountName: 'NovaTech Ltd.',
    city: 'Houston',
    state: 'TX',
    status: 'Active',
    owner: 'Laura M.',
    lastActivity: '2026-05-18',
    seed: true
  }
];

// ─────────────────────────────────────────────
//  CRM Data API
// ─────────────────────────────────────────────
const CRMData = {
  // --- Accounts ---
  getAccounts() {
    return [...SEED_ACCOUNTS];
  },

  getAccountById(id) {
    return this.getAccounts().find(a => a.id === id) || null;
  },

  // --- Contacts (seed + localStorage-saved) ---
  getContacts() {
    const saved = CookieStore.get('nexuscrm_contacts') || [];
    return [...SEED_CONTACTS, ...saved];
  },

  getContactById(id) {
    return this.getContacts().find(c => c.id === id) || null;
  },

  getContactsByAccount(accountId) {
    return this.getContacts().filter(c => c.accountId === accountId);
  },

  /** Save a new contact to localStorage. Returns the saved contact. */
  addContact(fields) {
    const saved = CookieStore.get('nexuscrm_contacts') || [];
    const newContact = {
      id: 'con-' + Date.now(),
      firstName: (fields.firstName || '').trim(),
      lastName: (fields.lastName || '').trim(),
      title: (fields.title || '').trim(),
      email: (fields.email || '').trim(),
      phone: (fields.phone || '').trim(),
      accountId: fields.accountId || null,
      accountName: (fields.accountName || '').trim(),
      city: (fields.city || '').trim(),
      state: (fields.state || '').trim(),
      status: fields.status || 'New',
      owner: (fields.owner || 'Jacob A.').trim(),
      lastActivity: new Date().toISOString().split('T')[0],
      seed: false
    };
    saved.push(newContact);
    CookieStore.set('nexuscrm_contacts', saved);
    return newContact;
  },

  /** Delete a localStorage-saved contact by id. Returns true if deleted. */
  deleteContact(id) {
    const saved = CookieStore.get('nexuscrm_contacts') || [];
    const filtered = saved.filter(c => c.id !== id);
    if (filtered.length === saved.length) return false;
    CookieStore.set('nexuscrm_contacts', filtered);
    return true;
  },

  clearAddedContacts() {
    CookieStore.remove('nexuscrm_contacts');
  },

  // --- Helpers ---
  getInitials(firstName, lastName) {
    return ((firstName[0] || '') + (lastName[0] || '')).toUpperCase();
  },

  avatarColor(name) {
    const colors = [
      { bg: '#EAF5FE', fg: '#0176D3' },
      { bg: '#EEF4EE', fg: '#2E844A' },
      { bg: '#FEF1E1', fg: '#7A4600' },
      { bg: '#F3E8FF', fg: '#5019A0' },
      { bg: '#E1F5EE', fg: '#0F6E56' },
      { bg: '#FFDDE1', fg: '#A30000' },
    ];
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffff;
    return colors[h % colors.length];
  }
};

// Expose globally for both pages
window.CRMData = CRMData;
window.CookieStore = CookieStore;
