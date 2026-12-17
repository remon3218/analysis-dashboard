/*
 * Dreams Market — flexible, offline workbook data engine.
 * Handles long and wide sales/product tables and discovers years/dimensions at runtime.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DreamsDataEngine = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SHEETS = { financials: 'Supplier_Financials', sales: 'Sales_Details', products: 'Product Sales Details' };
  const COMPONENTS = [
    ['rent', 'Rent'], ['contractFees', 'Contract Fees'], ['campaigns', 'Campaigns'], ['magazine', 'Magazine'],
    ['newBranchOpening', 'New Branch Opening'], ['newItem', 'New Item'], ['promotion', 'Promotion'],
    ['monthlyRebate', 'Monthly Rebate'], ['quarterlyRebate', 'Quarterly Rebate'], ['annualRebate', 'Annual Rebate'],
    ['annualTargetRebate', 'Annual Target Rebate']
  ];

  function cleanText(v) { return v == null ? '' : String(v).replace(/\u00a0/g, ' ').trim().replace(/\s+/g, ' '); }
  function norm(v) { return cleanText(v).toLowerCase().replace(/[^a-z0-9]+/g, ''); }
  function toNum(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : null;
    if (v == null) return null;
    const s = String(v).replace(/,/g, '').trim();
    if (!s || s === '-' || s === '—') return null;
    const n = Number(s); return Number.isFinite(n) ? n : null;
  }
  function n0(v) { const n = toNum(v); return n == null ? 0 : n; }
  function slug(s) { return cleanText(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'supplier'; }
  function categoryLabel(raw) {
    const s = cleanText(raw);
    if (/energy/i.test(s)) return 'Energy Drinks';
    if (/soda/i.test(s) && /tonic/i.test(s)) return 'Soda & Tonic Water';
    if (/soft\s*drink/i.test(s)) return 'Soft Drinks';
    if (/^water$/i.test(s)) return 'Water';
    return s || 'Uncategorised';
  }
  function brandLabel(raw) { const s = cleanText(raw); return !s || s === '-' ? 'Unbranded' : s; }
  function sheetRows(XLSXLib, ws) {
    return XLSXLib.utils.sheet_to_json(ws, { defval: null, raw: true }).map(function (row) {
      const out = {};
      Object.keys(row).forEach(function (k) { out[cleanText(k)] = typeof row[k] === 'string' ? cleanText(row[k]) : row[k]; });
      return out;
    }).filter(function (row) { return Object.keys(row).some(function (k) { return row[k] !== null && row[k] !== ''; }); });
  }
  function findSheet(wb, wanted) {
    const target = norm(wanted);
    const found = wb.SheetNames.find(function (name) { return norm(name) === target; });
    return found ? wb.Sheets[found] : null;
  }
  function get(row, aliases) {
    const keys = Object.keys(row);
    for (let i = 0; i < aliases.length; i++) {
      const target = norm(aliases[i]);
      const hit = keys.find(function (k) { return norm(k) === target; });
      if (hit != null) return row[hit];
    }
    return null;
  }
  function yearFrom(v) {
    const n = toNum(v);
    return n != null && n >= 1900 && n <= 2200 && Math.floor(n) === n ? n : null;
  }
  function hasAnyColumn(rows, aliases) {
    const wanted = aliases.map(norm);
    return rows.some(function (r) { return Object.keys(r).some(function (k) { return wanted.indexOf(norm(k)) >= 0; }); });
  }
  function hasMetricColumn(rows) {
    return rows.some(function (r) { return Object.keys(r).some(function (k) {
      const name = cleanText(k);
      return /^(20\d{2})\s*(?:value|volume|sales|qty|quantity)?/i.test(name) || ['value', 'sales value', 'amount', 'net sales', 'volume', 'qty', 'quantity', 'units'].indexOf(norm(name)) >= 0;
    }); });
  }
  function discoveredYears(rows) {
    const years = new Set();
    rows.forEach(function (r) {
      Object.keys(r).forEach(function (k) {
        const m = cleanText(k).match(/^(20\d{2})\s*(?:value|volume|sales|qty|quantity)?/i);
        if (m) years.add(Number(m[1]));
      });
      const y = yearFrom(get(r, ['year', 'fy', 'financial year'])); if (y) years.add(y);
    });
    return Array.from(years).sort(function (a, b) { return a - b; });
  }
  function componentValue(row, label) { return toNum(get(row, [label])); }
  function rowYearMetrics(row, allYears) {
    const result = {};
    const longYear = yearFrom(get(row, ['year', 'fy', 'financial year']));
    allYears.forEach(function (year) {
      const y = String(year);
      let value = get(row, [y + ' value', y + ' sales value', y + ' amount']);
      let volume = get(row, [y + ' volume', y + ' qty', y + ' quantity', y + ' units']);
      if (value == null && volume == null && longYear === year) {
        value = get(row, ['value', 'sales value', 'amount', 'net sales']);
        volume = get(row, ['volume', 'qty', 'quantity', 'units']);
      }
      if (value != null || volume != null) result[y] = { value: toNum(value), volume: toNum(volume) };
    });
    return result;
  }
  function mergeKey(parts) { return parts.map(function (p) { return cleanText(p).toLowerCase(); }).join('\u0001'); }

  function fromWorkbook(XLSXLib, wb, opts) {
    opts = opts || {};
    if (!XLSXLib || !wb || !Array.isArray(wb.SheetNames)) throw new Error('A valid workbook is required.');
    const sheets = {};
    Object.keys(SHEETS).forEach(function (key) {
      const ws = findSheet(wb, SHEETS[key]);
      if (!ws) throw new Error('Missing sheet: "' + SHEETS[key] + '" (sheet names may vary by case or whitespace).');
      sheets[key] = sheetRows(XLSXLib, ws);
      if (!sheets[key].length) throw new Error(SHEETS[key] + ' is empty.');
    });
    const supplierAliases = ['Supplier Code', 'Company Code', 'Supplier ID', 'Company ID', 'Supplier Name', 'Company Name', 'Supplier', 'Company'];
    if (!hasAnyColumn(sheets.financials, supplierAliases) || !hasAnyColumn(sheets.financials, ['year', 'fy', 'financial year']) ||
        !hasAnyColumn(sheets.financials, ['Purchases', 'Purchase Value', 'Total Purchases']) || !hasAnyColumn(sheets.financials, ['Total Back Margin', 'Back Margin', 'Total Margin'])) {
      throw new Error('Supplier_Financials must include supplier identity, year, purchases and total back margin columns.');
    }
    ['sales', 'products'].forEach(function (key) {
      if (!hasAnyColumn(sheets[key], supplierAliases) || !hasMetricColumn(sheets[key])) {
        throw new Error(SHEETS[key] + ' must include supplier identity and sales value or volume columns. Your existing data is unchanged.');
      }
    });
    const years = Array.from(new Set(Object.keys(sheets).reduce(function (all, key) { return all.concat(discoveredYears(sheets[key])); }, []))).sort(function (a, b) { return a - b; });
    if (!years.length) throw new Error('No year columns or year values were found in the workbook.');

    const supplierByKey = new Map(), suppliers = [];
    function supplier(row) {
      const code = get(row, ['Supplier Code', 'Company Code', 'Supplier ID', 'Company ID']);
      const name = cleanText(get(row, ['Supplier Name', 'Company Name', 'Supplier', 'Company'])) || (code == null ? 'Unknown supplier' : 'Supplier ' + code);
      const group = cleanText(get(row, ['Competition Group', 'Company Group', 'Group', 'Company'])) || 'Unclassified';
      const key = code == null || cleanText(code) === '' ? 'name:' + name.toLowerCase() : 'code:' + cleanText(code);
      if (!supplierByKey.has(key)) {
        let id = slug(name), seq = 2;
        while (suppliers.some(function (s) { return s.id === id; })) id = slug(name) + '-' + seq++;
        const item = { id: id, code: code == null ? null : code, name: name, group: group, hasSales: false, hasProducts: false };
        supplierByKey.set(key, item); suppliers.push(item);
      } else if (group !== 'Unclassified' && supplierByKey.get(key).group === 'Unclassified') supplierByKey.get(key).group = group;
      return supplierByKey.get(key);
    }

    const financials = [];
    sheets.financials.forEach(function (r) {
      const s = supplier(r), year = yearFrom(get(r, ['year', 'fy', 'financial year']));
      if (!year) return;
      const components = {}; let componentSum = 0;
      COMPONENTS.forEach(function (p) { const n = n0(componentValue(r, p[1])); components[p[0]] = n; componentSum += n; });
      const purchases = n0(get(r, ['Purchases', 'Purchase Value', 'Total Purchases']));
      const totalBackMargin = n0(get(r, ['Total Back Margin', 'Back Margin', 'Total Margin']));
      const roiSource = toNum(get(r, ['Back Margin ROI', 'ROI']));
      financials.push({ supplierId: s.id, supplierCode: s.code, supplierName: s.name, group: s.group, year: year,
        purchases: purchases, invoiceDiscount: toNum(get(r, ['Invoice Discount'])), components: components,
        componentSum: componentSum, unreconciled: totalBackMargin - componentSum,
        targetValue: toNum(get(r, ['Target Value'])), totalBackMargin: totalBackMargin,
        backMarginROI: roiSource == null ? (purchases ? totalBackMargin / purchases : 0) : roiSource });
    });

    function buildDetail(rows, kind) {
      const map = new Map(), list = [];
      rows.forEach(function (r) {
        const s = supplier(r), branch = cleanText(get(r, ['Branch', 'Branch Name', 'Store', 'Location'])) || (kind === 'sales' ? 'Unspecified branch' : '');
        const rawCategory = cleanText(get(r, ['Category', 'Product Category'])), category = categoryLabel(rawCategory);
        const brand = brandLabel(get(r, ['Brand', 'Brand Name']));
        const productName = cleanText(get(r, ['Product Name', 'Product', 'Item Name']));
        const flavor = cleanText(get(r, ['Flavor', 'Variant'])), size = cleanText(get(r, ['Size', 'Pack Size']));
        const rowMetrics = rowYearMetrics(r, years);
        const key = kind === 'sales' ? mergeKey([s.id, branch, category, brand]) : mergeKey([s.id, category, brand, productName, flavor, size]);
        let item = map.get(key);
        if (!item) {
          item = { supplierId: s.id, supplierName: s.name, group: cleanText(get(r, ['Competition Group', 'Company Group', 'Group'])) || s.group,
            category: category, rawCategory: rawCategory, brand: brand, valuesByYear: {}, branch: branch };
          if (kind === 'products') {
            item.productName = productName && productName !== '-' ? productName : '';
            item.flavor = flavor && flavor !== '-' ? flavor : ''; item.size = size && size !== '-' ? size : '';
            item.label = [item.productName || (brand !== 'Unbranded' ? brand : ''), item.flavor, item.size].filter(Boolean).join(' · ') || brand;
          }
          map.set(key, item); list.push(item);
        }
        Object.keys(rowMetrics).forEach(function (y) {
          if (!item.valuesByYear[y]) item.valuesByYear[y] = { value: 0, volume: 0 };
          const m = rowMetrics[y];
          if (m.value != null) item.valuesByYear[y].value += m.value;
          if (m.volume != null) item.valuesByYear[y].volume += m.volume;
        });
        if (kind === 'sales') s.hasSales = true; else s.hasProducts = true;
      });
      list.forEach(function (item) {
        years.forEach(function (year) {
          const m = item.valuesByYear[String(year)] || {};
          item['value' + year] = m.value == null ? 0 : m.value;
          item['volume' + year] = m.volume == null ? 0 : m.volume;
        });
      });
      return list;
    }
    const sales = buildDetail(sheets.sales, 'sales');
    const products = buildDetail(sheets.products, 'products');
    const sum = function (arr, f) { return arr.reduce(function (a, r) { return a + f(r); }, 0); };
    const salesChecks = {}, financialChecks = {};
    years.forEach(function (y) {
      salesChecks['value' + y] = sum(sales, function (r) { return n0(r['value' + y]); });
      salesChecks['volume' + y] = sum(sales, function (r) { return n0(r['volume' + y]); });
      financialChecks['purchases' + y] = sum(financials.filter(function (r) { return r.year === y; }), function (r) { return r.purchases; });
      financialChecks['backMargin' + y] = sum(financials.filter(function (r) { return r.year === y; }), function (r) { return r.totalBackMargin; });
    });
    const firstYear = years[0], lastYear = years[years.length - 1];
    salesChecks.value2025 = salesChecks['value' + firstYear]; salesChecks.volume2025 = salesChecks['volume' + firstYear];
    salesChecks.value2026 = salesChecks['value' + lastYear]; salesChecks.volume2026 = salesChecks['volume' + lastYear];
    financialChecks.purchases2025 = financialChecks['purchases' + firstYear];
    financialChecks.purchases2026 = financialChecks['purchases' + lastYear];
    financialChecks.backMargin2025 = financialChecks['backMargin' + firstYear];
    financialChecks.backMargin2026 = financialChecks['backMargin' + lastYear];
    const branches = Array.from(new Set(sales.map(function (r) { return r.branch; })));
    const categories = Array.from(new Set(sales.concat(products).map(function (r) { return r.category; })));
    const productCategories = Array.from(new Set(products.map(function (r) { return r.category; })));
    const productBrands = Array.from(new Set(products.map(function (r) { return r.brand; })));
    const salesSuppliers = suppliers.filter(function (s) { return s.hasSales; });
    const noSales = suppliers.filter(function (s) { return !s.hasSales; });
    const quality = [];
    if (noSales.length) quality.push({ id: 'missing-sales-suppliers', severity: 'warning', sheet: SHEETS.sales,
      title: 'Sales detail covers ' + salesSuppliers.length + ' of ' + suppliers.length + ' suppliers',
      detail: noSales.map(function (s) { return s.name; }).join(', ') + ' has financial data only. No sales or product coverage is inferred.' });
    const normalizedSheets = Object.keys(SHEETS).map(function (k) { return { expected: SHEETS[k], actual: wb.SheetNames.find(function (n) { return norm(n) === norm(SHEETS[k]); }) }; });
    return {
      meta: { sourceName: opts.sourceName || 'Dreams_Market_Master_Data.xlsx', generatedAt: opts.generatedAt || new Date().toISOString(), currency: 'EGP', years: years, engineVersion: 2, sheetNames: normalizedSheets },
      suppliers: suppliers, financials: financials, sales: sales, products: products,
      dimensions: { suppliers: suppliers.map(function (s) { return s.name; }), companies: Array.from(new Set(suppliers.map(function (s) { return s.group; }))), branches: branches, categories: categories, productCategories: productCategories, productBrands: productBrands, years: years },
      quality: quality,
      checks: { financials: Object.assign({ rows: financials.length }, financialChecks), sales: Object.assign({ rows: sales.length, suppliersWithSales: salesSuppliers.map(function (s) { return s.name; }), suppliersWithoutSales: noSales.map(function (s) { return s.name; }) }, salesChecks), products: { rows: products.length, brands: productBrands.length } }
    };
  }
  function fromArrayBuffer(XLSXLib, buffer, opts) {
    if (!XLSXLib) throw new Error('Spreadsheet parser is not loaded.');
    let wb;
    try { wb = XLSXLib.read(new Uint8Array(buffer), { type: 'array', cellDates: false }); }
    catch (err) { throw new Error('Could not read this file as an Excel workbook. Please upload a valid .xlsx or .xls file.'); }
    return fromWorkbook(XLSXLib, wb, opts);
  }
  return { SHEETS: SHEETS, COMPONENTS: COMPONENTS, fromWorkbook: fromWorkbook, fromArrayBuffer: fromArrayBuffer };
});
