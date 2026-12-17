/* ==========================================================================
   Dreams Market — Commercial Intelligence
   app.js · plain script, no modules, no network. Data: window.DREAMS_DATA
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'dreams_market_dashboard_v1';
  var VIEW_IDS = ['overview', 'sales', 'margin', 'branches', 'products', 'compare', 'decisions', 'notes'];
  var DEFAULT_SUPPLIER = 'coca-cola';
  var MINUS = '\u2212';
  var COMPONENT_META = [
    ['rent', 'Rent'], ['contractFees', 'Contract Fees'], ['campaigns', 'Campaigns'],
    ['magazine', 'Magazine'], ['newBranchOpening', 'New Branch Opening'], ['newItem', 'New Item'],
    ['promotion', 'Promotion'], ['monthlyRebate', 'Monthly Rebate'], ['quarterlyRebate', 'Quarterly Rebate'],
    ['annualRebate', 'Annual Rebate'], ['annualTargetRebate', 'Annual Target Rebate']
  ];
  var COMP_COLORS = ['#1F63C4', '#1E9B8E', '#C7921E', '#D2653F', '#8FA92E', '#164A94', '#B49B7A', '#7C8FA3', '#6F8A16', '#A44626', '#3B7FDD'];
  var CAT_COLORS = { 'Soft Drinks': '#1F63C4', 'Water': '#1E9B8E', 'Energy Drinks': '#C7921E', 'Soda & Tonic Water': '#D2653F' };
  var SUP_COLORS = { 'coca-cola': '#1F63C4', 'pepsi': '#D2653F' };
  var SUP_FALLBACK = ['#1E9B8E', '#C7921E', '#7A5AC8', '#8FA92E', '#164A94'];

  /* ======================================================================
     Icons (24 × 24, stroke 1.75, Lucide-like)
     ====================================================================== */
  var ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    trending: '<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
    wallet: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a2 2 0 0 1 2 2v2"/><path d="M3 7.5V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H5.5A2.5 2.5 0 0 1 3 7.5z"/><path d="M16.2 13h.01"/>',
    store: '<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6"/><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M9.5 20v-5.5h5V20"/>',
    package: '<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
    scale: '<path d="M12 3v18"/><path d="M8 21h8"/><path d="M5 7h14"/><path d="M7 7l-3.5 7h7L7 7z"/><path d="M17 7l-3.5 7h7L17 7z"/>',
    file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    refresh: '<path d="M3 12a9 9 0 1 0 2.8-6.5"/><path d="M3 4v5h5"/>',
    upload: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrowUpRight: '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
    arrowDownRight: '<path d="M7 7l10 10"/><path d="M17 8v9H8"/>',
    arrowRight: '<path d="M4 12h16"/><path d="M14 6l6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    alert: '<path d="M10.3 4.3L2.6 18a1.7 1.7 0 0 0 1.5 2.5h15.8a1.7 1.7 0 0 0 1.5-2.5L13.7 4.3a1.7 1.7 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"/><path d="M19 15l.9 2.1 2.1.9-2.1.9L19 21l-.9-2.1-2.1-.9 2.1-.9L19 15z"/>',
    coins: '<circle cx="9" cy="9" r="6"/><path d="M14.8 5.4a6 6 0 1 1 0 11.2"/><path d="M9 7v4"/><path d="M7.5 9h3"/>',
    receipt: '<path d="M6 3v18l3-2 3 2 3-2 3 2V3l-3 2-3-2-3 2-3-2z"/><path d="M9.5 9h5M9.5 13h5"/>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    sliders: '<path d="M4 7h8"/><circle cx="15" cy="7" r="2.5"/><path d="M17.5 7H20"/><path d="M4 17h2.5"/><circle cx="9.5" cy="17" r="2.5"/><path d="M12 17h8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    external: '<path d="M14 4h6v6"/><path d="M20 4L10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1.8"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/><path d="M10 21v-3h4v3"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    percent: '<path d="M19 5L5 19"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    chart: '<path d="M5 20v-9M11 20V4M17 20v-6"/><path d="M3 20h18"/>',
    filter: '<path d="M4 5h16l-6.5 7.5V20l-3-2v-5.5L4 5z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.5a6 6 0 0 1 3.5 5.5"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    pie: '<path d="M12 3a9 9 0 1 0 9 9h-9V3z"/><path d="M15 3.5a9 9 0 0 1 5.5 5.5H15V3.5z"/>',
    gauge: '<path d="M4.5 18a8.5 8.5 0 1 1 15 0"/><path d="M12 14l4-4"/><circle cx="12" cy="14" r="1.2"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.4 2.4 4.6-4.8"/>'
  };

  function icon(name, size, cls) {
    var p = ICONS[name];
    if (!p) return '';
    var s = size || 18;
    return '<svg class="ic ' + (cls || '') + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + p + '</svg>';
  }

  /* ======================================================================
     Small utilities & formatting
     ====================================================================== */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function num(v) { return (typeof v === 'number' && isFinite(v)) ? v : (isFinite(Number(v)) && v !== null && v !== '' ? Number(v) : 0); }
  function sum(arr, f) { var t = 0; for (var i = 0; i < arr.length; i++) t += f(arr[i], i); return t; }
  function cssEsc(s) { return (window.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/["\\]/g, '\\$&'); }

  var NF = {};
  function fmtNum(n, d) {
    if (n == null || !isFinite(n)) return '\u2014';
    d = d || 0;
    if (!NF[d]) NF[d] = new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    return NF[d].format(n);
  }
  function absCompact(a) {
    if (a >= 1e9) return fmtNum(a / 1e9, 2) + 'B';
    if (a >= 1e6) return fmtNum(a / 1e6, 2) + 'M';
    if (a >= 1e3) return fmtNum(a / 1e3, 1) + 'K';
    return fmtNum(a, 0);
  }
  function compact(n) {
    if (n == null || !isFinite(n)) return '\u2014';
    return (n < 0 ? MINUS : '') + absCompact(Math.abs(n));
  }
  function money(n) {
    if (n == null || !isFinite(n)) return '\u2014';
    return (n < 0 ? MINUS + 'EGP ' : 'EGP ') + absCompact(Math.abs(n));
  }
  function exactMoney(n) {
    if (n == null || !isFinite(n)) return '\u2014';
    return (n < 0 ? MINUS + 'EGP ' : 'EGP ') + fmtNum(Math.round(Math.abs(n)));
  }
  function exactNum(n) { return n == null || !isFinite(n) ? '\u2014' : fmtNum(Math.round(n)); }
  function units(n) { return n == null || !isFinite(n) ? '\u2014' : compact(n) + ' units'; }
  function pct(ratio, d) {
    if (ratio == null || !isFinite(ratio)) return '\u2014';
    return fmtNum(ratio * 100, d == null ? 1 : d) + '%';
  }
  function growthRate(cur, prev) {
    if (cur == null || prev == null || !isFinite(cur) || !isFinite(prev) || prev === 0) return null;
    return (cur - prev) / Math.abs(prev);
  }
  function signedPct(ratio, d) {
    if (ratio == null || !isFinite(ratio)) return '\u2014';
    var v = ratio * 100;
    return (v >= 0 ? '+' : MINUS) + fmtNum(Math.abs(v), d == null ? 1 : d) + '%';
  }
  function signedPp(v, d) {
    if (v == null || !isFinite(v)) return '\u2014';
    return (v >= 0 ? '+' : MINUS) + fmtNum(Math.abs(v), d == null ? 2 : d) + ' pp';
  }
  function pctChange(cur, prev) {
    var r = growthRate(cur, prev);
    return r == null ? null : r * 100;
  }
  function safeDiv(a, b) { return (b == null || b === 0 || !isFinite(a) || !isFinite(b)) ? null : a / b; }
  function asp(v, q) { return safeDiv(v, q); }

  /* Sign + arrow text tag (never colour alone) */
  function growthTag(cur, prev, opts) {
    opts = opts || {};
    var v;
    if (opts.pp) v = (cur == null || prev == null) ? null : (cur - prev) * 100;
    else { var r = growthRate(cur, prev); v = r == null ? null : r * 100; }
    if (v == null) return '<span class="flat">' + esc(opts.neutral || '\u2014') + '</span>';
    var cls = v > 0.00001 ? 'grow' : (v < -0.00001 ? 'fall' : 'flat');
    var arrow = v > 0.00001 ? '\u2191' : (v < -0.00001 ? '\u2193' : '\u2192');
    var unit = opts.pp ? ' pp' : '%';
    var txt = (v >= 0 ? '+' : MINUS) + fmtNum(Math.abs(v), opts.pp ? 2 : 1) + unit;
    return '<span class="' + cls + '">' + arrow + ' ' + txt + '</span>';
  }
  function deltaChip(cur, prev, opts) {
    opts = opts || {};
    var v;
    if (opts.pp) v = (cur == null || prev == null) ? null : (cur - prev) * 100;
    else v = (cur == null || prev == null) ? null : pctChange(cur, prev);
    if (v == null) return '<span class="delta neutral">' + esc(opts.neutral || 'Baseline year') + '</span>';
    var up = v >= 0;
    var txt = (up ? '+' : MINUS) + fmtNum(Math.abs(v), opts.pp ? 2 : 1) + (opts.pp ? ' pp' : '%');
    return '<span class="delta ' + (up ? 'up' : 'down') + '">' + icon(up ? 'arrowUpRight' : 'arrowDownRight', 12) + txt + '</span>';
  }
  function arrowOnly(v) { return v > 0 ? '\u2191' : (v < 0 ? '\u2193' : '\u2192'); }

  function catColor(c) { return CAT_COLORS[c] || '#7C8FA3'; }
  function supColor(sup) {
    if (!sup) return '#8A94A0';
    if (SUP_COLORS[sup.id]) return SUP_COLORS[sup.id];
    var n = String(sup.name || '').toLowerCase();
    if (n.indexOf('coca') === 0) return '#1F63C4';
    if (n.indexOf('pepsi') >= 0) return '#D2653F';
    var code = Number(sup.code);
    return SUP_FALLBACK[(isFinite(code) ? Math.abs(Math.round(code)) : (sup.name || '').length) % SUP_FALLBACK.length];
  }
  function supColorById(id) {
    var s = state.dataset.suppliers.filter(function (x) { return x.id === id; })[0];
    return s ? supColor(s) : '#8A94A0';
  }
  function shortDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '\u2014';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function shortDateTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '\u2014';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }
  function titleCase(s) { return String(s || '').replace(/\b\w/g, function (c) { return c.toUpperCase(); }); }

  /* ======================================================================
     State
     ====================================================================== */
  function freshUI() {
    return {
      overview: { metric: 'value', branchSort: 'top' },
      sales: { category: 'all' },
      branches: { category: 'all', search: '', sortKey: 'v26', sortDir: 'desc', leagueSort: 'top', show: 10 },
      products: { category: 'all', brand: 'all', search: '', sortKey: 'value', sortDir: 'desc' },
      compare: { metric: 'purchases', year: null },
      planner: { preset: 'base', growth: null, roi: null },
      global: { category: 'all', branch: 'all', metric: 'value' }
    };
  }
  var state = {
    dataset: window.DREAMS_DATA || null,
    source: 'bundled',
    syncedAt: null,
    view: 'overview',
    supplierId: DEFAULT_SUPPLIER,
    supplierIds: null,
    focusYear: 2026,
    compareYear: 2025,
    ui: freshUI(),
    loaded: false
  };

  /* ======================================================================
     Data accessors — everything is computed from state.dataset
     ====================================================================== */
  function datasetYears() {
    var ys = (state.dataset.meta && state.dataset.meta.years) || [];
    return ys.map(Number).filter(function (y) { return isFinite(y); }).sort(function (a, b) { return a - b; });
  }
  function latestYear() { var ys = datasetYears(); return ys.length ? ys[ys.length - 1] : 2026; }
  function priorYear(year) { return Number(year) === Number(focusYear()) ? (state.compareYear || null) : null; }
  function focusYear() { return Number(state.focusYear) || latestYear(); }
  function baseYear() { return state.compareYear || priorYearNative(focusYear()); }
  function priorYearNative(year) { var ys = datasetYears(); var i = ys.indexOf(Number(year)); return i > 0 ? ys[i - 1] : null; }

  function activeSuppliers() {
    var all = state.dataset.suppliers || [];
    if (!state.supplierIds || !state.supplierIds.length) return all.slice();
    var hit = all.filter(function (s) { return state.supplierIds.indexOf(s.id) >= 0; });
    return hit.length ? hit : all.slice();
  }
  function activeIds() { return activeSuppliers().map(function (s) { return s.id; }); }
  function isAll() { return !state.supplierIds || state.supplierIds.length === (state.dataset.suppliers || []).length; }
  function supplierById(id) { return (state.dataset.suppliers || []).filter(function (s) { return s.id === id; })[0] || null; }
  function selectionName() { return isAll() ? 'All suppliers' : activeSuppliers().map(function (s) { return s.name; }).join(', '); }
  function suppliersWithSales() { return activeSuppliers().filter(function (s) { return s.hasSales; }); }
  function salesScopeLabel() {
    var names = [], ids = activeIds();
    (state.dataset.sales || []).forEach(function (r) { if (ids.indexOf(r.supplierId) >= 0 && names.indexOf(r.supplierName) < 0) names.push(r.supplierName); });
    return names.length ? names.join(' & ') : (suppliersWithSales().map(function (s) { return s.name; }).join(' & ') || 'No supplier');
  }

  function finRows(ids, year) {
    return (state.dataset.financials || []).filter(function (r) { return r.year === year && ids.indexOf(r.supplierId) >= 0; });
  }
  function finAgg(year, ids) {
    ids = ids || activeIds();
    var rows = finRows(ids, year);
    var out = { purchases: 0, margin: 0, components: {}, unreconciled: 0, invoice: [], rows: rows, year: year };
    COMPONENT_META.forEach(function (m) { out.components[m[0]] = 0; });
    rows.forEach(function (r) {
      out.purchases += num(r.purchases);
      out.margin += num(r.totalBackMargin);
      out.unreconciled += num(r.unreconciled);
      COMPONENT_META.forEach(function (m) { out.components[m[0]] += num(r.components && r.components[m[0]]); });
      if (r.invoiceDiscount != null && r.invoiceDiscount > 0 && r.invoiceDiscount < 1) out.invoice.push({ supplier: r.supplierName, value: r.invoiceDiscount, year: r.year });
    });
    out.roi = out.purchases > 0 ? out.margin / out.purchases : 0;
    return out;
  }

  function rowYearMetric(row, year, metric) {
    var map = row && row.valuesByYear;
    if (map && map[String(year)]) return num(map[String(year)][metric]);
    var key = metric === 'value' ? 'value' : 'volume';
    return num(row && row[key + year]);
  }
  function rebaseYearAliases() {
    var compare = state.compareYear || priorYearNative(focusYear()), focus = focusYear();
    ['sales', 'products'].forEach(function (kind) {
      (state.dataset[kind] || []).forEach(function (r) {
        r.value2025 = compare == null ? 0 : rowYearMetric(r, compare, 'value');
        r.volume2025 = compare == null ? 0 : rowYearMetric(r, compare, 'volume');
        r.value2026 = rowYearMetric(r, focus, 'value');
        r.volume2026 = rowYearMetric(r, focus, 'volume');
      });
    });
  }
  function salesScope(category) {
    var ids = activeIds(), global = state.ui.global || {};
    return (state.dataset.sales || []).filter(function (r) {
      return ids.indexOf(r.supplierId) >= 0 && (!category || category === 'all' || r.category === category) &&
        (global.category === 'all' || !global.category || r.category === global.category) &&
        (global.branch === 'all' || !global.branch || r.branch === global.branch);
    });
  }
  function salesFor(ids, category) {
    var global = state.ui.global || {};
    return (state.dataset.sales || []).filter(function (r) {
      return ids.indexOf(r.supplierId) >= 0 && (!category || category === 'all' || r.category === category) &&
        (global.category === 'all' || !global.category || r.category === global.category) &&
        (global.branch === 'all' || !global.branch || r.branch === global.branch);
    });
  }
  function hasSales() { return salesScope('all').length > 0; }
  function aggSales(rows) {
    var a = { v25: 0, v26: 0, q25: 0, q26: 0, rows: rows };
    rows.forEach(function (r) { a.v25 += num(r.value2025); a.v26 += num(r.value2026); a.q25 += num(r.volume2025); a.q26 += num(r.volume2026); });
    a.asp25 = asp(a.v25, a.q25); a.asp26 = asp(a.v26, a.q26);
    return a;
  }
  function salesByCategory(rows) {
    var map = {}; var order = [];
    (state.dataset.dimensions && state.dataset.dimensions.categories ? state.dataset.dimensions.categories : []).forEach(function (c) { if (!map[c]) { map[c] = { key: c, v25: 0, v26: 0, q25: 0, q26: 0 }; order.push(c); } });
    rows.forEach(function (r) {
      if (!map[r.category]) { map[r.category] = { key: r.category, v25: 0, v26: 0, q25: 0, q26: 0 }; order.push(r.category); }
      map[r.category].v25 += num(r.value2025); map[r.category].v26 += num(r.value2026);
      map[r.category].q25 += num(r.volume2025); map[r.category].q26 += num(r.volume2026);
    });
    return order.map(function (c) {
      var o = map[c];
      o.asp25 = asp(o.v25, o.q25); o.asp26 = asp(o.v26, o.q26);
      o.color = catColor(c);
      return o;
    }).filter(function (o) { return o.v25 !== 0 || o.v26 !== 0 || o.q25 !== 0 || o.q26 !== 0; });
  }
  function salesByBranch(rows) {
    var map = {}; var order = [];
    rows.forEach(function (r) {
      if (!map[r.branch]) { map[r.branch] = { key: r.branch, v25: 0, v26: 0, q25: 0, q26: 0 }; order.push(r.branch); }
      var o = map[r.branch];
      o.v25 += num(r.value2025); o.v26 += num(r.value2026); o.q25 += num(r.volume2025); o.q26 += num(r.volume2026);
    });
    return order.map(function (b) { return map[b]; });
  }
  function salesByBrand(rows) {
    var map = {}; var order = [];
    rows.forEach(function (r) {
      var key = r.brand || 'Unbranded';
      if (!map[key]) { map[key] = { key: key, v25: 0, v26: 0, q25: 0, q26: 0, category: r.category }; order.push(key); }
      var o = map[key]; o.v25 += num(r.value2025); o.v26 += num(r.value2026); o.q25 += num(r.volume2025); o.q26 += num(r.volume2026);
    });
    return order.map(function (b) { return map[b]; });
  }
  function brandLabel(b) { return b === 'Unbranded' ? 'Unbranded (Energy)' : b; }

  function productScope() {
    var ids = activeIds(), global = state.ui.global || {};
    return (state.dataset.products || []).filter(function (r) {
      return ids.indexOf(r.supplierId) >= 0 && (global.category === 'all' || !global.category || r.category === global.category);
    });
  }
  function hasProducts() { return productScope().length > 0; }
  function rowsCount() {
    var d = state.dataset;
    return (d.financials || []).length + (d.sales || []).length + (d.products || []).length;
  }
  function qualityCounts() {
    var q = state.dataset.quality || [];
    var warnings = q.filter(function (x) { return x.severity === 'warning'; }).length;
    return { total: q.length, warnings: warnings, notes: q.length - warnings, items: q };
  }
  function topSuppliersBy(year, key, n) {
    return (state.dataset.suppliers || []).map(function (s) {
      var f = finAgg(year, [s.id]);
      return { sup: s, value: key === 'purchases' ? f.purchases : f.margin, color: supColor(s) };
    }).filter(function (x) { return x.value > 0; }).sort(function (a, b) { return b.value - a.value; }).slice(0, n || 2);
  }

  /* ======================================================================
     Dropdown component (single global menu)
     ====================================================================== */
  var DROPDOWNS = new Map();
  var openDD = null;

  function registerDropdown(id, cfg) { DROPDOWNS.set(id, cfg); return cfg; }
  function ddTrigger(id, cfg) {
    registerDropdown(id, cfg);
    var sel = null;
    for (var i = 0; i < cfg.options.length; i++) { if (String(cfg.options[i].value) === String(cfg.value)) { sel = cfg.options[i]; break; } }
    if (!sel) sel = cfg.options[0] || { label: '\u2014' };
    var cap = typeof cfg.caption === 'function' ? cfg.caption(sel) : (cfg.caption || '');
    var cls = ['dd-trigger', cfg.variant || '', cfg.cls || ''].join(' ').replace(/\s+/g, ' ').trim();
    return '<button type="button" class="' + cls + '" data-dd="' + esc(id) + '" aria-haspopup="listbox" aria-expanded="false"' + (cfg.ariaLabel ? ' aria-label="' + esc(cfg.ariaLabel) + '"' : '') + '>' +
      (cfg.icon ? '<span class="dd-ico">' + icon(cfg.icon, cfg.variant === 'compact' ? 14 : 16) + '</span>' : '') +
      '<span class="dd-text">' +
        (cfg.label ? '<span class="dd-label">' + esc(cfg.label) + '</span>' : '') +
        '<span class="dd-value">' + esc(sel.label) + '</span>' +
        (cap ? '<span class="dd-caption">' + esc(cap) + '</span>' : '') +
      '</span>' +
      icon('chevronDown', 15, 'dd-chev') +
    '</button>';
  }
  function updateDDTrigger(id) {
    var cfg = DROPDOWNS.get(id); if (!cfg) return;
    var t = document.querySelector('[data-dd="' + cssEsc(id) + '"]'); if (!t) return;
    var sel = null;
    for (var i = 0; i < cfg.options.length; i++) { if (String(cfg.options[i].value) === String(cfg.value)) { sel = cfg.options[i]; break; } }
    if (!sel) sel = cfg.options[0] || { label: '\u2014' };
    var v = t.querySelector('.dd-value'); if (v) v.textContent = sel.label;
    var c = t.querySelector('.dd-caption');
    var cap = typeof cfg.caption === 'function' ? cfg.caption(sel) : (cfg.caption || '');
    if (c) c.textContent = cap;
  }
  function openMenu(id, focusLast) {
    var cfg = DROPDOWNS.get(id); if (!cfg) return;
    var trigger = document.querySelector('[data-dd="' + cssEsc(id) + '"]'); if (!trigger) return;
    closeMenu(false);
    openDD = { id: id, trigger: trigger };
    var menu = $('#ddMenu');
    menu.innerHTML = cfg.options.map(function (o) {
      var sel = String(o.value) === String(cfg.value);
      var lead = o.dot ? '<span class="dd-o-dot" style="background:' + esc(o.dot) + '"></span>' : (o.icon ? '<span class="dd-o-ico">' + icon(o.icon, 14) + '</span>' : '');
      return '<button type="button" class="dd-option" role="option" data-dd-opt data-value="' + esc(o.value) + '" aria-selected="' + (sel ? 'true' : 'false') + '" tabindex="-1">' +
        lead +
        '<span class="dd-o-text"><span class="dd-o-name">' + esc(o.label) + '</span>' + (o.caption ? '<span class="dd-o-cap">' + esc(o.caption) + '</span>' : '') + '</span>' +
        '<span class="dd-o-check">' + icon('check', 15) + '</span>' +
      '</button>';
    }).join('');
    menu.setAttribute('aria-label', cfg.label || cfg.ariaLabel || 'Options');
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    positionMenu();
    var opts = $$('[role="option"]', menu);
    var target = opts.filter(function (o) { return o.getAttribute('aria-selected') === 'true'; })[0] || opts[0];
    if (focusLast && opts.length) target = opts[opts.length - 1];
    if (target) target.focus({ preventScroll: true });
  }
  function positionMenu() {
    if (!openDD) return;
    var menu = $('#ddMenu'); var trigger = openDD.trigger;
    if (!trigger || !trigger.isConnected) { closeMenu(false); return; }
    var r = trigger.getBoundingClientRect();
    var maxW = window.innerWidth - 16;
    menu.style.minWidth = Math.min(Math.max(r.width, 210), maxW) + 'px';
    menu.style.maxWidth = Math.min(340, maxW) + 'px';
    menu.style.left = '0px'; menu.style.top = '0px';
    var mw = menu.offsetWidth, mh = menu.offsetHeight;
    var left = r.left;
    if (left + mw > window.innerWidth - 8) left = window.innerWidth - 8 - mw;
    left = Math.max(8, left);
    var top = r.bottom + 6;
    var flip = (top + mh > window.innerHeight - 8) && (r.top - 6 - mh > 8);
    if (flip) top = r.top - 6 - mh;
    menu.style.left = Math.round(left) + 'px';
    menu.style.top = Math.round(Math.max(8, top)) + 'px';
    menu.dataset.flip = flip ? '1' : '0';
  }
  function closeMenu(refocus) {
    if (!openDD) return;
    var trig = openDD.trigger; var id = openDD.id;
    openDD = null;
    var menu = $('#ddMenu'); menu.hidden = true; menu.innerHTML = '';
    if (trig && trig.isConnected) {
      trig.setAttribute('aria-expanded', 'false');
      if (refocus) trig.focus({ preventScroll: true });
    }
    return id;
  }
  function selectOption(value) {
    if (!openDD) return;
    var id = openDD.id;
    var cfg = DROPDOWNS.get(id);
    closeMenu(false);
    if (!cfg) return;
    var opt = null;
    cfg.options.forEach(function (o) { if (String(o.value) === String(value)) opt = o; });
    if (cfg.onSelect) cfg.onSelect(value, opt, id);
    requestAnimationFrame(function () {
      var t = document.querySelector('[data-dd="' + cssEsc(id) + '"]');
      if (t) { t.focus({ preventScroll: true }); if (openDD && openDD.id === id) positionMenu(); }
    });
  }

  /* ======================================================================
     Tooltip (one floating div)
     ====================================================================== */
  var tipEl = null;
  function showTip(html, x, y) {
    if (!tipEl) tipEl = $('#tip');
    tipEl.innerHTML = html;
    tipEl.hidden = false;
    var w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    var left = clamp(x, 12 + w / 2, window.innerWidth - 12 - w / 2);
    var top = y - 12;
    var below = top - h < 8;
    if (below) top = y + 20 + h;
    tipEl.style.left = Math.round(left) + 'px';
    tipEl.style.top = Math.round(top) + 'px';
    tipEl.style.transform = below ? 'translate(-50%, 0)' : 'translate(-50%, -100%)';
  }
  function hideTip() { if (tipEl) tipEl.hidden = true; }

  /* ======================================================================
     Toasts
     ====================================================================== */
  function toast(message, type) {
    var host = $('#toasts'); if (!host) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.innerHTML = '<span class="t-ico">' + icon(type === 'error' ? 'alert' : 'check', 16) + '</span><span class="t-msg">' + esc(message) + '</span><button type="button" class="t-close" aria-label="Dismiss notification">' + icon('x', 14) + '</button>';
    host.appendChild(el);
    var timer = setTimeout(function () { dismissToast(el); }, type === 'error' ? 7000 : 4800);
    el.querySelector('.t-close').addEventListener('click', function () { clearTimeout(timer); dismissToast(el); });
  }
  function dismissToast(el) {
    if (!el || !el.parentNode) return;
    el.classList.add('out');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
  }

  /* ======================================================================
     Shared presentational helpers
     ====================================================================== */
  var CHARTS = {};

  function cardHead(ico, tint, title, sub, right) {
    return '<div class="card-head">' +
      '<span class="card-ico ' + tint + '">' + icon(ico, 18) + '</span>' +
      '<div class="card-head-text"><h2 class="card-title">' + title + '</h2>' + (sub ? '<p class="card-sub">' + esc(sub) + '</p>' : '') + '</div>' +
      (right ? '<div class="card-head-right">' + right + '</div>' : '') +
    '</div>';
  }
  function kpiCard(o) {
    var valueHTML = o.empty
      ? '<div class="kpi-value is-empty">' + esc(o.empty) + '</div>'
      : '<div class="kpi-value">' + (o.cur ? '<span class="cur">' + o.cur + '</span>' : '') + esc(o.value) + (o.unit ? '<span class="unit">' + esc(o.unit) + '</span>' : '') + '</div>';
    return '<article class="kpi" style="--i:' + (o.i || 0) + '">' +
      '<div class="kpi-top"><span class="kpi-ico ' + o.tint + '">' + icon(o.icon, 15) + '</span><span class="kpi-label">' + esc(o.label) + '</span>' + (o.badge ? '<span class="kpi-badge">' + esc(o.badge) + '</span>' : '') + '</div>' +
      valueHTML +
      '<div class="kpi-cap">' + esc(o.cap) + '</div>' +
      '<div class="kpi-foot">' + (o.delta || '') + '</div>' +
    '</article>';
  }
  function miniKpi(o) {
    return '<article class="mini-kpi">' +
      '<div class="mini-kpi-top"><span class="mini-kpi-label">' + esc(o.label) + '</span>' + (o.chip || '') + '</div>' +
      '<div class="mini-kpi-val">' + (o.cur ? '<span class="cur">' + o.cur + '</span>' : '') + esc(o.value) + (o.unit ? '<span class="unit">' + esc(o.unit) + '</span>' : '') + '</div>' +
      '<div class="mini-kpi-sub">' + (o.sub || '') + '</div>' +
    '</article>';
  }
  function emptyGlyph() {
    return '<svg viewBox="0 0 132 96" fill="none" aria-hidden="true">' +
      '<circle cx="66" cy="48" r="42" stroke="currentColor" stroke-opacity=".16" stroke-width="1.5"/>' +
      '<circle cx="66" cy="48" r="30" stroke="currentColor" stroke-opacity=".26" stroke-width="1.5" stroke-dasharray="3 5"/>' +
      '<path d="M40 66V50M54 66V38M68 66V46M82 66V30M96 66V42" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-opacity=".55"/>' +
      '<path d="M36 70h64" stroke="currentColor" stroke-width="1.5" stroke-opacity=".3" stroke-linecap="round"/>' +
      '<circle cx="98" cy="26" r="9" fill="#F1F6DA" stroke="#C4DC5C" stroke-width="1.5"/>' +
      '<path d="M94 26l3 3 5-6" stroke="#5E7711" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';
  }
  function emptyState(o) {
    return '<div class="empty ' + (o.size || '') + '">' +
      '<div class="empty-glyph">' + emptyGlyph() + '</div>' +
      '<h3>' + o.title + '</h3>' +
      '<p>' + o.text + '</p>' +
      (o.actions ? '<div class="empty-actions">' + o.actions + '</div>' : '') +
    '</div>';
  }
  function salesEmptyCard(title, text, extra) {
    return '<section class="card">' + emptyState({
      title: title, text: text,
      actions: '<a class="btn btn-primary" href="#compare">' + icon('scale', 15) + ' Compare suppliers</a><a class="btn btn-ghost" href="#margin">' + icon('wallet', 15) + ' Explore margin</a>' + (extra || '')
    }) + '</section>';
  }
  function legend(items) {
    return '<div class="legend">' + items.map(function (it) {
      return '<span><i class="' + (it.line ? 'line' : '') + '" style="--c:' + it.color + '"></i>' + esc(it.label) + '</span>';
    }).join('') + '</div>';
  }
  function barYears() {
    var a = state.compareYear || priorYearNative(focusYear()), b = focusYear();
    var focusIsA = false;
    return { a: a || b, b: b, colorA: focusIsA ? '#1F63C4' : '#D8CDBA', colorB: focusIsA ? '#D8CDBA' : '#1F63C4' };
  }
  function yv(agg, year) { return num(agg['v' + String(year).slice(-2)]); }
  function yq(agg, year) { return num(agg['q' + String(year).slice(-2)]); }

  function tipRows(title, rows) {
    return '<span class="tt">' + esc(title) + '</span>' + rows.map(function (r) {
      return '<span class="tr"><span>' + esc(r[0]) + '</span><b class="' + (r[2] || '') + '">' + esc(r[1]) + '</b></span>';
    }).join('');
  }

  /* Paired horizontal bars row (HTML) */
  function pairedRow(o, i) {
    var cA = o.colorA || '#D8CDBA', cB = o.colorB || '#1F63C4';
    return '<div class="pbar-row"' + (o.tip ? ' data-tip="' + esc(o.tip) + '"' : '') + '>' +
      '<div class="pbar-label">' +
        '<div class="pbar-name' + (o.dot ? '' : ' no-dot') + '">' + (o.dot ? '<span class="dot" style="--c:' + o.dot + '"></span>' : '') + '<span class="nm">' + esc(o.name) + '</span></div>' +
        (o.sub ? '<div class="pbar-sub">' + o.sub + '</div>' : '') +
      '</div>' +
      '<div class="pbar-track">' +
        '<div class="pbar-line"><span class="pbar-fill" style="width:' + clamp(o.a, 0, 100).toFixed(1) + '%;--c:' + cA + ';--i:' + i + '"></span></div>' +
        '<div class="pbar-line"><span class="pbar-fill" style="width:' + clamp(o.b, 0, 100).toFixed(1) + '%;--c:' + cB + ';--i:' + i + '"></span></div>' +
      '</div>' +
      '<div class="pbar-vals"><span class="pbar-val">' + o.val + '</span>' + (o.extra || '') + '</div>' +
    '</div>';
  }

  /* ======================================================================
     Shell: sidebar, header, routing
     ====================================================================== */
  var VIEW_META = {
    overview: { title: ['Executive', 'Overview'], sub: 'Sales, margin and branch momentum at a glance \u2014 every figure computed from the master workbook and traceable to its source sheet.' },
    sales: { title: ['Sales', 'Intelligence'], sub: 'How revenue is being earned: value, volume, price, and the categories, brands and branches behind the growth.' },
    margin: { title: ['Margin &', 'Profit'], sub: 'Back-margin quality, ROI benchmarks, where the profit pool sits \u2014 and a what-if planner for the year ahead.' },
    branches: { title: ['Branch', 'Performance'], sub: 'A league table of every branch: scale, growth, concentration, category mix and average realised price.' },
    products: { title: ['Product', 'Portfolio'], sub: 'The 2025 product mix: top sellers, portfolio concentration and the long tail behind them.' },
    compare: { title: ['Supplier', 'Compare'], sub: 'Coca-Cola and PEPSI side by side on scale, profitability and how the profit pool is shared between them.' },
    decisions: { title: ['Plans &', 'Decisions'], sub: 'Compare sales value, volume and commercial benefits, then keep owners, expected impact and next actions alongside the evidence.' },
    notes: { title: ['Data', 'Notes'], sub: 'Coverage, quality flags, definitions and reconciliation for every number in this dashboard.' }
  };
  function viewFromHash() {
    var h = String(location.hash || '').replace(/^#\/?/, '').toLowerCase();
    return VIEW_IDS.indexOf(h) >= 0 ? h : 'overview';
  }

  var supplierPickerOpen = false;
  function closeSupplierPicker() {
    supplierPickerOpen = false;
    var pop = $('#supplierPicker');
    if (pop) pop.remove();
    var trigger = $('#supplierMulti');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  }
  function applySupplierSelection(ids) {
    state.supplierIds = ids && ids.length && ids.length < (state.dataset.suppliers || []).length ? ids.slice() : null;
    state.supplierId = state.supplierIds && state.supplierIds.length === 1 ? state.supplierIds[0] : 'all';
    resetPlanner(); resetLocalFilters(); closeSupplierPicker(); render();
  }
  function openSupplierPicker() {
    if (supplierPickerOpen) { closeSupplierPicker(); return; }
    var trigger = $('#supplierMulti');
    if (!trigger) return;
    var sups = state.dataset.suppliers || [];
    supplierPickerOpen = true;
    trigger.setAttribute('aria-expanded', 'true');
    var pop = document.createElement('div');
    pop.id = 'supplierPicker';
    pop.className = 'supplier-picker';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Filter suppliers');
    pop.innerHTML = '<div class="supplier-picker-search">' + icon('search', 15) + '<input id="supplierSearch" type="search" placeholder="Search suppliers…" autocomplete="off" aria-label="Search suppliers"><button type="button" id="supplierSelectAll" class="supplier-all-btn">All</button></div>' +
      '<div class="supplier-picker-list" id="supplierPickerList"></div>';
    trigger.parentNode.appendChild(pop);
    function draw(filter) {
      var q = String(filter || '').toLowerCase();
      var list = sups.filter(function (s) { return !q || s.name.toLowerCase().indexOf(q) >= 0 || s.group.toLowerCase().indexOf(q) >= 0; });
      $('#supplierPickerList').innerHTML = list.length ? list.map(function (s) {
        var active = isAll() || state.supplierIds.indexOf(s.id) >= 0;
        return '<button type="button" class="supplier-option' + (active ? ' active' : '') + '" data-supplier-id="' + esc(s.id) + '" role="checkbox" aria-checked="' + active + '">' +
          '<span class="supplier-check">' + (active ? icon('check', 12) : '') + '</span><span><b>' + esc(s.name) + '</b><small>' + esc(s.group || 'Unclassified') + (s.hasSales ? '' : ' · financials only') + '</small></span></button>';
      }).join('') : '<div class="supplier-empty">No suppliers found</div>';
    }
    draw('');
    var search = $('#supplierSearch');
    if (search) { search.focus(); search.addEventListener('input', function () { draw(search.value); }); }
    var allBtn = $('#supplierSelectAll');
    if (allBtn) allBtn.addEventListener('click', function () { applySupplierSelection(sups.map(function (s) { return s.id; })); });
  }

  function renderSidebar() {
    var sups = state.dataset.suppliers || [];
    var allSelected = isAll();
    var selectedCount = allSelected ? sups.length : (state.supplierIds ? state.supplierIds.length : 0);
    var triggerLabel = allSelected ? 'All suppliers' : (selectedCount === 1 ? supplierById(state.supplierIds[0]).name : selectedCount + ' suppliers');
    $('#supplierDD').innerHTML = '<label class="side-select-label">Supplier filter</label>' +
      '<button type="button" id="supplierMulti" class="supplier-search-trigger" aria-haspopup="dialog" aria-expanded="false" aria-label="Search and select suppliers">' +
      '<span class="supplier-trigger-ico">' + icon('users', 15) + '</span><span class="supplier-trigger-label">' + esc(triggerLabel) + '</span>' + icon('chevronDown', 14) + '</button>' +
      '<div class="side-select-hint">Search or select one or more</div>';

    $$('#nav .nav-item').forEach(function (a) {
      var on = a.getAttribute('data-view') === state.view;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });

    var total = rowsCount();
    var sheets = 3;
    var withSales = sups.filter(function (s) { return s.hasSales; }).length;
    var ys = datasetYears();
    var yearRange = ys.length ? (ys.length > 1 ? 'FY ' + ys[0] + '\u2013' + ys[ys.length - 1] : 'FY ' + ys[0]) : 'FY \u2014';
    $('#snapshot').innerHTML =
      '<div class="snapshot-k"><i></i> Data snapshot</div>' +
      '<div class="snapshot-file">' + esc(state.dataset.meta.sourceName || 'Workbook') + '</div>' +
      '<div class="snapshot-meta">' + total + ' rows \u00b7 ' + sheets + ' sheets \u00b7 ' + yearRange + '</div>' +
      '<div class="snapshot-cov">' + icon('shield', 13) + '<span>' + withSales + ' of ' + sups.length + ' suppliers have sales detail' + (state.source === 'synced' ? ' \u00b7 synced workbook' : '') + '</span></div>' +
      '<a class="snapshot-link" href="#notes" data-action="go-notes">Open data notes ' + icon('arrowRight', 13) + '</a>';
  }

  function renderHead() {
    var m = VIEW_META[state.view] || VIEW_META.overview;
    var years = datasetYears();
    function selectOptions(items, selected, allLabel) {
      var html = allLabel ? '<option value="all"' + (selected === 'all' ? ' selected' : '') + '>' + esc(allLabel) + '</option>' : '';
      return html + items.map(function (v) { return '<option value="' + esc(v) + '"' + (String(v) === String(selected) ? ' selected' : '') + '>' + esc(v) + '</option>'; }).join('');
    }
    var comparison = state.compareYear || priorYearNative(focusYear());
    var categoryList = (state.dataset.dimensions && state.dataset.dimensions.categories) || [];
    var branchList = (state.dataset.dimensions && state.dataset.dimensions.branches) || [];
    var status;
    if (state.source === 'synced') {
      var when = state.syncedAt || (state.dataset.meta && state.dataset.meta.generatedAt);
      status = '<span class="status-line synced">' + icon('check', 13) + '<b>Synced</b> · ' + esc(shortDateTime(when)) + ' · ' + esc(state.dataset.meta.sourceName) + '</span>';
    } else {
      status = '<span class="status-line">' + icon('clock', 13) + '<b>Snapshot</b> · ' + esc(shortDate(state.dataset.meta.generatedAt)) + ' · ' + esc(state.dataset.meta.sourceName) + '</span>';
    }
    $('#pageHead').innerHTML =
      '<div class="eyebrow"><b>Dreams Market</b><i></i>Commercial Intelligence</div>' +
      '<div class="head-row">' +
        '<div class="head-title-wrap"><h1 class="page-title">' + esc(m.title[0]) + ' <em>' + esc(m.title[1]) + '</em></h1><p class="page-sub">' + esc(m.sub) + '</p></div>' +
        '<div class="head-actions"><div class="action-row">' +
          '<button type="button" class="btn btn-ghost" data-action="print" title="Print this view or save as PDF">' + icon('file', 14) + 'Print / PDF</button>' +
          '<button type="button" class="btn btn-primary" data-action="sync" title="Load an updated workbook (.xlsx / .xls)">' + icon('upload', 15) + 'Sync Excel</button>' +
          '<button type="button" class="icon-btn" data-action="reset" aria-label="Reset data and filters" title="Reset data &amp; filters">' + icon('refresh', 17) + '</button>' +
        '</div>' + status + '</div>' +
      '</div>' +
      '<section class="global-filters" aria-label="Dashboard filters">' +
        '<label class="global-select"><span>Base year</span><select id="baseYearSelect" aria-label="Base year">' + selectOptions(years, focusYear()) + '</select></label>' +
        '<label class="global-select"><span>Compare with</span><select id="compareYearSelect" aria-label="Comparison year">' + selectOptions(years.filter(function (y) { return y !== focusYear(); }), comparison) + '</select></label>' +
        '<label class="global-select"><span>Category</span><select id="globalCategory" aria-label="Filter by category">' + selectOptions(categoryList, (state.ui.global || {}).category || 'all', 'All categories') + '</select></label>' +
        '<label class="global-select"><span>Branch</span><select id="globalBranch" aria-label="Filter by branch">' + selectOptions(branchList, (state.ui.global || {}).branch || 'all', 'All branches') + '</select></label>' +
        '<div class="metric-tabs" role="group" aria-label="Comparison metric"><span class="global-select-label">Metric</span><button type="button" data-action="metric" data-metric="value" aria-pressed="' + ((state.ui.global || {}).metric === 'value' ? 'true' : 'false') + '">Value</button><button type="button" data-action="metric" data-metric="volume" aria-pressed="' + ((state.ui.global || {}).metric === 'volume' ? 'true' : 'false') + '">Volume</button></div>' +
      '</section>';
  }

  function resetLocalFilters() {
    state.ui.sales = { category: 'all' };
    state.ui.branches = { category: 'all', search: '', sortKey: 'v26', sortDir: 'desc', leagueSort: 'top', show: 10 };
    state.ui.products = { category: 'all', brand: 'all', search: '', sortKey: 'value', sortDir: 'desc' };
    state.ui.compare = { metric: 'purchases', year: null };
    state.ui.global = { category: 'all', branch: 'all', metric: 'value' };
  }
  function resetPlanner() { state.ui.planner = { preset: 'base', growth: null, roi: null }; }

  function render(opts) {
    opts = opts || {};
    if (!state.dataset) return;
    if (state.supplierIds) state.supplierIds = state.supplierIds.filter(function (id) { return !!supplierById(id); });
    if (state.supplierIds && !state.supplierIds.length) state.supplierIds = null;
    var years = datasetYears();
    if (years.indexOf(focusYear()) < 0) state.focusYear = latestYear();
    if (years.indexOf(Number(state.compareYear)) < 0 || Number(state.compareYear) === focusYear()) state.compareYear = priorYearNative(focusYear());
    rebaseYearAliases();
    state.view = viewFromHash();
    renderSidebar();
    renderHead();
    renderView();
    if (opts.scroll) window.scrollTo(0, 0);
  }

  function renderView() {
    CHARTS = {};
    var host = $('#view');
    var fn = VIEW_RENDERERS[state.view] || VIEW_RENDERERS.overview;
    var html = fn();
    html = html.replace(/\b2025\b/g, String(state.compareYear || '—')).replace(/\b2026\b/g, String(focusYear()));
    host.innerHTML = html;
    mountCharts();
    /* the planner's tile sublabels are filled by the same sync used on slider input */
    if (PLANNER.base && document.getElementById('plGrowth')) syncPlannerUI();
  }

  function mountCharts() {
    $$('[data-chart]').forEach(function (host) {
      var b = CHARTS[host.getAttribute('data-chart')];
      if (!b) return;
      var w = Math.max(260, Math.floor(host.clientWidth || 0));
      if (!w) return;
      var key = w + 'x' + (host.getAttribute('data-h') || '');
      if (host.getAttribute('data-rendered') === key) return;
      host.setAttribute('data-rendered', key);
      var h = Number(host.getAttribute('data-h')) || 260;
      try { host.innerHTML = b(w, h).replace(/\b2025\b/g, String(state.compareYear || '—')).replace(/\b2026\b/g, String(focusYear())); } catch (err) { host.innerHTML = ''; if (window.console) console.error('Chart render failed:', err); }
    });
  }
  function chartHost(name, height, cls) {
    return '<div class="chart-host ' + (cls || '') + '" data-chart="' + name + '" data-h="' + height + '"></div>';
  }

  /* ======================================================================
     SVG chart builders (pixel-perfect at measured width)
     ====================================================================== */
  function svgWrap(w, h, label, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid meet">' + inner + '</svg>';
  }
  function niceCeil(v) {
    if (!(v > 0)) return 1;
    var exp = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
    var f = v / exp;
    var nf = f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 6 ? 6 : f <= 8 ? 8 : 10;
    return nf * exp;
  }
  function trimNum(n) { return String(Math.round(n * 10) / 10); }
  function fmtTickM(v) {
    if (v === 0) return '0';
    if (v >= 1e9) return trimNum(v / 1e9) + 'B';
    if (v >= 1e6) return trimNum(v / 1e6) + 'M';
    if (v >= 1e3) return trimNum(v / 1e3) + 'K';
    return trimNum(v);
  }
  function wrapLabel(name, max) {
    name = String(name || '');
    if (name.length <= max) return [name];
    var words = name.split(/\s+/);
    if (words.length === 1) return [name];
    var best = [name], bestDiff = Infinity;
    for (var i = 1; i < words.length; i++) {
      var a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
      var diff = Math.abs(a.length - b.length);
      if (diff < bestDiff) { bestDiff = diff; best = [a, b]; }
    }
    return best;
  }

  /* ---------- Branch momentum (vertical grouped bars) ---------- */
  function branchMomentumSVG(w, h, allRows) {
    var narrow = w < 540;
    var rows = allRows.slice(0, narrow ? 5 : 7);
    if (!rows.length) return svgWrap(w, h, 'No branch data', '');
    var mL = narrow ? 36 : 44, mR = 8, mT = 42, mB = narrow ? 50 : 54;
    var plotW = w - mL - mR, plotH = h - mT - mB;
    var maxV = Math.max.apply(null, rows.map(function (r) { return r.v26; }).concat([1]));
    var top = niceCeil(maxV * 1.06);
    var y = function (v) { return mT + plotH - (v / top) * plotH; };
    var out = '';
    for (var t = 0; t <= 4; t++) {
      var tv = top * t / 4, yy = y(tv);
      out += '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '" class="' + (t === 0 ? 'c-zero' : 'c-grid') + '"/>';
      out += '<text x="' + (mL - 7) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" class="c-axis">' + esc(fmtTickM(tv)) + '</text>';
    }
    out += '<text x="2" y="' + (mT - 24) + '" class="c-axis" style="letter-spacing:.09em;font-weight:750">EGP</text>';
    var band = plotW / rows.length;
    var barW = clamp(band * 0.24, 9, 22), gap = 4;
    rows.forEach(function (r, i) {
      var cx = mL + band * i + band / 2;
      var y25 = y(r.v25), y26 = y(r.v26);
      var h25 = Math.max(1, mT + plotH - y25), h26 = Math.max(1, mT + plotH - y26);
      var gTxt = r.growth == null ? '\u2014' : (r.growth >= 0 ? '+' : MINUS) + fmtNum(Math.abs(r.growth * 100), 1) + '%';
      var pos = r.growth != null && r.growth >= 0;
      var tip = tipRows(r.key, [
        ['FY 2025', exactMoney(r.v25)],
        ['FY 2026', exactMoney(r.v26)],
        ['Growth', r.growth == null ? '\u2014' : signedPct(r.growth), r.growth == null ? '' : (r.growth >= 0 ? 'g' : 'r')],
        ['Share of FY 2026', pct(r.share)]
      ]);
      out += '<g class="c-hit" tabindex="0" data-tip="' + esc(tip) + '" aria-label="' + esc(r.key + ': FY 2025 ' + exactMoney(r.v25) + ', FY 2026 ' + exactMoney(r.v26) + ', growth ' + (r.growth == null ? 'not available' : signedPct(r.growth))) + '">';
      out += '<rect x="' + (mL + band * i).toFixed(1) + '" y="' + mT + '" width="' + band.toFixed(1) + '" height="' + plotH + '" fill="transparent"/>';
      out += '<rect class="c-hoverable grow-y" style="--d:' + (i * 45) + 'ms" x="' + (cx - barW - gap / 2).toFixed(1) + '" y="' + y25.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h25.toFixed(1) + '" rx="3" fill="#D8CDBA"/>';
      out += '<rect class="c-hoverable grow-y" style="--d:' + (i * 45 + 40) + 'ms" x="' + (cx + gap / 2).toFixed(1) + '" y="' + y26.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h26.toFixed(1) + '" rx="3" fill="#1F63C4"/>';
      var cw = Math.max(42, gTxt.length * 5.6 + 12), chh = 16;
      var topBarY = Math.min(y25, y26);
      var chipY = Math.max(2, topBarY - 22), chipX = clamp(cx - cw / 2, mL, mL + plotW - cw);
      out += '<rect x="' + chipX.toFixed(1) + '" y="' + chipY.toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + chh + '" rx="5" fill="' + (r.growth == null ? '#F3EEE4' : (pos ? '#E7F1EB' : '#FBEAE2')) + '"/>';
      out += '<text x="' + (chipX + cw / 2).toFixed(1) + '" y="' + (chipY + 11.4).toFixed(1) + '" text-anchor="middle" style="font-size:9.5px;font-weight:750;fill:' + (pos ? '#247A55' : '#A44626') + '">' + esc(gTxt) + '</text>';
      var lines = wrapLabel(r.key, Math.max(6, Math.floor(band / 5.9)));
      lines.forEach(function (ln, li) {
        out += '<text x="' + cx.toFixed(1) + '" y="' + (mT + plotH + 17 + li * 13).toFixed(1) + '" text-anchor="middle" style="font-family:var(--font-ui);font-size:' + (narrow ? 10 : 10.5) + 'px;font-weight:650;fill:#3C4B5A">' + esc(ln) + '</text>';
      });
      out += '</g>';
    });
    return svgWrap(w, h, 'Grouped bar chart: top branches by FY 2026 sales value, compared with FY 2025', out);
  }

  /* ---------- Donut ---------- */
  function donutSVG(segments, total, centerValue, centerLabel) {
    var R = 70, C = 2 * Math.PI * R, cx = 100, cy = 100, sw = 21;
    var out = '<svg viewBox="0 0 200 200" role="img" aria-label="' + esc(centerLabel + ' composition: ' + centerValue) + '">';
    out += '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="#F1ECE1" stroke-width="' + sw + '"/>';
    var start = 0;
    var gapLen = segments.length > 1 ? 2.4 : 0;
    segments.forEach(function (s, i) {
      var share = total > 0 ? clamp(s.value / total, 0, 1) : 0;
      var len = share * C;
      var draw = Math.max(0, len - gapLen);
      if (draw > 0.2) {
        var tip = '<span class="tt">' + esc(s.label) + '</span><span class="tr"><span>Amount</span><b>' + esc(exactMoney(s.value)) + '</b></span><span class="tr"><span>Share</span><b>' + esc(pct(share)) + '</b></span>';
        out += '<circle class="donut-seg" cx="100" cy="100" r="' + R + '" fill="none" stroke="' + s.color + '" stroke-width="' + sw + '" stroke-dasharray="' + draw.toFixed(2) + ' ' + C.toFixed(2) + '" stroke-dashoffset="' + (-start).toFixed(2) + '" transform="rotate(-90 100 100)" data-tip="' + esc(tip) + '"/>';
      }
      start += len;
    });
    out += '<text x="100" y="97" text-anchor="middle" class="donut-center-val">' + esc(centerValue) + '</text>';
    out += '<text x="100" y="114" text-anchor="middle" class="donut-center-sub">' + esc(centerLabel) + '</text>';
    out += '</svg>';
    return out;
  }

  /* ---------- Waterfall: value growth decomposition ---------- */
  function waterfallSVG(w, h, d) {
    var M = 1e6;
    var a = barYears();
    var v25 = d.v25 / M, vol = d.volEff / M, price = d.priceEff / M, v26 = d.v26 / M;
    var items = [
      { label: 'FY ' + a.a, start: 0, end: v25, type: 'start', val: v25 },
      { label: 'Volume effect', start: v25, end: v25 + vol, type: vol >= 0 ? 'up' : 'down', val: vol },
      { label: 'Price & mix', start: v25 + vol, end: v25 + vol + price, type: price >= 0 ? 'up' : 'down', val: price },
      { label: 'FY ' + a.b, start: 0, end: v26, type: 'end', val: v26 }
    ];
    var narrow = w < 440;
    var mL = narrow ? 34 : 44, mR = 10, mT = 36, mB = 48;
    var plotW = w - mL - mR, plotH = h - mT - mB;
    var hi = 0;
    items.forEach(function (it) { hi = Math.max(hi, it.start, it.end); });
    var top = niceCeil(hi * 1.14);
    var y = function (v) { return mT + plotH - (v / top) * plotH; };
    var out = '';
    for (var t = 0; t <= 4; t++) {
      var tv = top * t / 4, yy = y(tv);
      out += '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '" class="' + (t === 0 ? 'c-zero' : 'c-grid') + '"/>';
      out += '<text x="' + (mL - 7) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" class="c-axis">' + esc(fmtTickM(tv * M)) + '</text>';
    }
    out += '<text x="2" y="' + (mT - 22) + '" class="c-axis" style="letter-spacing:.09em;font-weight:750">EGP</text>';
    var band = plotW / 4, barW = clamp(band * 0.5, 26, 78);
    var cxs = items.map(function (it, i) { return mL + band * i + band / 2; });
    // connectors
    for (var c = 0; c < 3; c++) {
      var lvl = y(items[c].end);
      out += '<line class="c-conn" x1="' + (cxs[c] + barW / 2 + 2).toFixed(1) + '" x2="' + (cxs[c + 1] - barW / 2 - 2).toFixed(1) + '" y1="' + lvl.toFixed(1) + '" y2="' + lvl.toFixed(1) + '"/>';
    }
    items.forEach(function (it, i) {
      var yTop = y(Math.max(it.start, it.end)), yBot = y(Math.min(it.start, it.end));
      var hh = Math.max(2, yBot - yTop);
      var fill = it.type === 'start' ? '#0F2D4A' : it.type === 'end' ? '#1F63C4' : it.type === 'up' ? '#B4CF46' : '#D2653F';
      var valTxt = (it.type === 'up' || it.type === 'down' ? (it.val >= 0 ? '+' : MINUS) : '') + fmtNum(Math.abs(it.val), 2);
      var vFill = it.type === 'up' ? '#247A55' : it.type === 'down' ? '#A44626' : '#13263B';
      var tip;
      if (it.type === 'start' || it.type === 'end') tip = tipRows(it.label + ' net sales', [['Sales value', exactMoney(it.val * M)], ['Units', units(d.q25 || d.q26)]]);
      else if (i === 1) tip = tipRows('Volume effect', [['Formula', '(Q\u2082\u2086 \u2212 Q\u2082\u2085) \u00d7 FY 2025 price'], ['Impact', (it.val >= 0 ? '+' : MINUS) + exactMoney(Math.abs(it.val * M)), it.val >= 0 ? 'g' : 'r'], ['Volume change', signedPct(growthRate(d.q26, d.q25))]]);
      else tip = tipRows('Price & mix effect', [['Formula', 'Value change \u2212 volume effect'], ['Impact', (it.val >= 0 ? '+' : MINUS) + exactMoney(Math.abs(it.val * M)), it.val >= 0 ? 'g' : 'r']]);
      out += '<g class="c-hit" tabindex="0" data-tip="' + esc(tip) + '" aria-label="' + esc(it.label + ': ' + (it.type === 'up' || it.type === 'down' ? signedPct(it.val / 100) : exactMoney(it.val * M))) + '">';
      out += '<rect x="' + (cxs[i] - band * 0.46).toFixed(1) + '" y="' + mT + '" width="' + (band * 0.92).toFixed(1) + '" height="' + plotH + '" fill="transparent"/>';
      out += '<rect class="c-hoverable grow-y" style="--d:' + (i * 70) + 'ms" x="' + (cxs[i] - barW / 2).toFixed(1) + '" y="' + yTop.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="4" fill="' + fill + '"/>';
      var ly = it.type === 'down' ? (yBot + 14) : (yTop - 8);
      out += '<text x="' + cxs[i].toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" style="font-family:var(--font-ui);font-size:' + (narrow ? 10 : 11.5) + 'px;font-weight:750;fill:' + vFill + ';font-variant-numeric:tabular-nums">' + esc(valTxt) + '</text>';
      out += '<text x="' + cxs[i].toFixed(1) + '" y="' + (mT + plotH + 18) + '" text-anchor="middle" style="font-family:var(--font-ui);font-size:' + (narrow ? 9.5 : 11) + 'px;font-weight:700;fill:#13263B">' + esc(it.label) + '</text>';
      out += '</g>';
    });
    return svgWrap(w, h, 'Waterfall of net sales from FY ' + a.a + ' to FY ' + a.b + ' split into volume effect and price and mix effect', out);
  }

  /* ---------- Category growth matrix (bubble scatter) ---------- */
  function bubbleSVG(w, h, pts) {
    var narrow = w < 480;
    var mL = narrow ? 38 : 48, mR = 14, mT = 18, mB = 46;
    var plotW = w - mL - mR, plotH = h - mT - mB;
    var xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
    var xlo = Math.min.apply(null, xs.concat([0])), xhi = Math.max.apply(null, xs.concat([0]));
    var ylo = Math.min.apply(null, ys.concat([0])), yhi = Math.max.apply(null, ys.concat([0]));
    var xPad = Math.max(8, (xhi - xlo) * 0.12), yPad = Math.max(6, (yhi - ylo) * 0.12);
    xlo = Math.floor((xlo - xPad) / 10) * 10; xhi = Math.ceil((xhi + xPad * 0.7) / 10) * 10;
    ylo = Math.floor((ylo - yPad * 0.8) / 10) * 10; yhi = Math.ceil((yhi + yPad * 0.9) / 10) * 10;
    if (xhi <= xlo) xhi = xlo + 10; if (yhi <= ylo) yhi = ylo + 10;
    var X = function (v) { return mL + ((v - xlo) / (xhi - xlo)) * plotW; };
    var Y = function (v) { return mT + plotH - ((v - ylo) / (yhi - ylo)) * plotH; };
    function stepFor(span) {
      var cands = [5, 10, 20, 25, 50, 100, 200, 500];
      for (var i = 0; i < cands.length; i++) { if (span / cands[i] <= 6.2) return cands[i]; }
      return 1000;
    }
    var out = '';
    // grid
    var xsStep = stepFor(xhi - xlo), ysStep = stepFor(yhi - ylo);
    var tickEvery = narrow ? 2 : 1;
    var xi = 0;
    for (var xv = Math.ceil(xlo / xsStep) * xsStep; xv <= xhi + 1e-6; xv += xsStep, xi++) {
      var gx = X(xv);
      out += '<line x1="' + gx.toFixed(1) + '" x2="' + gx.toFixed(1) + '" y1="' + mT + '" y2="' + (mT + plotH) + '" class="' + (Math.abs(xv) < 1e-6 ? 'c-zero' : 'c-grid') + '"/>';
      if (xi % tickEvery === 0 || Math.abs(xv) < 1e-6) out += '<text x="' + gx.toFixed(1) + '" y="' + (mT + plotH + 16) + '" text-anchor="middle" class="c-axis">' + (xv === 0 ? '0' : (xv > 0 ? '+' : MINUS) + Math.abs(xv) + '%') + '</text>';
    }
    var yi = 0;
    for (var yv = Math.ceil(ylo / ysStep) * ysStep; yv <= yhi + 1e-6; yv += ysStep, yi++) {
      var gy = Y(yv);
      out += '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + gy.toFixed(1) + '" y2="' + gy.toFixed(1) + '" class="' + (Math.abs(yv) < 1e-6 ? 'c-zero' : 'c-grid') + '"/>';
      out += '<text x="' + (mL - 7) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="end" class="c-axis">' + (yv === 0 ? '0' : (yv > 0 ? '+' : MINUS) + Math.abs(yv) + '%') + '</text>';
    }
    // quadrant labels (outer corners, away from typical bubbles)
    out += '<text x="' + (mL + plotW - 4) + '" y="' + (mT + 10) + '" text-anchor="end" class="c-quad">Healthy growth</text>';
    out += '<text x="' + (mL + 5) + '" y="' + (mT + 10) + '" class="c-quad">Price-led</text>';
    out += '<text x="' + (mL + 5) + '" y="' + (mT + plotH - 6) + '" class="c-quad">Under pressure</text>';
    out += '<text x="' + (mL + plotW - 4) + '" y="' + (mT + plotH - 6) + '" text-anchor="end" class="c-quad">Volume without value</text>';
    // axis titles
    out += '<text x="' + (mL + plotW / 2) + '" y="' + (h - 5) + '" text-anchor="middle" style="font-family:var(--font-ui);font-size:9.5px;font-weight:750;letter-spacing:.09em;fill:#8A94A0">VOLUME GROWTH \u2192</text>';
    out += '<text x="' + (narrow ? 10 : 12) + '" y="' + (mT + plotH / 2) + '" text-anchor="middle" transform="rotate(-90 ' + (narrow ? 10 : 12) + ' ' + (mT + plotH / 2) + ')" style="font-family:var(--font-ui);font-size:9.5px;font-weight:750;letter-spacing:.09em;fill:#8A94A0">VALUE GROWTH \u2192</text>';
    // bubbles
    var totalVal = sum(pts, function (p) { return p.value; }) || 1;
    var maxShare = Math.max.apply(null, pts.map(function (p) { return p.value / totalVal; }).concat([0.01]));
    var bubbles = pts.map(function (p) {
      var share = p.value / totalVal;
      var r = 9 + 21 * Math.sqrt(share / maxShare);
      return { p: p, cx: X(p.x), cy: Y(p.y), r: r, share: share };
    });
    var placed = [];
    function overlap(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
    function hitsBubble(rect, b) {
      var nx = clamp(b.cx, rect.x, rect.x + rect.w), ny = clamp(b.cy, rect.y, rect.y + rect.h);
      var dx = b.cx - nx, dy = b.cy - ny;
      return dx * dx + dy * dy < (b.r + 4) * (b.r + 4);
    }
    // draw bubbles + their labels, biggest first
    var order = bubbles.slice().sort(function (a, b) { return b.r - a.r; });
    var labelsOut = '';
    order.forEach(function (b) {
      var p = b.p;
      var name = p.name, sub = (p.y >= 0 ? '+' : MINUS) + fmtNum(Math.abs(p.y), 1) + '% value';
      var lw = Math.max(name.length * (narrow ? 5.6 : 6.1), sub.length * 5.0) + 2, lh = 25;
      var gap = 7;
      var fx = (b.cx - mL) / plotW, fy = (b.cy - mT) / plotH;
      var pref = [];
      if (fx > 0.72) pref = ['left', 'bottom', 'top', 'right'];
      else if (fx < 0.2 && fy > 0.72) pref = ['bottom', 'right', 'left', 'top'];
      else pref = ['right', 'top', 'bottom', 'left'];
      var chosen = null;
      for (var k = 0; k < pref.length; k++) {
        var side = pref[k], rect;
        if (side === 'right') rect = { x: b.cx + b.r + gap, y: b.cy - lh / 2, w: lw, h: lh };
        else if (side === 'left') rect = { x: b.cx - b.r - gap - lw, y: b.cy - lh / 2, w: lw, h: lh };
        else if (side === 'top') rect = { x: b.cx - lw / 2, y: b.cy - b.r - gap - lh, w: lw, h: lh };
        else rect = { x: b.cx - lw / 2, y: b.cy + b.r + gap, w: lw, h: lh };
        var inBounds = rect.x >= 2 && rect.x + rect.w <= w - 2 && rect.y >= 2 && rect.y + rect.h <= mT + plotH + 2;
        var collide = false;
        if (inBounds) {
          for (var j = 0; j < bubbles.length; j++) { if (bubbles[j] !== b && hitsBubble(rect, bubbles[j])) { collide = true; break; } }
          if (!collide) { for (var q = 0; q < placed.length; q++) { if (overlap(rect, placed[q])) { collide = true; break; } } }
        }
        if (inBounds && !collide) { chosen = rect; break; }
        if (!chosen) chosen = rect;
      }
      placed.push(chosen);
      labelsOut += '<text x="' + chosen.x.toFixed(1) + '" y="' + (chosen.y + 10).toFixed(1) + '" style="font-family:var(--font-ui);font-size:' + (narrow ? 10 : 11) + 'px;font-weight:750;fill:#13263B;stroke:#FFFDF8;stroke-width:3px;paint-order:stroke">' + esc(name) + '</text>';
      labelsOut += '<text x="' + chosen.x.toFixed(1) + '" y="' + (chosen.y + 22).toFixed(1) + '" style="font-family:var(--font-ui);font-size:9.5px;font-weight:650;fill:#667381;stroke:#FFFDF8;stroke-width:3px;paint-order:stroke">' + esc(sub) + '</text>';
    });
    bubbles.forEach(function (b) {
      var p = b.p;
      var tip = tipRows(p.name, [
        ['FY 2026 value', exactMoney(p.value)],
        ['Value growth', signedPct(p.y >= 0 ? p.y / 100 : p.y / 100), p.y >= 0 ? 'g' : 'r'],
        ['Volume growth', signedPct(p.x / 100), p.x >= 0 ? 'g' : 'r'],
        ['Share of sales', pct(b.share)]
      ]);
      out += '<g class="c-hit" tabindex="0" data-tip="' + esc(tip) + '" aria-label="' + esc(p.name + ': value growth ' + signedPct(p.y / 100) + ', volume growth ' + signedPct(p.x / 100) + ', FY 2026 value ' + exactMoney(p.value)) + '">';
      out += '<circle cx="' + b.cx.toFixed(1) + '" cy="' + b.cy.toFixed(1) + '" r="' + (b.r + 4).toFixed(1) + '" fill="transparent"/>';
      out += '<circle class="c-hoverable" cx="' + b.cx.toFixed(1) + '" cy="' + b.cy.toFixed(1) + '" r="' + b.r.toFixed(1) + '" fill="' + p.color + '" fill-opacity=".9" stroke="#FFFDF8" stroke-width="2"/>';
      out += '</g>';
    });
    out += labelsOut;
    return svgWrap(w, h, 'Bubble chart of all four categories: volume growth versus value growth, bubble size by FY 2026 sales value', out);
  }

  /* ---------- Cumulative share curve ---------- */
  function cumulativeSVG(w, h, items, topN) {
    var n = items.length;
    if (!n) return svgWrap(w, h, 'No product data', '');
    var narrow = w < 460;
    var mL = narrow ? 34 : 42, mR = 16, mT = 30, mB = 44;
    var plotW = w - mL - mR, plotH = h - mT - mB;
    var X = function (i) { return mL + (n > 1 ? (i / (n - 1)) * plotW : plotW / 2); };
    var Y = function (c) { return mT + plotH - clamp(c, 0, 1) * plotH; };
    var out = '';
    for (var t = 0; t <= 4; t++) {
      var pc = t / 4, yy = Y(pc);
      out += '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '" class="' + (t === 0 ? 'c-zero' : 'c-grid') + '"/>';
      out += '<text x="' + (mL - 7) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" class="c-axis">' + Math.round(pc * 100) + '%</text>';
    }
    var coords = items.map(function (it, i) { return { x: X(i), y: Y(it.cum) }; });
    var area = 'M' + coords[0].x.toFixed(1) + ',' + Y(0).toFixed(1) + ' ' + coords.map(function (c) { return 'L' + c.x.toFixed(1) + ',' + c.y.toFixed(1); }).join(' ') + ' L' + coords[n - 1].x.toFixed(1) + ',' + Y(0).toFixed(1) + ' Z';
    var line = coords.map(function (c, i) { return (i ? 'L' : 'M') + c.x.toFixed(1) + ',' + c.y.toFixed(1); }).join(' ');
    out += '<path d="' + area + '" fill="#1F63C4" fill-opacity=".09"/>';
    out += '<path d="' + line + '" fill="none" stroke="#164A94" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
    // guide at topN
    var k = clamp(topN, 1, n) - 1;
    var g = coords[k];
    var gy = Y(items[k].cum);
    out += '<line x1="' + mL + '" x2="' + (mL + plotW) + '" y1="' + gy.toFixed(1) + '" y2="' + gy.toFixed(1) + '" stroke="#C7921E" stroke-width="1.3" stroke-dasharray="4 4"/>';
    out += '<line x1="' + g.x.toFixed(1) + '" x2="' + g.x.toFixed(1) + '" y1="' + gy.toFixed(1) + '" y2="' + Y(0).toFixed(1) + '" stroke="#C7921E" stroke-width="1" stroke-opacity=".45" stroke-dasharray="3 4"/>';
    var txt = 'Top ' + (k + 1) + ' = ' + pct(items[k].cum) + ' of sales';
    var bw = txt.length * 5.7 + 16, bh = 22;
    var bx = clamp(g.x + 10, mL, mL + plotW - bw), by = gy - bh - 7;
    if (by < 2) { by = gy + 8; }
    out += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh + '" rx="6" fill="#0F2D4A"/>';
    out += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by + 14.5).toFixed(1) + '" text-anchor="middle" style="font-family:var(--font-ui);font-size:10px;font-weight:700;fill:#F7F3EA">' + esc(txt) + '</text>';
    // x ticks
    var step = n <= 10 ? 1 : Math.ceil(n / 7);
    for (var i = 0; i < n; i++) {
      if (i % step === 0 || i === n - 1) out += '<text x="' + coords[i].x.toFixed(1) + '" y="' + (mT + plotH + 16) + '" text-anchor="middle" class="c-axis">' + (i + 1) + '</text>';
    }
    // dots + hit areas
    var dotR = n > 16 ? 2.6 : 3.8;
    items.forEach(function (it, i) {
      var c = coords[i];
      var tip = tipRows('Rank ' + (i + 1) + ' \u00b7 ' + it.short, [['2025 value', exactMoney(it.value)], ['Share of sales', pct(it.share)], ['Cumulative share', pct(it.cum), 'g']]);
      out += '<g class="c-hit" tabindex="0" data-tip="' + esc(tip) + '" aria-label="' + esc('Rank ' + (i + 1) + ' ' + it.label + ', cumulative ' + pct(it.cum)) + '">';
      out += '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="10" fill="transparent"/>';
      out += '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="' + dotR.toFixed(1) + '" fill="#FFFDF8" stroke="#164A94" stroke-width="2"/>';
      out += '</g>';
    });
    out += '<circle cx="' + g.x.toFixed(1) + '" cy="' + g.y.toFixed(1) + '" r="5" fill="#C7921E" stroke="#FFFDF8" stroke-width="2"/>';
    out += '<text x="' + (mL + plotW / 2) + '" y="' + (h - 5) + '" text-anchor="middle" style="font-family:var(--font-ui);font-size:9.5px;font-weight:750;letter-spacing:.09em;fill:#8A94A0">PRODUCT RANK BY FY 2025 VALUE \u2192</text>';
    return svgWrap(w, h, 'Cumulative share of 2025 product sales by rank; top ' + (k + 1) + ' products account for ' + pct(items[k].cum), out);
  }

  /* ======================================================================
     Shared cards: face-off, signals
     ====================================================================== */
  function faceoffData(fy, py) {
    return topSuppliersBy(fy, 'margin', 2).map(function (x) {
      var f = finAgg(fy, [x.sup.id]);
      var fp = py ? finAgg(py, [x.sup.id]) : null;
      return {
        sup: x.sup, name: x.sup.name, color: x.color, margin: f.margin, roi: f.roi, purchases: f.purchases,
        growth: fp ? growthRate(f.margin, fp.margin) : null, prevMargin: fp ? fp.margin : null
      };
    });
  }
  function faceoffCard(fy, py) {
    var fo = faceoffData(fy, py);
    var head = cardHead('scale', 'tint-terra', 'Supplier Face-off', 'Back-margin pool \u00b7 FY ' + fy, '<span class="badge badge-panel">' + fo.length + ' suppliers</span>');
    if (!fo.length) return '<section class="card span-4">' + head + emptyState({ size: 'sm', title: 'No financial rows', text: 'Add financial data for the selected supplier to compare.' }) + '</section>';
    var poolM = sum(fo, function (x) { return x.margin; }) || 1;
    var poolP = sum(fo, function (x) { return x.purchases; }) || 1;
    fo.forEach(function (x) { x.mShare = x.margin / poolM; x.pShare = x.purchases / poolP; });
    var rows = fo.map(function (x, i) {
      return '<div class="fo-row" style="--i:' + i + '">' +
        '<div class="fo-id"><span class="fo-mono" style="--c:' + x.color + '">' + esc(String(x.name || '?').charAt(0).toUpperCase()) + '</span>' +
          '<div style="min-width:0"><div class="fo-name">' + esc(x.name) + '</div><div class="fo-cap">' + pct(x.mShare) + ' of margin pool</div></div></div>' +
        '<div class="fo-num"><div class="fo-val">' + money(x.margin) + '</div><div class="fo-sub">' + (x.prevMargin != null ? growthTag(x.margin, x.prevMargin) : '<span class="flat">FY ' + fy + ' baseline</span>') + '</div></div>' +
        '<div class="fo-roi" style="--c:' + x.color + '"><div class="fo-val">' + pct(x.roi, 2) + '</div><div class="fo-sub">ROI</div></div>' +
      '</div>';
    }).join('');
    var thick = '<div class="split-bar">' + fo.map(function (x) {
      return '<span class="split-seg" style="width:' + (x.mShare * 100).toFixed(2) + '%;background:' + x.color + '">' + (x.mShare > 0.14 ? pct(x.mShare) : '') + '</span>';
    }).join('') + '</div>';
    var thin = '<div class="split-bar thin">' + fo.map(function (x) {
      return '<span class="split-seg thin" style="width:' + (x.pShare * 100).toFixed(2) + '%;background:' + x.color + '"></span>';
    }).join('') + '</div>';
    var thinLabels = '<div class="split-labels">' + fo.map(function (x) {
      return '<span>' + esc(x.name) + ' <b>' + pct(x.pShare) + '</b></span>';
    }).join('') + '</div>';
    var lead = fo.slice().sort(function (a, b) { return b.mShare - a.mShare; })[0];
    var lag = fo.slice().sort(function (a, b) { return a.mShare - b.mShare; })[0];
    var quote = fo.length > 1
      ? '<b>' + esc(lead.name) + '</b> turns <em>' + pct(lead.pShare) + '</em> of purchases into <em>' + pct(lead.mShare) + '</em> of the margin pool.'
      : '<b>' + esc(lead.name) + '</b> holds the entire back-margin pool on <em>' + pct(lead.pShare) + '</em> of purchases.';
    return '<section class="card span-4">' + head +
      '<div class="faceoff-list">' + rows + '</div>' +
      '<div style="margin-top:16px;display:flex;flex-direction:column;gap:6px">' +
        '<div class="split-cap"><span>Share of back margin</span><b>FY ' + fy + '</b></div>' + thick +
        '<div class="split-cap" style="margin-top:8px"><span>Share of purchases</span><b>FY ' + fy + '</b></div>' + thin + thinLabels +
      '</div>' +
      '<div class="card-foot" style="display:flex;flex-direction:column;gap:12px">' +
        '<div class="insight-quote">' + quote + '</div>' +
        '<a class="btn btn-ghost btn-sm" href="#compare" style="align-self:flex-start">Open full comparison ' + icon('arrowRight', 14) + '</a>' +
      '</div>' +
    '</section>';
  }

  function overviewSignals(fy, py, sa, fin, finPrev) {
    var out = [];
    var sales = salesScope('all');
    var salesAvail = sales.length > 0;
    var vF = yv(sa, fy), vP = py ? yv(sa, py) : null;
    var qF = yq(sa, fy), qP = py ? yq(sa, py) : null;
    var aspF = safeDiv(vF, qF), aspP = py ? safeDiv(vP, qP) : null;
    var cats = salesByCategory(sales);
    var branches = salesByBranch(sales);
    var totF = sum(cats, function (c) { return fy === state.compareYear ? c.v25 : c.v26; });
    var totP = py ? sum(cats, function (c) { return py === state.compareYear ? c.v25 : c.v26; }) : 0;
    var bTotF = sum(branches, function (b) { return fy === state.compareYear ? b.v25 : b.v26; });
    var gV = growthRate(vF, vP), gQ = growthRate(qF, qP), gA = growthRate(aspF, aspP);

    if (salesAvail && !isAll()) {
      if (gV != null && gQ != null) {
        if (gV > 0 && gQ < 0) {
          out.push({ icon: 'tag', kicker: 'Price, not volume', head: 'Growth is <em>price-led</em>, not volume-led.', stats: 'Sales value <b>' + signedPct(gV) + '</b> while volume moved <b>' + signedPct(gQ) + '</b>; average price ' + (gA >= 0 ? 'rose' : 'fell') + ' <b>' + pct(Math.abs(gA || 0)) + '</b> to <b>EGP ' + fmtNum(aspF, 2) + '</b>.' });
        } else if (gV > 0 && gQ >= 0) {
          out.push({ icon: 'tag', kicker: 'Volume + price', head: 'Value is growing on <em>both</em> volume and price.', stats: 'Sales value <b>' + signedPct(gV) + '</b> and volume <b>' + signedPct(gQ) + '</b>; average price <b>EGP ' + fmtNum(aspF, 2) + '</b> (' + signedPct(gA) + ').' });
        } else {
          out.push({ icon: 'tag', kicker: 'Top line', head: 'Sales value ' + (gV >= 0 ? 'grew' : 'declined') + ' <em>' + pct(Math.abs(gV)) + '</em> year on year.', stats: 'Sales value <b>' + signedPct(gV) + '</b> to <b>' + money(vF) + '</b>; volume <b>' + signedPct(gQ) + '</b>; average price <b>EGP ' + fmtNum(aspF, 2) + '</b>.' });
        }
      } else {
        out.push({ icon: 'tag', kicker: 'Baseline year', head: 'FY ' + fy + ' sets the <em>baseline</em> for growth.', stats: 'Sales value <b>' + money(vF) + '</b> on <b>' + units(qF) + '</b>; average price <b>EGP ' + fmtNum(aspF, 2) + '</b> per unit.' });
      }
      var growthCats = cats.filter(function (c) { return c.v26 > 0 && c.v25 > 0; }).map(function (c) { return { c: c, g: growthRate(c.v26, c.v25) }; }).sort(function (a, b) { return b.g - a.g; });
      var eng = cats.filter(function (c) { return c.key === 'Energy Drinks'; })[0] || (growthCats[0] && growthCats[0].c);
      if (eng) {
        var sF = totF > 0 ? (fy === state.compareYear ? eng.v25 : eng.v26) / totF : 0;
        var sPv = py && totP > 0 ? (py === state.compareYear ? eng.v25 : eng.v26) / totP : null;
        out.push({ icon: 'sparkles', kicker: 'Category engine', head: esc(eng.key) + ' is the <em>growth engine</em>.', stats: '<b>' + signedPct(growthRate(eng.v26, eng.v25)) + '</b> value / <b>' + signedPct(growthRate(eng.q26, eng.q25)) + '</b> volume' + (sPv != null ? '; share of sales <b>' + pct(sPv) + '</b> \u2192 <b>' + pct(sF) + '</b>' : '') + '.' });
      }
      var bs = branches.map(function (b) {
        var vf = fy === state.compareYear ? b.v25 : b.v26;
        return { key: b.key, vf: vf, g: growthRate(b.v26, b.v25), share: bTotF > 0 ? vf / bTotF : 0 };
      }).sort(function (a, b) { return b.vf - a.vf; });
      if (bs.length) {
        var top = bs[0];
        var decl = bs.filter(function (b) { return b.g != null && b.g < 0; }).sort(function (a, b) { return a.g - b.g; });
        if (decl.length) {
          out.push({ icon: 'store', kicker: 'Branch dispersion', head: esc(top.key) + ' <em>carries the book</em>; ' + esc(decl[0].key) + ' slips.', stats: esc(top.key) + ' <b>' + pct(top.share) + '</b> share' + (top.g != null ? ', <b>' + signedPct(top.g) + '</b>' : '') + '. ' + esc(decl[0].key) + ' <b>' + signedPct(decl[0].g) + '</b>' + (decl[1] ? ' and ' + esc(decl[1].key) + ' <b>' + signedPct(decl[1].g) + '</b>' : '') + '.' });
        } else {
          var best = bs.filter(function (b) { return b.g != null; }).sort(function (a, b) { return b.g - a.g; })[0];
          if (best) out.push({ icon: 'store', kicker: 'Branch dispersion', head: esc(top.key) + ' <em>leads</em> the branch book.', stats: esc(top.key) + ' <b>' + pct(top.share) + '</b> share, <b>' + signedPct(top.g) + '</b> growth; fastest riser ' + esc(best.key) + ' at <b>' + signedPct(best.g) + '</b>.' });
        }
      }
    } else if (!salesAvail) {
      var gM = finPrev ? growthRate(fin.margin, finPrev.margin) : null;
      var gP = finPrev ? growthRate(fin.purchases, finPrev.purchases) : null;
      if (gM != null && gP != null) {
        out.push({ icon: 'wallet', kicker: 'Margin momentum', head: 'Margin is scaling ' + (gM > gP ? '<em>faster</em>' : 'at a different pace') + ' than purchases.', stats: 'Back margin <b>' + signedPct(gM) + '</b> vs purchases <b>' + signedPct(gP) + '</b>; ROI <b>' + pct(fin.roi, 2) + '</b>' + (finPrev ? ' vs <b>' + pct(finPrev.roi, 2) + '</b>' : '') + '.' });
      } else {
        out.push({ icon: 'wallet', kicker: 'Baseline year', head: 'FY ' + fy + ' sets the <em>margin baseline</em>.', stats: 'Back margin <b>' + money(fin.margin) + '</b> on purchases of <b>' + money(fin.purchases) + '</b>; ROI <b>' + pct(fin.roi, 2) + '</b>.' });
      }
      var others = (state.dataset.suppliers || []).filter(function (s) { return activeIds().indexOf(s.id) < 0; });
      var bestO = others.map(function (s) { return { s: s, f: finAgg(fy, [s.id]) }; }).sort(function (a, b) { return b.f.roi - a.f.roi; })[0];
      if (bestO) {
        var gap = (bestO.f.roi - fin.roi) * 100;
        var bothTxt = '';
        if (finPrev && py) {
          var fP = finAgg(py, [bestO.s.id]);
          var dO = (bestO.f.roi - fP.roi) * 100, dS = (fin.roi - finPrev.roi) * 100;
          bothTxt = Math.abs(dO - dS) < 0.15 ? ' Both improved about <b>' + fmtNum(Math.abs(dS), 2) + ' pp</b> YoY.' : ' ' + esc(bestO.s.name) + ' moved <b>' + signedPp(dO) + '</b>, ' + esc(selectionName()) + ' <b>' + signedPp(dS) + '</b>.';
        }
        out.push({ icon: 'target', kicker: 'ROI gap', head: 'The ROI gap is <em>structural</em>, not a one-year dip.', stats: '<b>' + fmtNum(Math.abs(gap), 2) + ' pp</b> ' + (gap >= 0 ? 'below' : 'above') + ' ' + esc(bestO.s.name) + ' in FY ' + fy + '.' + bothTxt });
      }
      var allSups = state.dataset.suppliers || [];
      var poolM = sum(allSups, function (s) { return finAgg(fy, [s.id]).margin; }) || 1;
      var poolP = sum(allSups, function (s) { return finAgg(fy, [s.id]).purchases; }) || 1;
      out.push({ icon: 'pie', kicker: 'Profit pool', head: '<em>' + pct(fin.margin / poolM) + '</em> of the margin pool sits on no sales detail.', stats: '<b>' + pct(fin.purchases / poolP) + '</b> of purchases, <b>' + pct(fin.margin / poolM) + '</b> of margin; no sales rows to verify revenue quality.' });
    } else {
      /* All suppliers with some sales detail present */
      if (gV != null && gQ != null) {
        out.push({ icon: 'tag', kicker: 'Price, not volume', head: 'Growth is <em>price-led</em>, not volume-led.', stats: esc(salesScopeLabel()) + ' sales value <b>' + signedPct(gV) + '</b> while volume moved <b>' + signedPct(gQ) + '</b>; average price ' + (gA >= 0 ? 'rose' : 'fell') + ' <b>' + pct(Math.abs(gA || 0)) + '</b> to <b>EGP ' + fmtNum(aspF, 2) + '</b>.' });
      } else {
        out.push({ icon: 'tag', kicker: 'Baseline year', head: 'Sales detail covers <em>' + esc(salesScopeLabel()) + '</em> only.', stats: 'FY ' + fy + ' sales value <b>' + money(vF) + '</b> on <b>' + units(qF) + '</b>; average price <b>EGP ' + fmtNum(aspF, 2) + '</b>.' });
      }
      var eng2 = cats.filter(function (c) { return c.key === 'Energy Drinks'; })[0] || cats.slice().sort(function (a, b) { return (growthRate(b.v26, b.v25) || 0) - (growthRate(a.v26, a.v25) || 0); })[0];
      if (eng2) {
        var sF2 = totF > 0 ? (fy === state.compareYear ? eng2.v25 : eng2.v26) / totF : 0;
        var sPv2 = py && totP > 0 ? (py === state.compareYear ? eng2.v25 : eng2.v26) / totP : null;
        out.push({ icon: 'sparkles', kicker: 'Category engine', head: esc(eng2.key) + ' is the <em>growth engine</em>.', stats: '<b>' + signedPct(growthRate(eng2.v26, eng2.v25)) + '</b> value / <b>' + signedPct(growthRate(eng2.q26, eng2.q25)) + '</b> volume' + (sPv2 != null ? '; share of sales <b>' + pct(sPv2) + '</b> \u2192 <b>' + pct(sF2) + '</b>' : '') + '.' });
      }
      var tops = topSuppliersBy(fy, 'margin', 2).map(function (x) {
        var f = finAgg(fy, [x.sup.id]); var fp = py ? finAgg(py, [x.sup.id]) : null;
        return { name: x.sup.name, margin: f.margin, purchases: f.purchases, roi: f.roi, g: fp ? growthRate(f.margin, fp.margin) : null };
      });
      if (tops.length >= 2) {
        var pm = sum(tops, function (t) { return t.margin; }) || 1, pp = sum(tops, function (t) { return t.purchases; }) || 1;
        out.push({ icon: 'pie', kicker: 'Profit concentration', head: esc(tops[0].name) + ' converts <em>purchases into profit</em>.', stats: '<b>' + pct(tops[0].margin / pm) + '</b> of the margin pool on <b>' + pct(tops[0].purchases / pp) + '</b> of purchases; ' + esc(tops[1].name) + ' margin ' + (tops[1].g != null ? '<b>' + signedPct(tops[1].g) + '</b> ' : '') + 'but ROI <b>' + pct(tops[1].roi, 2) + '</b>.' });
      }
    }
    return out.slice(0, 3);
  }
  function signalsCard(fy, py, sa, fin, finPrev) {
    var sigs = overviewSignals(fy, py, sa, fin, finPrev);
    var head = cardHead('sparkles', 'tint-cobalt', 'Signals', 'Auto-generated reads \u00b7 ' + selectionName() + ' \u00b7 FY ' + fy, '<span class="badge badge-lime">Live read</span>');
    var body = sigs.length ? '<div class="signal-list">' + sigs.map(function (s) {
      return '<article class="signal"><span class="signal-ico">' + icon(s.icon, 15) + '</span><div><div class="signal-kicker">' + esc(s.kicker) + '</div><h3 class="signal-head">' + s.head + '</h3><p class="signal-stats">' + s.stats + '</p></div></article>';
    }).join('') + '</div>' : emptyState({ size: 'sm', title: 'Nothing to flag yet', text: 'Signals appear once financial and sales rows are available for this selection.' });
    return '<section class="card signals span-4">' + head + body + '</section>';
  }

  /* ======================================================================
     VIEW 1 — Executive Overview
     ====================================================================== */
  function viewOverview() {
    var fy = focusYear(), py = priorYear(fy);
    var fin = finAgg(fy), finPrev = py ? finAgg(py) : null;
    var sales = salesScope('all');
    var salesAvail = sales.length > 0;
    var sa = aggSales(sales);
    var scopeTxt = salesScopeLabel();
    var vF = yv(sa, fy), vP = py ? yv(sa, py) : null;
    var qF = yq(sa, fy), qP = py ? yq(sa, py) : null;
    var aspF = safeDiv(vF, qF), aspP = py ? safeDiv(vP, qP) : null;
    var allBadge = isAll() ? scopeTxt + ' only' : '';

    /* ---- KPI strip ---- */
    var kpis = [];
    if (salesAvail) {
      var onlyChip = allBadge ? ' <span class="kpi-badge">' + esc(allBadge) + '</span>' : '';
      kpis.push(kpiCard({ i: 0, icon: 'trending', tint: 'tint-cobalt', label: 'Net Sales', cur: 'EGP', value: compact(vF), cap: 'Sales value \u00b7 FY ' + fy, delta: deltaChip(vF, vP) + onlyChip }));
      kpis.push(kpiCard({ i: 1, icon: 'package', tint: 'tint-teal', label: 'Sales Volume', value: compact(qF), unit: 'units', cap: 'Units sold \u00b7 FY ' + fy, delta: deltaChip(qF, qP) + onlyChip }));
      kpis.push(kpiCard({ i: 2, icon: 'tag', tint: 'tint-amber', label: 'Avg. price / unit', cur: 'EGP', value: fmtNum(aspF, 2), cap: 'Sales value \u00f7 volume', delta: deltaChip(aspF, aspP) + onlyChip }));
    } else {
      kpis.push(kpiCard({ i: 0, icon: 'trending', tint: 'tint-cobalt', label: 'Net Sales', empty: 'Not supplied', cap: 'Financials only \u2014 no sales rows', delta: '<span class="delta neutral">Not in workbook</span>' }));
      kpis.push(kpiCard({ i: 1, icon: 'package', tint: 'tint-teal', label: 'Sales Volume', empty: 'Not supplied', cap: 'Financials only \u2014 no sales rows', delta: '<span class="delta neutral">Not in workbook</span>' }));
      kpis.push(kpiCard({ i: 2, icon: 'tag', tint: 'tint-amber', label: 'Avg. price / unit', empty: 'Not supplied', cap: 'Financials only \u2014 no sales rows', delta: '<span class="delta neutral">Not in workbook</span>' }));
    }
    kpis.push(kpiCard({ i: 3, icon: 'receipt', tint: 'tint-panel', label: 'Purchases', cur: 'EGP', value: compact(fin.purchases), cap: 'Supplier purchases · FY ' + fy, delta: deltaChip(fin.purchases, finPrev ? finPrev.purchases : null) }));
    kpis.push(kpiCard({ i: 4, icon: 'wallet', tint: 'tint-lime', label: 'Back Margin', cur: 'EGP', value: compact(fin.margin), cap: 'Reported total · FY ' + fy, delta: deltaChip(fin.margin, finPrev ? finPrev.margin : null) }));
    kpis.push(kpiCard({ i: 5, icon: 'percent', tint: 'tint-terra', label: 'Back margin ROI', value: pct(fin.roi, 2), cap: finPrev ? 'vs ' + pct(finPrev.roi, 2) + ' in FY ' + py : 'Baseline year', delta: deltaChip(fin.roi, finPrev ? finPrev.roi : null, { pp: true }) }));
    var activeBranchCount = salesAvail ? salesByBranch(sales).filter(function (b) { return b.v26 > 0 || b.q26 > 0; }).length : null;
    kpis.push(activeBranchCount == null
      ? kpiCard({ i: 6, icon: 'store', tint: 'tint-teal', label: 'Active branches', empty: 'Not supplied', cap: 'No sales detail in this coverage slice', delta: '<span class="delta neutral">Not in workbook</span>' })
      : kpiCard({ i: 6, icon: 'store', tint: 'tint-teal', label: 'Active branches', value: fmtNum(activeBranchCount), cap: 'Selling branches · FY ' + fy, delta: '<span class="delta neutral">' + salesByBranch(sales).length + ' with detail</span>' }));

    /* ---- Category performance ---- */
    var metric = state.ui.overview.metric;
    var by = barYears();
    var cats = salesByCategory(sales);
    function mval(c, y) {
      if (metric === 'volume') return y === state.compareYear ? c.q25 : c.q26;
      if (metric === 'asp') return (y === state.compareYear ? c.asp25 : c.asp26) || 0;
      return y === state.compareYear ? c.v25 : c.v26;
    }
    var totF = sum(cats, function (c) { return mval(c, fy); });
    var catRows = cats.map(function (c) {
      var a = mval(c, by.a), b = mval(c, by.b), fv = mval(c, fy);
      return { c: c, a: a, b: b, fv: fv, share: metric === 'asp' ? null : safeDiv(fv, totF) };
    }).sort(function (x, y) { return y.fv - x.fv; });
    var maxCat = 0;
    catRows.forEach(function (r) { maxCat = Math.max(maxCat, r.a, r.b); });
    var metricLabel = metric === 'volume' ? 'volume' : (metric === 'asp' ? 'average price' : 'sales value');
    var catDD = ddTrigger('ovMetric', {
      variant: 'compact', icon: 'sliders', value: metric,
      options: [{ value: 'value', label: 'Sales value', icon: 'coins' }, { value: 'volume', label: 'Volume', icon: 'package' }, { value: 'asp', label: 'Avg price', icon: 'tag' }],
      ariaLabel: 'Category chart metric',
      onSelect: function (v) { state.ui.overview.metric = v; renderView(); }
    });
    var catBody;
    if (!catRows.length) {
      catBody = emptyState({ size: 'sm', title: 'No sales detail', text: 'Financial KPIs still work for this supplier; category sales need Sales_Details rows.', actions: '<a class="btn btn-ghost btn-sm" href="#compare">Compare suppliers</a><a class="btn btn-soft btn-sm" href="#margin">Explore margin</a>' });
    } else {
      catBody = '<div class="pbars">' + catRows.map(function (r, i) {
        var a = r.a, b = r.b;
        var valHTML, subHTML;
        if (metric === 'value') { valHTML = '<small>EGP</small>' + compact(r.fv); subHTML = pct(r.share) + ' share'; }
        else if (metric === 'volume') { valHTML = compact(r.fv); subHTML = pct(r.share) + ' of volume'; }
        else {
          valHTML = '<small>EGP</small>' + fmtNum(r.fv, 2);
          subHTML = py ? 'FY ' + py + ' EGP ' + fmtNum(a, 2) : 'Avg price';
        }
        var otherY = fy === by.a ? by.b : by.a;
        var tip = tipRows(r.c.key + ' \u00b7 ' + metricLabel, [
          ['FY ' + by.a, metric === 'volume' ? compact(a) + ' units' : (metric === 'asp' ? 'EGP ' + fmtNum(a, 2) : exactMoney(a))],
          ['FY ' + by.b, metric === 'volume' ? compact(b) + ' units' : (metric === 'asp' ? 'EGP ' + fmtNum(b, 2) : exactMoney(b))],
          ['YoY growth', signedPct(growthRate(b, a)), (b - a) >= 0 ? 'g' : 'r'],
          [metric === 'asp' ? 'Share of sales' : 'Share of FY ' + fy + ' ' + (metric === 'volume' ? 'volume' : 'sales'), pct(safeDiv(mval(r.c, fy), totF))]
        ]);
        return pairedRow({
          dot: r.c.color, name: r.c.key, sub: subHTML, a: maxCat > 0 ? a / maxCat * 100 : 0, b: maxCat > 0 ? b / maxCat * 100 : 0,
          colorA: by.colorA, colorB: by.colorB, val: valHTML, extra: growthTag(b, a), tip: tip
        }, i);
      }).join('') + '</div>' +
      '<div class="card-foot">' + legend([{ color: by.colorA, label: 'FY ' + by.a }, { color: by.colorB, label: 'FY ' + by.b }]) + '</div>';
    }
    var catCard = '<section class="card span-5">' +
      cardHead('layers', 'tint-cobalt', 'Category Performance', 'Share of FY ' + fy + ' ' + (metric === 'volume' ? 'volume' : (metric === 'asp' ? 'sales \u00b7 average price per unit' : 'sales')), catDD) +
      catBody + '</section>';

    /* ---- Branch momentum ---- */
    var branches = salesByBranch(sales);
    var tot26 = sum(branches, function (b) { return b.v26; });
    branches.forEach(function (b) { b.growth = growthRate(b.v26, b.v25); b.share = safeDiv(b.v26, tot26) || 0; });
    var bsort = state.ui.overview.branchSort;
    var sorted = branches.slice();
    if (bsort === 'growth') sorted.sort(function (a, b) { return (b.growth == null ? -Infinity : b.growth) - (a.growth == null ? -Infinity : a.growth) || b.v26 - a.v26; });
    else if (bsort === 'pressure') sorted.sort(function (a, b) { return (a.growth == null ? Infinity : a.growth) - (b.growth == null ? Infinity : b.growth) || a.v26 - b.v26; });
    else sorted.sort(function (a, b) { return b.v26 - a.v26; });
    CHARTS.branchMomentum = function (w, h) { return branchMomentumSVG(w, h, sorted); };
    var branchDD = ddTrigger('ovBranchSort', {
      variant: 'compact', icon: 'sliders', value: bsort,
      options: [{ value: 'top', label: 'Top 7 by ' + focusYear(), icon: 'chart' }, { value: 'growth', label: 'Fastest growing', icon: 'trending' }, { value: 'pressure', label: 'Under pressure', icon: 'alert' }],
      ariaLabel: 'Branch chart sort',
      onSelect: function (v) { state.ui.overview.branchSort = v; renderView(); }
    });
    var subBySort = bsort === 'top' ? 'Top 7 branches by FY 2026 sales value compared with FY 2025' : (bsort === 'growth' ? 'Seven fastest-growing branches by sales value' : 'Seven branches under the most pressure');
    var branchBody = !branches.length
      ? emptyState({ size: 'sm', title: 'No branch detail', text: 'Sales_Details has no rows for this supplier, so branch momentum cannot be charted.', actions: '<a class="btn btn-ghost btn-sm" href="#margin">Explore margin</a>' })
      : chartHost('branchMomentum', 318) +
        '<div class="card-foot">' + legend([{ color: '#D8CDBA', label: 'FY 2025' }, { color: '#1F63C4', label: 'FY 2026' }]) +
        '<span style="margin-left:auto;font-size:10px;color:var(--soft);font-weight:600">Chip = value growth YoY</span></div>';
    var branchCard = '<section class="card span-7">' +
      cardHead('chart', 'tint-teal', 'Branch Momentum', subBySort, branches.length ? branchDD : '') +
      branchBody + '</section>';

    /* ---- Back margin composition ---- */
    var comps = [];
    COMPONENT_META.forEach(function (m) {
      var v = num(fin.components[m[0]]);
      if (v > 0.5) comps.push({ label: m[1], value: v });
    });
    if (fin.unreconciled > 0.5) comps.push({ label: 'Other / unreconciled', value: fin.unreconciled });
    comps.sort(function (a, b) { return b.value - a.value; });
    comps.forEach(function (c, i) { c.color = COMP_COLORS[i % COMP_COLORS.length]; });
    var compTotal = sum(comps, function (c) { return c.value; });
    var donut = donutSVG(comps, compTotal, money(fin.margin), 'Reported margin');
    var donutLegend = comps.length ? '<div class="donut-legend">' + comps.map(function (c) {
      var tip = tipRows(c.label, [['Amount', exactMoney(c.value)], ['Share of margin', pct(safeDiv(c.value, compTotal))]]);
      return '<div class="donut-item" data-tip="' + esc(tip) + '"><i style="--c:' + c.color + '"></i><span class="dn">' + esc(c.label) + '</span><span class="dv">' + compact(c.value) + '</span><span class="ds">' + pct(safeDiv(c.value, compTotal)) + '</span></div>';
    }).join('') + '</div>' : '';
    var invNote = '';
    if (fin.invoice.length) {
      var invVals = [];
      fin.invoice.forEach(function (x) { var s = fmtNum(x.value * 100, 1) + '%'; if (invVals.indexOf(s) < 0) invVals.push(s); });
      invNote = '<div class="footnote">' + icon('alert', 12) + '<span>Invoice discount ' + esc(invVals.join(', ')) + ' flagged' + (fin.invoice.length > 1 ? ' for ' + esc(fin.invoice.map(function (x) { return x.supplier; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ')) : '') + '; not included in component sum.</span></div>';
    }
    var roiChip = '<span class="roi-chip">' + icon('trending', 13) + 'ROI ' + pct(fin.roi, 2) + ' \u00b7 ' + (finPrev ? signedPp((fin.roi - finPrev.roi) * 100) + ' YoY' : 'baseline year') + '</span>';
    var donutCard = '<section class="card span-4">' +
      cardHead('pie', 'tint-lime', 'Back Margin Composition', selectionName() + ' \u00b7 FY ' + fy + ' reported components') +
      (comps.length
        ? '<div class="donut-wrap"><div class="donut-svg">' + donut + '</div>' + donutLegend + '</div>'
        : '<div class="donut-wrap"><div class="donut-svg">' + donut + '</div><div class="donut-legend"><div class="dn" style="font-size:12px;color:var(--muted)">No component detail for this year.</div></div></div>') +
      '<div class="donut-foot">' + roiChip + invNote + '</div>' +
    '</section>';

    /* ---- Assemble ---- */
    var qc = qualityCounts();
    return '<div class="kpi-grid">' + kpis.join('') + '</div>' +
      '<div class="grid12">' + catCard + branchCard + '</div>' +
      '<div class="grid12">' + donutCard + faceoffCard(fy, py) + signalsCard(fy, py, sa, fin, finPrev) + '</div>' +
      '<div class="note-line" style="padding:0 4px">' + icon('info', 14) + '<span>Headline back margin uses reported totals. ' + qc.total + ' quality ' + (qc.total === 1 ? 'flag is' : 'flags are') + ' documented in Data Notes \u2014 <a href="#notes">open Data Notes</a>.</span></div>';
  }

  /* ======================================================================
     VIEW 2 — Sales Intelligence
     ====================================================================== */
  function viewSales() {
    var fy = focusYear(), py = priorYear(fy);
    var salesAll = salesScope('all');
    if (!salesAll.length) {
      var selectedHasSales = (state.dataset.sales || []).some(function (r) { return activeIds().indexOf(r.supplierId) >= 0; });
      var emptyCopy = selectedHasSales
        ? 'No sales rows match the active category and branch filters. Clear or change those filters to see reported sales; no values are estimated.'
        : 'The workbook holds financial rows for ' + esc(selectionName()) + ' — purchases, back margin and ROI — but no Sales_Details rows. Nothing is estimated or imputed. Compare suppliers on shared financial metrics, or explore the margin view.';
      return salesEmptyCard(selectedHasSales ? 'No sales match these filters' : 'No sales detail for <em>' + esc(selectionName()) + '</em>', emptyCopy);
    }
    var cat = state.ui.sales.category;
    var catsAll = (state.dataset.dimensions && state.dataset.dimensions.categories) ? state.dataset.dimensions.categories.slice() : [];
    salesAll.forEach(function (r) { if (catsAll.indexOf(r.category) < 0) catsAll.push(r.category); });
    if (cat !== 'all' && catsAll.indexOf(cat) < 0) cat = 'all';
    var sales = salesScope(cat);
    var sa = aggSales(sales);
    var scopeTxt = salesScopeLabel();
    var vF = yv(sa, fy), vP = py ? yv(sa, py) : null;
    var qF = yq(sa, fy), qP = py ? yq(sa, py) : null;
    var aspF = safeDiv(vF, qF), aspP = py ? safeDiv(vP, qP) : null;
    var gV = growthRate(vF, vP), gQ = growthRate(qF, qP), gA = growthRate(aspF, aspP);
    var catLabel = cat === 'all' ? 'All categories' : cat;

    /* ---- Filter row ---- */
    var catOpts = [{ value: 'all', label: 'All categories', caption: catsAll.length + ' categories in scope', icon: 'layers' }].concat(catsAll.map(function (c) {
      return { value: c, label: c, caption: 'Filter sales, brands and KPIs', dot: catColor(c) };
    }));
    var catDD = ddTrigger('salesCat', {
      variant: 'filter', icon: 'filter', label: 'Category', value: cat, options: catOpts, ariaLabel: 'Filter by category',
      caption: function (sel) { return sel.caption || ''; },
      onSelect: function (v) { state.ui.sales.category = v; renderView(); }
    });
    var filterRow = '<div class="filter-row">' + catDD +
      '<span class="filter-chip">' + icon('layers', 12) + '<b>' + sales.length + '</b> rows in view \u00b7 ' + esc(catLabel) + '</span>' +
      '<span class="spacer"></span>' +
      (isAll() ? '<div class="ribbon">' + icon('info', 15) + '<span><b>Sales rows cover ' + esc(scopeTxt) + ' only</b> \u00b7 1 of ' + (state.dataset.suppliers || []).length + ' suppliers. Financial KPIs on other views include every supplier.</span></div>' : '') +
    '</div>';

    /* ---- KPI mini cards ---- */
    var kpiNet = miniKpi({ label: 'Net sales \u00b7 FY ' + fy, cur: 'EGP', value: compact(vF), chip: deltaChip(vF, vP), sub: esc(catLabel) + (py ? ' \u00b7 vs ' + money(vP) + ' in FY ' + py : ' \u00b7 baseline year') });
    var kpiGrowth = miniKpi({ label: 'YoY growth', value: gV == null ? 'Baseline' : signedPct(gV), chip: gV == null ? '<span class="badge badge-panel">No prior year</span>' : (gV >= 0 ? '<span class="badge badge-green">' + icon('arrowUpRight', 11) + 'Growing</span>' : '<span class="badge badge-terra">' + icon('arrowDownRight', 11) + 'Declining</span>'), sub: gV == null ? 'FY ' + fy + ' is the first year in the workbook' : '<b style="color:var(--ink)">' + (vF - vP >= 0 ? '+' : MINUS) + money(Math.abs(vF - vP)) + '</b> value change vs FY ' + py });
    var kpiVol = miniKpi({ label: 'Sales volume \u00b7 FY ' + fy, value: compact(qF), unit: 'units', chip: deltaChip(qF, qP), sub: py ? esc(catLabel) + ' \u00b7 vs ' + compact(qP) + ' units in FY ' + py : 'Units sold in FY ' + fy });
    var kpiAsp = miniKpi({ label: 'Avg price / unit', cur: 'EGP', value: fmtNum(aspF, 2), chip: deltaChip(aspF, aspP), sub: py && aspP != null ? 'vs EGP ' + fmtNum(aspP, 2) + ' in FY ' + py + ' \u00b7 value \u00f7 volume' : 'Sales value \u00f7 volume' });
    var kpiRow = '<div class="mini-kpi-grid">' + kpiNet + kpiGrowth + kpiVol + kpiAsp + '</div>';

    /* ---- Waterfall ---- */
    var volEff = sa.q25 > 0 ? (sa.q26 - sa.q25) * (sa.v25 / sa.q25) : 0;
    var priceEff = (sa.v26 - sa.v25) - volEff;
    var wfData = { v25: sa.v25, v26: sa.v26, q25: sa.q25, q26: sa.q26, volEff: volEff, priceEff: priceEff };
    CHARTS.waterfall = function (w, h) { return waterfallSVG(w, h, wfData); };
    var by = barYears();
    var wfSentence = '<b>Volume</b> ' + (volEff < 0 ? 'trimmed' : 'added') + ' <b>' + money(Math.abs(volEff)) + '</b> at FY ' + by.a + ' prices; <b>price and mix</b> ' + (priceEff >= 0 ? 'added' : 'reduced') + ' <b>' + money(Math.abs(priceEff)) + '</b>.';
    var waterfallCard = '<section class="card span-6">' +
      cardHead('chart', 'tint-cobalt', 'Value Growth Decomposition', 'FY ' + by.a + ' \u2192 FY ' + by.b + ' \u00b7 ' + catLabel.toLowerCase() + ' \u00b7 EGP millions', '<span class="badge badge-panel">' + esc(scopeTxt) + (isAll() ? ' only' : '') + '</span>') +
      chartHost('waterfall', 286) +
      '<div class="card-foot" style="display:flex;flex-direction:column;gap:11px">' +
        legend([{ color: '#0F2D4A', label: 'FY ' + by.a }, { color: '#B4CF46', label: 'Increase' }, { color: '#D2653F', label: 'Decrease' }, { color: '#1F63C4', label: 'FY ' + by.b }]) +
        '<div class="insight-quote" style="font-size:15.5px">' + wfSentence + '</div>' +
      '</div>' +
    '</section>';

    /* ---- Category growth matrix (always all categories) ---- */
    var allCats = salesByCategory(salesAll);
    var totAll26 = sum(allCats, function (c) { return c.v26; }) || 1;
    var pts = allCats.map(function (c) {
      return {
        name: c.key, x: (growthRate(c.q26, c.q25) || 0) * 100, y: (growthRate(c.v26, c.v25) || 0) * 100,
        value: c.v26, color: c.color, share: c.v26 / totAll26
      };
    });
    CHARTS.bubble = function (w, h) { return bubbleSVG(w, h, pts); };
    var bubbleLegend = '<div class="legend" style="margin-top:8px">' + allCats.slice().sort(function (a, b) { return b.v26 - a.v26; }).map(function (c) {
      return '<span><i style="--c:' + c.color + '"></i>' + esc(c.key) + ' <b style="color:var(--muted);font-weight:600">' + pct(c.v26 / totAll26) + '</b></span>';
    }).join('') + '</div>';
    var bubbleCard = '<section class="card span-6">' +
      cardHead('target', 'tint-amber', 'Category Growth Matrix', 'Value growth vs volume growth, FY 2026 \u00b7 all ' + allCats.length + ' categories \u00b7 ignores the category filter', '<span class="badge badge-panel">Bubble = FY 2026 value</span>') +
      chartHost('bubble', 356) + '<div class="card-foot">' + bubbleLegend + '</div>' +
    '</section>';

    /* ---- Brand performance ---- */
    var brands = salesByBrand(sales);
    var bTotF = sum(brands, function (b) { return fy === state.compareYear ? b.v25 : b.v26; }) || 1;
    brands.forEach(function (b) { b.fv = fy === state.compareYear ? b.v25 : b.v26; b.share = b.fv / bTotF; });
    brands.sort(function (a, b) { return b.fv - a.fv; });
    var maxBrand = 0;
    brands.forEach(function (b) { maxBrand = Math.max(maxBrand, b.v25, b.v26); });
    var brandBody;
    if (!brands.length) brandBody = emptyState({ size: 'sm', title: 'No brands in this slice', text: 'Try another category filter.' });
    else {
      brandBody = '<div class="pbars">' + brands.map(function (b, i) {
        var tip = tipRows(brandLabel(b.key), [
          ['FY ' + by.a, exactMoney(b.v25)], ['FY ' + by.b, exactMoney(b.v26)],
          ['YoY growth', signedPct(growthRate(b.v26, b.v25)), (b.v26 - b.v25) >= 0 ? 'g' : 'r'],
          ['Share of FY ' + fy + ' subset', pct(b.share)]
        ]);
        return pairedRow({
          dot: catColor(b.category), name: brandLabel(b.key), sub: pct(b.share) + ' of ' + (cat === 'all' ? 'sales' : cat.toLowerCase()),
          a: maxBrand > 0 ? b.v25 / maxBrand * 100 : 0, b: maxBrand > 0 ? b.v26 / maxBrand * 100 : 0,
          colorA: by.colorA, colorB: by.colorB, val: '<small>EGP</small>' + compact(b.fv), extra: growthTag(b.v26, b.v25), tip: tip
        }, i);
      }).join('') + '</div>' +
      '<div class="card-foot">' + legend([{ color: by.colorA, label: 'FY ' + by.a }, { color: by.colorB, label: 'FY ' + by.b }]) + '</div>';
    }
    var brandCard = '<section class="card span-7 brand-card">' +
      cardHead('tag', 'tint-teal', 'Brand Performance', brands.length + (brands.length === 1 ? ' brand' : ' brands') + ' \u00b7 ' + catLabel.toLowerCase() + ' \u00b7 sorted by FY ' + fy + ' value') +
      brandBody + '</section>';

    /* ---- Category scorecard table ---- */
    var scoreRows = allCats.slice().sort(function (a, b) { return b.v26 - a.v26; }).map(function (c) {
      var sel = cat === c.key;
      return '<tr class="' + (sel ? 'highlight' : '') + '">' +
        '<td class="name"><span class="cat-cell"><span class="dot" style="--c:' + c.color + '"></span>' + esc(c.key) + (sel ? ' <span class="badge" style="margin-left:4px">Filtered</span>' : '') + '</span></td>' +
        '<td class="num">' + compact(c.v25) + '</td>' +
        '<td class="num strong">' + compact(c.v26) + '</td>' +
        '<td class="num">' + growthTag(c.v26, c.v25) + '</td>' +
        '<td class="num strong">' + pct(c.v26 / totAll26) + '</td>' +
        '<td class="num">' + growthTag(c.q26, c.q25) + '</td>' +
        '<td class="num">' + fmtNum(c.asp26, 2) + '</td>' +
      '</tr>';
    }).join('');
    var scoreCard = '<section class="card span-5 cat-score-card">' +
      cardHead('file', 'tint-panel', 'Category Scorecard', 'All categories \u00b7 EGP compact \u00b7 unaffected by the filter', '<span class="badge badge-panel">FY ' + by.a + ' vs FY ' + by.b + '</span>') +
      '<div class="table-plain"><table class="data cat-score-table">' +
        '<thead><tr><th>Category</th><th class="num">' + by.a + '</th><th class="num">' + by.b + '</th><th class="num">Growth</th><th class="num">Share ' + by.b + '</th><th class="num">Volume growth</th><th class="num">ASP ' + by.b + ' (EGP)</th></tr></thead>' +
        '<tbody>' + scoreRows + '</tbody>' +
      '</table></div>' +
      '<div class="card-foot note-line">' + icon('info', 13) + '<span>Value share is calculated on FY ' + by.b + ' sales. ASP = sales value \u00f7 volume.</span></div>' +
    '</section>';

    /* ---- Heatmap ---- */
    var heatCats = allCats.slice().sort(function (a, b) { return b.v26 - a.v26; }).map(function (c) { return c.key; });
    var heatBranches = salesByBranch(salesAll).sort(function (a, b) { return b.v26 - a.v26; });
    var hMap = {};
    salesAll.forEach(function (r) {
      var k = r.branch + '\u0001' + r.category;
      if (!hMap[k]) hMap[k] = { v25: 0, v26: 0, q25: 0, q26: 0 };
      hMap[k].v25 += num(r.value2025); hMap[k].v26 += num(r.value2026); hMap[k].q25 += num(r.volume2025); hMap[k].q26 += num(r.volume2026);
    });
    var maxShare = 0;
    heatBranches.forEach(function (b) {
      heatCats.forEach(function (c) { var o = hMap[b.key + '\u0001' + c]; if (o && b.v26 > 0) maxShare = Math.max(maxShare, o.v26 / b.v26); });
    });
    var heatHead = '<tr><th>Branch</th>' + heatCats.map(function (c) {
      return '<th class="' + (cat === c ? 'hl' : '') + '" style="text-align:right"><span style="display:inline-flex;align-items:center;gap:5px"><i class="dot" style="--c:' + catColor(c) + ';width:6px;height:6px"></i>' + esc(c) + '</span></th>';
    }).join('') + '<th class="num" style="text-align:right">FY 2026 total</th></tr>';
    var heatBody = heatBranches.map(function (b, i) {
      var cells = heatCats.map(function (c) {
        var o = hMap[b.key + '\u0001' + c] || { v25: 0, v26: 0 };
        var share = b.v26 > 0 ? o.v26 / b.v26 : 0;
        var zero = o.v26 <= 0;
        var a = zero ? 0 : 0.06 + 0.74 * Math.pow(share / (maxShare || 1), 0.85);
        var dark = a > 0.42;
        var tip = tipRows(b.key + ' \u00b7 ' + c, [['FY 2026 value', exactMoney(o.v26)], ['Share of branch', pct(share)], ['FY 2025 value', exactMoney(o.v25)], ['Growth', o.v25 > 0 ? signedPct(growthRate(o.v26, o.v25)) : '\u2014']]);
        return '<td class="cell ' + (dark ? 'dark ' : '') + (zero ? 'zero ' : '') + (cat === c ? 'hl' : '') + '" data-tip="' + esc(tip) + '"><div class="cell-in" style="--a:' + a.toFixed(3) + '"><span class="hv">' + (zero ? '\u2014' : compact(o.v26)) + '</span><span class="sh">' + (zero ? 'no sales' : pct(share)) + '</span></div></td>';
      }).join('');
      return '<tr><td class="b-cell"><span class="rk">' + (i + 1) + '</span>' + esc(b.key) + '</td>' + cells + '<td class="tot">' + compact(b.v26) + '<span class="sh">' + growthTag(b.v26, b.v25) + '</span></td></tr>';
    }).join('');
    var heatCard = '<section class="card span-12">' +
      cardHead('layers', 'tint-cobalt', 'Branch \u00d7 Category Mix', 'FY 2026 sales value and category share by branch' + (cat !== 'all' ? ' \u00b7 ' + cat + ' highlighted' : '') + ' \u00b7 darker cells carry a higher share of that branch\u2019s sales', '<span class="badge badge-panel">' + heatBranches.length + ' branches \u00d7 ' + heatCats.length + ' categories</span>') +
      '<div class="heat-wrap"><table class="heat"><thead>' + heatHead + '</thead><tbody>' + heatBody + '</tbody></table></div>' +
    '</section>';

    return filterRow + kpiRow + '<div class="grid12">' + waterfallCard + bubbleCard + '</div>' +
      '<div class="grid12">' + brandCard + scoreCard + '</div>' + heatCard;
  }

  /* ======================================================================
     VIEW 3 — Margin & Profit
     ====================================================================== */
  var PLANNER = { base: null };

  function signedMoney(n) {
    if (n == null || !isFinite(n)) return '\u2014';
    return (n >= 0 ? '+' : MINUS) + money(Math.abs(n));
  }
  function singleSupplier() {
    if (isAll()) return null;
    return supplierById(state.supplierId);
  }

  function plannerSetup() {
    PLANNER.base = null;
    var sup = singleSupplier();
    if (!sup) return null;
    var byr = latestYear(), pyr = priorYear(byr);
    var f = finAgg(byr, [sup.id]);
    var fp = pyr ? finAgg(pyr, [sup.id]) : null;
    var srows = salesFor([sup.id], 'all');
    var sa = aggSales(srows);
    var salesMode = srows.length > 0 && sa.v26 > 0;
    var actGrowth = salesMode ? growthRate(sa.v26, sa.v25) : growthRate(f.purchases, fp ? fp.purchases : null);
    actGrowth = actGrowth == null ? 0 : actGrowth * 100;
    var actRoi = f.roi * 100;
    var gMin = -20, gMax = salesMode ? 40 : 50;
    PLANNER.base = {
      sup: sup, name: sup.name, color: supColor(sup), mode: salesMode ? 'sales' : 'purchases',
      byr: byr, pyr: pyr, baseSales: sa.v26, basePurchases: f.purchases, baseMargin: f.margin,
      actualGrowth: actGrowth, actualRoi: actRoi, gMin: gMin, gMax: gMax, gStep: 0.5, rMin: 2, rMax: 40, rStep: 0.25
    };
    return PLANNER.base;
  }
  function plannerInputs() {
    var b = PLANNER.base; if (!b) return null;
    var p = state.ui.planner;
    var g = (p.growth != null && isFinite(p.growth)) ? p.growth : b.actualGrowth;
    var r = (p.roi != null && isFinite(p.roi)) ? p.roi : b.actualRoi;
    return { g: clamp(g, b.gMin, b.gMax), roi: clamp(r, b.rMin, b.rMax) };
  }
  function plannerCalc() {
    var b = PLANNER.base; var inp = plannerInputs();
    if (!b || !inp) return null;
    var g = inp.g / 100, roi = inp.roi / 100;
    var pPurch = b.basePurchases * (1 + g);
    var pMargin = pPurch * roi;
    var out = { g: inp.g, roi: inp.roi, pPurch: pPurch, pMargin: pMargin, delta: pMargin - b.baseMargin, roiDelta: pMargin - b.baseMargin };
    if (b.mode === 'sales') out.pSales = b.baseSales * (1 + g);
    return out;
  }
  function sliderFill(el) {
    if (!el) return;
    var min = Number(el.min), max = Number(el.max), val = Number(el.value);
    var p = max > min ? ((val - min) / (max - min)) * 100 : 0;
    el.style.setProperty('--p', clamp(p, 0, 100).toFixed(2) + '%');
  }
  function syncPlannerUI() {
    var b = PLANNER.base; if (!b) return;
    var inp = plannerInputs(), c = plannerCalc();
    if (!inp || !c) return;
    var fmtG = function (v) { return (v >= 0 ? '+' : MINUS) + fmtNum(Math.abs(v), 1) + '%'; };
    var fmtR = function (v) { return fmtNum(v, 2) + '%'; };
    var sg = document.getElementById('plGrowth'), sr = document.getElementById('plRoi');
    if (sg) {
      sg.value = String(inp.g); sliderFill(sg);
      sg.setAttribute('aria-valuetext', fmtG(inp.g));
      var diffG = inp.g - b.actualGrowth;
      sg.setAttribute('aria-valuenow', String(inp.g));
      if (Math.abs(diffG) < 1e-9) sg.setAttribute('aria-describedby', 'plGrowthBase');
    }
    if (sr) {
      sr.value = String(inp.roi); sliderFill(sr);
      sr.setAttribute('aria-valuetext', fmtR(inp.roi));
      sr.setAttribute('aria-valuenow', String(inp.roi));
    }
    var og = document.getElementById('plGrowthOut'), or = document.getElementById('plRoiOut');
    if (og) og.textContent = fmtG(inp.g);
    if (or) or.textContent = fmtR(inp.roi);
    function setOut(key, txt) { var el = document.querySelector('[data-planner-output=\"' + key + '\"]'); if (el) el.textContent = txt; }
    var cur = function (v) { return absCompact(v); };
    if (b.mode === 'sales') {
      setOut('sales', cur(c.pSales));
      setOut('salesSub', fmtG(c.g) + ' vs FY ' + b.byr + ' actual ' + money(b.baseSales));
      setOut('salesChg', signedMoney(c.pSales - b.baseSales));
    }
    setOut('purch', cur(c.pPurch));
    setOut('purchSub', fmtG(c.g) + ' vs FY ' + b.byr + ' actual ' + money(b.basePurchases));
    setOut('margin', cur(c.pMargin));
    setOut('marginSub', fmtR(c.roi) + ' ROI on projected purchases ' + money(c.pPurch));
    setOut('delta', signedMoney(c.delta));
    setOut('deltaSub', 'vs FY ' + b.byr + ' actual ' + money(b.baseMargin));
    var tile = document.querySelector('[data-planner-tile=\"delta\"]');
    if (tile) { tile.classList.toggle('pos', c.delta > 0.5); tile.classList.toggle('neg', c.delta < -0.5); }
    // ROI badge on the tile footer
    var badge = document.querySelector('[data-planner-out=\"roiBadge\"]');
    if (badge) badge.textContent = 'ROI ' + fmtR(c.roi) + (c.roi >= b.actualRoi ? ' \u00b7 ' + signedPp(c.roi - b.actualRoi) + ' vs base' : ' \u00b7 ' + signedPp(c.roi - b.actualRoi) + ' vs base');
    // Preset dropdown label
    var cfg = DROPDOWNS.get('plannerPreset');
    if (cfg) { cfg.value = state.ui.planner.preset; updateDDTrigger('plannerPreset'); }
  }
  function applyPreset(name) {
    var b = PLANNER.base; if (!b) return;
    var p = state.ui.planner;
    p.preset = name;
    if (name === 'base') { p.growth = null; p.roi = null; }
    else if (name === 'conservative') { p.growth = b.mode === 'sales' ? 5 : 10; p.roi = null; }
    else if (name === 'accelerate') { p.growth = 20; p.roi = Math.min(b.rMax, Math.round((b.actualRoi + 2) * 100) / 100); }
    else if (name === 'custom') { /* keep current inputs */ }
    syncPlannerUI();
  }

  function plannerCard() {
    var headBase = function (right, sub) {
      return '<div class=\"card-head\">' +
        '<span class=\"card-ico\">' + icon('sliders', 18) + '</span>' +
        '<div class=\"card-head-text\"><h2 class=\"card-title\">What-if <em>Planner</em></h2><p class=\"card-sub\">' + esc(sub) + '</p></div>' +
        (right ? '<div class=\"card-head-right\">' + right + '</div>' : '') +
      '</div>';
    };
    var b = plannerSetup();
    if (!b) {
      var sups = (state.dataset.suppliers || []);
      var btns = sups.map(function (s) {
        return '<button type=\"button\" class=\"btn btn-sm ' + (s.id === 'coca-cola' ? 'btn-lime' : 'btn-ghost') + '\" data-action=\"pick-supplier\" data-supplier=\"' + esc(s.id) + '\">' + icon(s.hasSales ? 'trending' : 'receipt', 14) + ' ' + esc(s.name) + (s.hasSales ? ' scenario' : ' scenario') + '</button>';
      }).join('');
      return '<section class=\"card planner span-5\">' + headBase('', 'Scenario modelling on FY ' + latestYear() + ' actuals') +
        '<div class=\"planner-locked\">' +
          '<span class=\"lock-ico\">' + icon('lock', 22) + '</span>' +
          '<h4>Pick a supplier to <em>run a scenario</em></h4>' +
          '<p>Aggregated scenarios would mix a sales-led model with a purchases-only model. Choose Coca-Cola or PEPSI in the sidebar \u2014 or with the buttons below \u2014 to model growth and ROI on FY ' + latestYear() + ' actuals.</p>' +
          '<div class=\"empty-actions\">' + btns + '</div>' +
        '</div>' +
        '<div class=\"planner-note\">' + icon('info', 12) + '<span>The planner always starts from FY ' + latestYear() + ' actuals, whichever focus year is selected in the header.</span></div>' +
      '</section>';
    }
    var isSales = b.mode === 'sales';
    var presetOpts = [
      { value: 'base', label: 'Base momentum', caption: 'Actual FY ' + b.byr + ' growth + actual ROI', icon: 'flag' },
      { value: 'conservative', label: 'Conservative', caption: isSales ? '5% sales growth, base ROI' : '10% purchase growth, base ROI', icon: 'shield' },
      { value: 'accelerate', label: 'Accelerate', caption: '20% growth, ROI +2 pp (capped at 40%)', icon: 'sparkles' },
      { value: 'custom', label: 'Custom', caption: 'Slider positions you have set', icon: 'sliders' }
    ];
    var presetDD = ddTrigger('plannerPreset', {
      variant: 'compact on-dark', icon: 'sparkles', label: 'Preset', value: state.ui.planner.preset, options: presetOpts, ariaLabel: 'Scenario preset',
      onSelect: function (v) { applyPreset(v); }
    });
    var inp = plannerInputs();
    var sub = isSales ? (b.name + ' \u00b7 starts from FY ' + b.byr + ' actuals \u00b7 sales-led model') : (b.name + ' \u00b7 starts from FY ' + b.byr + ' actuals \u00b7 purchases only');
    var fmtG = function (v) { return (v >= 0 ? '+' : MINUS) + fmtNum(Math.abs(v), 1) + '%'; };
    var gLabel = isSales ? 'Sales growth' : 'Purchase growth';
    var gHint = isSales ? 'Assumes purchases move in line with sales' : 'No sales detail \u2014 purchases drive the scenario';
    var growthField =
      '<div class=\"slider-field\">' +
        '<div class=\"slider-top\"><label for=\"plGrowth\">' + gLabel + '</label><output class=\"slider-out\" id=\"plGrowthOut\" for=\"plGrowth\">' + fmtG(inp.g) + '</output></div>' +
        '<input class=\"slider\" id=\"plGrowth\" type=\"range\" min=\"' + b.gMin + '\" max=\"' + b.gMax + '\" step=\"' + b.gStep + '\" value=\"' + inp.g + '\" data-planner=\"growth\" aria-valuetext=\"' + fmtG(inp.g) + '\">' +
        '<div class=\"slider-scale\"><span>' + MINUS + '20%</span><span id=\"plGrowthBase\" style=\"color:#B9C6D4;font-weight:700\">FY ' + b.byr + ' actual ' + fmtG(b.actualGrowth) + '</span><span>+' + b.gMax + '%</span></div>' +
      '</div>';
    var roiField =
      '<div class=\"slider-field\">' +
        '<div class=\"slider-top\"><label for=\"plRoi\">Back margin ROI</label><output class=\"slider-out\" id=\"plRoiOut\" for=\"plRoi\">' + fmtNum(inp.roi, 2) + '%</output></div>' +
        '<input class=\"slider\" id=\"plRoi\" type=\"range\" min=\"' + b.rMin + '\" max=\"' + b.rMax + '\" step=\"' + b.rStep + '\" value=\"' + inp.roi + '\" data-planner=\"roi\" aria-valuetext=\"' + fmtNum(inp.roi, 2) + '%\">' +
        '<div class=\"slider-scale\"><span>' + b.rMin + '%</span><span style=\"color:#B9C6D4;font-weight:700\">FY ' + b.byr + ' actual ' + fmtNum(b.actualRoi, 2) + '%</span><span>' + b.rMax + '%</span></div>' +
      '</div>';

    var c = plannerCalc();
    var tiles = '';
    if (isSales) {
      tiles += '<div class=\"p-tile\"><div class=\"p-tile-k\">Projected net sales</div><div class=\"p-tile-v\"><span class=\"cur\">EGP</span><span data-planner-output=\"sales\">' + absCompact(c.pSales) + '</span></div><div class=\"p-tile-s\" data-planner-output=\"salesSub\"></div></div>';
    }
    tiles += '<div class=\"p-tile\"><div class=\"p-tile-k\">Projected purchases</div><div class=\"p-tile-v\"><span class=\"cur\">EGP</span><span data-planner-output=\"purch\">' + absCompact(c.pPurch) + '</span></div><div class=\"p-tile-s\" data-planner-output=\"purchSub\"></div></div>';
    tiles += '<div class=\"p-tile\"><div class=\"p-tile-k\">Projected back margin</div><div class=\"p-tile-v\"><span class=\"cur\">EGP</span><span data-planner-output=\"margin\">' + absCompact(c.pMargin) + '</span></div><div class=\"p-tile-s\" data-planner-output=\"marginSub\"></div></div>';
    tiles += '<div class=\"p-tile\" data-planner-tile=\"delta\"><div class=\"p-tile-k\">Margin \u0394 vs FY ' + b.byr + '</div><div class=\"p-tile-v pos\"><span data-planner-output=\"delta\">' + signedMoney(c.delta).replace('EGP ', 'EGP ') + '</span></div><div class=\"p-tile-s\" data-planner-output=\"deltaSub\"></div></div>';

    return '<section class=\"card planner span-5\">' + headBase(presetDD, sub) +
      '<div class=\"planner-body\" style=\"margin-top:14px\">' + growthField + roiField + '</div>' +
      '<div class=\"planner-out\" style=\"grid-template-columns:repeat(' + (isSales ? 2 : 3) + ',minmax(0,1fr))\">' + tiles + '</div>' +
      '<div class=\"planner-note\">' + icon('info', 12) + '<span>' + (isSales ? 'Illustrative only. Purchases assumed to move in line with sales; ROI held at the chosen rate.' : 'Sales detail isn\u2019t supplied for ' + esc(b.name) + '; scenario runs on purchases. Illustrative only \u2014 ROI held at the chosen rate.') + '</span></div>' +
    '</section>';
  }

  function viewMargin() {
    var fy = focusYear(), py = priorYear(fy);
    var fin = finAgg(fy), finPrev = py ? finAgg(py) : null;
    var ys = datasetYears();
    var yA = ys[0], yB = ys[ys.length - 1];
    var gMargin = finPrev ? growthRate(fin.margin, finPrev.margin) : null;
    var gPurch = finPrev ? growthRate(fin.purchases, finPrev.purchases) : null;

    /* ---- KPI mini cards ---- */
    var k1 = miniKpi({ label: 'Purchases \u00b7 FY ' + fy, cur: 'EGP', value: compact(fin.purchases), chip: deltaChip(fin.purchases, finPrev ? finPrev.purchases : null), sub: finPrev ? 'vs ' + money(finPrev.purchases) + ' in FY ' + py : 'Supplier purchases \u00b7 baseline year' });
    var k2 = miniKpi({ label: 'Back margin \u00b7 FY ' + fy, cur: 'EGP', value: compact(fin.margin), chip: deltaChip(fin.margin, finPrev ? finPrev.margin : null), sub: finPrev ? 'vs ' + money(finPrev.margin) + ' in FY ' + py + ' \u00b7 reported total' : 'Reported total back margin' });
    var k3 = miniKpi({ label: 'Back margin ROI \u00b7 FY ' + fy, value: pct(fin.roi, 2), chip: finPrev ? '<span class=\"delta ' + (fin.roi >= finPrev.roi ? 'up' : 'down') + '\">' + icon(fin.roi >= finPrev.roi ? 'arrowUpRight' : 'arrowDownRight', 12) + signedPp((fin.roi - finPrev.roi) * 100) + '</span>' : '<span class=\"delta neutral\">Baseline year</span>', sub: finPrev ? 'vs ' + pct(finPrev.roi, 2) + ' in FY ' + py + ' \u00b7 margin \u00f7 purchases' : 'Back margin \u00f7 purchases' });
    var k4Label = 'Back-margin growth';
    var k4 = miniKpi({ label: k4Label, value: gMargin == null ? 'Baseline year' : signedPct(gMargin), chip: gMargin == null ? '<span class=\"badge badge-panel\">No prior year</span>' : (gMargin >= 0 ? '<span class=\"badge badge-green\">' + icon('arrowUpRight', 11) + 'Expanding</span>' : '<span class=\"badge badge-terra\">' + icon('arrowDownRight', 11) + 'Contracting</span>'), sub: gMargin == null ? 'FY ' + fy + ' is the earliest year in the workbook' : '<b style=\"color:var(--ink)\">' + signedMoney(fin.margin - finPrev.margin) + '</b> vs FY ' + py + ' \u00b7 purchases ' + (gPurch == null ? '\u2014' : signedPct(gPurch)) });
    var kpiRow = '<div class=\"mini-kpi-grid\">' + k1 + k2 + k3 + k4 + '</div>';

    /* ---- ROI benchmark (all suppliers, both years) ---- */
    var allSups = state.dataset.suppliers || [];
    var bRows = [];
    var maxRoi = 0;
    allSups.forEach(function (s) {
      ys.forEach(function (y) {
        var f = finAgg(y, [s.id]);
        if (f.purchases <= 0) return;
        var fPrev = y === yB && py ? finAgg(yA, [s.id]) : null;
        maxRoi = Math.max(maxRoi, f.roi);
        bRows.push({ sup: s, year: y, roi: f.roi, color: supColor(s), isFocus: y === fy, isSel: activeIds().indexOf(s.id) >= 0, delta: fPrev ? (f.roi - fPrev.roi) * 100 : null });
      });
    });
    var axisMax = Math.max(10, Math.ceil(maxRoi * 100 / 5) * 5);
    var ticks = [];
    for (var tv = 0; tv <= axisMax; tv += 5) ticks.push(tv);
    var benchRows = bRows.map(function (r, i) {
      var pctW = axisMax > 0 ? (r.roi * 100) / axisMax * 100 : 0;
      var cls = 'roi-row' + (r.isSel && !isAll() ? ' sel' : '') + (isAll() && r.isFocus ? ' emph' : '') + (r.year === yA ? ' prior' : ' current');
      var tip = tipRows(r.sup.name + ' \u00b7 FY ' + r.year, [['Purchases', exactMoney(finAgg(r.year, [r.sup.id]).purchases)], ['Back margin', exactMoney(finAgg(r.year, [r.sup.id]).margin)], ['ROI', pct(r.roi, 2), 'g']]);
      return '<div class=\"' + cls + '\" style=\"--c:' + r.color + ';--i:' + i + '\" data-tip=\"' + esc(tip) + '\">' +
        '<div class=\"roi-label\"><span class=\"dot\" style=\"--c:' + r.color + '\"></span><span class=\"roi-name\">' + esc(r.sup.name) + '</span><span class=\"roi-yr\">FY ' + r.year + '</span>' + (r.isSel && !isAll() ? '<span class=\"roi-mark\" title=\"Selected supplier\" aria-label=\"Selected supplier\">' + icon('check', 10) + '</span>' : '') + '</div>' +
        '<div class=\"roi-track\"><span class=\"roi-fill grow-x\" style=\"width:' + clamp(pctW, 0, 100).toFixed(2) + '%;--c:' + r.color + ';--d:' + (i * 55) + 'ms\"></span></div>' +
        '<div class=\"roi-val\"><b>' + pct(r.roi, 2) + '</b>' + (r.year === yB ? '<small class=\"' + (r.delta == null ? '' : (r.delta >= 0 ? 'grow' : 'fall')) + '\">' + (r.delta == null ? 'baseline' : (r.delta >= 0 ? '\u2191 +' : '\u2193 ' + MINUS) + fmtNum(Math.abs(r.delta), 2) + ' pp') + '</small>' : '') + '</div>' +
      '</div>';
    }).join('');
    var axisHTML = '<div class=\"roi-axis\"><span></span><div class=\"roi-ticks\">' + ticks.map(function (t) { return '<span style=\"left:' + (t / axisMax * 100).toFixed(2) + '%\">' + t + '%</span>'; }).join('') + '</div><span></span></div>';
    var byRoi = allSups.map(function (s) { return { s: s, f: finAgg(fy, [s.id]) }; }).filter(function (x) { return x.f.purchases > 0; }).sort(function (a, b) { return b.f.roi - a.f.roi; });
    var roiQuote = byRoi.length >= 2
      ? '<b>' + esc(byRoi[0].s.name) + '</b> earns <em>' + pct(byRoi[0].f.roi, 2) + '</em> ROI on purchases vs ' + esc(byRoi[1].s.name) + '\u2019s <em>' + pct(byRoi[1].f.roi, 2) + '</em> \u2014 a ' + fmtNum(Math.abs(byRoi[0].f.roi - byRoi[1].f.roi) * 100, 2) + ' pp gap in FY ' + fy + '.'
      : (byRoi.length ? '<b>' + esc(byRoi[0].s.name) + '</b> earns <em>' + pct(byRoi[0].f.roi, 2) + '</em> ROI on purchases in FY ' + fy + '.' : 'No supplier purchases in FY ' + fy + '.');
    var benchCard = '<section class=\"card span-5\">' +
      cardHead('gauge', 'tint-cobalt', 'ROI Benchmark', 'Back margin \u00f7 purchases \u00b7 every supplier, both years', '<span class=\"badge badge-panel\">FY ' + yA + ' vs FY ' + yB + '</span>') +
      '<div class=\"roi-bench\">' + benchRows + axisHTML + '</div>' +
      '<div class=\"card-foot\" style=\"display:flex;flex-direction:column;gap:10px\">' + legend(allSups.map(function (s) { return { color: supColor(s), label: s.name }; })) +
        '<div class=\"insight-quote\" style=\"font-size:15px\">' + roiQuote + '</div>' +
        '<div class=\"note-line\" style=\"font-size:10px\">' + icon('info', 12) + '<span>Lighter bar = FY ' + yA + ' (earlier year); full bar = FY ' + yB + '. ' + (isAll() ? 'Focus-year bars are emphasised.' : 'Selected supplier is outlined.') + '</span></div>' +
      '</div>' +
    '</section>';

    /* ---- Profit pool ---- */
    var poolSups = allSups.map(function (s) { var f = finAgg(fy, [s.id]); return { sup: s, f: f, color: supColor(s) }; }).filter(function (x) { return x.f.purchases > 0 || x.f.margin > 0; }).sort(function (a, b) { return b.f.purchases - a.f.purchases; });
    var totP = sum(poolSups, function (x) { return x.f.purchases; }) || 1;
    var totM = sum(poolSups, function (x) { return x.f.margin; }) || 1;
    poolSups.forEach(function (x) { x.pShare = x.f.purchases / totP; x.mShare = x.f.margin / totM; });
    function poolBar(label, total, key, shareKey) {
      var segs = poolSups.map(function (x) {
        var sh = x[shareKey];
        return '<span class=\"shift-seg grow-x\" style=\"width:' + (sh * 100).toFixed(2) + '%;background:' + x.color + ';--d:60ms\" data-tip=\"' + esc(tipRows(x.sup.name + ' \u00b7 ' + label, [['Amount', exactMoney(x.f[key])], ['Share', pct(sh)]]) ) + '\">' + (sh >= 0.1 ? esc(x.sup.name) + ' <small>' + pct(sh) + '</small>' : '') + '</span>';
      }).join('');
      return '<div class=\"shift-row\"><div class=\"shift-top\"><span class=\"shift-name\">' + esc(label) + '<span>FY ' + fy + '</span></span><span class=\"shift-anno\"><b>' + exactMoney(total) + '</b></span></div><div class=\"shift-bar\">' + segs + '</div></div>';
    }
    var statSups = poolSups.slice().sort(function (a, b) { return b.f.margin - a.f.margin; }).slice(0, 2);
    var poolStats = statSups.map(function (x) {
      var fp = py ? finAgg(py, [x.sup.id]) : null;
      var roiD = fp ? (x.f.roi - fp.roi) * 100 : null;
      var mg = fp ? growthRate(x.f.margin, fp.margin) : null;
      return '<div class=\"pool-stat\" style=\"--c:' + x.color + '\">' +
        '<div class=\"pool-stat-top\"><span class=\"fo-mono\" style=\"--c:' + x.color + '\">' + esc(String(x.sup.name || '?').charAt(0).toUpperCase()) + '</span><div style=\"min-width:0\"><div class=\"fo-name\">' + esc(x.sup.name) + '</div><div class=\"fo-cap\">' + pct(x.pShare) + ' of purchases \u00b7 ' + pct(x.mShare) + ' of margin</div></div></div>' +
        '<div class=\"pool-stat-nums\">' +
          '<div><small>ROI FY ' + fy + '</small><b>' + pct(x.f.roi, 2) + '</b>' + (roiD == null ? '<em>baseline</em>' : '<em class=\"' + (roiD >= 0 ? 'grow' : 'fall') + '\">' + (roiD >= 0 ? '\u2191 +' : '\u2193 ' + MINUS) + fmtNum(Math.abs(roiD), 2) + ' pp</em>') + '</div>' +
          '<div><small>Margin growth</small><b>' + (mg == null ? '\u2014' : signedPct(mg)) + '</b><em>' + money(x.f.margin) + ' in FY ' + fy + '</em></div>' +
        '</div>' +
      '</div>';
    }).join('');
    var poolLeader = poolSups.slice().sort(function (a, b) { return b.mShare - a.mShare; })[0];
    var poolQuote = poolLeader ? '<b>' + esc(poolLeader.sup.name) + '</b> captures <em>' + pct(poolLeader.mShare) + '</em> of the back-margin pool from <em>' + pct(poolLeader.pShare) + '</em> of purchases in FY ' + fy + '.' : 'No supplier rows for FY ' + fy + '.';
    var poolLegend = '<div class=\"shift-legend\">' + poolSups.map(function (x) { return '<span><i style=\"background:' + x.color + '\"></i>' + esc(x.sup.name) + ' \u00b7 ' + pct(x.pShare) + ' purchases / ' + pct(x.mShare) + ' margin</span>'; }).join('') + '</div>';
    var poolCard = '<section class=\"card span-7\">' +
      cardHead('pie', 'tint-teal', 'Profit Pool: Purchases vs Back Margin', 'Who converts spend into margin \u00b7 FY ' + fy, '<span class=\"badge badge-panel\">' + poolSups.length + ' supplier' + (poolSups.length === 1 ? '' : 's') + '</span>') +
      '<div class=\"shift-rows\">' + poolBar('Purchases', sum(poolSups, function (x) { return x.f.purchases; }), 'purchases', 'pShare') + poolBar('Back margin', sum(poolSups, function (x) { return x.f.margin; }), 'margin', 'mShare') + '</div>' +
      '<div class=\"pool-stats\">' + poolStats + '</div>' +
      '<div class=\"card-foot\" style=\"display:flex;flex-direction:column;gap:11px\">' + poolLegend +
        '<div class=\"insight-quote\" style=\"font-size:15.5px\">' + poolQuote + '</div>' +
      '</div>' +
    '</section>';

    /* ---- Margin components ---- */
    var finOther = finPrev || { components: {}, unreconciled: 0 };
    var compList = [];
    COMPONENT_META.forEach(function (m) {
      var vF = num(fin.components[m[0]]), vO = num(finOther.components[m[0]]);
      if (vF > 0.5 || vO > 0.5) compList.push({ label: m[1], focus: vF, other: vO, isOther: false });
    });
    if (fin.unreconciled > 0.5 || num(finOther.unreconciled) > 0.5) compList.push({ label: 'Other / unreconciled', focus: fin.unreconciled, other: num(finOther.unreconciled), isOther: true });
    compList.sort(function (a, b) { return (b.focus - a.focus) || (b.other - a.other); });
    var by = barYears();
    var maxComp = 0;
    compList.forEach(function (c) { maxComp = Math.max(maxComp, c.focus, c.other); });
    var compRows = compList.map(function (c, i) {
      var a = fy === yA ? c.focus : c.other, b = fy === yA ? c.other : c.focus;
      var tip = tipRows(c.label, [
        ['FY ' + yA, exactMoney(a)], ['FY ' + yB, exactMoney(b)],
        ['YoY growth', growthRate(b, a) == null ? '\u2014' : signedPct(growthRate(b, a)), b >= a ? 'g' : 'r'],
        ['Share of FY ' + fy + ' margin', pct(safeDiv(c.focus, fin.margin))]
      ]);
      return pairedRow({
        name: c.label, sub: 'FY ' + (fy === yA ? yB : yA) + ': ' + money(fy === yA ? b : a),
        a: maxComp > 0 ? a / maxComp * 100 : 0, b: maxComp > 0 ? b / maxComp * 100 : 0,
        colorA: by.colorA, colorB: by.colorB,
        val: money(c.focus) + (c.isOther ? '<span class=\"badge badge-amber\" style=\"margin-left:6px\">Gap</span>' : ''), extra: growthTag(b, a), tip: tip
      }, i);
    }).join('');
    var flags = [];
    if (fin.invoice.length) flags = flags.concat(fin.invoice);
    if (finPrev && finPrev.invoice.length) flags = flags.concat(finPrev.invoice);
    var flagSeen = {}, flagTxt = [];
    flags.forEach(function (x) {
      var t = 'Invoice discount ' + fmtNum(x.value * 100, 1) + '% flagged for ' + x.supplier + ' FY ' + x.year + '; not included in component sum.';
      if (!flagSeen[t]) { flagSeen[t] = 1; flagTxt.push(t); }
    });
    var compSumNote = '';
    if (fin.unreconciled > 0.5) compSumNote = 'FY ' + fy + ' listed components total ' + money(fin.margin - fin.unreconciled) + '; the ' + money(fin.unreconciled) + ' difference is shown as Other / unreconciled so the chart sums to the reported total.';
    var compBody = compList.length
      ? '<div class=\"pbars\">' + compRows + '</div>' +
        '<div class=\"card-foot\" style=\"display:flex;flex-direction:column;gap:9px\">' + legend([{ color: by.colorA, label: 'FY ' + by.a }, { color: by.colorB, label: 'FY ' + by.b }]) +
          '<div class=\"note-line\" style=\"font-size:10.5px\">' + icon('info', 13) + '<span>Reported Total Back Margin is the headline figure. Gaps and invoice-discount flags are shown transparently; <a href=\"#notes\">see Data Notes</a>.</span></div>' +
          (compSumNote ? '<div class=\"footnote\">' + icon('alert', 12) + '<span>' + esc(compSumNote) + '</span></div>' : '') +
          flagTxt.map(function (t) { return '<div class=\"footnote\">' + icon('alert', 12) + '<span>' + esc(t) + '</span></div>'; }).join('') +
        '</div>'
      : emptyState({ size: 'sm', title: 'No component detail', text: 'No margin components are populated for this selection.' });
    var compCard = '<section class=\"card span-7\">' +
      cardHead('layers', 'tint-amber', 'Margin Components', selectionName() + ' \u00b7 FY ' + by.a + ' vs FY ' + by.b + ' \u00b7 sorted by FY ' + fy, '<span class=\"badge badge-panel\">Reported total ' + money(fin.margin) + '</span>') +
      compBody + '</section>';

    var pl = plannerCard();

    return kpiRow + '<div class=\"grid12\">' + benchCard + poolCard + '</div>' +
      '<div class=\"grid12\">' + compCard + pl + '</div>' +
      '<div class=\"note-line\" style=\"padding:0 4px\">' + icon('info', 14) + '<span>All margin figures use the reported total back margin. ROI is back margin \u00f7 purchases; changes are shown in percentage points. Scenario outputs are illustrative and do not change reported results.</span></div>';
  }

  /* ======================================================================
     VIEW 4 — Branch Performance
     ====================================================================== */
  function branchesModel() {
    var fy = focusYear(), py = priorYear(fy);
    var salesAll = salesScope('all');
    var cat = state.ui.branches.category;
    var catsAll = (state.dataset.dimensions && state.dataset.dimensions.categories) ? state.dataset.dimensions.categories.slice() : [];
    salesAll.forEach(function (r) { if (catsAll.indexOf(r.category) < 0) catsAll.push(r.category); });
    if (cat !== 'all' && catsAll.indexOf(cat) < 0) { cat = 'all'; state.ui.branches.category = 'all'; }
    var rows = salesScope(cat);
    var list = salesByBranch(rows);
    var totF = sum(list, function (b) { return fy === state.compareYear ? b.v25 : b.v26; });
    var tot26 = sum(list, function (b) { return b.v26; });
    var tot25 = sum(list, function (b) { return b.v25; });
    /* top category per branch from the full (unfiltered) 2026 mix, falling back to 2025 when 2026 is blank */
    var mix = {};
    salesAll.forEach(function (r) {
      if (!mix[r.branch]) mix[r.branch] = {};
      mix[r.branch][r.category] = (mix[r.branch][r.category] || 0) + num(r.value2026) + (num(r.value2026) === 0 && num(r.value2025) > 0 ? num(r.value2025) : 0);
    });
    list.forEach(function (b) {
      b.growth = growthRate(b.v26, b.v25);
      b.volGrowth = growthRate(b.q26, b.q25);
      b.share = totF > 0 ? (fy === state.compareYear ? b.v25 : b.v26) / totF : 0;
      b.share26 = tot26 > 0 ? b.v26 / tot26 : 0;
      b.asp26 = asp(b.v26, b.q26);
      b.asp25 = asp(b.v25, b.q25);
      var m = mix[b.key] || {};
      var bestCat = null, bestVal = -1;
      Object.keys(m).forEach(function (k) { if (m[k] > bestVal) { bestVal = m[k]; bestCat = k; } });
      b.topCat = bestCat;
      b.topCatVal = bestVal;
    });
    var sorted26 = list.slice().sort(function (a, b) { return b.v26 - a.v26; });
    sorted26.forEach(function (b, i) { b.rank = i + 1; });
    return { fy: fy, py: py, cat: cat, catLabel: cat === 'all' ? 'All categories' : cat, catsAll: catsAll, salesAll: salesAll, list: list, sorted26: sorted26, totF: totF, tot26: tot26, tot25: tot25 };
  }

  function branchTableHTML(m) {
    var b = state.ui.branches;
    var q = String(b.search || '').trim().toLowerCase();
    var rows = m.list.filter(function (r) { return !q || r.key.toLowerCase().indexOf(q) >= 0; });
    var key = b.sortKey, dir = b.sortDir === 'asc' ? 1 : -1;
    function val(r) {
      switch (key) {
        case 'name': return r.key.toLowerCase();
        case 'v25': return r.v25;
        case 'v26': return r.v26;
        case 'growth': return r.growth;
        case 'share': return r.share;
        case 'volGrowth': return r.volGrowth;
        case 'asp': return r.asp26;
        case 'topCat': return r.topCat || '';
        default: return r.v26;
      }
    }
    rows = rows.slice().sort(function (x, y) {
      var a = val(x), c = val(y);
      var aNull = a == null || (typeof a === 'number' && !isFinite(a));
      var cNull = c == null || (typeof c === 'number' && !isFinite(c));
      if (aNull && cNull) return y.v26 - x.v26;
      if (aNull) return 1;
      if (cNull) return -1;
      if (typeof a === 'string') return a.localeCompare(c) * dir;
      return (a - c) * dir || y.v26 - x.v26;
    });
    var cols = [
      ['rank', '#', 'num', false], ['name', 'Branch', '', true], ['v25', 'FY 2025', 'num', true], ['v26', 'FY 2026', 'num', true],
      ['growth', 'Growth %', 'num', true], ['share', 'Share FY ' + m.fy, 'num', true], ['volGrowth', 'Volume growth', 'num', true],
      ['asp', 'Avg price ' + m.fy, 'num', true], ['topCat', 'Top category', '', false]
    ];
    var thead = cols.map(function (c) {
      var k = c[0], label = c[1], cls = c[2], sortable = c[3];
      if (!sortable) return '<th' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(label) + '</th>';
      var active = key === k;
      var aria = active ? (dir === 1 ? 'ascending' : 'descending') : 'none';
      return '<th class="' + cls + ' sortable" aria-sort="' + aria + '"><button type="button" class="th-btn" data-sort="branches" data-key="' + k + '">' + esc(label) + '<span class="th-arrow" aria-hidden="true"><i>\u25b2</i><i>\u25bc</i></span></button></th>';
    }).join('');
    var body = rows.length ? rows.map(function (r) {
      var tc = r.topCat ? '<span class="pill"><i class="dot" style="--c:' + catColor(r.topCat) + '"></i>' + esc(r.topCat) + '</span>' : '<span class="flat">\u2014</span>';
      return '<tr>' +
        '<td class="num" style="text-align:left;color:var(--soft);font-weight:700">' + r.rank + '</td>' +
        '<td class="name">' + esc(r.key) + '</td>' +
        '<td class="num">' + compact(r.v25) + '</td>' +
        '<td class="num strong">' + compact(r.v26) + '</td>' +
        '<td class="num">' + growthTag(r.v26, r.v25) + '</td>' +
        '<td class="num strong">' + pct(r.share) + '</td>' +
        '<td class="num">' + growthTag(r.q26, r.q25) + '</td>' +
        '<td class="num">EGP ' + fmtNum(r.asp26, 2) + '</td>' +
        '<td>' + tc + '</td>' +
      '</tr>';
    }).join('') : '<tr><td colspan="9"><div class="table-empty">No branches match your search.</div></td></tr>';
    var foot = '<div class="table-foot"><span>Showing <b>' + rows.length + '</b> of ' + m.list.length + ' branches' + (q ? ' matching \u201c' + esc(b.search.trim()) + '\u201d' : '') + '</span>' +
      '<span>EGP compact \u00b7 click a column header to sort</span></div>';
    return '<div class="table-scroll"><table class="data" style="min-width:880px"><thead><tr>' + thead + '</tr></thead><tbody>' + body + '</tbody></table></div>' + foot;
  }

  function viewBranches() {
    var m = branchesModel();
    if (!m.salesAll.length) {
      return salesEmptyCard('No branch detail for <em>' + esc(selectionName()) + '</em>',
        'Branch performance is built from Sales_Details rows, and none exist for ' + esc(selectionName()) + '. The branch league, scorecard and mix analysis stay empty rather than showing invented figures. Compare the suppliers on what both report, or explore margin.');
    }
    var b = state.ui.branches;
    var fy = m.fy, py = m.py;
    var list = m.list;

    /* ---- controls ---- */
    var catOpts = [{ value: 'all', label: 'All categories', caption: list.length + ' branches \u00b7 all categories', icon: 'layers' }].concat(m.catsAll.map(function (c) {
      return { value: c, label: c, caption: 'Aggregate branches for this category', dot: catColor(c) };
    }));
    var catDD = ddTrigger('branchCat', {
      variant: 'filter', icon: 'filter', label: 'Category', value: m.cat, options: catOpts, ariaLabel: 'Filter branches by category',
      caption: function (sel) { return sel.caption || ''; },
      onSelect: function (v) { state.ui.branches.category = v; renderView(); }
    });
    var controls = '<div class="filter-row">' + catDD +
      '<span class="filter-chip">' + icon('store', 12) + '<b>' + list.length + '</b> branches \u00b7 ' + esc(m.catLabel) + (py ? ' \u00b7 FY ' + py + ' vs FY ' + fy : '') + '</span>' +
      '<span class="spacer"></span>' +
      (isAll() ? '<div class="ribbon">' + icon('info', 15) + '<span><b>Sales rows cover ' + esc(salesScopeLabel()) + ' only</b> \u00b7 branch analysis uses that sales detail.</span></div>' : '') +
    '</div>';

    /* ---- summary tiles ---- */
    var top = m.sorted26[0];
    var top3 = m.sorted26.slice(0, 3);
    var top3Share = sum(top3, function (x) { return x.share; });
    var top5Share = sum(m.sorted26.slice(0, 5), function (x) { return x.share; });
    var withGrowth = list.filter(function (x) { return x.growth != null; });
    var fastest = withGrowth.slice().sort(function (a, c) { return c.growth - a.growth; })[0];
    var tiles = '<div class="stat-strip">' +
      '<div class="tile accent"><div class="tile-k">Branches in view</div><div class="tile-v">' + list.length + '</div><div class="tile-s">' + esc(m.catLabel) + ' \u00b7 with sales in either year</div></div>' +
      (top ? '<div class="tile"><div class="tile-k">Top branch \u00b7 FY ' + fy + '</div><div class="tile-v sm" title="' + esc(top.key) + '">' + esc(top.key) + '</div><div class="tile-s">' + pct(top.share) + ' share \u00b7 ' + money(fy === state.compareYear ? top.v25 : top.v26) + '</div></div>' : '') +
      '<div class="tile"><div class="tile-k">Top 3 concentration</div><div class="tile-v">' + pct(top3Share) + '</div><div class="tile-s">Top 5 = ' + pct(top5Share) + ' of FY ' + fy + ' sales</div></div>' +
      (fastest ? '<div class="tile"><div class="tile-k">' + (fastest.growth < 0 ? 'Most resilient branch' : 'Fastest-growing branch') + '</div><div class="tile-v sm" title="' + esc(fastest.key) + '">' + esc(fastest.key) + '</div><div class="tile-s">' + growthTag(fastest.v26, fastest.v25) + ' \u00b7 ' + compact(fastest.v26 - fastest.v25) + ' value change</div></div>' : '<div class="tile"><div class="tile-k">Fastest-growing branch</div><div class="tile-v sm">Baseline</div><div class="tile-s">No prior-year comparison</div></div>') +
    '</div>';

    /* ---- league ---- */
    var maxBar = 0;
    list.forEach(function (x) { maxBar = Math.max(maxBar, x.v25, x.v26); });
    var ls = b.leagueSort;
    var sorted = list.slice();
    if (ls === 'growth') sorted.sort(function (a, c) { return (c.growth == null ? -Infinity : c.growth) - (a.growth == null ? -Infinity : a.growth) || c.v26 - a.v26; });
    else if (ls === 'v25') sorted.sort(function (a, c) { return c.v25 - a.v25 || c.v26 - a.v26; });
    else sorted.sort(function (a, c) { return c.v26 - a.v26 || c.v25 - a.v25; });
    var showN = b.show === 'all' ? sorted.length : Math.min(Number(b.show) || 10, sorted.length);
    var shown = sorted.slice(0, showN);
    var leagueRows = shown.length ? shown.map(function (r, i) {
      var tip = tipRows(r.key + ' \u00b7 ' + m.catLabel, [
        ['FY 2025', exactMoney(r.v25)], ['FY 2026', exactMoney(r.v26)],
        ['Value growth', r.growth == null ? '\u2014' : signedPct(r.growth), r.growth == null ? '' : (r.growth >= 0 ? 'g' : 'r')],
        ['Volume growth', r.volGrowth == null ? '\u2014' : signedPct(r.volGrowth), r.volGrowth == null ? '' : (r.volGrowth >= 0 ? 'g' : 'r')],
        ['Share of FY ' + fy, pct(r.share)], ['Avg price FY ' + fy, 'EGP ' + fmtNum(fy === state.compareYear ? r.asp25 : r.asp26, 2)]
      ]);
      return '<div class="league-row" data-tip="' + esc(tip) + '">' +
        '<span class="league-rank">' + (i + 1) + '</span>' +
        '<div class="league-name" title="' + esc(r.key) + '">' + esc(r.key) + '</div>' +
        '<div class="pbar-track">' +
          '<div class="pbar-line"><span class="pbar-fill" style="width:' + (maxBar > 0 ? clamp(r.v25 / maxBar * 100, 0, 100).toFixed(1) : 0) + '%;--c:#D8CDBA;--i:' + i + '"></span></div>' +
          '<div class="pbar-line"><span class="pbar-fill" style="width:' + (maxBar > 0 ? clamp(r.v26 / maxBar * 100, 0, 100).toFixed(1) : 0) + '%;--c:#1F63C4;--i:' + i + '"></span></div>' +
        '</div>' +
        '<span class="league-val">' + compact(r.v26) + '</span>' +
        '<span class="league-growth">' + growthTag(r.v26, r.v25) + '</span>' +
        '<span class="league-share">' + pct(r.share) + '</span>' +
      '</div>';
    }).join('') : emptyState({ size: 'sm', title: 'No branches in this slice', text: 'No branch rows exist for the selected category.' });
    var sortOpts = [
      { value: 'v26', label: '2026 sales', caption: 'Largest FY 2026 value first', icon: 'chart' },
      { value: 'growth', label: 'Growth %', caption: 'Fastest value growth first', icon: 'trending' },
      { value: 'v25', label: '2025 sales', caption: 'Largest FY 2025 value first', icon: 'clock' }
    ];
    var showOpts = [
      { value: '10', label: 'Top 10', caption: 'Default league size', icon: 'layers' },
      { value: '5', label: 'Top 5', caption: 'Compact league', icon: 'layers' },
      { value: 'all', label: 'All ' + list.length, caption: 'Every branch in the scorecard', icon: 'layers' }
    ];
    var sortDD = ddTrigger('leagueSort', { variant: 'compact', icon: 'sliders', label: 'Sort', value: ls, options: sortOpts, ariaLabel: 'Sort branch league', onSelect: function (v) { state.ui.branches.leagueSort = v; renderView(); } });
    var showDD = ddTrigger('leagueShow', { variant: 'compact', icon: 'layers', label: 'Show', value: String(b.show), options: showOpts, ariaLabel: 'Number of branches to show', onSelect: function (v) { state.ui.branches.show = v === 'all' ? 'all' : Number(v); renderView(); } });
    var leagueCard = '<section class="card span-12">' +
      cardHead('chart', 'tint-cobalt', 'Branch League', 'Sales value \u00b7 ' + esc(m.catLabel) + ' \u00b7 FY ' + m.fy + ' vs FY ' + m.py + ' \u00b7 showing ' + shown.length + ' of ' + list.length,
        sortDD + showDD) +
      '<div class="league">' + leagueRows + '</div>' +
      '<div class=\"card-foot\" style=\"display:flex;align-items:center;gap:14px;flex-wrap:wrap\">' + legend([{ color: '#D8CDBA', label: 'FY 2025' }, { color: '#1F63C4', label: 'FY 2026' }]) +
        '<span style="margin-left:auto;font-size:10px;color:var(--soft);font-weight:600">Bars scaled to the largest branch in view \u00b7 value labels show FY 2026 \u00b7 share = share of FY ' + fy + ' sales</span>' +
      '</div>' +
    '</section>';

    /* ---- scorecard ---- */
    var searchVal = esc(b.search || '');
    var scoreCard = '<section class=\"card span-12\">' +
      cardHead('file', 'tint-teal', 'Branch Scorecard', 'Every branch \u00b7 sortable columns, live search \u00b7 FY ' + fy + ' focus',
        '<label class="search sm">' + icon('search', 15) + '<input type="search" id="branchSearch" placeholder="Search branches\u2026" aria-label="Search branches" autocomplete="off" value="' + searchVal + '"></label>') +
      '<div id="branchTableWrap">' + branchTableHTML(m) + '</div>' +
    '</section>';

    /* ---- insight strip ---- */
    var lines = [];
    if (m.sorted26.length) {
      lines.push('<b>' + esc(m.sorted26[0].key) + '</b> leads FY ' + fy + ' with <b>' + pct(m.sorted26[0].share) + '</b> of sales; the top 3 branches hold <b>' + pct(top3Share) + '</b> and the top 5 <b>' + pct(top5Share) + '</b>.');
      var deltas = list.filter(function (x) { return x.v25 > 0 && x.v26 > 0; }).map(function (x) { return { key: x.key, d: x.v26 - x.v25, g: x.growth }; });
      if (deltas.length) {
        var gainer = deltas.slice().sort(function (a, c) { return c.d - a.d; })[0];
        var decliner = deltas.slice().sort(function (a, c) { return a.d - c.d; })[0];
        if (gainer.d > 0) lines.push('Biggest value gainer: <b>' + esc(gainer.key) + '</b> ' + signedMoney(gainer.d) + ' (' + signedPct(gainer.g) + ')');
        if (decliner.d < 0) lines.push('steepest decline: <b>' + esc(decliner.key) + '</b> ' + signedMoney(decliner.d) + ' (' + signedPct(decliner.g) + ').');
        else if (gainer.d > 0 && deltas.length > 1) lines.push('no branch lost ground year on year.');
      }
    }
    if (m.cat !== 'all') {
      var catTot = sum(m.list, function (x) { return x.v26; });
      var catLead = m.sorted26[0];
      lines.push('Category filter: <b>' + esc(m.cat) + '</b> contributed <b>' + money(catTot) + '</b> in FY ' + m.fy + (catLead ? ', led by <b>' + esc(catLead.key) + '</b> at ' + money(catLead.v26) : '') + ' (' + pct(m.tot26 > 0 ? catTot / (sum(salesByBranch(m.salesAll), function (x) { return x.v26; }) || 1) : 0) + ' of all-category sales).');
    } else {
      lines.push('Categories: <b>' + m.catsAll.length + '</b> in scope across <b>' + list.length + '</b> branches; switch the category filter to isolate a single category.');
    }
    var insight = '<div class="insight-strip">' + icon('bulb', 16) + '<div>' + lines.join('<span class="sep">\u00b7</span>') + '</div></div>';

    return controls + tiles + leagueCard + scoreCard + insight;
  }

  /* ======================================================================
     VIEW 5 — Product Portfolio (FY 2025 only)
     ====================================================================== */
  function productShort(label) { return String(label || '').replace(/\s*\u00b7\s*/g, ' ').replace(/\s+/g, ' ').trim(); }
  function uniqueInOrder(arr, order) {
    var out = [];
    (order || []).forEach(function (v) { if (arr.indexOf(v) >= 0 && out.indexOf(v) < 0) out.push(v); });
    arr.forEach(function (v) { if (out.indexOf(v) < 0) out.push(v); });
    return out;
  }
  function productsModel() {
    var all = productScope();
    var cats = uniqueInOrder(all.map(function (r) { return r.category; }), state.dataset.dimensions && state.dataset.dimensions.productCategories);
    var brandsAll = uniqueInOrder(all.map(function (r) { return r.brand; }), state.dataset.dimensions && state.dataset.dimensions.productBrands);
    var p = state.ui.products;
    if (p.category !== 'all' && cats.indexOf(p.category) < 0) p.category = 'all';
    var brands = p.category === 'all' ? brandsAll : uniqueInOrder(all.filter(function (r) { return r.category === p.category; }).map(function (r) { return r.brand; }), brandsAll);
    if (p.brand !== 'all' && brands.indexOf(p.brand) < 0) p.brand = 'all';
    var rows = all.filter(function (r) { return (p.category === 'all' || r.category === p.category) && (p.brand === 'all' || r.brand === p.brand); });
    var total = sum(rows, function (r) { return num(r.value2025); });
    var totalVol = sum(rows, function (r) { return num(r.volume2025); });
    var enriched = rows.map(function (r) {
      var v = num(r.value2025), q = num(r.volume2025);
      return { raw: r, label: r.label || r.productName || 'Product', short: productShort(r.label || r.productName), brand: r.brand || 'Unbranded', category: r.category || '', value: v, volume: q, share: safeDiv(v, total) || 0, asp: asp(v, q) };
    }).sort(function (a, b) { return b.value - a.value || a.label.localeCompare(b.label); });
    enriched.forEach(function (e, i) { e.rank = i + 1; });
    var totalAll = sum(all, function (r) { return num(r.value2025); });
    return { all: all, cats: cats, brandsAll: brandsAll, brands: brands, rows: enriched, total: total, totalVol: totalVol, totalAll: totalAll, has26: all.some(function (r) { return num(r.value2026) > 0; }) };
  }

  function productTableHTML(pm) {
    var p = state.ui.products;
    var q = String(p.search || '').trim().toLowerCase();
    var rows = pm.rows.filter(function (r) {
      if (!q) return true;
      return r.label.toLowerCase().indexOf(q) >= 0 || r.brand.toLowerCase().indexOf(q) >= 0 || r.category.toLowerCase().indexOf(q) >= 0;
    });
    var key = p.sortKey, dir = p.sortDir === 'asc' ? 1 : -1;
    function val(r) {
      switch (key) {
        case 'label': return r.label.toLowerCase();
        case 'brand': return r.brand.toLowerCase();
        case 'category': return r.category.toLowerCase();
        case 'volume': return r.volume;
        case 'share': return r.share;
        case 'asp': return r.asp;
        case 'rank':
        case 'value':
        default: return r.value;
      }
    }
    rows = rows.slice().sort(function (x, y) {
      var a = val(x), c = val(y);
      var aNull = a == null || (typeof a === 'number' && !isFinite(a));
      var cNull = c == null || (typeof c === 'number' && !isFinite(c));
      if (aNull && cNull) return x.rank - y.rank;
      if (aNull) return 1;
      if (cNull) return -1;
      if (typeof a === 'string') return a.localeCompare(c) * dir || x.rank - y.rank;
      return (a - c) * dir || x.rank - y.rank;
    });
    var cols = [
      ['rank', 'Rank', 'num', true], ['label', 'Product', '', true], ['brand', 'Brand', '', true], ['category', 'Category', '', true],
      ['value', '2025 Value', 'num', true], ['volume', '2025 Volume', 'num', true], ['share', 'Share', 'num', true], ['asp', 'Avg Price', 'num', true]
    ];
    var thead = cols.map(function (c) {
      var active = key === c[0];
      var aria = active ? (dir === 1 ? 'ascending' : 'descending') : 'none';
      return '<th class="' + c[2] + ' sortable" aria-sort="' + aria + '"><button type="button" class="th-btn" data-sort="products" data-key="' + c[0] + '">' + esc(c[1]) + '<span class="th-arrow" aria-hidden="true"><i>\u25b2</i><i>\u25bc</i></span></button></th>';
    }).join('');
    var body = rows.length ? rows.map(function (r) {
      var tip = esc(tipRows(r.label, [['2025 value', exactMoney(r.value)], ['2025 volume', exactUnits(r.volume) + ' units'], ['Avg price', 'EGP ' + fmtNum(r.asp, 2)]]));
      return '<tr>' +
        '<td class="num" style="text-align:left;color:var(--soft);font-weight:700">' + r.rank + '</td>' +
        '<td class="name"><span title="' + esc(r.label) + '">' + esc(r.label) + '</span></td>' +
        '<td><span class="pill">' + esc(r.brand) + '</span></td>' +
        '<td><span class="pill"><i class="dot" style="--c:' + catColor(r.category) + '"></i>' + esc(r.category) + '</span></td>' +
        '<td class="num strong" data-tip="' + tip + '">' + compact(r.value) + '</td>' +
        '<td class="num">' + compact(r.volume) + '</td>' +
        '<td class="num strong">' + pct(r.share) + '</td>' +
        '<td class="num">EGP ' + fmtNum(r.asp, 2) + '</td>' +
      '</tr>';
    }).join('') : '<tr><td colspan="8"><div class="table-empty">No products match your search.</div></td></tr>';
    var foot = '<div class="table-foot"><span>Showing <b>' + rows.length + '</b> of ' + pm.rows.length + ' products' + (q ? ' matching \u201c' + esc(p.search.trim()) + '\u201d' : '') + (pm.rows.length !== pm.all.length ? ' (filtered from ' + pm.all.length + ')' : '') + '</span>' +
      '<span>FY 2025 only \u00b7 exact values in tooltips</span></div>';
    return '<div class="table-scroll" style="max-height:480px"><table class="data" style="min-width:860px"><thead><tr>' + thead + '</tr></thead><tbody>' + body + '</tbody></table></div>' + foot;
  }
  function exactUnits(n) { return n == null || !isFinite(n) ? '\u2014' : fmtNum(Math.round(n)); }

  function viewProducts() {
    var pm = productsModel();
    if (!pm.all.length) {
      var selectedHasProducts = (state.dataset.products || []).some(function (r) { return activeIds().indexOf(r.supplierId) >= 0; });
      var productEmptyTitle = selectedHasProducts ? 'No products in this category filter' : 'No product detail for <em>' + esc(selectionName()) + '</em>';
      var productEmptyText = selectedHasProducts
        ? 'No product rows match the selected category. Product values stay empty where the workbook has no coverage.'
        : 'Product Sales Details has no rows for ' + esc(selectionName()) + '. Product mix and concentration cannot be charted; no product values are fabricated. Financial measures remain available.';
      return salesEmptyCard(productEmptyTitle, productEmptyText);
    }
    var p = state.ui.products;
    var rows = pm.rows;
    var n = rows.length;

    /* ---- banner ---- */
    var banner = pm.has26
      ? '<div class="banner">' + icon('info', 16) + '<span><b>FY 2026 product detail is in the synced workbook.</b> This view reports FY 2025 product value and volume so the portfolio read stays comparable with the bundled snapshot; the ' + pm.all.length + ' rows total <b>' + money(pm.totalAll) + '</b> in FY 2025. <a href="#notes">See Data Notes</a>.</span></div>'
      : '<div class="banner">' + icon('info', 16) + '<span><b>2026 product-level detail isn\u2019t in the workbook</b> \u2014 ' + pm.all.length + ' rows hold 2025 value &amp; volume only. This view is fixed to FY 2025 and uses product-sheet totals (<b>' + money(pm.totalAll) + '</b>) which differ slightly from Sales_Details; <a href="#notes">see Data Notes</a>.</span></div>';

    /* ---- filters ---- */
    var catOpts = [{ value: 'all', label: 'All categories', caption: pm.cats.length + ' product categories', icon: 'layers' }].concat(pm.cats.map(function (c) {
      return { value: c, label: c, caption: 'Filter products, charts and KPIs', dot: catColor(c) };
    }));
    var brandOpts = [{ value: 'all', label: 'All brands', caption: pm.brands.length + ' brands in scope', icon: 'tag' }].concat(pm.brands.map(function (b) {
      return { value: b, label: b, caption: 'Product brand' };
    }));
    var catDD = ddTrigger('prodCat', {
      variant: 'filter', icon: 'filter', label: 'Category', value: p.category, options: catOpts, ariaLabel: 'Filter products by category',
      caption: function (sel) { return sel.caption || ''; },
      onSelect: function (v) { state.ui.products.category = v; state.ui.products.brand = 'all'; renderView(); }
    });
    var brandDD = ddTrigger('prodBrand', {
      variant: 'filter', icon: 'tag', label: 'Brand', value: p.brand, options: brandOpts, ariaLabel: 'Filter products by brand',
      caption: function (sel) { return sel.caption || ''; },
      onSelect: function (v) { state.ui.products.brand = v; renderView(); }
    });
    var filterRow = '<div class="filter-row">' + catDD + brandDD +
      '<span class="filter-chip">' + icon('package', 12) + '<b>' + n + '</b> of ' + pm.all.length + ' products \u00b7 ' + money(pm.total) + ' \u00b7 ' + compact(pm.totalVol) + ' units</span>' +
      (p.category !== 'all' || p.brand !== 'all' ? '<button type="button" class="btn btn-ghost btn-sm" data-action="clear-product-filters">' + icon('x', 13) + ' Clear filters</button>' : '') +
      '<span class="spacer"></span>' +
      (isAll() ? '<div class="ribbon">' + icon('info', 15) + '<span><b>Product rows cover ' + esc(salesScopeLabel()) + ' only</b> \u00b7 sales-side views follow that coverage.</span></div>' : '') +
      ((state.ui.global || {}).branch && state.ui.global.branch !== 'all' ? '<div class="ribbon amber">' + icon('info', 15) + '<span>Product detail has no branch field; the branch filter applies only to sales-detail views.</span></div>' : '') +
    '</div>';

    /* ---- KPI tiles ---- */
    var topN = Math.min(10, n);
    var topProduct = rows[0];
    var topCum = n ? rows[topN - 1].share + sum(rows.slice(0, topN - 1), function (r) { return r.share; }) : 0;
    var brandsInView = uniqueInOrder(rows.map(function (r) { return r.brand; }), []);
    var tiles = '<div class="kpi-grid cols-4">' +
      kpiCard({ i: 0, icon: 'package', tint: 'tint-cobalt', label: 'Products in view', value: fmtNum(n), cap: (p.category === 'all' ? 'All categories' : p.category) + ' \u00b7 ' + (p.brand === 'all' ? 'all brands' : p.brand), delta: '<span class="delta neutral">' + fmtNum(pm.all.length) + ' rows in sheet</span>' }) +
      kpiCard({ i: 1, icon: 'tag', tint: 'tint-teal', label: 'Brands in view', value: fmtNum(brandsInView.length), cap: brandsInView.slice(0, 3).map(esc).join(', ') + (brandsInView.length > 3 ? ' +' + (brandsInView.length - 3) + ' more' : ''), delta: '<span class="delta neutral">' + uniqueInOrder(rows.map(function (r) { return r.category; }), []).length + ' categories</span>' }) +
      (topProduct
        ? kpiCard({ i: 2, icon: 'target', tint: 'tint-amber', label: 'Top product', value: compact(topProduct.value), cap: topProduct.label.length > 34 ? topProduct.short : topProduct.label, badge: pct(topProduct.share) + ' share', delta: '<span class="delta neutral">' + topProduct.brand + ' \u00b7 ' + topProduct.category + '</span>' })
        : kpiCard({ i: 2, icon: 'target', tint: 'tint-amber', label: 'Top product', empty: 'None', cap: 'No products in this filter', delta: '' })) +
      kpiCard({ i: 3, icon: 'pie', tint: 'tint-lime', label: 'Top ' + topN + ' concentration', value: pct(n ? topCum : null), cap: 'Top ' + topN + ' of ' + n + ' products \u00b7 FY 2025 value', delta: '<span class="delta neutral">Long tail = ' + pct(n ? 1 - topCum : null) + '</span>' }) +
    '</div>';

    /* ---- charts row ---- */
    var top = rows.slice(0, 10);
    var maxTop = top.length ? top[0].value : 0;
    var tpBody;
    if (!n) {
      tpBody = emptyState({ size: 'sm', title: 'No products match these filters', text: 'Clear the brand or category filter to see the portfolio again.', actions: '<button type="button" class="btn btn-ghost btn-sm" data-action="clear-product-filters">Clear filters</button>' });
    } else {
      tpBody = '<div class="tp-list">' + top.map(function (r, i) {
        var tip = tipRows(r.label, [
          ['Brand', r.brand], ['Category', r.category], ['2025 value', exactMoney(r.value)],
          ['2025 volume', exactUnits(r.volume) + ' units'], ['Avg price', 'EGP ' + fmtNum(r.asp, 2)], ['Share of value in view', pct(r.share)]
        ]);
        return '<div class="tp-row" data-tip="' + esc(tip) + '">' +
          '<span class="tp-rank">' + r.rank + '</span>' +
          '<div class="tp-name"><span class="dot" style="--c:' + catColor(r.category) + '"></span><span title="' + esc(r.label) + '">' + esc(r.label) + '</span></div>' +
          '<div class="tp-track"><i style="width:' + (maxTop > 0 ? clamp(r.value / maxTop * 100, 0, 100).toFixed(1) : 0) + '%;--i:' + i + '"></i></div>' +
          '<div class="tp-val"><b>' + compact(r.value) + '</b><span>' + pct(r.share) + '</span></div>' +
        '</div>';
      }).join('') + '</div>' +
      '<div class="card-foot" style="display:flex;flex-direction:column;gap:9px">' +
        legend(uniqueInOrder(top.map(function (r) { return r.category; }), pm.cats).map(function (c) { return { color: catColor(c), label: c }; })) +
        '<div class="note-line" style="font-size:10.5px">' + icon('info', 13) + '<span>' + (n > 10 ? 'Top 10 of ' + n + ' products in view \u00b7 chart rescales to the current filter.' : 'All ' + n + ' products in view are shown.') + ' Full labels, volumes and prices are in the tooltips and the table below.</span></div>' +
      '</div>';
    }
    var topCard = '<section class="card span-7">' +
      cardHead('chart', 'tint-cobalt', 'Top Products by 2025 Value', 'Top ' + Math.min(10, n) + ' of ' + n + ' products in view \u00b7 EGP compact \u00b7 dot = category',
        '<span class="badge badge-panel">' + esc(p.category === 'all' ? 'All categories' : p.category) + (p.brand === 'all' ? '' : ' \u00b7 ' + esc(p.brand)) + '</span>') +
      tpBody + '</section>';

    if (n) CHARTS.cumulative = function (w, h) { return cumulativeSVG(w, h, rows.map(function (r) { return { short: r.short, label: r.label, value: r.value, share: r.share, cum: 0 }; }).map(function (it, i, arr) { it.cum = sum(arr.slice(0, i + 1), function (x) { return x.share; }); return it; }), topN); };
    var concBody = n
      ? chartHost('cumulative', 300) +
        '<div class="card-foot" style="display:flex;flex-direction:column;gap:11px">' +
          '<div class="insight-quote" style="font-size:15px"><b>Top ' + topN + '</b> products generate <em>' + pct(topCum) + '</em> of FY 2025 value in this view; the remaining ' + Math.max(0, n - topN) + ' ' + (n - topN === 1 ? 'product contributes' : 'products contribute') + ' the other <em>' + pct(1 - topCum) + '</em>.</div>' +
          '<div class="note-line" style="font-size:10.5px">' + icon('info', 13) + '<span>Products ranked by FY 2025 value within the current filter; dashed guide marks rank ' + topN + '. ' + (n > 10 ? 'Top ' + topN + ' = ' + pct(topCum) + '.' : 'Fewer than 10 products in view, so the guide uses all ' + n + '.') + '</span></div>' +
        '</div>'
      : emptyState({ size: 'sm', title: 'Nothing to accumulate', text: 'No products in view under the current filter.' });
    var concCard = '<section class="card span-5">' +
      cardHead('trending', 'tint-terra', 'Portfolio Concentration', 'Cumulative share of FY 2025 value by product rank \u00b7 top ' + topN + ' guide') +
      concBody + '</section>';

    /* ---- detail table ---- */
    var tableCard = '<section class="card span-12">' +
      cardHead('file', 'tint-panel', 'Product Detail', 'FY 2025 only \u00b7 ' + n + ' of ' + pm.all.length + ' products \u00b7 sortable columns, live search',
        '<label class="search sm">' + icon('search', 15) + '<input type="search" id="productSearch" placeholder="Search products, brands, categories\u2026" aria-label="Search products" autocomplete="off" value="' + esc(p.search || '') + '"></label>') +
      '<div id="productTableWrap">' + productTableHTML(pm) + '</div>' +
    '</section>';

    return banner + filterRow + tiles + '<div class="grid12">' + topCard + concCard + '</div>' + tableCard;
  }

  /* ======================================================================
     VIEW 6 — Supplier Compare
     ====================================================================== */
  function advChip(name, color) {
    return '<span class="pill adv-pill" style="--c:' + color + '"><i class="dot" style="--c:' + color + '"></i>' + esc(name) + '</span>';
  }
  function signedPpTag(pp, d) {
    if (pp == null || !isFinite(pp)) return '<span class="flat">\u2014</span>';
    var v = Math.abs(pp) < 0.005 ? 0 : pp;
    var cls = v > 0 ? 'grow' : (v < 0 ? 'fall' : 'flat');
    var arrow = v > 0 ? '\u2191' : (v < 0 ? '\u2193' : '\u2192');
    return '<span class="' + cls + '">' + arrow + ' ' + (v >= 0 ? '+' : MINUS) + fmtNum(Math.abs(v), d == null ? 2 : d) + ' pp</span>';
  }
  function viewCompare() {
    var yB = focusYear(), yA = state.compareYear;
    var ranked = (state.dataset.suppliers || []).slice().sort(function (a, b) { return finAgg(yB, [b.id]).purchases - finAgg(yB, [a.id]).purchases; });
    var selectedForCompare = activeSuppliers();
    var sups = selectedForCompare.length > 1 ? selectedForCompare.slice().sort(function (a, b) { return finAgg(yB, [b.id]).purchases - finAgg(yB, [a.id]).purchases; }).slice(0, 2) :
      (selectedForCompare.length === 1 ? [selectedForCompare[0]].concat(ranked.filter(function (s) { return s.id !== selectedForCompare[0].id; }).slice(0, 1)) : ranked.slice(0, 2));
    if (sups.length < 2) {
      return '<section class="card span-12">' + emptyState({ title: 'Comparison needs two suppliers', text: 'The workbook currently holds financial rows for one supplier. Sync a workbook with both suppliers to unlock the face-off.' }) + '</section>';
    }
    var A = sups[0], B = sups[1];
    var colA = supColor(A), colB = supColor(B);
    var cy = focusYear();
    var cpy = state.compareYear;
    var metric = state.ui.compare.metric || 'purchases';
    if (['purchases', 'margin', 'roi'].indexOf(metric) < 0) metric = 'purchases';
    var metricLabel = { purchases: 'Purchases', margin: 'Back Margin', roi: 'Back Margin ROI' };

    function side(sup, year) { return finAgg(year, [sup.id]); }
    var a = side(A, cy), b = side(B, cy);
    var ap = cpy ? side(A, cpy) : null, bp = cpy ? side(B, cpy) : null;
    var aLast = side(A, yB), bLast = side(B, yB);
    var aPrev = yA ? side(A, yA) : null, bPrev = yA ? side(B, yA) : null;

    /* ---- header dropdowns ---- */
    var metricDD = ddTrigger('cmpMetric', {
      variant: 'compact', icon: 'sliders', label: 'Metric', value: metric,
      options: [
        { value: 'purchases', label: 'Purchases', caption: 'Supplier purchases in the year', icon: 'receipt' },
        { value: 'margin', label: 'Back Margin', caption: 'Reported total back margin', icon: 'wallet' },
        { value: 'roi', label: 'Back Margin ROI', caption: 'Back margin \u00f7 purchases', icon: 'percent' }
      ], ariaLabel: 'Face-off metric',
      onSelect: function (v) { state.ui.compare.metric = v; renderView(); }
    });


    /* ---- face-off panels ---- */
    function metricValue(f) { return metric === 'purchases' ? f.purchases : metric === 'margin' ? f.margin : f.roi; }
    var rawA = metricValue(a), rawB = metricValue(b);
    var amountMode = metric !== 'roi';
    var combined = rawA + rawB;
    var shareA = combined > 0 ? rawA / combined : 0, shareB = combined > 0 ? rawB / combined : 0;
    var diff = rawA - rawB;
    var tie = amountMode ? Math.abs(diff) < 0.5 : Math.abs(diff * 100) < 0.005;
    var leadA = !tie && diff > 0, leadB = !tie && diff < 0;

    function panel(sup, color, f, fp, share, isLeader) {
      var idCls = sup.id === 'coca-cola' ? 'coca' : (sup.id === 'pepsi' ? 'pepsi' : '');
      var prevVal = fp ? metricValue(fp) : null;
      var valueHTML, metaHTML;
      if (metric === 'roi') {
        valueHTML = '<div class="vs-value">' + pct(f.roi, 2) + '</div>';
        var pp = fp ? (f.roi - fp.roi) * 100 : null;
        metaHTML = (pp == null ? '<span class="delta neutral">Baseline year</span>' : '<span class="delta ' + (pp >= 0 ? 'up' : 'down') + '">' + icon(pp >= 0 ? 'arrowUpRight' : 'arrowDownRight', 12) + (pp >= 0 ? '+' : MINUS) + fmtNum(Math.abs(pp), 2) + ' pp</span>') +
          '<span>' + (fp ? 'vs ' + pct(fp.roi, 2) + ' in FY ' + cpy : 'No prior year in workbook') + '</span>';
      } else {
        valueHTML = '<div class="vs-value"><span class="cur">EGP</span>' + absCompact(metricValue(f)) + '</div>';
        var ch = fp ? pctChange(metricValue(f), prevVal) : null;
        metaHTML = deltaChip(metricValue(f), prevVal) +
          '<span><b>' + pct(share) + '</b> of combined ' + metricLabel[metric].toLowerCase() + '</span>' +
          (fp ? '<span>\u00b7 ' + money(prevVal) + ' in FY ' + cpy + '</span>' : '');
      }
      var pg = aPrev ? growthRate(aLast.purchases, aPrev.purchases) : null;
      var mg = aPrev ? growthRate(aLast.margin, aPrev.margin) : null;
      var rd = aPrev ? (aLast.roi - aPrev.roi) * 100 : null;
      function mini(label, html) { return '<div class="vs-mini"><div class="vs-mini-k">' + esc(label) + '</div><div class="vs-mini-v">' + html + '</div></div>'; }
      var isA = sup.id === A.id;
      var pgV = isA ? pg : (bPrev ? growthRate(bLast.purchases, bPrev.purchases) : null);
      var mgV = isA ? mg : (bPrev ? growthRate(bLast.margin, bPrev.margin) : null);
      var rdV = isA ? rd : (bPrev ? (bLast.roi - bPrev.roi) * 100 : null);
      return '<article class="vs-panel ' + idCls + '" style="--c:' + color + '">' +
        '<div class="vs-top">' +
          '<span class="vs-mono" style="--c:' + color + '">' + esc(String(sup.name || '?').charAt(0).toUpperCase()) + '</span>' +
          '<div style="min-width:0"><div class="vs-name">' + esc(sup.name) + '</div><div class="vs-group">' + esc(sup.group || 'Supplier') + ' \u00b7 code ' + esc(sup.code != null ? sup.code : '\u2014') + '</div></div>' +
          (isLeader ? '<span class="vs-leader">' + icon('flag', 11) + ' Leader</span>' : '') +
        '</div>' +
        valueHTML + '<div class="vs-meta">' + metaHTML + '</div>' +
        '<div class="vs-minis">' +
          mini('Purchases growth', yA ? (isA ? growthTag(aLast.purchases, aPrev ? aPrev.purchases : null) : growthTag(bLast.purchases, bPrev ? bPrev.purchases : null)) : '<span class="flat">\u2014</span>') +
          mini('Back-margin growth', yA ? (isA ? growthTag(aLast.margin, aPrev ? aPrev.margin : null) : growthTag(bLast.margin, bPrev ? bPrev.margin : null)) : '<span class="flat">\u2014</span>') +
          mini('ROI change', yA ? signedPpTag(rdV, 2) : '<span class="flat">\u2014</span>') +
        '</div>' +
      '</article>';
    }
    var divider = '<div class="vs-divider" aria-hidden="true"><span class="vs-badge">VS</span></div>';
    var splitHTML;
    if (amountMode) {
      splitHTML = '<div class="vs-bar-wrap">' +
        '<div class="split-cap"><span>Share of combined FY ' + cy + ' ' + esc(metricLabel[metric].toLowerCase()) + '</span><b>' + (metric === 'purchases' ? 'Purchases' : 'Back margin') + ' ' + money(combined) + '</b></div>' +
        '<div class="split-bar" style="margin-top:6px">' +
          '<span class="split-seg" style="width:' + (shareA * 100).toFixed(2) + '%;background:' + colA + '">' + esc(A.name) + ' ' + pct(shareA) + '</span>' +
          '<span class="split-seg" style="width:' + (shareB * 100).toFixed(2) + '%;background:' + colB + '">' + esc(B.name) + ' ' + pct(shareB) + '</span>' +
        '</div>' +
      '</div>';
    } else {
      var gMax = Math.max(5, Math.ceil(Math.max(a.roi, b.roi) * 100 / 5) * 5);
      var gap = Math.abs(a.roi - b.roi) * 100;
      var leadName = leadA ? A.name : (leadB ? B.name : null);
      splitHTML = '<div class="vs-bar-wrap">' +
        '<div class="gauges">' +
          '<div><div class="gauge-k"><span>' + esc(A.name) + ' \u00b7 FY ' + cy + '</span><b>' + pct(a.roi, 2) + '</b></div><div class="gauge-track"><div class="gauge-fill" style="width:' + clamp(a.roi * 100 / gMax * 100, 0, 100).toFixed(2) + '%;--c:' + colA + '"></div></div></div>' +
          '<div><div class="gauge-k"><span>' + esc(B.name) + ' \u00b7 FY ' + cy + '</span><b>' + pct(b.roi, 2) + '</b></div><div class="gauge-track"><div class="gauge-fill" style="width:' + clamp(b.roi * 100 / gMax * 100, 0, 100).toFixed(2) + '%;--c:' + colB + '"></div></div></div>' +
        '</div>' +
        '<div class="gauge-axis"><span>0%</span><span>Scale 0 \u2013 ' + gMax + '% ROI</span><span>' + gMax + '%</span></div>' +
        '<div class="vs-foot"><div class="insight-quote" style="font-size:15.5px">' + (leadName ? '<b>' + esc(leadName) + '</b> holds a <em>+' + fmtNum(gap, 2) + ' pp</em> ROI advantage in FY ' + cy + ' (' + pct(Math.max(a.roi, b.roi), 2) + ' vs ' + pct(Math.min(a.roi, b.roi), 2) + ').' : 'Both suppliers report identical ROI in FY ' + cy + '.') + '</div></div>' +
      '</div>';
    }
    var heroCard = '<section class="card compare-hero span-12">' +
      cardHead('scale', 'tint-cobalt', 'Face-off Scorecard', esc(A.name) + ' vs ' + esc(B.name) + ' side by side \u00b7 ' + metricLabel[metric] + ' \u00b7 FY ' + cy, metricDD) +
      '<div class="vs-grid">' + panel(A, colA, a, ap, shareA, leadA) + divider + panel(B, colB, b, bp, shareB, leadB) + '</div>' +
      splitHTML +
      '<div class="card-foot note-line" style="font-size:10.5px">' + icon('info', 13) + '<span>Mini tiles show FY ' + yB + ' vs ' + (yA ? 'FY ' + yA : 'prior year') + ' for both suppliers regardless of the year selected above. Values use reported financial totals.</span></div>' +
    '</section>';

    /* ---- metric-by-metric table ---- */
    function ppOf(cur, prev) { return (cur == null || prev == null) ? null : (cur - prev) * 100; }
    var buyersA = a.purchases, buyersB = b.purchases;
    var combPurch = buyersA + buyersB, combMarg = a.margin + b.margin;
    var rowsDef = [];
    var lastGroup = null;
    function addRow(group, label, va, vb, kind, match) {
      if (lastGroup !== group) { rowsDef.push({ group: group }); lastGroup = group; }
      rowsDef.push({ label: label, a: va, b: vb, kind: kind, match: !!match });
    }
    var mLabel = { purchases: 'Purchases', margin: 'Back Margin', roi: 'Back Margin ROI' };
    addRow('Scale', 'Purchases \u00b7 FY ' + yB, aLast.purchases, bLast.purchases, 'money', cy === yB && metric === 'purchases');
    addRow('Scale', 'Purchases \u00b7 FY ' + (yA || 'prior'), aPrev ? aPrev.purchases : null, bPrev ? bPrev.purchases : null, 'money', cy === yA && metric === 'purchases');
    addRow('Scale', 'Purchases growth', yA ? growthRate(aLast.purchases, aPrev.purchases) : null, yA ? growthRate(bLast.purchases, bPrev.purchases) : null, 'growth', false);
    addRow('Profitability', 'Back Margin \u00b7 FY ' + yB, aLast.margin, bLast.margin, 'money', cy === yB && metric === 'margin');
    addRow('Profitability', 'Back Margin \u00b7 FY ' + (yA || 'prior'), aPrev ? aPrev.margin : null, bPrev ? bPrev.margin : null, 'money', cy === yA && metric === 'margin');
    addRow('Profitability', 'Back-margin growth', yA ? growthRate(aLast.margin, aPrev.margin) : null, yA ? growthRate(bLast.margin, bPrev.margin) : null, 'growth', false);
    addRow('Profitability', 'Back Margin ROI \u00b7 FY ' + yB, aLast.roi, bLast.roi, 'roi', cy === yB && metric === 'roi');
    addRow('Profitability', 'Back Margin ROI \u00b7 FY ' + (yA || 'prior'), aPrev ? aPrev.roi : null, bPrev ? bPrev.roi : null, 'roi', cy === yA && metric === 'roi');
    addRow('Profitability', 'ROI change (pp)', yA ? ppOf(aLast.roi, aPrev.roi) : null, yA ? ppOf(bLast.roi, bPrev.roi) : null, 'pp', false);
    addRow('Mix', 'Share of purchases \u00b7 FY ' + yB, combPurch > 0 ? aLast.purchases / combPurch : null, combPurch > 0 ? bLast.purchases / combPurch : null, 'share', false);
    addRow('Mix', 'Share of back margin \u00b7 FY ' + yB, combMarg > 0 ? aLast.margin / combMarg : null, combMarg > 0 ? bLast.margin / combMarg : null, 'share', false);

    function cellFmt(kind, v) {
      if (v == null || !isFinite(v)) return '<span class="flat">\u2014</span>';
      if (kind === 'money') return esc(money(v));
      if (kind === 'growth') { var sp = v * 100; return '<span class="' + (sp > 0 ? 'grow' : (sp < 0 ? 'fall' : 'flat')) + '">' + (sp > 0 ? '\u2191 ' : (sp < 0 ? '\u2193 ' : '\u2192 ')) + (sp >= 0 ? '+' : MINUS) + fmtNum(Math.abs(sp), 1) + '%</span>'; }
      if (kind === 'roi') return pct(v, 2);
      if (kind === 'pp') return signedPpTag(v, 2);
      if (kind === 'share') return pct(v, 1);
      return esc(String(v));
    }
    function gapFmt(kind, va, vb) {
      if (va == null || vb == null || !isFinite(va) || !isFinite(vb)) return '<span class="flat">\u2014</span>';
      if (kind === 'money') return esc(money(Math.abs(va - vb)));
      if (kind === 'pp') return fmtNum(Math.abs(va - vb), 2) + ' pp';
      if (kind === 'roi') return fmtNum(Math.abs(va - vb) * 100, 2) + ' pp';
      if (kind === 'share' || kind === 'growth') return fmtNum(Math.abs(va - vb) * 100, 1) + ' pp';
      return '\u2014';
    }
    function diffUnit(kind, va, vb) {
      if (va == null || vb == null || !isFinite(va) || !isFinite(vb)) return null;
      return kind === 'money' ? va - vb : (kind === 'pp' ? va - vb : (va - vb) * 100);
    }
    var tbody = '';
    rowsDef.forEach(function (r) {
      if (r.group) { tbody += '<tr class="group-row"><td colspan="5">' + esc(r.group) + '</td></tr>'; return; }
      var d = diffUnit(r.kind, r.a, r.b);
      var isTie = d == null || (r.kind === 'money' ? Math.abs(d) < 0.5 : Math.abs(d) < 0.005);
      var adv = isTie ? '<span class="pill">Tie</span>' : (d > 0 ? advChip(A.name, colA) : advChip(B.name, colB));
      tbody += '<tr' + (r.match ? ' class="match-row"' : '') + '><td class="name">' + esc(r.label) + (r.match ? ' <span class="badge" style="margin-left:4px">Scorecard</span>' : '') + '</td>' +
        '<td class="num' + (r.match ? ' strong' : '') + '">' + cellFmt(r.kind, r.a) + '</td>' +
        '<td class="num' + (r.match ? ' strong' : '') + '">' + cellFmt(r.kind, r.b) + '</td>' +
        '<td class="num">' + gapFmt(r.kind, r.a, r.b) + '</td>' +
        '<td>' + adv + '</td></tr>';
    });
    var tableCard = '<section class="card span-7">' +
      cardHead('file', 'tint-panel', 'Metric-by-Metric Scorecard', 'Grouped scale, profitability and mix metrics \u00b7 FY ' + yB + (yA ? ' vs FY ' + yA : '') + ' \u00b7 row matching the face-off selection is highlighted',
        '<span class="badge badge-panel">' + esc(mLabel[metric]) + ' \u00b7 FY ' + cy + '</span>') +
      '<div class="table-plain"><table class="data compare-table">' +
        '<thead><tr><th>Metric</th><th class="num">' + esc(A.name) + '</th><th class="num">' + esc(B.name) + '</th><th class="num">Gap</th><th>Advantage</th></tr></thead>' +
        '<tbody>' + tbody + '</tbody>' +
      '</table></div>' +
      '<div class="card-foot note-line" style="font-size:10.5px;margin-top:12px">' + icon('info', 13) + '<span>Gap = absolute difference between the two suppliers; ROI, growth and share gaps are in percentage points (pp). Advantage goes to the higher value.</span></div>' +
    '</section>';

    /* ---- share shift ---- */
    function shareOf(val, other) { var t = val + other; return t > 0 ? val / t : 0; }
    var shiftRows = [];
    [
      { name: 'Purchases', key: 'purchases', label: 'Purchases' },
      { name: 'Back margin', key: 'margin', label: 'Back Margin' }
    ].forEach(function (m) {
      [yA, yB].forEach(function (yy) {
        if (!yy) return;
        var fa = side(A, yy), fb = side(B, yy);
        var sa = shareOf(fa[m.key], fb[m.key]), sb = shareOf(fb[m.key], fa[m.key]);
        shiftRows.push({ name: m.name, year: yy, key: m.key, sa: sa, sb: sb });
      });
    });
    function shareChange(key) {
      if (!yA) return null;
      var a25 = shareOf(side(A, yA)[key], side(B, yA)[key]), a26 = shareOf(side(A, yB)[key], side(B, yB)[key]);
      var b25 = shareOf(side(B, yA)[key], side(A, yA)[key]), b26 = shareOf(side(B, yB)[key], side(A, yB)[key]);
      return { a25: a25, a26: a26, b25: b25, b26: b26, aPp: (a26 - a25) * 100, bPp: (b26 - b25) * 100 };
    }
    var chP = shareChange('purchases'), chM = shareChange('margin');
    var shiftHTML = shiftRows.map(function (r, i) {
      var ch = r.key === 'purchases' ? chP : chM;
      var anno = '';
      if (r.year === yB && ch) {
        anno = esc(A.name) + ' ' + pct(ch.a25) + ' \u2192 <b>' + pct(ch.a26) + '</b> <span class="' + (ch.aPp >= 0 ? 'grow' : 'fall') + '">(' + (ch.aPp >= 0 ? '+' : MINUS) + fmtNum(Math.abs(ch.aPp), 1) + ' pp)</span> \u00b7 ' + esc(B.name) + ' <b>' + (ch.bPp >= 0 ? '+' : MINUS) + fmtNum(Math.abs(ch.bPp), 1) + ' pp</b>';
      } else {
        anno = 'Baseline year \u00b7 ' + esc(A.name) + ' ' + pct(r.sa);
      }
      var segA = Math.max(r.sa * 100, 0), segB = Math.max(r.sb * 100, 0);
      var labelA = segA >= 14 ? esc(String(A.name).charAt(0)) + ' ' + pct(r.sa) : pct(r.sa);
      var labelB = segB >= 14 ? esc(String(B.name).charAt(0)) + ' ' + pct(r.sb) : pct(r.sb);
      return '<div class="shift-row">' +
        '<div class="shift-top" style="flex-wrap:wrap;row-gap:2px"><span class="shift-name">' + esc(r.name) + '<span>FY ' + r.year + '</span></span><span class="shift-anno">' + anno + '</span></div>' +
        '<div class="shift-bar">' +
          '<span class="shift-seg grow-x' + (segA < 20 ? ' narrow' : '') + '" style="width:' + segA.toFixed(2) + '%;background:' + colA + ';--d:' + (i * 55) + 'ms" data-tip="' + esc(tipRows(A.name + ' \u00b7 ' + r.name + ' FY ' + r.year, [['Value', exactMoney(side(A, r.year)[r.key])], ['Share', pct(r.sa)]]) ) + '">' + labelA + '</span>' +
          '<span class="shift-seg grow-x' + (segB < 20 ? ' narrow' : '') + '" style="width:' + segB.toFixed(2) + '%;background:' + colB + ';--d:' + (i * 55 + 40) + 'ms" data-tip="' + esc(tipRows(B.name + ' \u00b7 ' + r.name + ' FY ' + r.year, [['Value', exactMoney(side(B, r.year)[r.key])], ['Share', pct(r.sb)]]) ) + '">' + labelB + '</span>' +
        '</div>' +
      '</div>';
    }).join('');
    var takeaway = '';
    if (chP && chM) {
      var moved = chP.bPp >= 0 ? 'gained' : 'lost';
      var gap25 = (side(A, yA).roi - side(B, yA).roi) * 100, gap26 = (side(A, yB).roi - side(B, yB).roi) * 100;
      var gapTxt = Math.abs(gap25 - gap26) < 0.005 ? 'unchanged at <b>' + fmtNum(Math.abs(gap26), 2) + ' pp</b>' : 'now <b>' + fmtNum(Math.abs(gap26), 2) + ' pp</b> (from ' + fmtNum(Math.abs(gap25), 2) + ' pp in FY ' + yA + ')';
      takeaway = '<div class="insight-quote" style="font-size:15.5px"><b>' + esc(B.name) + '</b> ' + moved + ' <em>' + fmtNum(Math.abs(chP.bPp), 1) + ' pp</em> of purchase share but still holds <em>' + pct(chM.b26) + '</em> of the margin pool. ROI gap is ' + gapTxt + '.</div>';
    } else {
      takeaway = '<div class="insight-quote" style="font-size:15.5px">Only one year is present in the workbook, so year-on-year share shifts cannot be computed yet.</div>';
    }
    var shiftCard = '<section class="card span-5">' +
      cardHead('pie', 'tint-terra', 'Share Shift', 'FY ' + (yA || '\u2014') + ' \u2192 FY ' + yB + ' \u00b7 who owns purchases and the margin pool') +
      '<div class="shift-rows">' + shiftHTML + '</div>' +
      '<div class="card-foot" style="display:flex;flex-direction:column;gap:11px">' +
        '<div class="shift-legend">' + [A, B].map(function (s) { return '<span><i style="background:' + supColor(s) + '"></i>' + esc(s.name) + '</span>'; }).join('') + '</div>' +
        takeaway +
      '</div>' +
    '</section>';

    /* ---- coverage callout ---- */
    var supplierHasSales = function (s) { return (state.dataset.sales || []).some(function (r) { return r.supplierId === s.id; }); };
    var withSales = (state.dataset.suppliers || []).filter(supplierHasSales);
    var withoutSales = (state.dataset.suppliers || []).filter(function (s) { return !supplierHasSales(s); });
    var salesLead = withSales.slice().sort(function (x, y) { return finAgg(yB, [y.id]).purchases - finAgg(yB, [x.id]).purchases; })[0] || null;
    var calloutBody;
    if (salesLead && withoutSales.length) {
      var srows = (state.dataset.sales || []).filter(function (r) { return r.supplierId === salesLead.id; });
      var sa = aggSales(srows);
      var bCount = uniqueInOrder(srows.map(function (r) { return r.branch; }), []).length;
      var cCount = uniqueInOrder(srows.map(function (r) { return r.category; }), []).length;
      var gS = growthRate(sa.v26, sa.v25);
      calloutBody = '<div class="callout-body"><h3>Sales-side comparison isn\u2019t <em>possible</em> yet.</h3><p><b>' + esc(withoutSales.map(function (s) { return s.name; }).join(', ')) + '</b> ' + (withoutSales.length === 1 ? 'has' : 'have') + ' no sales or product rows, so revenue, volume and portfolio comparisons cannot be made. <b>' + esc(salesLead.name) + '</b> FY ' + yB + ' net sales: <b>' + money(sa.v26) + '</b>' + (gS == null ? '' : ' (' + signedPct(gS) + ')') + ', with sales detail across <b>' + bCount + ' branches</b> and <b>' + cCount + ' categories</b>.</p></div>';
    } else {
      calloutBody = '<div class="callout-body"><h3>Both suppliers report <em>sales detail</em>.</h3><p>Sales coverage now spans every supplier in the workbook. Open Sales Intelligence to compare revenue, volume and mix across suppliers.</p></div>';
    }
    var callout = '<div class="callout">' +
      '<span class="callout-ico">' + icon('alert', 19) + '</span>' + calloutBody +
      '<div class="callout-actions">' +
        (salesLead ? '<button type="button" class="btn btn-primary btn-sm" data-action="view-sales" data-supplier="' + esc(salesLead.id) + '">' + icon('trending', 14) + ' View ' + esc(salesLead.name) + ' sales</button>' : '') +
        '<a class="btn btn-ghost btn-sm" href="#notes">' + icon('file', 14) + ' Open data notes</a>' +
      '</div>' +
    '</div>';

    return heroCard + '<div class="grid12">' + tableCard + shiftCard + '</div>' + callout;
  }

  /* ======================================================================
     VIEW 7 — Data Notes & Coverage
     ====================================================================== */
  function viewNotes() {
    var d = state.dataset;
    var sups = d.suppliers || [];
    var fin = d.financials || [], sales = d.sales || [], prods = d.products || [];
    var qc = qualityCounts();
    var total = rowsCount();
    var checks = d.checks || {};
    var salesSupIds = uniqueInOrder(sales.map(function (r) { return r.supplierId; }), []);
    var prodSupIds = uniqueInOrder(prods.map(function (r) { return r.supplierId; }), []);
    function namesOf(ids) { return sups.filter(function (s) { return ids.indexOf(s.id) >= 0; }).map(function (s) { return s.name; }); }
    function sheetWarnings(sheetName) { return (d.quality || []).filter(function (q) { return q.severity === 'warning' && q.sheet === sheetName; }).length; }
    function yearsOf(rows, getter) {
      var ys = [];
      rows.forEach(function (r) { getter(r).forEach(function (y) { if (y != null && ys.indexOf(y) < 0) ys.push(y); }); });
      return ys.sort(function (a, b) { return a - b; });
    }
    function fmtYears(ys) { return ys.length > 1 ? 'FY ' + ys[0] + '\u2013' + ys[ys.length - 1] : (ys.length ? 'FY ' + ys[0] : 'FY \u2014'); }

    /* ---- summary tiles ---- */
    var finYears = yearsOf(fin, function (r) { return [r.year]; });
    var salesYears = yearsOf(sales, function (r) { return [r.year]; });
    var sheetsWithRows = (fin.length ? 1 : 0) + (sales.length ? 1 : 0) + (prods.length ? 1 : 0);
    var tiles = '<div class="kpi-grid cols-4">' +
      kpiCard({ i: 0, icon: 'database', tint: 'tint-cobalt', label: 'Source sheets', value: fmtNum(sheetsWithRows), cap: 'Supplier_Financials \u00b7 Sales_Details \u00b7 Product Sales Details', delta: '<span class="delta neutral">' + (state.source === 'synced' ? 'Synced workbook' : 'Bundled snapshot') + '</span>' }) +
      kpiCard({ i: 1, icon: 'layers', tint: 'tint-teal', label: 'Populated records', value: fmtNum(total), cap: fin.length + ' financial \u00b7 ' + sales.length + ' sales \u00b7 ' + prods.length + ' product rows', delta: '<span class="delta neutral">' + fmtNum(total) + ' populated rows</span>' }) +
      kpiCard({ i: 2, icon: 'users', tint: 'tint-amber', label: 'Sales coverage', value: salesSupIds.length + ' of ' + sups.length + ' suppliers', cap: 'Sales_Details rows: ' + (namesOf(salesSupIds).join(', ') || 'none'), badge: salesSupIds.length < sups.length ? 'Partial' : 'Complete', delta: '<span class="delta neutral">Product rows: ' + (namesOf(prodSupIds).join(', ') || 'none') + '</span>' }) +
      kpiCard({ i: 3, icon: 'alert', tint: 'tint-lime', label: 'Quality notes', value: fmtNum(qc.total), cap: qc.warnings + ' to review \u00b7 ' + qc.notes + ' ' + (qc.notes === 1 ? 'note' : 'notes'), badge: qc.warnings ? 'Review' : 'Clean', delta: '<span class="delta neutral">' + ((d.quality || []).length ? 'Each item listed below' : 'No flags raised') + '</span>' }) +
    '</div>';

    /* ---- source coverage table ---- */
    var finSup = namesOf(uniqueInOrder(fin.map(function (r) { return r.supplierId; }), []));
    var salesSupNames = namesOf(salesSupIds);
    var prodSupNames = namesOf(prodSupIds);
    var onlyOneSupplier = sups.length > 1 && salesSupIds.length < sups.length;
    var prodHas26 = prods.some(function (r) { return num(r.value2026) > 0; });
    var finFlags = sheetWarnings('Supplier_Financials');
    var salesFlags = sheetWarnings('Sales_Details');
    var prodFlags = sheetWarnings('Product Sales Details');
    var covRows = [
      { sheet: 'Supplier_Financials', rows: fin.length, sups: finSup.join(' & ') || '\u2014', years: fmtYears(finYears), status: finFlags ? 'Complete \u00b7 ' + finFlags + ' flag' + (finFlags === 1 ? '' : 's') : 'Complete', tone: finFlags ? 'amber' : 'green' },
      { sheet: 'Sales_Details', rows: sales.length, sups: onlyOneSupplier ? salesSupNames.join(', ') + ' only' : (salesSupNames.join(' & ') || '\u2014'), years: fmtYears(salesYears), status: onlyOneSupplier ? 'Partial coverage' : 'Complete', tone: onlyOneSupplier || salesFlags ? 'amber' : 'green' },
      { sheet: 'Product Sales Details', rows: prods.length, sups: prodSupNames.join(', ') + (prodSupNames.length && prods.length ? ' only' : ''), years: prodHas26 ? fmtYears(yearsOf(prods, function (r) { return [num(r.value2026) > 0 ? 2026 : (num(r.value2025) > 0 ? 2025 : null)]; })) : 'FY 2025 only', sub: prodHas26 ? '' : '2026 blank', status: prodHas26 ? 'Two product years' : '2025 only', tone: prodHas26 ? 'green' : 'amber' }
    ];
    var toneClass = function (t) { return t === 'green' ? 'badge-green' : (t === 'amber' ? 'badge-amber' : 'badge-soft'); };
    var covTable = '<div class="table-plain"><table class="data cov-table" style="min-width:440px">' +
      '<thead><tr><th>Sheet</th><th class="num">Populated rows</th><th>Suppliers</th><th>Years</th><th>Status</th></tr></thead>' +
      '<tbody>' + covRows.map(function (r) {
        return '<tr><td class="name"><span class="cat-cell"><span class="cat-ico">' + icon(r.sheet === 'Supplier_Financials' ? 'wallet' : (r.sheet === 'Sales_Details' ? 'trending' : 'package'), 14) + '</span>' + esc(r.sheet) + '</span></td>' +
          '<td class="num strong">' + fmtNum(r.rows) + '</td>' +
          '<td>' + esc(r.sups) + '</td>' +
          '<td>' + esc(r.years) + (r.sub ? '<span class="sub">' + esc(r.sub) + '</span>' : '') + '</td>' +
          '<td><span class="badge ' + toneClass(r.tone) + '">' + esc(r.status) + '</span></td></tr>';
      }).join('') + '</tbody></table></div>';
    var covCard = '<section class="card span-7">' +
      cardHead('database', 'tint-cobalt', 'Source Coverage', 'What each sheet in ' + esc(d.meta.sourceName || 'the workbook') + ' contributes', '<span class="badge badge-panel">' + sheetsWithRows + ' sheets \u00b7 ' + total + ' rows</span>') +
      covTable +
      '<div class="card-foot note-line" style="font-size:10.5px;margin-top:12px">' + icon('info', 13) + '<span>Only populated rows are counted. Blank 2026 product cells are not treated as zero. Sheets are read by name: Supplier_Financials, Sales_Details and Product Sales Details.</span></div>' +
    '</section>';

    /* ---- reconciliation ---- */
    var sv = checks.sales || {}, pv = checks.products || {}, fv = checks.financials || {};
    var reconRows = [
      { label: 'Sales_Details \u00b7 value (EGP)', v25: sv.value2025, v26: sv.value2026 },
      { label: 'Sales_Details \u00b7 volume (units)', v25: sv.volume2025, v26: sv.volume2026 },
      { label: 'Product Sales \u00b7 value (EGP)', v25: pv.value2025 != null ? pv.value2025 : null, v26: pv.value2026 != null ? pv.value2026 : null, note26: 'blank' },
      { label: 'Supplier_Financials \u00b7 purchases (EGP)', v25: fv.purchases2025, v26: fv.purchases2026 },
      { label: 'Supplier_Financials \u00b7 back margin (EGP)', v25: fv.backMargin2025, v26: fv.backMargin2026 }
    ];
    function reconCell(v, blankNote) {
      if (v == null || !isFinite(v)) return blankNote ? '<span class="flat">' + esc(blankNote) + '</span>' : '\u2014';
      return fmtNum(Math.round(v));
    }
    var reconTable = '<div class="table-plain"><table class="data recon-table">' +
      '<thead><tr><th>Sheet metric</th><th class="num">FY ' + (datasetYears()[0] || 2025) + '</th><th class="num">FY ' + (latestYear()) + '</th></tr></thead>' +
      '<tbody>' + reconRows.map(function (r) {
        return '<tr><td class="name" style="min-width:120px">' + r.label + '</td><td class="num">' + reconCell(r.v25) + '</td><td class="num strong">' + reconCell(r.v26, r.note26) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    var pvGap = (pv.value2025 != null && sv.value2025 != null) ? pv.value2025 - sv.value2025 : null;
    var reconNote = '<div class="card-foot" style="display:flex;flex-direction:column;gap:9px">' +
      '<div class="note-line" style="font-size:10.5px;align-items:flex-start">' + icon('info', 13) + '<span><b style="color:var(--ink)">Label normalisation.</b> Category \u201c (Soda &amp; Tonic Water)\u201d is shown as \u201cSoda &amp; Tonic Water\u201d, \u201cENERGY DRINKS\u201d as \u201cEnergy Drinks\u201d, branch trailing spaces are trimmed, and \u201c-\u201d brands are labelled \u201cUnbranded\u201d. Fanta and Sprite combine as \u201cFanta&amp;Sprite\u201d in Sales_Details; Product Sales Details lists them separately.</span></div>' +
      (pvGap != null ? '<div class="footnote">' + icon('alert', 12) + '<span>Product-sheet value differs from Sales_Details by ' + esc(exactMoney(Math.abs(pvGap))) + ' in FY ' + datasetYears()[0] + ' (and ' + fmtNum(Math.abs((pv.volume2025 || 0) - (sv.volume2025 || 0))) + ' units). Each sheet keeps its own totals; no row was altered.</span></div>' : '') +
    '</div>';
    var reconCard = '<section class="card span-5">' +
      cardHead('scale', 'tint-teal', 'Reconciliation Totals', 'Sheet totals as supplied \u00b7 EGP nominal', '<span class="badge badge-panel">As reported</span>') +
      reconTable + reconNote +
    '</section>';

    /* ---- quality register ---- */
    var qItems = (d.quality || []);
    var qBadges = '<span class="badge badge-amber">' + qc.warnings + ' review</span><span class="badge badge-cobalt">' + qc.notes + ' ' + (qc.notes === 1 ? 'note' : 'notes') + '</span>';
    var qBody;
    if (!qItems.length) {
      qBody = '<div class="q-success">' + icon('shield', 22) + '<span>No quality flags in this workbook. All populated rows passed the engine\u2019s checks for coverage, reconciliation and label normalisation.</span></div>';
    } else {
      qBody = '<div class="q-list">' + qItems.map(function (q) {
        var isWarn = q.severity === 'warning';
        return '<article class="q-item' + (isWarn ? '' : ' info') + '">' +
          '<span class="q-ico">' + icon(isWarn ? 'alert' : 'info', 16) + '</span>' +
          '<div><div class="q-top"><span class="badge ' + (isWarn ? 'badge-amber' : 'badge-cobalt') + '">' + (isWarn ? 'Review' : 'Note') + '</span>' +
            (q.sheet ? '<span class="badge badge-panel">' + esc(q.sheet) + '</span>' : '') + '</div>' +
            '<div class="q-title">' + esc(q.title || q.id || 'Quality item') + '</div>' +
            '<div class="q-detail">' + esc(q.detail || '') + '</div></div>' +
        '</article>';
      }).join('') + '</div>';
    }
    var qualityCard = '<section class="card span-7">' +
      cardHead('shield', qc.warnings ? 'tint-amber' : 'tint-green', 'Quality Register', qc.total + ' ' + (qc.total === 1 ? 'item' : 'items') + ' raised by the data engine \u00b7 ' + qc.warnings + ' to review, ' + qc.notes + ' ' + (qc.notes === 1 ? 'note' : 'notes'), qBadges) +
      qBody +
    '</section>';

    /* ---- formulas ---- */
    var formulas = [
      { icon: 'percent', title: 'Back margin ROI', f: 'Total Back Margin \u00f7 Purchases', text: 'How much reported back margin each pound of purchases earns. Shown to 2 decimal places.' },
      { icon: 'trending', title: 'YoY growth', f: '(FY ' + (datasetYears()[1] || 2026) + ' \u2212 FY ' + (datasetYears()[0] || 2025) + ') \u00f7 FY ' + (datasetYears()[0] || 2025), text: 'Compares the two reported years. Shown to 1 decimal place; \u201cBaseline year\u201d when no prior year exists.' },
      { icon: 'tag', title: 'Average price per unit', f: 'Sales value \u00f7 Sales volume', text: 'Realised average selling price (ASP) in EGP. Guards against zero volume and shows no value when volume is missing.' },
      { icon: 'pie', title: 'Share', f: 'Slice \u00f7 relevant total', text: 'Category share divides by total sales value or volume; branch share by branch sales; product share by product value in the current filter.' },
      { icon: 'gauge', title: 'ROI change', f: 'FY ' + (datasetYears()[1] || 2026) + ' ROI \u2212 FY ' + (datasetYears()[0] || 2025) + ' ROI', text: 'Expressed in percentage points (pp) to 2 decimal places. A +1.00 pp move is not the same as +1%.' },
      { icon: 'wallet', title: 'Headline margin', f: 'Reported Total Back Margin', text: 'Components and any unreconciled difference are shown separately. Flagged items such as an invoice-discount ratio are never added to sums.' }
    ];
    var formulasCard = '<section class="card span-5">' +
      cardHead('file', 'tint-panel', 'Formulas &amp; Definitions', 'Every figure in the dashboard is computed from the workbook', '<span class="badge badge-panel">EGP nominal</span>') +
      '<div class="notes-grid cols-2">' + formulas.map(function (f) {
        return '<div class="note-card"><span class="nc-ico">' + icon(f.icon, 15) + '</span><h4>' + esc(f.title) + '</h4><p><code>' + esc(f.f) + '</code><br>' + esc(f.text) + '</p></div>';
      }).join('') + '</div>' +
    '</section>';

    /* ---- refresh ---- */
    var refreshCard = '<div class="refresh-card">' +
      '<span class="rc-ico">' + icon('refresh', 20) + '</span>' +
      '<div class="rc-body"><h3>How to <em>refresh</em> the dashboard</h3>' +
      '<p>Use <b>Sync Excel</b> in the top bar to load an updated workbook with the same three sheet names and columns. The dashboard reads your file locally in the browser \u2014 nothing is uploaded \u2014 and remembers the synced snapshot in this browser. <b>Reset</b> returns to the bundled snapshot and default filters.</p></div>' +
      '<button type="button" class="btn btn-primary" data-action="sync">' + icon('upload', 15) + ' Sync Excel</button>' +
    '</div>';

    return tiles + '<div class="grid12">' + covCard + reconCard + '</div>' +
      '<div class="grid12">' + qualityCard + formulasCard + '</div>' + refreshCard;
  }

  /* ======================================================================
     Boot, events, routing, sync & reset
     ====================================================================== */
  var PLAN_STORAGE_KEY = 'dreams_market_action_plans_v1';
  var plans = [];
  function loadPlans() {
    try { var parsed = JSON.parse(localStorage.getItem(PLAN_STORAGE_KEY) || '[]'); plans = Array.isArray(parsed) ? parsed : []; }
    catch (e) { plans = []; }
  }
  function savePlans() { try { localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plans)); } catch (e) { toast('Plan changes are available for this session but could not be saved locally.', 'error'); } }
  function addPlanRow() {
    plans.push({ id: 'plan-' + Date.now() + '-' + Math.floor(Math.random() * 10000), action: '', status: 'Not started', owner: '', impact: '', notes: '' });
    savePlans(); renderView();
  }
  function removePlanRow(id) { plans = plans.filter(function (p) { return p.id !== id; }); savePlans(); renderView(); }
  function updatePlanField(id, field, value) {
    var plan = plans.filter(function (p) { return p.id === id; })[0];
    if (!plan || ['action', 'status', 'owner', 'impact', 'notes'].indexOf(field) < 0) return;
    plan[field] = value; savePlans();
  }
  function decisionSalesRows(dim) {
    var rows = salesScope('all'), map = {};
    rows.forEach(function (r) {
      var label = dim === 'supplier' ? r.supplierName : r[dim] || 'Unspecified';
      if (!map[label]) map[label] = { label: label, valueBase: 0, valueFocus: 0, volumeBase: 0, volumeFocus: 0, rows: 0 };
      var o = map[label]; o.valueBase += num(r.value2025); o.valueFocus += num(r.value2026);
      o.volumeBase += num(r.volume2025); o.volumeFocus += num(r.volume2026); o.rows += 1;
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.valueFocus - a.valueFocus; });
  }
  function decisionTable(title, dim, rows, color) {
    var base = state.compareYear, focus = focusYear();
    var body = rows.length ? rows.map(function (r) {
      return '<tr><td class="name">' + esc(r.label) + '<span class="sub">' + r.rows + ' source row' + (r.rows === 1 ? '' : 's') + '</span></td>' +
        '<td class="num">' + compact(r.valueBase) + '</td><td class="num strong">' + compact(r.valueFocus) + '</td><td class="num">' + growthTag(r.valueFocus, r.valueBase) + '</td>' +
        '<td class="num">' + compact(r.volumeBase) + '</td><td class="num strong">' + compact(r.volumeFocus) + '</td><td class="num">' + growthTag(r.volumeFocus, r.volumeBase) + '</td></tr>';
    }).join('') : '<tr><td colspan="7"><div class="table-empty">No sales coverage for this selection. No values are estimated.</div></td></tr>';
    return '<section class="card span-12 decision-table ' + (state.ui.global.metric || 'value') + '">' +
      cardHead('chart', color, title, 'By ' + dim + ' · selected suppliers and global filters · growth vs comparison year', '<span class="badge badge-panel">' + rows.length + ' rows</span>') +
      '<div class="table-scroll"><table class="data"><thead><tr><th rowspan="2">' + title.replace(' comparison', '') + '</th><th colspan="3" class="num">Sales value · EGP</th><th colspan="3" class="num">Sales volume · units</th></tr><tr><th class="num">' + esc(base == null ? '—' : base) + '</th><th class="num">' + focus + '</th><th class="num">Growth</th><th class="num">' + esc(base == null ? '—' : base) + '</th><th class="num">' + focus + '</th><th class="num">Growth</th></tr></thead><tbody>' + body + '</tbody></table></div>' +
      '</section>';
  }
  function benefitsTables() {
    var sups = activeSuppliers(), years = [state.compareYear, focusYear()].filter(function (y, i, a) { return y != null && a.indexOf(y) === i; });
    var heads = '<th>Supplier / company</th><th class="num">Purchases</th><th class="num">Back margin</th><th class="num">ROI</th>';
    var body = sups.map(function (s) {
      var f = finAgg(focusYear(), [s.id]), p = state.compareYear ? finAgg(state.compareYear, [s.id]) : null;
      return '<tr><td class="name">' + esc(s.name) + '<span class="sub">' + (s.hasSales ? 'Sales + financial coverage' : 'Financials only · no sales coverage') + '</span></td><td class="num">' + money(f.purchases) + (p ? '<span class="sub">vs ' + money(p.purchases) + '</span>' : '') + '</td><td class="num">' + money(f.margin) + (p ? '<span class="sub">' + growthTag(f.margin, p.margin) + '</span>' : '') + '</td><td class="num strong">' + pct(f.roi, 2) + (p ? '<span class="sub">' + signedPp((f.roi - p.roi) * 100) + '</span>' : '') + '</td></tr>';
    }).join('') || '<tr><td colspan="4"><div class="table-empty">No suppliers in this selection.</div></td></tr>';
    var benefitRows = COMPONENT_META.map(function (m) {
      return '<tr><td class="name">' + esc(m[1]) + '</td>' + sups.map(function (s) {
        var f = finAgg(focusYear(), [s.id]); return '<td class="num">' + money(f.components[m[0]]) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<div class="grid12"><section class="card span-5">' + cardHead('building', 'tint-teal', 'Company Benefits', 'Purchases, reported back margin and ROI · FY ' + focusYear()) + '<div class="table-scroll"><table class="data"><thead><tr>' + heads + '</tr></thead><tbody>' + body + '</tbody></table></div></section>' +
      '<section class="card span-7">' + cardHead('receipt', 'tint-amber', 'Contract Benefits', 'Reported component values by supplier · FY ' + focusYear()) + '<div class="table-scroll"><table class="data"><thead><tr><th>Benefit component</th>' + sups.map(function (s) { return '<th class="num">' + esc(s.name) + '</th>'; }).join('') + '</tr></thead><tbody>' + benefitRows + '</tbody></table></div><div class="card-foot note-line">' + icon('info', 13) + '<span>Reported components are shown as supplied. Total Back Margin remains the headline figure.</span></div></section></div>';
  }
  function actionPlanCard() {
    var body = plans.length ? plans.map(function (p) {
      return '<tr><td><input class="plan-input plan-action" data-plan-id="' + esc(p.id) + '" data-plan-field="action" value="' + esc(p.action) + '" placeholder="Describe the decision or next action" aria-label="Action" /></td>' +
        '<td><select class="plan-input" data-plan-id="' + esc(p.id) + '" data-plan-field="status" aria-label="Status">' + ['Not started', 'In progress', 'At risk', 'Complete'].map(function (s) { return '<option' + (p.status === s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></td>' +
        '<td><input class="plan-input" data-plan-id="' + esc(p.id) + '" data-plan-field="owner" value="' + esc(p.owner) + '" placeholder="Owner" aria-label="Owner" /></td>' +
        '<td><input class="plan-input" data-plan-id="' + esc(p.id) + '" data-plan-field="impact" value="' + esc(p.impact) + '" placeholder="Expected impact" aria-label="Expected impact" /></td>' +
        '<td><input class="plan-input" data-plan-id="' + esc(p.id) + '" data-plan-field="notes" value="' + esc(p.notes) + '" placeholder="Notes" aria-label="Notes" /></td>' +
        '<td><button class="icon-btn plan-remove" type="button" data-action="remove-plan" data-plan-id="' + esc(p.id) + '" aria-label="Remove action row">' + icon('x', 14) + '</button></td></tr>';
    }).join('') : '<tr><td colspan="6"><div class="table-empty">No action rows yet. Add a row to record a decision, owner, expected impact and notes.</div></td></tr>';
    return '<section class="card span-12">' + cardHead('flag', 'tint-lime', 'Plans & Action Register', 'Editable locally in this browser · rows are saved on this device', '<button class="btn btn-soft btn-sm" type="button" data-action="add-plan">' + icon('check', 14) + 'Add plan row</button>') +
      '<div class="table-scroll"><table class="data plan-table"><thead><tr><th>Decision / action</th><th>Status</th><th>Owner</th><th>Expected impact</th><th>Notes</th><th></th></tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<div class="card-foot note-line">' + icon('lock', 13) + '<span>Plans stay in local browser storage and are not written back to the Excel workbook.</span></div></section>';
  }
  function viewDecisions() {
    var sales = salesScope('all');
    var cover = sales.length ? '<div class="ribbon">' + icon('info', 15) + '<span>Sales comparisons reflect the selected suppliers and global category / branch filters. Financial-only suppliers remain visible in benefits and are not assigned fabricated sales.</span></div>' : '<div class="ribbon amber">' + icon('alert', 15) + '<span>No sales rows match this selection. The sales tables remain empty while reported financial benefits are still available.</span></div>';
    return cover + decisionTable('Supplier comparison', 'supplier', decisionSalesRows('supplier'), 'tint-cobalt') +
      '<div class="grid12">' + decisionTable('Branch comparison', 'branch', decisionSalesRows('branch'), 'tint-teal') + decisionTable('Category comparison', 'category', decisionSalesRows('category'), 'tint-amber') + '</div>' +
      benefitsTables() + actionPlanCard();
  }

  var VIEW_RENDERERS = {
    overview: viewOverview, sales: viewSales, margin: viewMargin, branches: viewBranches,
    products: viewProducts, compare: viewCompare, decisions: viewDecisions, notes: viewNotes
  };

  function hydrateStaticIcons() {
    $$('[data-icon]').forEach(function (el) {
      var html = icon(el.getAttribute('data-icon'), Number(el.getAttribute('data-size')) || 18);
      if (html) el.innerHTML = html;
    });
  }

  /* ---------- mobile navigation ---------- */
  function openNav() {
    document.body.classList.add('nav-open');
    var b = $('.mobile-bar [data-action="open-nav"]');
    if (b) b.setAttribute('aria-expanded', 'true');
    var c = $('.side-close');
    if (c) setTimeout(function () { try { c.focus({ preventScroll: true }); } catch (e) { c.focus(); } }, 60);
  }
  function closeNav() {
    if (!document.body.classList.contains('nav-open')) return;
    document.body.classList.remove('nav-open');
    var b = $('.mobile-bar [data-action="open-nav"]');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  /* ---------- supplier & navigation helpers ---------- */
  function setSupplier(id, opts) {
    opts = opts || {};
    if (id !== 'all' && !supplierById(id)) return;
    state.supplierId = id;
    state.supplierIds = id === 'all' ? null : [id];
    resetPlanner();
    resetLocalFilters();
    hideTip();
    if (opts.closeNav !== false) closeNav();
    if (opts.render !== false) render();
  }
  function navigate(view, supplierId) {
    if (VIEW_IDS.indexOf(view) < 0) return;
    if (supplierId) {
      state.supplierId = supplierId;
      state.supplierIds = supplierId === 'all' ? null : [supplierId];
      resetPlanner();
      resetLocalFilters();
    }
    closeMenu(false); hideTip(); closeNav();
    if (location.hash !== '#' + view) {
      location.hash = '#' + view; /* hashchange handler sets state.view and performs the render */
    } else {
      state.view = view;
      render();
      window.scrollTo(0, 0);
    }
  }

  /* ---------- persistence (localStorage, guarded for file://) ---------- */
  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, dataset: state.dataset, source: 'synced', syncedAt: state.syncedAt }));
      return true;
    } catch (e) { return false; }
  }
  function loadStorage() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (obj && obj.dataset && obj.dataset.meta && Array.isArray(obj.dataset.suppliers) && obj.dataset.suppliers.length) {
        if (!Array.isArray(obj.dataset.financials) || !Array.isArray(obj.dataset.sales) || !Array.isArray(obj.dataset.products)) return null;
        return obj;
      }
    } catch (e) { /* storage unavailable or corrupt */ }
    return null;
  }
  function clearStorage() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  }

  /* ---------- Sync Excel ---------- */
  function openFilePicker() {
    var inp = $('#fileInput');
    if (!inp) return;
    try { inp.value = ''; } catch (e) { /* ignore */ }
    inp.click();
  }
  function handleFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onerror = function () {
      toast('Could not read ' + file.name + '. Your existing data is unchanged.', 'error');
    };
    reader.onload = function (ev) {
      try {
        var buf = ev.target.result;
        if (!window.XLSX) throw new Error('The spreadsheet parser did not load.');
        if (!window.DreamsDataEngine || typeof window.DreamsDataEngine.fromWorkbook !== 'function') throw new Error('The data engine did not load.');
        var wb = window.XLSX.read(new Uint8Array(buf), { type: 'array', cellDates: false });
        var ds = window.DreamsDataEngine.fromWorkbook(window.XLSX, wb, { sourceName: file.name, generatedAt: new Date().toISOString() });
        if (!ds || !ds.meta || !Array.isArray(ds.suppliers) || !ds.suppliers.length) throw new Error('The workbook did not produce a valid dataset.');
        var n = (ds.financials || []).length + (ds.sales || []).length + (ds.products || []).length;
        if (!n) throw new Error('No populated rows were found in the expected sheets.');
        closeMenu(false); hideTip();
        state.dataset = ds;
        state.source = 'synced';
        state.syncedAt = (ds.meta && ds.meta.generatedAt) || new Date().toISOString();
        state.supplierId = supplierById(DEFAULT_SUPPLIER) ? DEFAULT_SUPPLIER : 'all';
        state.supplierIds = state.supplierId === 'all' ? null : [state.supplierId];
        state.focusYear = latestYear();
        state.compareYear = priorYearNative(state.focusYear);
        state.ui = freshUI();
        PLANNER.base = null;
        saveStorage();
        render();
        window.scrollTo(0, 0);
        toast('Synced ' + n + ' rows from ' + file.name);
      } catch (err) {
        toast('Couldn\u2019t sync ' + file.name + ': ' + ((err && err.message) ? err.message : 'unreadable workbook') + ' Existing data kept.', 'error');
      }
    };
    reader.readAsArrayBuffer(file);
  }

  /* ---------- Reset ---------- */
  function resetAll() {
    closeMenu(false); hideTip(); closeNav();
    clearStorage();
    state.dataset = window.DREAMS_DATA;
    state.source = 'bundled';
    state.syncedAt = null;
    state.supplierId = supplierById(DEFAULT_SUPPLIER) ? DEFAULT_SUPPLIER : 'all';
    state.supplierIds = state.supplierId === 'all' ? null : [state.supplierId];
    state.focusYear = window.DREAMS_DATA ? latestYear() : 2026;
    state.compareYear = priorYearNative(state.focusYear);
    state.ui = freshUI();
    state.view = 'overview';
    PLANNER.base = null;
    if (location.hash !== '#overview') {
      try { history.replaceState(null, '', '#overview'); } catch (e) { location.hash = '#overview'; }
    }
    render();
    window.scrollTo(0, 0);
    toast('Reset to bundled snapshot');
  }

  /* ---------- table helpers ---------- */
  function refreshTable(kind, focusKey) {
    if (kind === 'branches') {
      var w = $('#branchTableWrap'); if (!w) return;
      w.innerHTML = branchTableHTML(branchesModel());
      if (focusKey) { var el = w.querySelector('[data-key="' + focusKey + '"]'); if (el) el.focus(); }
    } else {
      var p = $('#productTableWrap'); if (!p) return;
      p.innerHTML = productTableHTML(productsModel());
      if (focusKey) { var el2 = p.querySelector('[data-key="' + focusKey + '"]'); if (el2) el2.focus(); }
    }
  }
  function handleSort(kind, key) {
    var ui = kind === 'branches' ? state.ui.branches : state.ui.products;
    if (ui.sortKey === key) ui.sortDir = ui.sortDir === 'desc' ? 'asc' : 'desc';
    else {
      ui.sortKey = key;
      ui.sortDir = (key === 'name' || key === 'label' || key === 'brand' || key === 'category') ? 'asc' : 'desc';
    }
    refreshTable(kind, key);
  }

  /* ---------- chart tooltip ---------- */
  var tipTarget = null;
  function tipFromEvent(e) {
    var t = e.target;
    return (t && t.closest) ? t.closest('[data-tip]') : null;
  }
  function placeTip(x, y) {
    if (!tipEl) return;
    var w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    var left = clamp(x, 12 + w / 2, Math.max(12 + w / 2, window.innerWidth - 12 - w / 2));
    var below = (y - 14 - h) < 8;
    var top = below ? Math.min(window.innerHeight - 8, y + 20) : y - 14;
    tipEl.style.left = Math.round(left) + 'px';
    tipEl.style.top = Math.round(top) + 'px';
    tipEl.style.transform = below ? 'translate(-50%, 0)' : 'translate(-50%, -100%)';
  }

  /* ---------- delegated events ---------- */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('#supplierMulti')) { e.preventDefault(); openSupplierPicker(); return; }
      var supplierOption = t.closest('[data-supplier-id]');
      if (supplierOption) {
        e.preventDefault();
        var id = supplierOption.getAttribute('data-supplier-id');
        var ids = isAll() ? (state.dataset.suppliers || []).map(function (s) { return s.id; }) : (state.supplierIds ? state.supplierIds.slice() : []);
        var pos = ids.indexOf(id);
        if (pos >= 0) ids.splice(pos, 1); else ids.push(id);
        if (!ids.length) ids = (state.dataset.suppliers || []).map(function (s) { return s.id; });
        applySupplierSelection(ids);
        return;
      }
      if (supplierPickerOpen && !t.closest('#supplierPicker') && !t.closest('#supplierMulti')) { closeSupplierPicker(); }
      var trig = t.closest('[data-dd]');
      if (trig) {
        e.preventDefault();
        var id = trig.getAttribute('data-dd');
        if (openDD && openDD.id === id) closeMenu(true);
        else openMenu(id, false);
        return;
      }
      var opt = t.closest('[data-dd-opt]');
      if (opt) { e.preventDefault(); selectOption(opt.getAttribute('data-value')); return; }
      if (t.closest('#ddMenu')) return;
      if (openDD) closeMenu(false);
      var sortBtn = t.closest('[data-sort]');
      if (sortBtn) { e.preventDefault(); handleSort(sortBtn.getAttribute('data-sort'), sortBtn.getAttribute('data-key')); return; }
      var actEl = t.closest('[data-action]');
      if (actEl) {
        var action = actEl.getAttribute('data-action');
        if (action === 'open-nav') { e.preventDefault(); openNav(); return; }
        if (action === 'close-nav') { closeNav(); return; }
        if (action === 'sync') { e.preventDefault(); openFilePicker(); return; }
        if (action === 'print') { e.preventDefault(); window.print(); return; }
        if (action === 'reset') { e.preventDefault(); resetAll(); return; }
        if (action === 'pick-supplier') { e.preventDefault(); setSupplier(actEl.getAttribute('data-supplier')); return; }
        if (action === 'view-sales') { e.preventDefault(); navigate('sales', actEl.getAttribute('data-supplier')); return; }
        if (action === 'clear-product-filters') { e.preventDefault(); state.ui.products.category = 'all'; state.ui.products.brand = 'all'; hideTip(); renderView(); return; }
        if (action === 'metric') { e.preventDefault(); state.ui.global.metric = actEl.getAttribute('data-metric') || 'value'; render(); return; }
        if (action === 'add-plan') { e.preventDefault(); addPlanRow(); return; }
        if (action === 'remove-plan') { e.preventDefault(); removePlanRow(actEl.getAttribute('data-plan-id')); return; }
      }
      if (t.closest('.nav-item')) { closeNav(); hideTip(); return; }
    });

    $('#fileInput').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (f) handleFile(f);
    });

    document.addEventListener('change', function (e) {
      var t = e.target; if (!t) return;
      if (t.id === 'supplierMulti') {
        state.supplierIds = Array.prototype.map.call(t.selectedOptions, function (o) { return o.value; });
        if (!state.supplierIds.length || state.supplierIds.length === (state.dataset.suppliers || []).length) state.supplierIds = null;
        state.supplierId = state.supplierIds && state.supplierIds.length === 1 ? state.supplierIds[0] : 'all';
        resetPlanner(); resetLocalFilters(); render(); return;
      }
      if (t.id === 'baseYearSelect') {
        state.focusYear = Number(t.value);
        if (state.compareYear === state.focusYear) state.compareYear = priorYearNative(state.focusYear);
        resetPlanner(); render(); return;
      }
      if (t.id === 'compareYearSelect') { state.compareYear = t.value ? Number(t.value) : null; resetPlanner(); render(); return; }
      if (t.id === 'globalCategory') { state.ui.global.category = t.value; render(); return; }
      if (t.id === 'globalBranch') { state.ui.global.branch = t.value; render(); return; }
      var planInput = t.closest && t.closest('[data-plan-field]');
      if (planInput) { updatePlanField(planInput.getAttribute('data-plan-id'), planInput.getAttribute('data-plan-field'), planInput.value); return; }
    });

    document.addEventListener('input', function (e) {
      var t = e.target; if (!t) return;
      var planInput = t.closest && t.closest('[data-plan-field]');
      if (planInput) { updatePlanField(planInput.getAttribute('data-plan-id'), planInput.getAttribute('data-plan-field'), planInput.value); return; }
      if (t.id === 'branchSearch') { state.ui.branches.search = t.value; refreshTable('branches'); return; }
      if (t.id === 'productSearch') { state.ui.products.search = t.value; refreshTable('products'); return; }
      var pk = t.getAttribute && t.getAttribute('data-planner');
      if (pk) {
        var v = parseFloat(t.value);
        if (!isFinite(v)) return;
        var p = state.ui.planner;
        if (pk === 'growth') p.growth = v; else p.roi = v;
        p.preset = 'custom';
        sliderFill(t);
        syncPlannerUI();
      }
    });

    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (e.key === 'Escape' && supplierPickerOpen) { e.preventDefault(); closeSupplierPicker(); var tr = $('#supplierMulti'); if (tr) tr.focus(); return; }
      if (openDD) {
        var menu = $('#ddMenu');
        var opts = $$('[role="option"]', menu);
        var idx = opts.indexOf(document.activeElement);
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); return; }
        if (e.key === 'Tab') {
          e.preventDefault();
          var trigId = openDD.id;
          var trig = openDD.trigger;
          closeMenu(false);
          var sel = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
          var list = $$(sel).filter(function (el) { return el.offsetParent !== null && (el === trig || !el.closest('[hidden]')); });
          var ti = list.indexOf(trig);
          var next = ti >= 0 ? list[ti + (e.shiftKey ? -1 : 1)] : null;
          if (next) next.focus();
          return;
        }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!opts.length) return;
          if (idx < 0) idx = e.key === 'ArrowDown' ? 0 : opts.length - 1;
          else idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
          opts[idx].focus();
          return;
        }
        if (e.key === 'Home' || e.key === 'End') {
          e.preventDefault();
          if (opts.length) opts[e.key === 'Home' ? 0 : opts.length - 1].focus();
          return;
        }
        if (e.key === 'Enter' || e.key === ' ') {
          if (idx >= 0) { e.preventDefault(); selectOption(opts[idx].getAttribute('data-value')); }
          else if (document.activeElement === openDD.trigger) { e.preventDefault(); closeMenu(true); }
          return;
        }
        return;
      }
      if (e.key === 'Escape') { hideTip(); closeNav(); return; }
      if (!t || !t.closest) return;
      var trg = t.closest('[data-dd]');
      if (trg && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault();
        openMenu(trg.getAttribute('data-dd'), e.key === 'ArrowUp');
      }
    });

    /* tooltip: pointer + keyboard focus */
    document.addEventListener('pointerover', function (e) {
      var t = tipFromEvent(e); if (!t) return;
      var html = t.getAttribute('data-tip') || ''; if (!html) return;
      if (tipTarget !== t) { tipTarget = t; showTip(html, e.clientX, e.clientY); }
    });
    document.addEventListener('pointermove', function (e) {
      if (tipTarget && tipEl && !tipEl.hidden) placeTip(e.clientX, e.clientY);
    });
    document.addEventListener('pointerout', function (e) {
      if (!tipTarget) return;
      var to = e.relatedTarget;
      if (to && tipTarget.contains(to)) return;
      tipTarget = null; hideTip();
    });
    document.addEventListener('focusin', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var tipHost = t.closest('[data-tip]'); if (!tipHost) return;
      var html = tipHost.getAttribute('data-tip') || ''; if (!html) return;
      var r = tipHost.getBoundingClientRect();
      tipTarget = tipHost; showTip(html, r.left + r.width / 2, r.top + Math.min(r.height / 2, 22));
    });
    document.addEventListener('focusout', function (e) {
      if (!tipTarget) return;
      if (e.relatedTarget && tipTarget.contains(e.relatedTarget)) return;
      tipTarget = null; hideTip();
    });

    window.addEventListener('hashchange', function () {
      if (!state.dataset) return;
      var raw = String(location.hash || '').replace(/^#\/?/, '').toLowerCase();
      if (VIEW_IDS.indexOf(raw) < 0) return; /* ignore in-page anchors such as #main */
      closeMenu(false); hideTip();
      if (raw === state.view) { window.scrollTo(0, 0); return; }
      state.view = raw;
      render();
      window.scrollTo(0, 0);
    });

    window.addEventListener('scroll', function () { hideTip(); }, true);
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      hideTip();
      if (openDD) positionMenu();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (state.dataset) mountCharts();
        if (openDD) positionMenu();
      }, 120);
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { closeMenu(false); hideTip(); } });

    /* close the global menu if focus or pointer leaves it via an unrelated target */
    document.addEventListener('pointerdown', function (e) {
      if (document.body.classList.contains('nav-open')) {
        var t = e.target;
        if (t && t.closest && !t.closest('.sidebar') && !t.closest('[data-action="open-nav"]') && !t.closest('#ddMenu')) closeNav();
      }
    }, true);
  }

  /* ---------- start ---------- */
  function boot() {
    hydrateStaticIcons();
    loadPlans();
    if (!window.DREAMS_DATA) {
      var host = $('#view');
      if (host) host.innerHTML = '<section class="card"><div class="empty"><h3>Data file missing</h3><p>The bundled dataset (assets/data.js) could not be loaded. Check that the assets folder sits next to index.html.</p></div></section>';
      return;
    }
    var stored = loadStorage();
    if (stored) {
      state.dataset = stored.dataset;
      state.source = 'synced';
      state.syncedAt = stored.syncedAt || (stored.dataset.meta && stored.dataset.meta.generatedAt) || new Date().toISOString();
    } else {
      state.dataset = window.DREAMS_DATA;
      state.source = 'bundled';
      state.syncedAt = null;
    }
    state.supplierId = supplierById(DEFAULT_SUPPLIER) ? DEFAULT_SUPPLIER : 'all';
    state.supplierIds = state.supplierId === 'all' ? null : [state.supplierId];
    state.focusYear = latestYear();
    state.compareYear = priorYearNative(state.focusYear);
    state.ui = freshUI();
    state.view = viewFromHash();
    bindEvents();
    render();
    state.loaded = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
