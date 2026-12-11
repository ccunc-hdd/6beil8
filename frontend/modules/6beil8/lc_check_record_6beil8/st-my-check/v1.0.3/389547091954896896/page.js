const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createVNode, withCtx, unref, createBlock, resolveDynamicComponent, createCommentVNode, withDirectives, normalizeStyle, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smc",
  "data-page-archetype": "A1"
};
const _hoisted_2 = { class: "smc-top" };
const _hoisted_3 = { class: "smc-top__left" };
const _hoisted_4 = {
  class: "smc-win",
  role: "group",
  "aria-label": "时间窗"
};
const _hoisted_5 = ["aria-pressed", "onClick"];
const _hoisted_6 = { class: "smc-top__range" };
const _hoisted_7 = { class: "smc-top__right" };
const _hoisted_8 = { class: "smc-top__cut" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "smc-card smc-panel smc-panel--trend" };
const _hoisted_11 = { class: "smc-kpis" };
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "smc-kpi__ico" };
const _hoisted_14 = { class: "smc-kpi__num" };
const _hoisted_15 = { class: "smc-kpi__label" };
const _hoisted_16 = { class: "smc-kpi__sub" };
const _hoisted_17 = { class: "smc-trend" };
const _hoisted_18 = { class: "smc-trend__head" };
const _hoisted_19 = { class: "smc-trend__title" };
const _hoisted_20 = {
  key: 0,
  class: "smc-buckets"
};
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "smc-trend__body" };
const _hoisted_23 = {
  key: 0,
  class: "smc-mask smc-mask--loading"
};
const _hoisted_24 = {
  key: 1,
  class: "smc-mask smc-mask--error"
};
const _hoisted_25 = { class: "smc-state__text" };
const _hoisted_26 = {
  key: 2,
  class: "smc-mask"
};
const _hoisted_27 = { class: "smc-mid" };
const _hoisted_28 = { class: "smc-card smc-panel smc-panel--grid" };
const _hoisted_29 = { class: "smc-grid" };
const _hoisted_30 = { class: "smc-grid__row smc-grid__row--head" };
const _hoisted_31 = ["onClick"];
const _hoisted_32 = ["onClick"];
const _hoisted_33 = {
  key: 0,
  class: "smc-grid__near"
};
const _hoisted_34 = ["onClick"];
const _hoisted_35 = {
  key: 0,
  class: "smc-state"
};
const _hoisted_36 = {
  key: 1,
  class: "smc-state smc-state--error"
};
const _hoisted_37 = { class: "smc-state__text" };
const _hoisted_38 = { class: "smc-card smc-panel smc-panel--warn" };
const _hoisted_39 = { class: "smc-panel__head" };
const _hoisted_40 = { class: "smc-panel__meta" };
const _hoisted_41 = {
  key: 0,
  class: "smc-note"
};
const _hoisted_42 = { class: "smc-warn" };
const _hoisted_43 = ["onClick"];
const _hoisted_44 = { class: "smc-warn__main" };
const _hoisted_45 = { class: "smc-warn__t1" };
const _hoisted_46 = { class: "smc-warn__point" };
const _hoisted_47 = { class: "smc-warn__name" };
const _hoisted_48 = ["title"];
const _hoisted_49 = { class: "smc-warn__t3" };
const _hoisted_50 = { class: "smc-warn__ops" };
const _hoisted_51 = ["onClick"];
const _hoisted_52 = ["onClick"];
const _hoisted_53 = {
  key: 0,
  class: "smc-state"
};
const _hoisted_54 = { class: "smc-state__text" };
const _hoisted_55 = { class: "smc-card smc-panel smc-panel--list" };
const _hoisted_56 = {
  key: 0,
  class: "smc-focus"
};
const _hoisted_57 = { class: "smc-focus__chip" };
const _hoisted_58 = { class: "smc-badge" };
const _hoisted_59 = { class: "smc-toolbar" };
const _hoisted_60 = { class: "smc-toolbar__meta" };
const _hoisted_61 = { class: "smc-tag smc-tag--pending" };
const _hoisted_62 = ["disabled", "onClick"];
const _hoisted_63 = { class: "smc-pager" };
const _hoisted_64 = { class: "smc-badge" };
const _hoisted_65 = { class: "smc-toolbar" };
const _hoisted_66 = { class: "smc-toolbar__meta" };
const _hoisted_67 = {
  key: 1,
  class: "smc-muted"
};
const _hoisted_68 = { class: "smc-pager" };
const _hoisted_69 = { class: "smc-dialog__block" };
const _hoisted_70 = { class: "smc-dialog__text" };
const _hoisted_71 = {
  key: 0,
  class: "smc-dialog__block"
};
const _hoisted_72 = ["disabled"];
const _hoisted_73 = { class: "smc-dialog__body" };
const _hoisted_74 = { class: "smc-dialog__block" };
const _hoisted_75 = { class: "smc-dialog__text" };
const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Aim,
  CircleCheck,
  CircleClose,
  Clock,
  Flag,
  Refresh,
  Search,
  Tickets,
  Warning
 } = window.ElementPlusIconsVue || {};
const echarts = window.__HC_ECHART__ || window.echarts;
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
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
  stat: '/api/lc/data-service/lc_check_record_6beil8_st_my_check_stat',
  trend: '/api/lc/data-service/lc_check_record_6beil8_st_my_check_trend',
  grid: '/api/lc/data-service/lc_check_record_6beil8_st_my_check_grid',
  warn: '/api/lc/data-service/lc_check_record_6beil8_st_my_check_warn',
  pending: '/api/lc/data-service/lc_check_record_6beil8_st_my_check_pending',
  journal: '/api/lc/data-service/lc_check_record_6beil8_st_my_check_journal'
};

const iconMap = { Clock, Tickets, CircleClose, Warning, Aim, Flag, CircleCheck };
const winOptions = [
  { key: 'day', label: '当日' },
  { key: 'week', label: '近 7 天' }
];
const resultCols = ['待核验', '已核验', '异常'];

const operatorId = ref('');
const win = ref('week');
const refreshing = ref(false);
const tab = ref('queue');

const stat = reactive({
  pending_total: 0,
  window_total: 0,
  window_passed: 0,
  window_abnormal: 0,
  point_count: 0,
  today_total: 0,
  data_cutoff: '',
  latest_point: ''
});
const statLoading = ref(false);
const statError = ref('');

const trendRows = ref([]);
const trendLoading = ref(false);
const trendError = ref('');
const trendEl = ref(null);

const gridRows = ref([]);
const gridLoading = ref(false);
const gridError = ref('');
const gridPoints = ref([]);
const latestPoint = ref('');

const warnRows = ref([]);
const warnLoading = ref(false);
const warnError = ref('');

const focus = reactive({ point: '', result: '', bucket: '' });

const pendingRows = ref([]);
const pendingTotal = ref(0);
const pendingPage = ref(1);
const pendingLoading = ref(false);
const pendingError = ref('');

const journalRows = ref([]);
const journalTotal = ref(0);
const journalPage = ref(1);
const journalLoading = ref(false);
const journalError = ref('');

const kw = ref('');
const pointFilter = ref('');
const resultFilter = ref('');

const detailOpen = ref(false);
const detailRow = ref({});
const scanOpen = ref(false);
const scanRow = ref({});
const warnOpen = ref(false);
const warnRow = ref({});

let chart = null;
let listSeq = 0;
let kwTimer = null;
let trendEmpty = ref(false);

const winLabel = computed(() => (win.value === 'day' ? '当日（按小时）' : '近 7 天（按日）'));
const winRange = computed(() => (win.value === 'day' ? todayText() : rangeText(7)));
const hasFocus = computed(() => Boolean(focus.point || focus.result || focus.bucket));
const focusChips = computed(() =>
  [focus.point, focus.result, focus.bucket ? bucketLabel(focus.bucket) : ''].filter(Boolean).join(' · ')
);
const rateText = computed(() => {
  const total = num(stat.window_total);
  if (!total) return '0.00%'
  return ((num(stat.window_abnormal) / total) * 100).toFixed(2) + '%'
});
const kpiCards = computed(() => [
  { key: 'pending', label: '待核验', value: num(stat.pending_total), sub: '全部待办', tone: 'pending', icon: 'Clock' },
  { key: 'total', label: '窗口内核验量', value: num(stat.window_total), sub: winLabel.value, tone: 'total', icon: 'Tickets' },
  {
    key: 'abnormal',
    label: '窗口内异常',
    value: num(stat.window_abnormal),
    sub: '占比 ' + rateText.value,
    tone: 'danger',
    icon: 'CircleClose'
  },
  { key: 'rate', label: '异常占比', value: rateText.value, sub: '异常 / 核验量', tone: 'rate', icon: 'Warning' }
]);
const pointOptions = computed(() => (gridPoints.value.length ? gridPoints.value : gridRows.value.map((r) => r.point)));
const bucketOptions = computed(() => {
  if (win.value === 'day') {
    const seen = {};
    trendRows.value.forEach((row) => {
      if (row.bucket) seen[row.bucket] = true;
    });
    return Object.keys(seen).sort()
  }
  return axisLabels()
});

const warnHint = computed(() => {
  if (focus.result && focus.result !== '异常') return '当前聚焦为「' + focus.result + '」，异常告警条只显异常结论'
  if (focus.bucket) return '已按' + (win.value === 'day' ? '小时' : '日期') + '收窄：' + bucketLabel(focus.bucket)
  return ''
});
const scanPath = computed(() => resolvePath('/dynamic/lc_check_record_6beil8/st-check-scan'));

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function totalOf(data, list) {
  if (data && data.total !== undefined && data.total !== null) return num(data.total)
  return list.length
}

async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
}

function pad2(n) {
  return n < 10 ? '0' + n : String(n)
}

function anchorDate() {
  const cutoff = stat.data_cutoff;
  if (cutoff) {
    const parsed = new Date(String(cutoff).replace(' ', 'T'));
    if (!isNaN(parsed.getTime())) return parsed
  }
  return new Date()
}

function todayText() {
  const d = anchorDate();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())
}

function rangeText(days) {
  const end = anchorDate();
  const start = new Date(end.getTime() - (days - 1) * 86400000);
  return pad2(start.getMonth() + 1) + '-' + pad2(start.getDate()) + ' ~ ' + pad2(end.getMonth() + 1) + '-' + pad2(end.getDate())
}

function bucketLabel(bucket) {
  if (!bucket) return ''
  if (win.value === 'day') return bucket + ':00'
  return bucket
}

function tagClass(name) {
  if (name === '已核验') return 'smc-tag--ok'
  if (name === '异常') return 'smc-tag--danger'
  if (name === '待核验') return 'smc-tag--pending'
  return 'smc-tag--mute'
}

function cellStyle(n, result) {
  const value = num(n);
  if (!value) return {}
  const max = 6;
  const alpha = Math.min(0.14 + (value / max) * 0.5, 0.72);
  const base = result === '异常' ? '194,75,75' : result === '已核验' ? '46,158,91' : '91,107,130';
  return { background: 'rgba(' + base + ',' + alpha.toFixed(2) + ')' }
}

async function loadOperator() {
  const res = await request({ url: '/getInfo', method: 'get' });
  const user = (res && (res.user || (res.data && res.data.user))) || {};
  operatorId.value = user && user.id ? String(user.id) : '';
  return operatorId.value
}

async function loadStat() {
  statLoading.value = true;
  statError.value = '';
  try {
    const data = await callService(API.stat, { uid: operatorId.value, win: win.value });
    const row = rowsOf(data)[0] || {};
    Object.keys(stat).forEach((key) => {
      if (key === 'data_cutoff' || key === 'latest_point') stat[key] = row[key] || '';
      else stat[key] = num(row[key]);
    });
  } catch (e) {
    statError.value = (e && e.message) || '统计服务调用失败';
  } finally {
    statLoading.value = false;
  }
}

function axisLabels() {
  if (win.value === 'day') {
    const out = [];
    for (let i = 0; i < 24; i += 1) out.push(pad2(i));
    return out
  }
  const out = [];
  const now = anchorDate();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now.getTime() - i * 86400000);
    out.push(pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()));
  }
  return out
}

function buildSeries() {
  const bucketMap = { 已核验: {}, 异常: {}, 待核验: {} };
  trendRows.value.forEach((row) => {
    if (bucketMap[row.result_name]) bucketMap[row.result_name][row.bucket] = num(row.n);
  });
  const labels = axisLabels();
  return [
    { name: '已核验', color: '#2E9E5B', symbol: 'circle', dashed: false, area: 0.14 },
    { name: '异常', color: '#C24B4B', symbol: 'diamond', dashed: false, area: 0.06 },
    { name: '待核验', color: '#5B6B82', symbol: 'triangle', dashed: true, area: 0 }
  ].map((meta) => ({
    name: meta.name,
    type: 'line',
    smooth: true,
    symbol: meta.symbol,
    symbolSize: 6,
    showSymbol: true,
    lineStyle: { width: 2, color: meta.color, type: meta.dashed ? 'dashed' : 'solid' },
    itemStyle: { color: meta.color },
    areaStyle: meta.area ? { opacity: meta.area, color: meta.color } : undefined,
    data: labels.map((label) => num(bucketMap[meta.name][label]))
  }))
}

function renderChart() {
  if (!trendEl.value) return
  if (!chart) {
    chart = echarts.init(trendEl.value);
    chart.on('click', onChartClick);
    chart.on('dataZoom', onChartZoom);
  }
  const option = {
    color: ['#2E9E5B', '#C24B4B', '#5B6B82'],
    grid: { left: 46, right: 18, top: 30, bottom: 42 },
    tooltip: { trigger: 'axis', backgroundColor: 'rgba(11,42,82,.92)', borderWidth: 0, textStyle: { color: '#FFFFFF', fontSize: 12 } },
    legend: { top: 2, left: 'center', itemWidth: 10, itemHeight: 8, textStyle: { fontSize: 12, color: '#5B6B82' } },
    xAxis: {
      type: 'category',
      data: axisLabels(),
      boundaryGap: false,
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false },
      axisLabel: { color: '#5B6B82', fontSize: 11 }
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      splitLine: { lineStyle: { color: '#EEF3FA' } },
      axisLabel: { color: '#5B6B82', fontSize: 11 }
    },
    dataZoom: [
      {
        type: 'slider',
        xAxisIndex: 0,
        height: 14,
        bottom: 6,
        borderColor: '#E3ECF7',
        fillerColor: 'rgba(27,95,168,.10)',
        handleStyle: { color: '#7FB6E8' },
        textStyle: { fontSize: 10, color: '#7B8BA3' }
      }
    ],
    series: buildSeries()
  };
  chart.setOption(option, true);
  chart.resize();
}

async function loadTrend() {
  trendLoading.value = true;
  trendError.value = '';
  try {
    const data = await callService(API.trend, { uid: operatorId.value, win: win.value });
    trendRows.value = rowsOf(data);
    trendEmpty.value = trendRows.value.length === 0;
    await nextTick();
    renderChart();
  } catch (e) {
    trendError.value = (e && e.message) || '趋势服务调用失败';
  } finally {
    trendLoading.value = false;
  }
}

function uniquePoints(rows) {
  const seen = {};
  const out = [];
  rows.forEach((row) => {
    const point = row.point_name || '';
    if (!point || seen[point]) return
    seen[point] = true;
    out.push(point);
  });
  return out
}

function buildGrid(rows, points) {
  const map = {};
  rows.forEach((row) => {
    map[row.point_name] = map[row.point_name] || {};
    map[row.point_name][row.result_name] = num(row.n);
  });
  const list = points && points.length ? points : Object.keys(map);
  return list.map((point) => ({ point, cells: map[point] || {} }))
}

async function loadGrid(seq) {
  gridLoading.value = true;
  gridError.value = '';
  try {
    const data = await callService(API.grid, {
      uid: operatorId.value,
      win: win.value,
      bucket: focus.bucket || ''
    });
    if (seq !== undefined && seq !== listSeq) return
    const rows = rowsOf(data);
    if (!focus.bucket) gridPoints.value = uniquePoints(rows);
    gridRows.value = buildGrid(rows, gridPoints.value);
  } catch (e) {
    if (seq !== undefined && seq !== listSeq) return
    gridError.value = (e && e.message) || '矩阵服务调用失败';
  } finally {
    if (seq === undefined || seq === listSeq) gridLoading.value = false;
  }
}

async function loadWarn(seq) {
  warnLoading.value = true;
  warnError.value = '';
  try {
    const data = await callService(API.warn, {
      uid: operatorId.value,
      win: win.value,
      point: focus.point || '',
      bucket: focus.bucket || ''
    });
    if (seq !== undefined && seq !== listSeq) return
    warnRows.value = rowsOf(data);
  } catch (e) {
    if (seq !== undefined && seq !== listSeq) return
    warnRows.value = [];
    warnError.value = (e && e.message) || '告警服务调用失败';
  } finally {
    if (seq === undefined || seq === listSeq) warnLoading.value = false;
  }
}

async function loadPending(page, seq) {
  pendingLoading.value = true;
  pendingError.value = '';
  try {
    const data = await callService(API.pending, {
      uid: operatorId.value,
      win: win.value,
      kw: kw.value,
      point: focus.point || '',
      bucket: focus.bucket || '',
      page: page || pendingPage.value,
      perPage
    });
    if (seq !== undefined && seq !== listSeq) return
    const rows = rowsOf(data);
    pendingRows.value = rows;
    pendingTotal.value = totalOf(data, rows);
    pendingPage.value = page || pendingPage.value;
    if (!hasFocus.value && rows[0] && rows[0].point_name) latestPoint.value = rows[0].point_name;
  } catch (e) {
    if (seq !== undefined && seq !== listSeq) return
    pendingRows.value = [];
    pendingError.value = (e && e.message) || '队列服务调用失败';
  } finally {
    if (seq === undefined || seq === listSeq) pendingLoading.value = false;
  }
}

async function loadJournal(page, seq) {
  journalLoading.value = true;
  journalError.value = '';
  try {
    const data = await callService(API.journal, {
      uid: operatorId.value,
      win: win.value,
      kw: kw.value,
      point: focus.point || '',
      result: resultFilter.value || '',
      bucket: focus.bucket || '',
      page: page || journalPage.value,
      perPage
    });
    if (seq !== undefined && seq !== listSeq) return
    const rows = rowsOf(data);
    journalRows.value = rows;
    journalTotal.value = totalOf(data, rows);
    journalPage.value = page || journalPage.value;
    if (!hasFocus.value && rows[0] && rows[0].point_name) latestPoint.value = rows[0].point_name;
  } catch (e) {
    if (seq !== undefined && seq !== listSeq) return
    journalRows.value = [];
    journalError.value = (e && e.message) || '记录服务调用失败';
  } finally {
    if (seq === undefined || seq === listSeq) journalLoading.value = false;
  }
}

async function reloadFocus() {
  const seq = ++listSeq;
  await Promise.all([loadGrid(seq), loadWarn(seq), loadPending(1, seq), loadJournal(1, seq)]);
}

async function refreshAll() {
  if (refreshing.value) return
  refreshing.value = true;
  try {
    await Promise.all([loadStat(), loadTrend()]);
    await reloadFocus();
  } finally {
    refreshing.value = false;
  }
}

function onWinChange(key) {
  if (win.value === key) return
  win.value = key;
  focus.bucket = '';
  if (chart) {
    chart.dispose();
    chart = null;
  }
  refreshAll();
}

function onKpi(card) {
  if (card.key === 'pending') {
    tab.value = 'queue';
    focus.result = '待核验';
  } else if (card.key === 'total') {
    tab.value = 'record';
    focus.result = '';
  } else {
    tab.value = 'record';
    focus.result = '异常';
    resultFilter.value = '异常';
  }
  reloadFocus();
}

function focusPoint(point) {
  focus.point = focus.point === point ? '' : point;
  if (!focus.point) pointFilter.value = '';
  else pointFilter.value = focus.point;
  reloadFocus();
}

function focusResult(result) {
  focus.result = focus.result === result ? '' : result;
  resultFilter.value = focus.result;
  reloadFocus();
}

function focusCell(point, result) {
  if (focus.point === point && focus.result === result) {
    focus.point = '';
    focus.result = '';
    pointFilter.value = '';
    resultFilter.value = '';
  } else {
    focus.point = point;
    focus.result = result;
    pointFilter.value = point;
    resultFilter.value = result;
  }
  reloadFocus();
}

function setBucket(bucket) {
  const next = bucket || '';
  if (focus.bucket === next) return
  focus.bucket = next;
  reloadFocus();
}

function setBucketByIndex(index, labels) {
  const list = axisLabels();
  const bucket = list[index];
  if (!bucket) return
  if (focus.bucket === bucket) return
  focus.bucket = bucket;
  reloadFocus();
}

function onChartClick(params) {
  if (!params || params.name === undefined) return
  const index = axisLabels().indexOf(String(params.name));
  if (index >= 0) setBucketByIndex(index);
}

function onChartZoom(params) {
  const batch = params && params.batch && params.batch[0];
  if (!batch) return
  const start = num(batch.start);
  const end = num(batch.end);
  if (end - start >= 96) {
    if (focus.bucket) {
      focus.bucket = '';
      reloadFocus();
    }
    return
  }
  const labels = axisLabels();
  const index = Math.min(labels.length - 1, Math.max(0, Math.round((start / 100) * (labels.length - 1))));
  setBucketByIndex(index);
}

function clearFocus() {
  focus.point = '';
  focus.result = '';
  focus.bucket = '';
  pointFilter.value = '';
  resultFilter.value = '';
  reloadFocus();
}

function onPointFilter(value) {
  focus.point = value || '';
  reloadFocus();
}

function onResultFilter(value) {
  focus.result = value || '';
  reloadFocus();
}

function onKwInput() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => {
    reloadFocus();
  }, 300);
}

function onTabChange(name) {
  if (name === 'queue') loadPending(1);
  else loadJournal(1);
}

function onPendingPage(page) {
  loadPending(page);
}

function onJournalPage(page) {
  loadJournal(page);
}

function openDetail(row) {
  detailRow.value = row || {};
  detailOpen.value = true;
}

function openScan(row) {
  if (!row || !num(row.linked)) {
    ElMessage.warning('该记录未关联填报单，无法发起现场核验');
    return
  }
  scanRow.value = row || {};
  scanOpen.value = true;
}

function onResize() {
  if (chart) chart.resize();
}

onMounted(async () => {
  try {
    await loadOperator();
  } catch (e) {
    ElMessage.error('未取到登录人，无法加载核验任务');
    return
  }
  if (!operatorId.value) {
    ElMessage.error('未取到登录人，无法加载核验任务');
    return
  }
  await refreshAll();
  window.addEventListener('resize', onResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (kwTimer) clearTimeout(kwTimer);
  if (chart) {
    chart.dispose();
    chart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_image = resolveComponent("el-image");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "smc-top__cap" }, "时间窗", -1)),
        createElementVNode("div", _hoisted_4, [
          (openBlock(), createElementBlock(Fragment, null, renderList(winOptions, (opt) => {
            return createElementVNode("button", {
              key: opt.key,
              type: "button",
              class: normalizeClass(["smc-win__btn", { 'is-on': win.value === opt.key }]),
              "aria-pressed": win.value === opt.key ? 'true' : 'false',
              onClick: $event => (onWinChange(opt.key))
            }, toDisplayString(opt.label), 11, _hoisted_5)
          }), 64))
        ]),
        createElementVNode("span", _hoisted_6, toDisplayString(winRange.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", _hoisted_8, [
          _cache[17] || (_cache[17] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(stat.data_cutoff || '—'), 1)
        ]),
        createElementVNode("button", {
          type: "button",
          class: "smc-btn smc-btn--primary",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createVNode(_component_el_icon, {
            class: normalizeClass({ 'is-spin': refreshing.value })
          }, {
            default: withCtx(() => [
              createVNode(unref(Refresh))
            ]),
            _: 1
          }, 8, ["class"]),
          _cache[18] || (_cache[18] = createElementVNode("span", null, "刷新", -1))
        ], 8, _hoisted_9)
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      createElementVNode("div", _hoisted_11, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.key,
            type: "button",
            class: normalizeClass(["smc-kpi", 'smc-kpi--' + k.tone]),
            onClick: $event => (onKpi(k))
          }, [
            _cache[19] || (_cache[19] = createElementVNode("span", { class: "smc-kpi__bar" }, null, -1)),
            createElementVNode("span", _hoisted_13, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(iconMap[k.icon])))
                ]),
                _: 2
              }, 1024)
            ]),
            createElementVNode("span", _hoisted_14, toDisplayString(k.value), 1),
            createElementVNode("span", _hoisted_15, toDisplayString(k.label), 1),
            createElementVNode("span", _hoisted_16, toDisplayString(k.sub), 1)
          ], 10, _hoisted_12))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          createElementVNode("span", _hoisted_19, "核验量趋势 · " + toDisplayString(winLabel.value), 1),
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "smc-trend__tip" }, "点时段标签 / 数据点 / 矩阵格聚焦，三区块同步收窄", -1))
        ]),
        (bucketOptions.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_20, [
              createElementVNode("button", {
                type: "button",
                class: normalizeClass(["smc-bucket", { 'is-on': !focus.bucket }]),
                onClick: _cache[0] || (_cache[0] = $event => (setBucket('')))
              }, "全部时段", 2),
              (openBlock(true), createElementBlock(Fragment, null, renderList(bucketOptions.value, (b) => {
                return (openBlock(), createElementBlock("button", {
                  key: b,
                  type: "button",
                  class: normalizeClass(["smc-bucket", { 'is-on': focus.bucket === b }]),
                  onClick: $event => (setBucket(b))
                }, toDisplayString(bucketLabel(b)), 11, _hoisted_21))
              }), 128))
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_22, [
          createElementVNode("div", {
            ref_key: "trendEl",
            ref: trendEl,
            class: "smc-chart"
          }, null, 512),
          (trendLoading.value && !trendRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [...(_cache[21] || (_cache[21] = [
                createElementVNode("span", { class: "smc-skel" }, null, -1)
              ]))]))
            : (trendError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                  createElementVNode("span", _hoisted_25, toDisplayString(trendError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "smc-link",
                    onClick: _cache[1] || (_cache[1] = $event => (loadTrend()))
                  }, "重试")
                ]))
              : (!trendLoading.value && unref(trendEmpty))
                ? (openBlock(), createElementBlock("div", _hoisted_26, [
                    _cache[22] || (_cache[22] = createElementVNode("span", { class: "smc-state__text" }, "本窗口暂无核验数据", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "smc-link",
                      onClick: refreshAll
                    }, "刷新")
                  ]))
                : createCommentVNode("", true)
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_27, [
      createElementVNode("section", _hoisted_28, [
        _cache[25] || (_cache[25] = createElementVNode("div", { class: "smc-panel__head" }, [
          createElementVNode("h3", { class: "smc-panel__title" }, "核验点 × 结论"),
          createElementVNode("span", { class: "smc-panel__meta" }, "格内为条数 · 点格聚焦")
        ], -1)),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_29, [
          createElementVNode("div", _hoisted_30, [
            _cache[23] || (_cache[23] = createElementVNode("span", { class: "smc-grid__point" }, "核验点", -1)),
            (openBlock(), createElementBlock(Fragment, null, renderList(resultCols, (r) => {
              return createElementVNode("button", {
                key: r,
                type: "button",
                class: normalizeClass(["smc-grid__col", { 'is-active': focus.result === r }]),
                onClick: $event => (focusResult(r))
              }, toDisplayString(r), 11, _hoisted_31)
            }), 64))
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(gridRows.value, (row) => {
            return (openBlock(), createElementBlock("div", {
              key: row.point,
              class: "smc-grid__row"
            }, [
              createElementVNode("button", {
                type: "button",
                class: normalizeClass(["smc-grid__point", { 'is-active': focus.point === row.point }]),
                onClick: $event => (focusPoint(row.point))
              }, [
                createElementVNode("span", null, toDisplayString(row.point), 1),
                (row.point === latestPoint.value)
                  ? (openBlock(), createElementBlock("em", _hoisted_33, "最近"))
                  : createCommentVNode("", true)
              ], 10, _hoisted_32),
              (openBlock(), createElementBlock(Fragment, null, renderList(resultCols, (r) => {
                return createElementVNode("button", {
                  key: r,
                  type: "button",
                  class: normalizeClass(["smc-grid__cell", {
                'is-active': focus.point === row.point && focus.result === r,
                'is-zero': !row.cells[r]
              }]),
                  style: normalizeStyle(cellStyle(row.cells[r], r)),
                  onClick: $event => (focusCell(row.point, r))
                }, toDisplayString(row.cells[r] || 0), 15, _hoisted_34)
              }), 64))
            ]))
          }), 128)),
          (!gridRows.value.length && !gridLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_35, [
                _cache[24] || (_cache[24] = createElementVNode("span", { class: "smc-state__text" }, "本窗口暂无核验点数据", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "smc-link",
                  onClick: refreshAll
                }, "刷新")
              ]))
            : createCommentVNode("", true),
          (gridError.value && !gridLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [
                createElementVNode("span", _hoisted_37, toDisplayString(gridError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "smc-link",
                  onClick: _cache[2] || (_cache[2] = $event => (reloadFocus()))
                }, "重试")
              ]))
            : createCommentVNode("", true)
        ])), [
          [_directive_loading, gridLoading.value]
        ])
      ]),
      createElementVNode("section", _hoisted_38, [
        createElementVNode("div", _hoisted_39, [
          _cache[26] || (_cache[26] = createElementVNode("h3", { class: "smc-panel__title" }, "异常告警", -1)),
          createElementVNode("span", _hoisted_40, toDisplayString(warnRows.value.length) + " 条 · 点条聚焦点位", 1)
        ]),
        (warnHint.value)
          ? (openBlock(), createElementBlock("div", _hoisted_41, toDisplayString(warnHint.value), 1))
          : createCommentVNode("", true),
        withDirectives((openBlock(), createElementBlock("ul", _hoisted_42, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(warnRows.value, (w) => {
            return (openBlock(), createElementBlock("li", {
              key: w.id,
              class: normalizeClass(["smc-warn__item", { 'is-active': focus.point === w.point_name }]),
              onClick: $event => (focusPoint(w.point_name))
            }, [
              _cache[28] || (_cache[28] = createElementVNode("span", { class: "smc-warn__bar" }, null, -1)),
              createElementVNode("div", _hoisted_44, [
                createElementVNode("div", _hoisted_45, [
                  createElementVNode("b", _hoisted_46, toDisplayString(w.point_name), 1),
                  createElementVNode("span", _hoisted_47, toDisplayString(w.student_name || '—'), 1),
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "smc-tag smc-tag--danger" }, "异常", -1))
                ]),
                createElementVNode("div", {
                  class: "smc-warn__t2",
                  title: w.abnormal_desc
                }, toDisplayString(w.abnormal_desc || '未填异常说明'), 9, _hoisted_48),
                createElementVNode("div", _hoisted_49, [
                  createElementVNode("span", null, toDisplayString(w.report_code || '—'), 1),
                  createElementVNode("span", null, toDisplayString(w.way_name), 1),
                  createElementVNode("span", null, toDisplayString(w.happen_time), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_50, [
                createElementVNode("button", {
                  type: "button",
                  class: "smc-link",
                  onClick: withModifiers($event => (openDetail(w)), ["stop"])
                }, "详情", 8, _hoisted_51),
                createElementVNode("button", {
                  type: "button",
                  class: "smc-link smc-link--primary",
                  onClick: withModifiers($event => (openScan(w)), ["stop"])
                }, "去核验", 8, _hoisted_52)
              ])
            ], 10, _hoisted_43))
          }), 128)),
          (!warnRows.value.length && !warnLoading.value)
            ? (openBlock(), createElementBlock("li", _hoisted_53, [
                createElementVNode("span", _hoisted_54, toDisplayString(warnError.value || '本窗口无异常，继续保持'), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "smc-link",
                  onClick: _cache[3] || (_cache[3] = $event => (loadWarn()))
                }, "刷新")
              ]))
            : createCommentVNode("", true)
        ])), [
          [_directive_loading, warnLoading.value]
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_55, [
      (hasFocus.value)
        ? (openBlock(), createElementBlock("div", _hoisted_56, [
            _cache[29] || (_cache[29] = createElementVNode("span", { class: "smc-focus__cap" }, "聚焦", -1)),
            createElementVNode("span", _hoisted_57, toDisplayString(focusChips.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "smc-link",
              onClick: clearFocus
            }, "清除聚焦")
          ]))
        : createCommentVNode("", true),
      createVNode(_component_el_tabs, {
        modelValue: tab.value,
        "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((tab).value = $event)),
        class: "smc-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, { name: "queue" }, {
            label: withCtx(() => [
              _cache[30] || (_cache[30] = createElementVNode("span", null, "待核验队列", -1)),
              createElementVNode("em", _hoisted_58, toDisplayString(num(pendingTotal.value)), 1)
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_59, [
                createVNode(_component_el_input, {
                  modelValue: kw.value,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((kw).value = $event)),
                  size: "small",
                  clearable: "",
                  class: "smc-toolbar__kw",
                  placeholder: "报到码 / 姓名 / 核验编号 / 点位",
                  onInput: onKwInput
                }, {
                  prefix: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Search))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                createVNode(_component_el_select, {
                  modelValue: pointFilter.value,
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((pointFilter).value = $event)),
                  size: "small",
                  clearable: "",
                  class: "smc-toolbar__pt",
                  placeholder: "全部点位",
                  onChange: onPointFilter
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pointOptions.value, (p) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: p,
                        label: p,
                        value: p
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                createElementVNode("span", _hoisted_60, "共 " + toDisplayString(num(pendingTotal.value)) + " 条 · 每页 10 条", 1)
              ]),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: pendingRows.value,
                size: "small",
                height: "330",
                class: "smc-table",
                onRowClick: openDetail
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "report_code",
                    label: "报到码",
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.report_code || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "student_name",
                    label: "姓名",
                    "min-width": "96",
                    "show-overflow-tooltip": ""
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.student_name || '未关联填报单'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "college_name",
                    label: "学院",
                    "min-width": "110",
                    "show-overflow-tooltip": ""
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.college_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "point_name",
                    label: "核验点",
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "way_name",
                    label: "核验方式",
                    "min-width": "98",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "check_time",
                    label: "核验时间",
                    "min-width": "132",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    label: "状态",
                    width: "92"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_61, toDisplayString(row.result_name || '待核验'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "92",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("button", {
                        type: "button",
                        class: "smc-link smc-link--primary",
                        disabled: !num(row.linked),
                        onClick: withModifiers($event => (openScan(row)), ["stop"])
                      }, " 去核验 ", 8, _hoisted_62)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, pendingLoading.value]
              ]),
              createElementVNode("div", _hoisted_63, [
                createVNode(_component_el_pagination, {
                  layout: "total, prev, pager, next",
                  total: num(pendingTotal.value),
                  "page-size": perPage,
                  "current-page": pendingPage.value,
                  onCurrentChange: onPendingPage
                }, null, 8, ["total", "current-page"])
              ])
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, { name: "record" }, {
            label: withCtx(() => [
              _cache[31] || (_cache[31] = createElementVNode("span", null, "核验记录", -1)),
              createElementVNode("em", _hoisted_64, toDisplayString(num(journalTotal.value)), 1)
            ]),
            default: withCtx(() => [
              createElementVNode("div", _hoisted_65, [
                createVNode(_component_el_input, {
                  modelValue: kw.value,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((kw).value = $event)),
                  size: "small",
                  clearable: "",
                  class: "smc-toolbar__kw",
                  placeholder: "报到码 / 姓名 / 核验编号 / 点位",
                  onInput: onKwInput
                }, {
                  prefix: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Search))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                createVNode(_component_el_select, {
                  modelValue: pointFilter.value,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((pointFilter).value = $event)),
                  size: "small",
                  clearable: "",
                  class: "smc-toolbar__pt",
                  placeholder: "全部点位",
                  onChange: onPointFilter
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pointOptions.value, (p) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: p,
                        label: p,
                        value: p
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                createVNode(_component_el_select, {
                  modelValue: resultFilter.value,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((resultFilter).value = $event)),
                  size: "small",
                  clearable: "",
                  class: "smc-toolbar__rs",
                  placeholder: "全部结论",
                  onChange: onResultFilter
                }, {
                  default: withCtx(() => [
                    (openBlock(), createElementBlock(Fragment, null, renderList(resultCols, (r) => {
                      return createVNode(_component_el_option, {
                        key: r,
                        label: r,
                        value: r
                      }, null, 8, ["label", "value"])
                    }), 64))
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                createElementVNode("span", _hoisted_66, "共 " + toDisplayString(num(journalTotal.value)) + " 条 · 每页 10 条", 1)
              ]),
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: journalRows.value,
                size: "small",
                height: "330",
                class: "smc-table",
                onRowClick: openDetail
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "report_code",
                    label: "报到码",
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.report_code || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "student_name",
                    label: "姓名",
                    "min-width": "96",
                    "show-overflow-tooltip": ""
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.student_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "point_name",
                    label: "核验点",
                    "min-width": "118",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    label: "结论",
                    width: "92"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["smc-tag", tagClass(row.result_name)])
                      }, toDisplayString(row.result_name || '—'), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "abnormal_desc",
                    label: "异常说明",
                    "min-width": "150",
                    "show-overflow-tooltip": ""
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.abnormal_desc || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "照片",
                    width: "64",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      (row.attachment)
                        ? (openBlock(), createBlock(_component_el_image, {
                            key: 0,
                            class: "smc-thumb",
                            src: row.attachment,
                            "preview-src-list": [row.attachment],
                            fit: "cover",
                            "preview-teleported": ""
                          }, {
                            error: withCtx(() => [...(_cache[32] || (_cache[32] = [
                              createElementVNode("span", { class: "smc-thumb__err" }, "—", -1)
                            ]))]),
                            _: 1
                          }, 8, ["src", "preview-src-list"]))
                        : (openBlock(), createElementBlock("span", _hoisted_67, "无"))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "way_name",
                    label: "核验方式",
                    "min-width": "96",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "checker_name",
                    label: "核验员",
                    "min-width": "90",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "happen_time",
                    label: "核验时间",
                    "min-width": "132",
                    "show-overflow-tooltip": ""
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, journalLoading.value]
              ]),
              createElementVNode("div", _hoisted_68, [
                createVNode(_component_el_pagination, {
                  layout: "total, prev, pager, next",
                  total: num(journalTotal.value),
                  "page-size": perPage,
                  "current-page": journalPage.value,
                  onCurrentChange: onJournalPage
                }, null, 8, ["total", "current-page"])
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((detailOpen).value = $event)),
      title: "核验记录详情",
      width: "720px",
      "align-center": "",
      "append-to-body": "",
      class: "smc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "smc-btn",
          onClick: _cache[10] || (_cache[10] = $event => (detailOpen.value = false))
        }, "关闭"),
        createElementVNode("button", {
          type: "button",
          class: "smc-btn smc-btn--primary",
          disabled: !num(detailRow.value.linked),
          onClick: _cache[11] || (_cache[11] = $event => (openScan(detailRow.value)))
        }, " 去核验 ", 8, _hoisted_72)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "核验编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRow.value.check_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "报到码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRow.value.report_code || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "学生姓名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRow.value.student_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "核验点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRow.value.point_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "核验方式" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRow.value.way_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "核验时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRow.value.happen_time || detailRow.value.check_time || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "核验结论" }, {
              default: withCtx(() => [
                createElementVNode("span", {
                  class: normalizeClass(["smc-tag", tagClass(detailRow.value.result_name)])
                }, toDisplayString(detailRow.value.result_name || '待核验'), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "核验员" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRow.value.checker_name || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_69, [
          _cache[33] || (_cache[33] = createElementVNode("div", { class: "smc-dialog__cap" }, "异常说明", -1)),
          createElementVNode("p", _hoisted_70, toDisplayString(detailRow.value.abnormal_desc || '—'), 1)
        ]),
        (detailRow.value.attachment)
          ? (openBlock(), createElementBlock("div", _hoisted_71, [
              _cache[35] || (_cache[35] = createElementVNode("div", { class: "smc-dialog__cap" }, "现场照片", -1)),
              createVNode(_component_el_image, {
                class: "smc-dialog__img",
                src: detailRow.value.attachment,
                fit: "contain",
                "preview-src-list": [detailRow.value.attachment],
                "preview-teleported": ""
              }, {
                error: withCtx(() => [...(_cache[34] || (_cache[34] = [
                  createElementVNode("span", { class: "smc-muted" }, "照片加载失败", -1)
                ]))]),
                _: 1
              }, 8, ["src", "preview-src-list"])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: scanOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((scanOpen).value = $event)),
      title: "去核验 · 现场扫码核验",
      width: "80%",
      top: "6vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smc-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 3,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "报到码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(scanRow.value.report_code || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "学生" }, {
              default: withCtx(() => [
                createElementVNode("template", null, [
                  createTextVNode(toDisplayString(scanRow.value.student_name || '—'), 1)
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "核验点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(scanRow.value.point_name || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_73, [
          (scanOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: scanPath.value,
                mode: "view",
                id: scanRow.value.id
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: warnOpen.value,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((warnOpen).value = $event)),
      title: "异常说明",
      width: "620px",
      "align-center": "",
      "append-to-body": "",
      class: "smc-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "smc-btn",
          onClick: _cache[14] || (_cache[14] = $event => (warnOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "核验点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(warnRow.value.point_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "学生" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(warnRow.value.student_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "报到码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(warnRow.value.report_code || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(warnRow.value.happen_time || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_74, [
          _cache[36] || (_cache[36] = createElementVNode("div", { class: "smc-dialog__cap" }, "异常说明原文", -1)),
          createElementVNode("p", _hoisted_75, toDisplayString(warnRow.value.abnormal_desc || '未填异常说明'), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d398eb98"]]);

export { Page, Page as default };
