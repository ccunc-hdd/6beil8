const { reactive, ref, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, unref, normalizeStyle, resolveDynamicComponent, createCommentVNode, normalizeClass, withKeys, withModifiers  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ppb",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "ppb-top" };
const _hoisted_3 = { class: "ppb-top__left" };
const _hoisted_4 = { class: "ppb-top__range" };
const _hoisted_5 = { class: "ppb-top__right" };
const _hoisted_6 = { class: "ppb-top__time" };
const _hoisted_7 = { class: "ppb-body" };
const _hoisted_8 = {
  class: "ppb-kpis",
  "aria-label": "关键指标"
};
const _hoisted_9 = { class: "ppb-kpi__main" };
const _hoisted_10 = { class: "ppb-kpi__label" };
const _hoisted_11 = { class: "ppb-kpi__value" };
const _hoisted_12 = { class: "ppb-kpi__sub" };
const _hoisted_13 = {
  key: 0,
  class: "ppb-alert"
};
const _hoisted_14 = { class: "ppb-card ppb-card--trend" };
const _hoisted_15 = { class: "ppb-card__head" };
const _hoisted_16 = { class: "ppb-card__hint" };
const _hoisted_17 = { class: "ppb-card__sum" };
const _hoisted_18 = { class: "ppb-chart-wrap" };
const _hoisted_19 = {
  key: 0,
  class: "ppb-veil is-loading"
};
const _hoisted_20 = {
  key: 1,
  class: "ppb-veil is-error"
};
const _hoisted_21 = {
  key: 2,
  class: "ppb-veil is-empty"
};
const _hoisted_22 = { class: "ppb-card ppb-card--struct" };
const _hoisted_23 = {
  key: 1,
  class: "ppb-linkbar__none"
};
const _hoisted_24 = {
  class: "ppb-matrix",
  role: "grid",
  "aria-label": "栏目类型与公布范围结构矩阵"
};
const _hoisted_25 = { class: "ppb-matrix__rowhead" };
const _hoisted_26 = ["aria-pressed", "title", "onClick", "onKeydown"];
const _hoisted_27 = { class: "ppb-cell__total" };
const _hoisted_28 = { class: "ppb-cell__split" };
const _hoisted_29 = { class: "is-up" };
const _hoisted_30 = { class: "is-down" };
const _hoisted_31 = {
  key: 1,
  class: "ppb-cell__none"
};
const _hoisted_32 = {
  key: 0,
  class: "ppb-veil is-loading is-matrix"
};
const _hoisted_33 = {
  key: 1,
  class: "ppb-alert"
};
const _hoisted_34 = { class: "ppb-card__foot" };
const _hoisted_35 = { class: "ppb-card ppb-card--detail" };
const _hoisted_36 = { class: "ppb-sec" };
const _hoisted_37 = { class: "ppb-sec__head" };
const _hoisted_38 = { class: "ppb-sec__hint" };
const _hoisted_39 = { class: "ppb-tablewrap" };
const _hoisted_40 = {
  key: 0,
  class: "ppb-tableload"
};
const _hoisted_41 = { class: "ppb-name" };
const _hoisted_42 = { class: "ppb-sub" };
const _hoisted_43 = {
  key: 0,
  class: "ppb-reason"
};
const _hoisted_44 = {
  key: 1,
  class: "ppb-reason is-ok"
};
const _hoisted_45 = {
  key: 2,
  class: "ppb-reason is-muted"
};
const _hoisted_46 = ["onClick"];
const _hoisted_47 = {
  key: 1,
  class: "ppb-alert"
};
const _hoisted_48 = { class: "ppb-sec__foot" };
const _hoisted_49 = { class: "ppb-sec ppb-sec--records" };
const _hoisted_50 = { class: "ppb-sec__head" };
const _hoisted_51 = { class: "ppb-sec__hint" };
const _hoisted_52 = { class: "ppb-tablewrap" };
const _hoisted_53 = {
  key: 0,
  class: "ppb-tableload"
};
const _hoisted_54 = ["title"];
const _hoisted_55 = {
  key: 1,
  class: "ppb-alert"
};
const _hoisted_56 = { class: "ppb-sec__foot" };

// --- Browser Console & Prototype Safeguards ---
const DETAIL_PER = 10;
const REC_PER = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Download, DataAnalysis, CircleCheck, Warning, View, CircleClose  } = window.ElementPlusIconsVue || {};
const echarts = window.__HC_ECHART__ || window.echarts;
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const API = {
  options: '/api/lc/data-service/svc_pt_publish_board_options',
  metrics: '/api/lc/data-service/svc_pt_publish_board_metrics',
  trend: '/api/lc/data-service/svc_pt_publish_board_trend',
  structure: '/api/lc/data-service/svc_pt_publish_board_structure',
  detail: '/api/lc/data-service/svc_pt_publish_board_detail',
  records: '/api/lc/data-service/svc_pt_publish_board_records'
};

const TONE = {
  primary: '#1B5FA8',
  success: '#2E9E5B',
  warning: '#D98A1F',
  danger: '#C24B4B',
  muted: '#5B6B82'};
const STATUS_TONE = {
  已上架: '#2E9E5B',
  已下架: '#C24B4B',
  草稿: '#5B6B82'
};
const TYPE_TONE = {
  上架: '#2E9E5B',
  下架: '#C24B4B',
  改版: '#D98A1F'
};
const SERIES = [
  { key: '上架', name: '上架', color: '#2E9E5B' },
  { key: '下架', name: '下架', color: '#C24B4B' },
  { key: '改版', name: '改版', color: '#D98A1F' }
];

const router = useRouter();
const appId = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = typeof window !== 'undefined' && window.location.pathname.match(/^\/app\/([^/]+)\//);
  return hit ? hit[1] : ''
})();

const state = reactive({ year: '', win: 'all' });
const dataDate = ref('');
const dataTime = ref('');
const refreshing = ref(false);
const exporting = ref(false);

const options = reactive({ academicYear: [], sectionType: [], publishType: [], publishRange: [], publishStatus: [], section: [] });
const kpi = reactive({ section_total: 0, online_cnt: 0, month_up_cnt: 0, guest_clause_cnt: 0, cross_cnt: 0 });
const trendRaw = ref([]);
const structRaw = ref([]);
const detailRows = ref([]);
const detailTotal = ref(0);
const detailPage = ref(1);
const detailTab = ref('unlisted');
const tabTotals = reactive({ unlisted: 0, cross: 0 });
const detailPerPage = DETAIL_PER;
const recordsRows = ref([]);
const recordsTotal = ref(0);
const recPage = ref(1);
const recPerPage = REC_PER;
const recFilters = reactive({ sectionId: '', publishType: '' });
const link = reactive({ active: false, typeId: '', typeName: '', rangeId: '', rangeName: '' });

const loading = reactive({ metrics: false, trend: false, structure: false, detail: false, records: false });
const errors = reactive({ metrics: '', trend: '', structure: '', detail: '', records: '' });

const trendEl = ref(null);
let trendChart = null;
let seq = 0;
const windowRange = reactive({ start: '', end: '' });

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n
}
function fmtDate(d) {
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
function parseDate(iso) {
  return new Date(String(iso).slice(0, 10) + 'T00:00:00')
}
function shiftDate(iso, days) {
  const d = parseDate(iso);
  d.setDate(d.getDate() + days);
  return fmtDate(d)
}
function minDate(a, b) {
  return a > b ? b : a
}
function maxDate(a, b) {
  return a > b ? a : b
}
function statusStyle(name) {
  const color = STATUS_TONE[name] || TONE.muted;
  return { color, borderColor: color + '55', background: color + '14' }
}
function typeStyle(name) {
  const color = TYPE_TONE[name] || TONE.primary;
  return { color, borderColor: color + '55', background: color + '14' }
}
async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
function totalOf(data) {
  if (data && typeof data.total !== 'undefined') return num(data.total)
  return rowsOf(data).length
}

const yearOptions = computed(() => options.academicYear || []);
const typeOptions = computed(() => options.sectionType || []);
const rangeOptions = computed(() => options.publishRange || []);
const publishTypeOptions = computed(() => options.publishType || []);
const sectionOptions = computed(() => options.section || []);

const rangeText = computed(() => {
  const r = windowRange;
  if (!r.start || !r.end || r.start > r.end) return '窗口为空（当前学年无该时段）'
  return r.start + ' ~ ' + r.end
});
const granText = computed(() => (state.win === '7d' ? '按日' : state.win === 'season' ? '按周' : '按月'));
const trendTotal = computed(() => trendRaw.value.reduce((sum, r) => sum + num(r.cnt), 0));
const structureTotal = computed(() => structRaw.value.reduce((sum, r) => sum + num(r.total_cnt), 0));

const kpiCards = computed(() => [
  { key: 'total', label: '栏目总数', value: num(kpi.section_total), sub: '全部栏目（含草稿与下架）', tone: TONE.primary, icon: View },
  { key: 'online', label: '已上架', value: num(kpi.online_cnt), sub: '截至窗口末仍在架', tone: TONE.success, icon: CircleCheck },
  { key: 'month', label: '本月上架次数', value: num(kpi.month_up_cnt), sub: monthLabel.value + ' · 锚定数据截至月', tone: TONE.warning, icon: Warning },
  { key: 'guest', label: '游客可见条款数', value: num(kpi.guest_clause_cnt), sub: '已上架栏目下、已发布且对游客展示', tone: TONE.primary, icon: DataAnalysis },
  { key: 'cross', label: '越界待改数', value: num(kpi.cross_cnt), sub: '可见范围/脱敏/个人材料三项命中', tone: TONE.danger, icon: CircleClose }
]);
const monthLabel = computed(() => (dataTime.value ? String(dataTime.value).slice(0, 7) : '—'));

function windowOf() {
  const y = Number(String(state.year || '').slice(0, 4)) || 2026;
  const yStart = y + '-08-20';
  const yEnd = y + 1 + '-08-31';
  const seasonStart = y + '-08-20';
  const seasonEnd = y + '-09-30';
  let start = yStart;
  let end = yEnd;
  if (state.win === 'season') {
    start = seasonStart;
    end = seasonEnd;
  } else if (state.win === '7d') {
    const anchor = dataDate.value || yEnd;
    start = maxDate(shiftDate(anchor, -6), yStart);
    end = minDate(anchor, yEnd);
  }
  return { start, end }
}
function granOf() {
  return state.win === '7d' ? 'day' : state.win === 'season' ? 'week' : 'month'
}
function bucketAxis(start, end, gran) {
  const out = [];
  if (!start || !end || start > end) return out
  if (gran === 'day') {
    let cur = start;
    while (cur <= end && out.length < 400) {
      out.push({ key: cur, label: cur.slice(5) });
      cur = shiftDate(cur, 1);
    }
    return out
  }
  if (gran === 'week') {
    let d = parseDate(start);
    const weekday = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - weekday);
    let cur = fmtDate(d);
    while (cur <= end && out.length < 80) {
      out.push({ key: cur, label: cur.slice(5) });
      cur = shiftDate(cur, 7);
    }
    return out
  }
  let y = Number(start.slice(0, 4));
  let m = Number(start.slice(5, 7));
  const ey = Number(end.slice(0, 4));
  const em = Number(end.slice(5, 7));
  while ((y < ey || (y === ey && m <= em)) && out.length < 80) {
    const key = y + '-' + pad(m);
    out.push({ key, label: key });
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return out
}
function baseParams() {
  const p = { start: windowRange.start, end: windowRange.end };
  return p
}
function linkParams() {
  const p = {};
  if (link.active) {
    p.sectionType = link.typeId;
    p.publishRange = link.rangeId;
  }
  return p
}

function cellOf(typeId, rangeId) {
  const hit = structRaw.value.find((r) => String(r.type_id) === String(typeId) && String(r.range_id) === String(rangeId));
  return { total: num(hit && hit.total_cnt), up: num(hit && hit.up_cnt), down: num(hit && hit.down_cnt) }
}
function isLinked(typeId, rangeId) {
  return link.active && String(link.typeId) === String(typeId) && String(link.rangeId) === String(rangeId)
}
function cellTitle(t, r) {
  const c = cellOf(t.value, r.value);
  if (!c.total) return t.label + ' × ' + r.label + '：无数据'
  return t.label + ' × ' + r.label + '：共 ' + c.total + ' 条（上架 ' + c.up + ' / 下架 ' + c.down + '），点击联动'
}
function pickCell(t, r) {
  if (isLinked(t.value, r.value)) {
    clearLink();
    return
  }
  link.active = true;
  link.typeId = String(t.value);
  link.typeName = t.label;
  link.rangeId = String(r.value);
  link.rangeName = r.label;
  detailPage.value = 1;
  recPage.value = 1;
  loadTrend();
  loadTabCounts();
  loadDetail();
  loadRecords();
}
function clearLink() {
  if (!link.active) return
  link.active = false;
  link.typeId = '';
  link.typeName = '';
  link.rangeId = '';
  link.rangeName = '';
  detailPage.value = 1;
  recPage.value = 1;
  loadTrend();
  loadTabCounts();
  loadDetail();
  loadRecords();
}

async function loadOptions() {
  const data = await callService(API.options, {});
  const rows = rowsOf(data);
  const groups = { academicYear: [], sectionType: [], publishType: [], publishRange: [], publishStatus: [], section: [] };
  rows.forEach((r) => {
    const kind = r.kind;
    if (kind === 'dataDate') {
      dataDate.value = r.value || '';
      return
    }
    if (!groups[kind]) return
    const value = String(r.value || '');
    if (kind !== 'academicYear' && kind !== 'section' && /分类$/.test(r.label || '')) return
    groups[kind].push({ value, label: r.label || value });
  });
  options.academicYear = groups.academicYear;
  options.sectionType = groups.sectionType;
  options.publishType = groups.publishType;
  options.publishRange = groups.publishRange;
  options.publishStatus = groups.publishStatus;
  options.section = groups.section;
  if (!state.year && options.academicYear.length) state.year = options.academicYear[0].value;
}

async function loadMetrics(token) {
  loading.metrics = true;
  errors.metrics = '';
  try {
    const data = await callService(API.metrics, baseParams());
    if (token !== seq) return
    const row = rowsOf(data)[0] || {};
    kpi.section_total = num(row.section_total);
    kpi.online_cnt = num(row.online_cnt);
    kpi.month_up_cnt = num(row.month_up_cnt);
    kpi.guest_clause_cnt = num(row.guest_clause_cnt);
    kpi.cross_cnt = num(row.cross_cnt);
    dataTime.value = row.data_time || '';
    if (!dataDate.value && dataTime.value) dataDate.value = String(dataTime.value).slice(0, 10);
  } catch (e) {
    if (token === seq) errors.metrics = e.message || '服务调用失败';
  } finally {
    if (token === seq) loading.metrics = false;
  }
}

async function loadTrend() {
  const token = seq;
  loading.trend = true;
  errors.trend = '';
  try {
    const data = await callService(API.trend, Object.assign({}, baseParams(), linkParams(), { gran: granOf() }));
    if (token !== seq) return
    trendRaw.value = rowsOf(data);
    renderTrend();
  } catch (e) {
    if (token === seq) {
      errors.trend = e.message || '服务调用失败';
      trendRaw.value = [];
    }
  } finally {
    if (token === seq) loading.trend = false;
  }
}

async function loadStructure() {
  const token = seq;
  loading.structure = true;
  errors.structure = '';
  try {
    const data = await callService(API.structure, baseParams());
    if (token !== seq) return
    structRaw.value = rowsOf(data);
  } catch (e) {
    if (token === seq) {
      errors.structure = e.message || '服务调用失败';
      structRaw.value = [];
    }
  } finally {
    if (token === seq) loading.structure = false;
  }
}

async function loadTabCounts() {
  const token = seq;
  const p = Object.assign({}, linkParams(), { page: 1, perPage: 1 });
  try {
    const [a, b] = await Promise.all([
      callService(API.detail, Object.assign({}, p, { mode: 'unlisted' })),
      callService(API.detail, Object.assign({}, p, { mode: 'cross' }))
    ]);
    if (token !== seq) return
    tabTotals.unlisted = totalOf(a);
    tabTotals.cross = totalOf(b);
  } catch (e) {
    if (token === seq) {
      tabTotals.unlisted = 0;
      tabTotals.cross = 0;
    }
  }
}

async function loadDetail() {
  const token = seq;
  loading.detail = true;
  errors.detail = '';
  try {
    const data = await callService(API.detail, Object.assign({}, baseParams(), linkParams(), {
      mode: detailTab.value, page: detailPage.value, perPage: detailPerPage
    }));
    if (token !== seq) return
    detailRows.value = rowsOf(data);
    detailTotal.value = totalOf(data);
    if (detailTab.value === 'cross') tabTotals.cross = detailTotal.value;
    else tabTotals.unlisted = detailTotal.value;
  } catch (e) {
    if (token === seq) {
      errors.detail = e.message || '服务调用失败';
      detailRows.value = [];
      detailTotal.value = 0;
    }
  } finally {
    if (token === seq) loading.detail = false;
  }
}

async function loadRecords() {
  const token = seq;
  loading.records = true;
  errors.records = '';
  try {
    const p = Object.assign({}, baseParams(), linkParams(), {
      page: recPage.value, perPage: recPerPage
    });
    if (recFilters.sectionId) p.sectionId = recFilters.sectionId;
    if (recFilters.publishType) p.publishType = recFilters.publishType;
    const data = await callService(API.records, p);
    if (token !== seq) return
    recordsRows.value = rowsOf(data);
    recordsTotal.value = totalOf(data);
  } catch (e) {
    if (token === seq) {
      errors.records = e.message || '服务调用失败';
      recordsRows.value = [];
      recordsTotal.value = 0;
    }
  } finally {
    if (token === seq) loading.records = false;
  }
}

function renderTrend() {
  const axis = bucketAxis(windowRange.start, windowRange.end, granOf());
  const map = {};
  trendRaw.value.forEach((r) => {
    const key = String(r.bucket || '');
    if (!map[key]) map[key] = {};
    map[key][r.type_name] = num(r.cnt);
  });
  const series = SERIES.map((s) => ({
    name: s.name,
    type: 'line',
    smooth: false,
    showSymbol: axis.length <= 14,
    symbolSize: 6,
    lineStyle: { width: 2, color: s.color },
    itemStyle: { color: s.color },
    areaStyle: {
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: s.color + '33' },
        { offset: 1, color: s.color + '00' }
      ])
    },
    data: axis.map((b) => num(map[b.key] && map[b.key][s.name]))
  }));
  if (!trendChart) return
  trendChart.setOption({
    grid: { left: 40, right: 18, top: 34, bottom: 30 },
    tooltip: {
      trigger: 'axis',
      confine: true,
      axisPointer: { type: 'line' },
      backgroundColor: 'rgba(255,255,255,.96)',
      borderColor: '#DCE9FA',
      textStyle: { color: '#06122A', fontSize: 12 }
    },
    legend: {
      data: SERIES.map((s) => s.name),
      right: 8,
      top: 4,
      icon: 'roundRect',
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { color: '#5B6B82', fontSize: 12 }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: axis.map((b) => b.label),
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false },
      axisLabel: { color: '#7B8BA3', fontSize: 12, rotate: axis.length > 12 ? 30 : 0 }
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#EEF3FA' } },
      axisLabel: { color: '#7B8BA3', fontSize: 12 }
    },
    series
  }, true);
}

function onYear() {
  clearLink();
  reloadAll();
}
function onWin() {
  clearLink();
  reloadAll();
}
function setWin(mode) {
  state.win = mode;
  onWin();
}
function onDetailTab() {
  detailPage.value = 1;
  loadDetail();
}
function onRecFilter() {
  recPage.value = 1;
  loadRecords();
}
function goDesk(row) {
  if (!row || !row.section_id) return
  const base = '/dynamic/lc_portal_section_6beil8/pt-admin-desk';
  const route = appId ? '/app/' + appId + base : base;
  const query = { sectionId: String(row.section_id), sectionNo: row.section_no || '', from: 'pt-publish-board' };
  router.push({ path: route, query });
}
function detailRowClass() {
  return 'ppb-row'
}

async function onExport() {
  if (!recordsTotal.value) {
    ElMessage.warning('当前筛选无可导出记录');
    return
  }
  try {
    await ElMessageBox.confirm(
      '将按当前筛选（学年/时间窗/联动/栏目/操作类型）导出全部 ' + recordsTotal.value + ' 条公布留痕，文件名为「公布留痕明细_数据截至日.csv」。',
      '导出确认',
      { type: 'warning', confirmButtonText: '导出 CSV', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  const p = Object.assign({}, baseParams(), linkParams(), { page: 1, perPage: 500 });
  if (recFilters.sectionId) p.sectionId = recFilters.sectionId;
  if (recFilters.publishType) p.publishType = recFilters.publishType;
  exporting.value = true;
  try {
    window.__HC_DOWNLOAD__({
      url: API.records,
      method: 'post',
      params: p,
      filename: '公布留痕明细_' + (dataDate.value || new Date().toISOString().slice(0, 10)) + '.csv'
    });
    ElMessage.success('已开始下载');
  } catch (e) {
    ElMessage.warning('导出失败，请稍后重试');
  } finally {
    exporting.value = false;
  }
}

async function reloadAll(byUser) {
  seq += 1;
  const token = seq;
  const w = windowOf();
  windowRange.start = w.start;
  windowRange.end = w.end;
  if (byUser) refreshing.value = true;
  await Promise.all([
    loadMetrics(token),
    loadStructure(),
    loadTrend(),
    loadTabCounts(),
    loadDetail(),
    loadRecords()
  ]);
  if (byUser) {
    refreshing.value = false;
    ElMessage.success('已按当前学年与时间窗刷新');
  }
}

function resizeChart() {
  if (trendChart && !trendChart.isDisposed()) trendChart.resize();
}

onMounted(async () => {
  await nextTick();
  if (trendEl.value) trendChart = echarts.init(trendEl.value);
  window.addEventListener('resize', resizeChart);
  try {
    await loadOptions();
  } catch (e) {
    errors.metrics = e.message || '字典加载失败';
  }
  await reloadAll(false);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart);
  if (trendChart && !trendChart.isDisposed()) trendChart.dispose();
  trendChart = null;
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[19] || (_cache[19] = createElementVNode("span", { class: "ppb-top__label" }, "统计学年", -1)),
        createVNode(_component_el_select, {
          modelValue: state.year,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((state.year) = $event)),
          class: "ppb-top__year",
          size: "small",
          onChange: onYear
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(yearOptions.value, (o) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: o.value,
                label: o.label,
                value: o.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        _cache[20] || (_cache[20] = createElementVNode("span", { class: "ppb-top__label" }, "统计时间窗", -1)),
        createVNode(_component_el_radio_group, {
          modelValue: state.win,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((state.win) = $event)),
          size: "small",
          class: "ppb-top__win",
          onChange: onWin
        }, {
          default: withCtx(() => [
            createVNode(_component_el_radio_button, { label: "7d" }, {
              default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                createTextVNode("7 日", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_radio_button, { label: "season" }, {
              default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                createTextVNode("报到季", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_radio_button, { label: "all" }, {
              default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                createTextVNode("全程", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_4, toDisplayString(rangeText.value), 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, [
          _cache[21] || (_cache[21] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(dataTime.value || '—'), 1)
        ]),
        createVNode(_component_el_button, {
          size: "small",
          loading: refreshing.value,
          onClick: _cache[2] || (_cache[2] = $event => (reloadAll(true)))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[22] || (_cache[22] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      createElementVNode("section", _hoisted_8, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: "ppb-kpi",
            style: normalizeStyle({ '--ppb-tone': card.tone })
          }, [
            _cache[23] || (_cache[23] = createElementVNode("span", { class: "ppb-kpi__bar" }, null, -1)),
            createElementVNode("div", _hoisted_9, [
              createElementVNode("p", _hoisted_10, toDisplayString(card.label), 1),
              createElementVNode("p", _hoisted_11, toDisplayString(card.value), 1),
              createElementVNode("p", _hoisted_12, toDisplayString(card.sub), 1)
            ]),
            createVNode(_component_el_icon, { class: "ppb-kpi__icon" }, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
              ]),
              _: 2
            }, 1024)
          ], 4))
        }), 128))
      ]),
      (errors.metrics)
        ? (openBlock(), createElementBlock("p", _hoisted_13, [
            createTextVNode(" KPI 读取失败：" + toDisplayString(errors.metrics) + " ", 1),
            createElementVNode("button", {
              type: "button",
              class: "ppb-linkbtn",
              onClick: _cache[3] || (_cache[3] = $event => (loadMetrics()))
            }, "重试")
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_14, [
        createElementVNode("header", _hoisted_15, [
          _cache[24] || (_cache[24] = createElementVNode("h3", { class: "ppb-card__title" }, "上架节奏趋势", -1)),
          createElementVNode("span", _hoisted_16, toDisplayString(granText.value) + " · 上架 / 下架 / 改版三序列 · 无记录桶显示 0 不跳行", 1),
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "ppb-card__spacer" }, null, -1)),
          createElementVNode("span", _hoisted_17, "窗口内 " + toDisplayString(trendTotal.value) + " 条公布记录", 1)
        ]),
        createElementVNode("div", _hoisted_18, [
          createElementVNode("div", {
            ref_key: "trendEl",
            ref: trendEl,
            class: "ppb-chart"
          }, null, 512),
          (loading.trend)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [...(_cache[26] || (_cache[26] = [
                createElementVNode("span", { class: "ppb-spin" }, null, -1),
                createTextVNode("加载中…", -1)
              ]))]))
            : (errors.trend)
              ? (openBlock(), createElementBlock("div", _hoisted_20, [
                  _cache[27] || (_cache[27] = createElementVNode("i", { class: "ppb-veil__icon" }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(errors.trend), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "ppb-retry",
                    onClick: _cache[4] || (_cache[4] = $event => (loadTrend()))
                  }, "重试")
                ]))
              : (!trendTotal.value)
                ? (openBlock(), createElementBlock("div", _hoisted_21, [
                    _cache[28] || (_cache[28] = createElementVNode("i", { class: "ppb-veil__icon" }, "∅", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("p", null, "该窗口无公布记录", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "ppb-retry",
                      onClick: _cache[5] || (_cache[5] = $event => (setWin('all')))
                    }, "切回全程")
                  ]))
                : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_22, [
        _cache[34] || (_cache[34] = createElementVNode("header", { class: "ppb-card__head" }, [
          createElementVNode("h3", { class: "ppb-card__title" }, "栏目类型 × 公布范围结构"),
          createElementVNode("span", { class: "ppb-card__hint" }, "格内为记录数（上架 / 下架）；无记录组合显示「无数据」；点格联动趋势与待改清单")
        ], -1)),
        createElementVNode("div", {
          class: normalizeClass(["ppb-linkbar", { 'is-idle': !link.active }])
        }, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "ppb-linkbar__label" }, "联动筛选", -1)),
          (link.active)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createVNode(_component_el_tag, {
                  closable: "",
                  size: "small",
                  effect: "plain",
                  onClose: clearLink
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(link.typeName), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tag, {
                  closable: "",
                  size: "small",
                  effect: "plain",
                  onClose: clearLink
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(link.rangeName), 1)
                  ]),
                  _: 1
                }),
                createElementVNode("button", {
                  type: "button",
                  class: "ppb-linkbtn",
                  onClick: clearLink
                }, "清空联动")
              ], 64))
            : (openBlock(), createElementBlock("span", _hoisted_23, "未设联动，四区块为全量口径"))
        ], 2),
        createElementVNode("div", _hoisted_24, [
          _cache[31] || (_cache[31] = createElementVNode("div", { class: "ppb-matrix__corner" }, "栏目类型 \\ 公布范围", -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(rangeOptions.value, (r) => {
            return (openBlock(), createElementBlock("div", {
              key: r.value,
              class: "ppb-matrix__colhead"
            }, toDisplayString(r.label), 1))
          }), 128)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (t) => {
            return (openBlock(), createElementBlock(Fragment, {
              key: t.value
            }, [
              createElementVNode("div", _hoisted_25, toDisplayString(t.label), 1),
              (openBlock(true), createElementBlock(Fragment, null, renderList(rangeOptions.value, (r) => {
                return (openBlock(), createElementBlock("button", {
                  key: t.value + '-' + r.value,
                  type: "button",
                  class: normalizeClass(["ppb-cell", { 'is-on': isLinked(t.value, r.value), 'is-empty': cellOf(t.value, r.value).total === 0 }]),
                  "aria-pressed": isLinked(t.value, r.value) ? 'true' : 'false',
                  title: cellTitle(t, r),
                  onClick: $event => (pickCell(t, r)),
                  onKeydown: [
                    withKeys(withModifiers($event => (pickCell(t, r)), ["prevent"]), ["enter"]),
                    withKeys(withModifiers($event => (pickCell(t, r)), ["prevent"]), ["space"])
                  ]
                }, [
                  (cellOf(t.value, r.value).total)
                    ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createElementVNode("span", _hoisted_27, toDisplayString(cellOf(t.value, r.value).total), 1),
                        createElementVNode("span", _hoisted_28, [
                          createElementVNode("em", _hoisted_29, "上 " + toDisplayString(cellOf(t.value, r.value).up), 1),
                          createElementVNode("em", _hoisted_30, "下 " + toDisplayString(cellOf(t.value, r.value).down), 1)
                        ])
                      ], 64))
                    : (openBlock(), createElementBlock("span", _hoisted_31, "无数据"))
                ], 42, _hoisted_26))
              }), 128))
            ], 64))
          }), 128))
        ]),
        (loading.structure)
          ? (openBlock(), createElementBlock("div", _hoisted_32, [...(_cache[32] || (_cache[32] = [
              createElementVNode("span", { class: "ppb-spin" }, null, -1),
              createTextVNode("加载中…", -1)
            ]))]))
          : (errors.structure)
            ? (openBlock(), createElementBlock("p", _hoisted_33, [
                createTextVNode(" 结构矩阵读取失败：" + toDisplayString(errors.structure) + " ", 1),
                createElementVNode("button", {
                  type: "button",
                  class: "ppb-linkbtn",
                  onClick: _cache[6] || (_cache[6] = $event => (loadStructure()))
                }, "重试")
              ]))
            : createCommentVNode("", true),
        createElementVNode("footer", _hoisted_34, [
          createElementVNode("span", null, "窗口内 " + toDisplayString(structureTotal.value) + " 条 · 15 个类型×范围组合", 1),
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "ppb-card__hint" }, "底色越深表示记录越多", -1))
        ])
      ]),
      createElementVNode("section", _hoisted_35, [
        _cache[42] || (_cache[42] = createElementVNode("header", { class: "ppb-card__head" }, [
          createElementVNode("h3", { class: "ppb-card__title" }, "越界待改与公布留痕"),
          createElementVNode("span", { class: "ppb-card__hint" }, "拦截原因逐字来自三项检查；点行去管理台处理；留痕按操作时间倒序")
        ], -1)),
        createElementVNode("div", _hoisted_36, [
          createElementVNode("div", _hoisted_37, [
            createVNode(_component_el_tabs, {
              modelValue: detailTab.value,
              "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((detailTab).value = $event)),
              class: "ppb-tabs",
              onTabChange: onDetailTab
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  name: "unlisted",
                  label: '未上架(' + tabTotals.unlisted + ')'
                }, null, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  name: "cross",
                  label: '越界待改(' + tabTotals.cross + ')'
                }, null, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createElementVNode("span", _hoisted_38, "每页 " + toDisplayString(unref(detailPerPage)) + " 条 · 按栏目状态（草稿→已下架→已上架）与名称升序", 1)
          ]),
          createElementVNode("div", _hoisted_39, [
            (loading.detail)
              ? (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[35] || (_cache[35] = [
                  createElementVNode("span", { class: "ppb-spin" }, null, -1),
                  createTextVNode("加载中…", -1)
                ]))]))
              : createCommentVNode("", true),
            createVNode(_component_el_table, {
              data: detailRows.value,
              size: "small",
              class: "ppb-table ppb-table--detail",
              "row-class-name": detailRowClass,
              "empty-text": "该口径没有栏目",
              onRowClick: goDesk
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "section_no",
                  label: "栏目编号",
                  width: "110"
                }),
                createVNode(_component_el_table_column, {
                  label: "栏目名称",
                  "min-width": "180",
                  "show-overflow-tooltip": ""
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", _hoisted_41, toDisplayString(row.section_name), 1),
                    createElementVNode("span", _hoisted_42, "· " + toDisplayString(row.type_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "栏目状态",
                  width: "96"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: "ppb-tag",
                      style: normalizeStyle(statusStyle(row.status_name))
                    }, toDisplayString(row.status_name || '未填'), 5)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "卡在哪一项",
                  "min-width": "240"
                }, {
                  default: withCtx(({ row }) => [
                    (detailTab.value === 'cross' && row.reasons)
                      ? (openBlock(), createElementBlock("span", _hoisted_43, toDisplayString(row.reasons), 1))
                      : (detailTab.value === 'cross')
                        ? (openBlock(), createElementBlock("span", _hoisted_44, "三项检查通过"))
                        : (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString(row.unlisted_reason), 1))
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "窗口内公布",
                  width: "96",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.period_cnt) + " 次", 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "操作",
                  width: "86",
                  align: "center"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("button", {
                      type: "button",
                      class: "ppb-linkbtn",
                      onClick: withModifiers($event => (goDesk(row)), ["stop"])
                    }, "去处理", 8, _hoisted_46)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"]),
            (errors.detail)
              ? (openBlock(), createElementBlock("p", _hoisted_47, [
                  createTextVNode(" 待改清单读取失败：" + toDisplayString(errors.detail) + " ", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "ppb-linkbtn",
                    onClick: _cache[8] || (_cache[8] = $event => (loadDetail()))
                  }, "重试")
                ]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("footer", _hoisted_48, [
            _cache[36] || (_cache[36] = createElementVNode("span", { class: "ppb-card__hint" }, "点行或「去处理」跳管理台并带栏目参数；返回后筛选保持", -1)),
            createVNode(_component_el_pagination, {
              "current-page": detailPage.value,
              "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((detailPage).value = $event)),
              "page-size": unref(detailPerPage),
              total: detailTotal.value,
              layout: "total, prev, pager, next",
              small: "",
              background: "",
              onCurrentChange: _cache[10] || (_cache[10] = $event => (loadDetail()))
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ]),
        createElementVNode("div", _hoisted_49, [
          createElementVNode("div", _hoisted_50, [
            _cache[38] || (_cache[38] = createElementVNode("h4", { class: "ppb-sec__title" }, "公布留痕明细", -1)),
            createVNode(_component_el_select, {
              modelValue: recFilters.sectionId,
              "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((recFilters.sectionId) = $event)),
              class: "ppb-filter",
              size: "small",
              clearable: "",
              filterable: "",
              placeholder: "全部栏目",
              onChange: onRecFilter
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(sectionOptions.value, (s) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: s.value,
                    label: s.label,
                    value: s.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: recFilters.publishType,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((recFilters.publishType) = $event)),
              class: "ppb-filter",
              size: "small",
              clearable: "",
              placeholder: "全部操作类型",
              onChange: onRecFilter
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(publishTypeOptions.value, (o) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: o.value,
                    label: o.label,
                    value: o.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            _cache[39] || (_cache[39] = createElementVNode("span", { class: "ppb-card__spacer" }, null, -1)),
            createElementVNode("span", _hoisted_51, "共 " + toDisplayString(recordsTotal.value) + " 条 · 每页 " + toDisplayString(unref(recPerPage)) + " 条 · 按操作时间倒序", 1),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !recordsTotal.value,
              loading: exporting.value,
              onClick: onExport
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Download))
                  ]),
                  _: 1
                }),
                _cache[37] || (_cache[37] = createTextVNode("导出当前筛选 ", -1))
              ]),
              _: 1
            }, 8, ["disabled", "loading"])
          ]),
          createElementVNode("div", _hoisted_52, [
            (loading.records)
              ? (openBlock(), createElementBlock("div", _hoisted_53, [...(_cache[40] || (_cache[40] = [
                  createElementVNode("span", { class: "ppb-spin" }, null, -1),
                  createTextVNode("加载中…", -1)
                ]))]))
              : createCommentVNode("", true),
            createVNode(_component_el_table, {
              data: recordsRows.value,
              size: "small",
              class: "ppb-table",
              "empty-text": "没有符合条件的公布记录"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "publish_no",
                  label: "单号",
                  width: "190",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  label: "栏目",
                  "min-width": "200",
                  "show-overflow-tooltip": ""
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.section_no) + " " + toDisplayString(row.section_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "操作类型",
                  width: "86"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: "ppb-tag",
                      style: normalizeStyle(typeStyle(row.publish_type_name))
                    }, toDisplayString(row.publish_type_name), 5)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "审核人",
                  width: "86"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      title: row.auditor_name === '—' ? 'M16 未记录审核人（auditor 为空）' : ''
                    }, toDisplayString(row.auditor_name), 9, _hoisted_54)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "公布范围",
                  width: "104"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.publish_range_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  prop: "publish_time",
                  label: "操作时间",
                  width: "140"
                })
              ]),
              _: 1
            }, 8, ["data"]),
            (errors.records)
              ? (openBlock(), createElementBlock("p", _hoisted_55, [
                  createTextVNode(" 留痕明细读取失败：" + toDisplayString(errors.records) + " ", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "ppb-linkbtn",
                    onClick: _cache[13] || (_cache[13] = $event => (loadRecords()))
                  }, "重试")
                ]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("footer", _hoisted_56, [
            _cache[41] || (_cache[41] = createElementVNode("span", { class: "ppb-card__hint" }, "导出内容=当前筛选结果（不走本页分页）", -1)),
            createVNode(_component_el_pagination, {
              "current-page": recPage.value,
              "onUpdate:currentPage": _cache[14] || (_cache[14] = $event => ((recPage).value = $event)),
              "page-size": unref(recPerPage),
              total: recordsTotal.value,
              layout: "total, prev, pager, next",
              small: "",
              background: "",
              onCurrentChange: _cache[15] || (_cache[15] = $event => (loadRecords()))
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ])
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-44e156b6"]]);

export { Page, Page as default };
