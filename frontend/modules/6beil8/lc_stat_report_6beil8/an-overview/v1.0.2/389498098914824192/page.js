const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, unref, createTextVNode, createCommentVNode, withKeys, normalizeStyle, normalizeClass, withDirectives, vShow, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "anv",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "anv-top" };
const _hoisted_3 = { class: "anv-sr-only" };
const _hoisted_4 = { class: "anv-top__right" };
const _hoisted_5 = { class: "anv-stamp" };
const _hoisted_6 = { class: "anv-stamp__v" };
const _hoisted_7 = { class: "anv-body" };
const _hoisted_8 = { class: "anv-chips" };
const _hoisted_9 = {
  key: 2,
  class: "anv-chips__hint"
};
const _hoisted_10 = {
  key: 3,
  class: "anv-chips__hint"
};
const _hoisted_11 = { class: "anv-kpis" };
const _hoisted_12 = ["tabindex", "onClick", "onKeyup"];
const _hoisted_13 = { class: "anv-kpi__head" };
const _hoisted_14 = { class: "anv-kpi__label" };
const _hoisted_15 = { class: "anv-kpi__value" };
const _hoisted_16 = {
  key: 0,
  class: "anv-kpi__skeleton"
};
const _hoisted_17 = { class: "anv-kpi__foot" };
const _hoisted_18 = { class: "anv-kpi__note" };
const _hoisted_19 = {
  key: 0,
  class: "anv-kpi__bar"
};
const _hoisted_20 = { class: "anv-row anv-row--main" };
const _hoisted_21 = { class: "anv-card anv-card--trend" };
const _hoisted_22 = { class: "anv-card__head" };
const _hoisted_23 = { class: "anv-card__title" };
const _hoisted_24 = { class: "anv-card__sub" };
const _hoisted_25 = { class: "anv-chart anv-chart--trend" };
const _hoisted_26 = {
  key: 0,
  class: "anv-state anv-state--loading"
};
const _hoisted_27 = {
  key: 1,
  class: "anv-state anv-state--error"
};
const _hoisted_28 = {
  key: 2,
  class: "anv-state anv-state--empty"
};
const _hoisted_29 = { class: "anv-legend" };
const _hoisted_30 = { class: "anv-legend__sum" };
const _hoisted_31 = { class: "anv-card anv-card--rank" };
const _hoisted_32 = { class: "anv-card__head" };
const _hoisted_33 = { class: "anv-card__meta" };
const _hoisted_34 = {
  key: 0,
  class: "anv-skeleton-list"
};
const _hoisted_35 = {
  key: 1,
  class: "anv-state anv-state--error"
};
const _hoisted_36 = {
  key: 2,
  class: "anv-state anv-state--empty"
};
const _hoisted_37 = {
  key: 3,
  class: "anv-rank"
};
const _hoisted_38 = ["onClick", "onKeyup"];
const _hoisted_39 = { class: "anv-rank__no" };
const _hoisted_40 = { class: "anv-rank__main" };
const _hoisted_41 = { class: "anv-rank__line" };
const _hoisted_42 = { class: "anv-rank__name" };
const _hoisted_43 = { class: "anv-rank__rate" };
const _hoisted_44 = { class: "anv-rank__bar" };
const _hoisted_45 = { class: "anv-rank__nums" };
const _hoisted_46 = { class: "anv-rank__delay" };
const _hoisted_47 = { class: "anv-rank__quit" };
const _hoisted_48 = { class: "anv-row anv-row--struct" };
const _hoisted_49 = { class: "anv-card anv-card--matrix" };
const _hoisted_50 = { class: "anv-card__head" };
const _hoisted_51 = { class: "anv-card__title" };
const _hoisted_52 = { class: "anv-card__sub" };
const _hoisted_53 = {
  key: 0,
  class: "anv-skeleton-list"
};
const _hoisted_54 = {
  key: 1,
  class: "anv-state anv-state--error"
};
const _hoisted_55 = {
  key: 2,
  class: "anv-state anv-state--empty"
};
const _hoisted_56 = {
  key: 3,
  class: "anv-matrix"
};
const _hoisted_57 = { scope: "row" };
const _hoisted_58 = { key: 0 };
const _hoisted_59 = {
  key: 1,
  class: "anv-matrix__none"
};
const _hoisted_60 = { class: "anv-matrix__sum" };
const _hoisted_61 = { class: "anv-matrix__foot" };
const _hoisted_62 = { class: "anv-matrix__sum" };
const _hoisted_63 = { class: "anv-card anv-card--region" };
const _hoisted_64 = { class: "anv-card__head" };
const _hoisted_65 = { class: "anv-card__meta" };
const _hoisted_66 = { class: "anv-chart anv-chart--region" };
const _hoisted_67 = {
  key: 0,
  class: "anv-state anv-state--loading"
};
const _hoisted_68 = {
  key: 1,
  class: "anv-state anv-state--error"
};
const _hoisted_69 = {
  key: 2,
  class: "anv-state anv-state--empty"
};
const _hoisted_70 = { class: "anv-card anv-card--sup" };
const _hoisted_71 = { class: "anv-card__head" };
const _hoisted_72 = { class: "anv-card__ops" };
const _hoisted_73 = { class: "anv-card__meta" };
const _hoisted_74 = {
  key: 0,
  class: "anv-skeleton-list"
};
const _hoisted_75 = {
  key: 1,
  class: "anv-state anv-state--error"
};
const _hoisted_76 = { class: "anv-gap" };
const _hoisted_77 = {
  key: 3,
  class: "anv-pager"
};
const APP = '6beil8';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { CircleClose, Download, InfoFilled, Refresh  } = window.ElementPlusIconsVue || {};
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
  batches: '/api/lc/data-service/lc_stat_report_6beil8_an_overview_batches',
  kpi: '/api/lc/data-service/lc_stat_report_6beil8_an_overview_kpi',
  trend: '/api/lc/data-service/lc_stat_report_6beil8_an_overview_trend',
  rank: '/api/lc/data-service/lc_stat_report_6beil8_an_overview_rank',
  structure: '/api/lc/data-service/lc_stat_report_6beil8_an_overview_structure',
  supervise: '/api/lc/data-service/lc_stat_report_6beil8_an_overview_supervise'
};

const batches = ref([]);
const batch = ref('');
const college = ref('');
const collegeLabel = ref('');
const ruleFocus = ref('');
const granularity = ref('day');
const dataAsOf = ref('');
const refreshing = ref(false);

const kpi = ref({});
const kpiLoading = ref(false);
const kpiError = ref('');

const trendRows = ref([]);
const trendLoading = ref(false);
const trendError = ref('');

const rankRows = ref([]);
const rankLoading = ref(false);
const rankError = ref('');

const structRows = ref([]);
const structLoading = ref(false);
const structError = ref('');

const supRows = ref([]);
const supTotal = ref(0);
const supPage = ref(1);
const supPerPage = ref(10);
const supLoading = ref(false);
const supError = ref('');

const adviceOpen = ref(false);
const adviceRow = ref(null);
const ruleOpen = ref(false);

const trendEl = ref(null);
const regionEl = ref(null);
let trendChart = null;
let regionChart = null;

let seqKpi = 0;
let seqTrend = 0;
let seqRank = 0;
let seqStruct = 0;
let seqSup = 0;

const RULE_NAME = { R1: '报到率落后', R2: '缓报偏高', R3: '退档待核' };
const STATUS = {
  R1: '#1B5FA8',
  R2: '#D98A1F',
  R3: '#C24B4B',
  ok: '#2E9E5B',
  sub: '#5B6B82',
  disabled: '#B9C4D4'
};

function num(v) {
  return v === null || v === undefined || v === '' ? null : Number(v)
}

function fmt(v) {
  const n = num(v);
  if (n === null || Number.isNaN(n)) return '—'
  return Number.isInteger(n) ? n.toLocaleString('zh-CN') : n.toFixed(2)
}

function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function totalOf(data, rows) {
  if (data && typeof data === 'object' && !Array.isArray(data) && data.total != null) return Number(data.total)
  return rows.length
}

async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

function basePayload(extra) {
  return Object.assign({ batch: batch.value || '', college: college.value || '' }, extra || {})
}

const kpiCards = computed(() => {
  const v = kpi.value || {};
  const rate = num(v.report_rate);
  const delay = num(v.delay_count);
  const quit = num(v.quit_count);
  return [
    {
      key: 'report_total',
      label: '应报到',
      value: fmt(v.report_total),
      color: '#0B2A52',
      badge: '分母',
      note: 'Σ report_total · 退档不减分母'
    },
    {
      key: 'report_done',
      label: '已报到',
      value: fmt(v.report_done),
      color: '#1B5FA8',
      badge: 'Σ 完成',
      note: 'Σ report_done · 当批次合计'
    },
    {
      key: 'report_rate',
      label: '报到率',
      value: rate === null ? '—' : rate.toFixed(2) + '%',
      color: kpiError.value ? '#C24B4B' : '#2E9E5B',
      badge: '两位小数',
      note: '已报到 ÷ 应报到'
    },
    {
      key: 'delay_count',
      label: '缓报',
      value: fmt(delay),
      color: '#D98A1F',
      badge: '规则②',
      ruleCode: 'R2',
      note: rate ? '占应报到 ' + ((delay || 0) / Math.max(1, num(v.report_total) || 1) * 100).toFixed(2) + '%' : 'Σ delay_count'
    },
    {
      key: 'quit_count',
      label: '退档',
      value: fmt(quit),
      color: '#C24B4B',
      badge: '规则③',
      ruleCode: 'R3',
      note: 'Σ quit_count · ≥15 进督办'
    },
    {
      key: 'college_n',
      label: '覆盖学院',
      value: fmt(v.college_n),
      color: '#5B6B82',
      badge: '排名条数',
      note: '与学院排名条数一致'
    }
  ]
});

const trendLegend = [
  { name: '已报到', color: '#1B5FA8' },
  { name: '缓报', color: '#D98A1F' },
  { name: '退档', color: '#C24B4B' }
];

const trendBars = computed(() => {
  const rows = trendRows.value;
  if (granularity.value === 'day') return rows
  const bucket = {};
  rows.forEach((row) => {
    const d = String(row.stat_date || '');
    const key = weekKey(d);
    if (!bucket[key]) bucket[key] = { stat_date: key, reported: 0, delay_n: 0, quit_n: 0 };
    bucket[key].reported += num(row.reported) || 0;
    bucket[key].delay_n += num(row.delay_n) || 0;
    bucket[key].quit_n += num(row.quit_n) || 0;
  });
  return Object.keys(bucket).sort().map((k) => bucket[k])
});

const trendSumText = computed(() => {
  const last = trendBars.value[trendBars.value.length - 1];
  if (!last) return '—'
  return '已报到 ' + fmt(last.reported) + ' / 缓报 ' + fmt(last.delay_n) + ' / 退档 ' + fmt(last.quit_n)
});

const BATCH_ORD = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6 };

function batchSeq(name) {
  const hit = /第([一二三四五六])批/.exec(name || '');
  return hit ? BATCH_ORD[hit[1]] || 9 : 9
}

function weekKey(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return mm + '-' + dd
}

const structTotal = computed(() =>
  structRows.value
    .filter((r) => r.kind === 'subject')
    .reduce((sum, r) => sum + (num(r.student_count) || 0), 0)
);

const matrixGenders = computed(() => {
  const set = [];
  structRows.value.filter((r) => r.kind === 'subject').forEach((r) => {
    const g = r.gender || '未填';
    if (!set.includes(g)) set.push(g);
  });
  return set.length ? set : ['男', '女']
});

const matrixRows = computed(() => {
  const subjects = [];
  const map = {};
  structRows.value.filter((r) => r.kind === 'subject').forEach((r) => {
    const name = r.dim_name || '未设科类';
    if (!map[name]) {
      map[name] = { subject: name, cells: {}, total: 0 };
      subjects.push(name);
    }
    const g = r.gender || '未填';
    map[name].cells[g] = (map[name].cells[g] || 0) + (num(r.student_count) || 0);
    map[name].total += num(r.student_count) || 0;
  });
  return subjects.map((name) => map[name])
});

const regionRows = computed(() => {
  const rows = structRows.value.filter((r) => r.kind === 'region');
  return rows
    .map((r) => ({ name: r.dim_name || '未设生源地', count: num(r.student_count) || 0 }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
    .map((r) => Object.assign(r, { ratio: structTotal.value ? (r.count / structTotal.value) * 100 : 0 }))
});

const canExport = computed(() => rankRows.value.length > 0 && !rankLoading.value);
const supEmptyText = computed(() => (batch.value ? '本批次三条规则均未命中，无督办项' : '请选择批次'));

function genderSum(g) {
  return matrixRows.value.reduce((sum, row) => sum + (row.cells[g] || 0), 0)
}

function barWidth(rate) {
  const n = num(rate);
  if (n === null) return '0%'
  return Math.max(2, Math.min(100, n)) + '%'
}

function ruleLabel(code) {
  return RULE_NAME[code] || code
}

function ruleStyle(code) {
  const color = STATUS[code] || STATUS.sub;
  return { color: color, borderColor: color + '55', background: color + '14' }
}

function onBatchTab(name) {
  if (!name || name === batch.value) return
  batch.value = name;
  college.value = '';
  collegeLabel.value = '';
  ruleFocus.value = '';
  supPage.value = 1;
  loadAll();
}

function onGranularity(value) {
  granularity.value = value === 'week' ? 'week' : 'day';
  renderTrend();
}

function clearCollege() {
  college.value = '';
  collegeLabel.value = '';
  supPage.value = 1;
  loadTrend();
  loadStructure();
  loadSupervise();
}

function clearRule() {
  ruleFocus.value = '';
  supPage.value = 1;
  loadSupervise();
}

function clearFilters() {
  college.value = '';
  collegeLabel.value = '';
  ruleFocus.value = '';
  supPage.value = 1;
  loadTrend();
  loadStructure();
  loadSupervise();
}

function onKpi(card) {
  if (!card || !card.ruleCode) return
  ruleFocus.value = ruleFocus.value === card.ruleCode ? '' : card.ruleCode;
  supPage.value = 1;
  loadSupervise();
}

function onRankRow(row) {
  if (!row) return
  if (college.value === row.college_id) {
    clearCollege();
    return
  }
  college.value = row.college_id;
  collegeLabel.value = row.college_label;
  supPage.value = 1;
  loadTrend();
  loadStructure();
  loadSupervise();
}

function onSupRow(row) {
  adviceRow.value = row;
  adviceOpen.value = true;
}

function openAdvice(row) {
  adviceRow.value = row;
  adviceOpen.value = true;
}

function goReport(row) {
  if (!row) return
  const query = '?college=' + encodeURIComponent(row.college_id || college.value || '') +
    '&batch=' + encodeURIComponent(batch.value || '');
  const path = '/app/' + APP + '/dynamic/lc_stat_source_6beil8/an-report-analysis' + query;
  window.location.hash = '';
  window.location.assign(path);
}

function onExport() {
  if (!rankRows.value.length) {
    ElMessage.warning('当前口径无可导出数据');
    return
  }
  const stamp = new Date().toISOString().slice(0, 10);
  const filename = '迎新总览_学院报到率_' + (batch.value || '全部批次') + '_' + stamp + '.csv';
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  window.__HC_DOWNLOAD__({
    url: API.rank,
    method: 'post',
    params: basePayload({ page: 1, perPage: 200 }),
    filename: filename
  });
}

async function loadBatches() {
  try {
    const data = await callService(API.batches, {});
    const rows = rowsOf(data)
      .slice()
      .sort((a, b) => batchSeq(b.batch_name) - batchSeq(a.batch_name));
    batches.value = rows;
    if (rows.length) {
      batch.value = rows[0].batch_name;
      dataAsOf.value = rows[0].data_as_of || '';
    }
  } catch (e) {
    batches.value = [];
    ElMessage.warning('批次加载失败：' + (e.message || '服务异常'));
  }
}

async function loadKpi() {
  const seq = ++seqKpi;
  kpiLoading.value = true;
  kpiError.value = '';
  try {
    const data = await callService(API.kpi, basePayload());
    if (seq !== seqKpi) return
    const row = rowsOf(data)[0] || {};
    kpi.value = row;
    if (row.data_as_of) dataAsOf.value = row.data_as_of;
  } catch (e) {
    if (seq !== seqKpi) return
    kpiError.value = e.message || '指标加载失败';
    kpi.value = {};
  } finally {
    if (seq === seqKpi) kpiLoading.value = false;
  }
}

async function loadTrend() {
  const seq = ++seqTrend;
  trendLoading.value = true;
  trendError.value = '';
  try {
    const data = await callService(API.trend, basePayload());
    if (seq !== seqTrend) return
    trendRows.value = rowsOf(data);
    await nextTick();
    renderTrend();
  } catch (e) {
    if (seq !== seqTrend) return
    trendError.value = e.message || '趋势加载失败';
    trendRows.value = [];
  } finally {
    if (seq === seqTrend) {
      trendLoading.value = false;
      await nextTick();
      if (!trendError.value && trendRows.value.length) renderTrend();
    }
  }
}

async function loadRank() {
  const seq = ++seqRank;
  rankLoading.value = true;
  rankError.value = '';
  try {
    const data = await callService(API.rank, basePayload());
    if (seq !== seqRank) return
    rankRows.value = rowsOf(data);
  } catch (e) {
    if (seq !== seqRank) return
    rankError.value = e.message || '排名加载失败';
    rankRows.value = [];
  } finally {
    if (seq === seqRank) rankLoading.value = false;
  }
}

async function loadStructure() {
  const seq = ++seqStruct;
  structLoading.value = true;
  structError.value = '';
  try {
    const data = await callService(API.structure, basePayload());
    if (seq !== seqStruct) return
    structRows.value = rowsOf(data);
    await nextTick();
    renderRegion();
  } catch (e) {
    if (seq !== seqStruct) return
    structError.value = e.message || '结构加载失败';
    structRows.value = [];
  } finally {
    if (seq === seqStruct) {
      structLoading.value = false;
      await nextTick();
      if (!structError.value && regionRows.value.length) renderRegion();
    }
  }
}

async function loadSupervise() {
  const seq = ++seqSup;
  supLoading.value = true;
  supError.value = '';
  try {
    const data = await callService(
      API.supervise,
      basePayload({ rule: ruleFocus.value || '', page: supPage.value, perPage: supPerPage.value })
    );
    if (seq !== seqSup) return
    const rows = rowsOf(data);
    supRows.value = rows.map((row, idx) => Object.assign({ row_key: (row.rule_code || '') + '-' + (row.college_id || '') + '-' + idx }, row));
    supTotal.value = totalOf(data, rows);
  } catch (e) {
    if (seq !== seqSup) return
    supError.value = e.message || '督办加载失败';
    supRows.value = [];
    supTotal.value = 0;
  } finally {
    if (seq === seqSup) supLoading.value = false;
  }
}

async function loadAll() {
  await Promise.all([loadKpi(), loadTrend(), loadRank(), loadStructure(), loadSupervise()]);
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadAll();
    ElMessage.success('已按当前批次与筛选刷新');
  } finally {
    refreshing.value = false;
  }
}

function renderTrend() {
  if (!trendEl.value) return
  if (!trendChart) trendChart = echarts.init(trendEl.value);
  const rows = trendBars.value;
  const axis = rows.map((r) => r.stat_date);
  trendChart.setOption(
    {
      animationDuration: 180,
      grid: { left: 44, right: 16, top: 18, bottom: 30 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(6,18,42,.86)',
        borderWidth: 0,
        textStyle: { color: '#FFFFFF', fontSize: 12 },
        formatter: (items) => {
          const head = items && items.length ? items[0].axisValue : '';
          const lines = (items || []).map((it) => it.marker + it.seriesName + '：' + fmt(it.value));
          return head + '<br/>' + lines.join('<br/>')
        }
      },
      xAxis: {
        type: 'category',
        data: axis,
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisTick: { show: false },
        axisLabel: { color: '#5B6B82', fontSize: 11, interval: axis.length > 12 ? 1 : 0 }
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#F1F5FB' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      series: [
        {
          name: '已报到',
          type: 'line',
          smooth: true,
          showSymbol: axis.length <= 24,
          symbolSize: 5,
          lineStyle: { width: 2, color: '#1B5FA8' },
          itemStyle: { color: '#1B5FA8' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(27,95,168,.24)' },
              { offset: 1, color: 'rgba(27,95,168,.02)' }
            ])
          },
          data: rows.map((r) => num(r.reported) || 0)
        },
        {
          name: '缓报',
          type: 'line',
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 2, color: '#D98A1F' },
          itemStyle: { color: '#D98A1F' },
          data: rows.map((r) => num(r.delay_n) || 0)
        },
        {
          name: '退档',
          type: 'line',
          smooth: true,
          showSymbol: false,
          lineStyle: { width: 2, color: '#C24B4B' },
          itemStyle: { color: '#C24B4B' },
          data: rows.map((r) => num(r.quit_n) || 0)
        }
      ]
    },
    true
  );
  trendChart.resize();
}

function renderRegion() {
  if (!regionEl.value) return
  if (!regionChart) regionChart = echarts.init(regionEl.value);
  const rows = regionRows.value.slice().reverse();
  regionChart.setOption(
    {
      animationDuration: 180,
      grid: { left: 54, right: 42, top: 10, bottom: 10 },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: 'rgba(6,18,42,.86)',
        borderWidth: 0,
        textStyle: { color: '#FFFFFF', fontSize: 12 },
        formatter: (items) => {
          const it = items && items[0];
          if (!it) return ''
          const row = rows[it.dataIndex] || {};
          return row.name + '<br/>人数：' + fmt(row.count) + '<br/>占比：' + (row.ratio || 0).toFixed(2) + '%'
        }
      },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#F1F5FB' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      yAxis: {
        type: 'category',
        data: rows.map((r) => r.name),
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisTick: { show: false },
        axisLabel: { color: '#5B6B82', fontSize: 12 }
      },
      series: [
        {
          type: 'bar',
          barWidth: 12,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#7FB6E8' },
              { offset: 1, color: '#1B5FA8' }
            ])
          },
          label: {
            show: true,
            position: 'right',
            color: '#5B6B82',
            fontSize: 11,
            formatter: (it) => (rows[it.dataIndex] || {}).ratio ? (rows[it.dataIndex].ratio).toFixed(1) + '%' : ''
          },
          data: rows.map((r) => r.count)
        }
      ]
    },
    true
  );
  regionChart.resize();
}

function resizeCharts() {
  if (trendChart) trendChart.resize();
  if (regionChart) regionChart.resize();
}

onMounted(async () => {
  await loadBatches();
  await loadAll();
  window.addEventListener('resize', resizeCharts);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts)
  ;[trendChart, regionChart].forEach((c) => {
    if (c) c.dispose();
  });
  trendChart = null;
  regionChart = null;
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createVNode(_component_el_tabs, {
        class: "anv-top__tabs",
        "model-value": batch.value,
        onTabChange: onBatchTab
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(batches.value, (b) => {
            return (openBlock(), createBlock(_component_el_tab_pane, {
              key: b.batch_name,
              label: b.batch_name,
              name: b.batch_name
            }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_3, toDisplayString(b.batch_name) + " · " + toDisplayString(b.row_n) + " 行统计结果", 1)
              ]),
              _: 2
            }, 1032, ["label", "name"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["model-value"]),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("span", _hoisted_5, [
          _cache[9] || (_cache[9] = createElementVNode("i", { class: "anv-stamp__dot" }, null, -1)),
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "anv-stamp__k" }, "数据截至", -1)),
          createElementVNode("span", _hoisted_6, toDisplayString(dataAsOf.value || '—'), 1)
        ]),
        createVNode(_component_el_button, {
          class: "anv-btn anv-btn--ghost",
          loading: refreshing.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[11] || (_cache[11] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          class: "anv-btn anv-btn--main",
          disabled: !canExport.value,
          onClick: onExport
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Download))
              ]),
              _: 1
            }),
            _cache[12] || (_cache[12] = createElementVNode("span", null, "导出", -1))
          ]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "anv-btn anv-btn--ghost",
          onClick: _cache[0] || (_cache[0] = $event => (ruleOpen.value = true))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(InfoFilled))
              ]),
              _: 1
            }),
            _cache[13] || (_cache[13] = createElementVNode("span", null, "口径", -1))
          ]),
          _: 1
        })
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      createElementVNode("section", _hoisted_8, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "anv-chips__lead" }, "联动", -1)),
        createVNode(_component_el_tag, {
          class: "anv-chip anv-chip--batch",
          type: "info",
          effect: "plain"
        }, {
          default: withCtx(() => [
            createTextVNode("批次：" + toDisplayString(batch.value || '全部'), 1)
          ]),
          _: 1
        }),
        (college.value)
          ? (openBlock(), createBlock(_component_el_tag, {
              key: 0,
              class: "anv-chip",
              closable: "",
              effect: "plain",
              onClose: clearCollege
            }, {
              default: withCtx(() => [
                createTextVNode(" 学院：" + toDisplayString(collegeLabel.value), 1)
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (ruleFocus.value)
          ? (openBlock(), createBlock(_component_el_tag, {
              key: 1,
              class: "anv-chip anv-chip--rule",
              closable: "",
              effect: "plain",
              onClose: clearRule
            }, {
              default: withCtx(() => [
                createTextVNode(" 规则：" + toDisplayString(ruleLabel(ruleFocus.value)), 1)
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (!college.value && !ruleFocus.value)
          ? (openBlock(), createElementBlock("span", _hoisted_9, "未设联动维度，五区块为全校口径"))
          : (openBlock(), createElementBlock("span", _hoisted_10, "按当前维度联动：趋势 / 排名 / 结构 / 督办同步收窄")),
        createVNode(_component_el_button, {
          class: "anv-chips__clear",
          link: "",
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[14] || (_cache[14] = [
            createTextVNode("清空筛选", -1)
          ]))]),
          _: 1
        })
      ]),
      createElementVNode("section", _hoisted_11, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: normalizeClass(["anv-kpi", { 'is-focus': card.ruleCode && ruleFocus.value === card.ruleCode, 'is-clickable': !!card.ruleCode }]),
            style: normalizeStyle({ '--kpi-color': card.color }),
            tabindex: card.ruleCode ? 0 : -1,
            onClick: $event => (onKpi(card)),
            onKeyup: withKeys($event => (onKpi(card)), ["enter"])
          }, [
            createElementVNode("div", _hoisted_13, [
              createElementVNode("span", _hoisted_14, toDisplayString(card.label), 1),
              createElementVNode("span", {
                class: "anv-kpi__badge",
                style: normalizeStyle({ background: card.color + '14', color: card.color })
              }, toDisplayString(card.badge), 5)
            ]),
            createElementVNode("div", _hoisted_15, [
              (kpiLoading.value)
                ? (openBlock(), createElementBlock("span", _hoisted_16))
                : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createTextVNode(toDisplayString(card.value), 1)
                  ], 64))
            ]),
            createElementVNode("div", _hoisted_17, [
              createElementVNode("span", _hoisted_18, toDisplayString(card.note), 1)
            ]),
            (card.key === 'report_rate')
              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  createElementVNode("span", {
                    class: "anv-kpi__bar-in",
                    style: normalizeStyle({ width: Math.max(0, Math.min(100, Number(kpi.value.report_rate) || 0)) + '%' })
                  }, null, 4)
                ]))
              : createCommentVNode("", true)
          ], 46, _hoisted_12))
        }), 128))
      ]),
      createElementVNode("section", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, [
            createElementVNode("div", _hoisted_23, [
              createTextVNode(" 报到推进（" + toDisplayString(college.value ? collegeLabel.value : '全校') + "） ", 1),
              createElementVNode("span", _hoisted_24, [
                createTextVNode(" 已报到 / 缓报 / 退档 · 按 " + toDisplayString(granularity.value === 'day' ? '日' : '周') + " ", 1),
                (college.value && trendRows.value.length)
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode("· 该学院当批次 " + toDisplayString(trendRows.value.length) + " 个统计日", 1)
                    ], 64))
                  : createCommentVNode("", true)
              ])
            ]),
            createVNode(_component_el_radio_group, {
              modelValue: granularity.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((granularity).value = $event)),
              size: "small",
              class: "anv-seg",
              onChange: onGranularity
            }, {
              default: withCtx(() => [
                createVNode(_component_el_radio_button, { label: "day" }, {
                  default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                    createTextVNode("按日", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_radio_button, { label: "week" }, {
                  default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                    createTextVNode("按周", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_25, [
            (trendLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [...(_cache[18] || (_cache[18] = [
                  createElementVNode("span", { class: "anv-spinner" }, null, -1),
                  createElementVNode("span", null, "趋势加载中…", -1)
                ]))]))
              : (trendError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(trendError.value), 1),
                    createVNode(_component_el_button, {
                      class: "anv-retry",
                      link: "",
                      onClick: loadTrend
                    }, {
                      default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!trendRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_28, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(InfoFilled))
                        ]),
                        _: 1
                      }),
                      _cache[21] || (_cache[21] = createElementVNode("span", null, "该批次没有按日统计", -1)),
                      createVNode(_component_el_button, {
                        class: "anv-retry",
                        link: "",
                        onClick: _cache[2] || (_cache[2] = $event => (onGranularity('week')))
                      }, {
                        default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                          createTextVNode("切按周看", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : createCommentVNode("", true),
            withDirectives(createElementVNode("div", {
              ref_key: "trendEl",
              ref: trendEl,
              class: "anv-chart__canvas"
            }, null, 512), [
              [vShow, !trendLoading.value && !trendError.value && trendRows.value.length]
            ])
          ]),
          createElementVNode("div", _hoisted_29, [
            (openBlock(), createElementBlock(Fragment, null, renderList(trendLegend, (s) => {
              return createElementVNode("span", {
                key: s.name,
                class: "anv-legend__item"
              }, [
                createElementVNode("i", {
                  style: normalizeStyle({ background: s.color })
                }, null, 4),
                createTextVNode(toDisplayString(s.name), 1)
              ])
            }), 64)),
            createElementVNode("span", _hoisted_30, "当日合计 " + toDisplayString(trendSumText.value), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_31, [
          createElementVNode("div", _hoisted_32, [
            _cache[22] || (_cache[22] = createElementVNode("div", { class: "anv-card__title" }, [
              createTextVNode(" 学院报到率排名 "),
              createElementVNode("span", { class: "anv-card__sub" }, "降序 · 前 10 显示 / 后 5 标红")
            ], -1)),
            createElementVNode("span", _hoisted_33, toDisplayString(rankRows.value.length) + " 个学院", 1)
          ]),
          (rankLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                (openBlock(), createElementBlock(Fragment, null, renderList(8, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "anv-skeleton-row"
                  })
                }), 64))
              ]))
            : (rankError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_35, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("span", null, toDisplayString(rankError.value), 1),
                  createVNode(_component_el_button, {
                    class: "anv-retry",
                    link: "",
                    onClick: loadRank
                  }, {
                    default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!rankRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(InfoFilled))
                      ]),
                      _: 1
                    }),
                    _cache[25] || (_cache[25] = createElementVNode("span", null, "该批次没有学院统计", -1)),
                    createVNode(_component_el_button, {
                      class: "anv-retry",
                      link: "",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                        createTextVNode("清空筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_37, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(rankRows.value, (row, idx) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.college_id,
                        class: normalizeClass(["anv-rank__row", { 'is-active': college.value === row.college_id, 'is-tail': idx >= rankRows.value.length - 5 }]),
                        tabindex: "0",
                        onClick: $event => (onRankRow(row)),
                        onKeyup: withKeys($event => (onRankRow(row)), ["enter"])
                      }, [
                        createElementVNode("span", _hoisted_39, toDisplayString(idx + 1), 1),
                        createElementVNode("div", _hoisted_40, [
                          createElementVNode("div", _hoisted_41, [
                            createElementVNode("span", _hoisted_42, toDisplayString(row.college_label), 1),
                            createElementVNode("span", _hoisted_43, toDisplayString(fmt(row.report_rate)) + "%", 1)
                          ]),
                          createElementVNode("div", _hoisted_44, [
                            createElementVNode("span", {
                              class: "anv-rank__bar-in",
                              style: normalizeStyle({ width: barWidth(row.report_rate) })
                            }, null, 4)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_45, [
                          createElementVNode("span", null, "缺口 " + toDisplayString(row.gap_n == null ? '—' : row.gap_n), 1),
                          createElementVNode("span", _hoisted_46, "缓 " + toDisplayString(row.delay_count || 0), 1),
                          createElementVNode("span", _hoisted_47, "退 " + toDisplayString(row.quit_count || 0), 1)
                        ])
                      ], 42, _hoisted_38))
                    }), 128))
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_48, [
        createElementVNode("div", _hoisted_49, [
          createElementVNode("div", _hoisted_50, [
            createElementVNode("div", _hoisted_51, [
              _cache[26] || (_cache[26] = createTextVNode(" 科类 × 性别 ", -1)),
              createElementVNode("span", _hoisted_52, "生源统计口径 · " + toDisplayString(matrixRows.value.length) + " 个科类 · 合计 " + toDisplayString(structTotal.value) + " 人", 1)
            ]),
            _cache[27] || (_cache[27] = createElementVNode("span", { class: "anv-card__meta" }, "M20", -1))
          ]),
          (structLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_53, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "anv-skeleton-row"
                  })
                }), 64))
              ]))
            : (structError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_54, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("span", null, toDisplayString(structError.value), 1),
                  createVNode(_component_el_button, {
                    class: "anv-retry",
                    link: "",
                    onClick: loadStructure
                  }, {
                    default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!matrixRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_55, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(InfoFilled))
                      ]),
                      _: 1
                    }),
                    _cache[29] || (_cache[29] = createElementVNode("span", null, "该批次没有生源统计", -1))
                  ]))
                : (openBlock(), createElementBlock("table", _hoisted_56, [
                    createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        _cache[30] || (_cache[30] = createElementVNode("th", null, "科类", -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(matrixGenders.value, (g) => {
                          return (openBlock(), createElementBlock("th", { key: g }, toDisplayString(g), 1))
                        }), 128)),
                        _cache[31] || (_cache[31] = createElementVNode("th", null, "合计", -1))
                      ])
                    ]),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(matrixRows.value, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: row.subject
                        }, [
                          createElementVNode("th", _hoisted_57, toDisplayString(row.subject), 1),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(matrixGenders.value, (g) => {
                            return (openBlock(), createElementBlock("td", {
                              key: row.subject + g,
                              class: normalizeClass(["anv-matrix__cell", { 'is-empty': !row.cells[g] }])
                            }, [
                              (row.cells[g])
                                ? (openBlock(), createElementBlock("span", _hoisted_58, toDisplayString(row.cells[g]), 1))
                                : (openBlock(), createElementBlock("span", _hoisted_59, "无数据"))
                            ], 2))
                          }), 128)),
                          createElementVNode("td", _hoisted_60, toDisplayString(row.total), 1)
                        ]))
                      }), 128)),
                      createElementVNode("tr", _hoisted_61, [
                        _cache[32] || (_cache[32] = createElementVNode("th", { scope: "row" }, "小计", -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(matrixGenders.value, (g) => {
                          return (openBlock(), createElementBlock("td", {
                            key: 'sum' + g
                          }, toDisplayString(genderSum(g)), 1))
                        }), 128)),
                        createElementVNode("td", _hoisted_62, toDisplayString(structTotal.value), 1)
                      ])
                    ])
                  ]))
        ]),
        createElementVNode("div", _hoisted_63, [
          createElementVNode("div", _hoisted_64, [
            _cache[33] || (_cache[33] = createElementVNode("div", { class: "anv-card__title" }, [
              createTextVNode(" 生源地 TOP8 "),
              createElementVNode("span", { class: "anv-card__sub" }, "人数与占比 · 生源统计口径")
            ], -1)),
            createElementVNode("span", _hoisted_65, toDisplayString(regionRows.value.length) + " 个生源地", 1)
          ]),
          createElementVNode("div", _hoisted_66, [
            (structLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_67, [...(_cache[34] || (_cache[34] = [
                  createElementVNode("span", { class: "anv-spinner" }, null, -1),
                  createElementVNode("span", null, "结构加载中…", -1)
                ]))]))
              : (structError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_68, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(structError.value), 1),
                    createVNode(_component_el_button, {
                      class: "anv-retry",
                      link: "",
                      onClick: loadStructure
                    }, {
                      default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!regionRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_69, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(InfoFilled))
                        ]),
                        _: 1
                      }),
                      _cache[36] || (_cache[36] = createElementVNode("span", null, "该批次没有生源地统计", -1))
                    ]))
                  : createCommentVNode("", true),
            withDirectives(createElementVNode("div", {
              ref_key: "regionEl",
              ref: regionEl,
              class: "anv-chart__canvas"
            }, null, 512), [
              [vShow, !structLoading.value && !structError.value && regionRows.value.length]
            ])
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_70, [
        createElementVNode("div", _hoisted_71, [
          _cache[38] || (_cache[38] = createElementVNode("div", { class: "anv-card__title" }, [
            createTextVNode(" 越限督办清单 "),
            createElementVNode("span", { class: "anv-card__sub" }, "规则①报到率低于均值 5 点 · ②缓报高于学院均值 · ③退档 ≥15")
          ], -1)),
          createElementVNode("div", _hoisted_72, [
            createElementVNode("span", _hoisted_73, "共 " + toDisplayString(supTotal.value) + " 条", 1),
            createVNode(_component_el_button, {
              class: "anv-btn anv-btn--ghost anv-btn--sm",
              disabled: !supRows.value.length,
              onClick: onExport
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Download))
                  ]),
                  _: 1
                }),
                _cache[37] || (_cache[37] = createElementVNode("span", null, "导出当前结果", -1))
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        (supLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_74, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                return createElementVNode("span", {
                  key: n,
                  class: "anv-skeleton-row"
                })
              }), 64))
            ]))
          : (supError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_75, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(supError.value), 1),
                createVNode(_component_el_button, {
                  class: "anv-retry",
                  link: "",
                  onClick: loadSupervise
                }, {
                  default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createBlock(_component_el_table, {
                key: 2,
                data: supRows.value,
                class: "anv-table",
                "row-key": "row_key",
                size: "default",
                "empty-text": supEmptyText.value,
                onRowClick: onSupRow
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "college_label",
                    label: "学院",
                    "min-width": "170"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "rule_name",
                    label: "命中规则",
                    width: "120"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: "anv-tag",
                        style: normalizeStyle(ruleStyle(row.rule_code))
                      }, toDisplayString(row.rule_name), 5)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "metric_name",
                    label: "指标",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "metric_value",
                    label: "指标值",
                    width: "100",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(fmt(row.metric_value)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "gap_n",
                    label: "缺口",
                    width: "90",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_76, toDisplayString(fmt(row.gap_n)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "advice",
                    label: "建议动作",
                    "min-width": "230",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "data_date",
                    label: "数据日期",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "130",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(_component_el_button, {
                        class: "anv-link",
                        link: "",
                        onClick: withModifiers($event => (openAdvice(row)), ["stop"])
                      }, {
                        default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                          createTextVNode("建议", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_component_el_button, {
                        class: "anv-link",
                        link: "",
                        onClick: withModifiers($event => (goReport(row)), ["stop"])
                      }, {
                        default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                          createTextVNode("看差异", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data", "empty-text"])),
        (!supLoading.value && !supError.value && supTotal.value > 0)
          ? (openBlock(), createElementBlock("div", _hoisted_77, [
              createVNode(_component_el_pagination, {
                "current-page": supPage.value,
                "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((supPage).value = $event)),
                "page-size": supPerPage.value,
                total: supTotal.value,
                layout: "prev, pager, next, total",
                background: "",
                small: "",
                onCurrentChange: loadSupervise
              }, null, 8, ["current-page", "page-size", "total"])
            ]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: adviceOpen.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((adviceOpen).value = $event)),
      title: "督办建议",
      width: "520px",
      class: "anv-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "anv-btn anv-btn--ghost",
          onClick: _cache[4] || (_cache[4] = $event => (adviceOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "anv-btn anv-btn--main",
          onClick: _cache[5] || (_cache[5] = $event => (goReport(adviceRow.value)))
        }, {
          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
            createTextVNode("看差异", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (adviceRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 1,
              border: "",
              size: "small"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "学院" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.college_label), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "命中规则" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.rule_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "指标" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.metric_name) + "：" + toDisplayString(fmt(adviceRow.value.metric_value)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "缺口" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmt(adviceRow.value.gap_n)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "建议动作" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.advice), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "数据日期" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.data_date), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[44] || (_cache[44] = createElementVNode("p", { class: "anv-dialog__note" }, "只读口径：督办项由三条规则现算，不回写任何统计表；处置动作在对应业务页办理。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: ruleOpen.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((ruleOpen).value = $event)),
      title: "统计口径与督办规则",
      width: "520px",
      class: "anv-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "anv-btn anv-btn--main",
          onClick: _cache[7] || (_cache[7] = $event => (ruleOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[55] || (_cache[55] = [
            createTextVNode("知道了", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "应报到" }, {
              default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                createTextVNode("当批次 Σ report_total，退档不减分母", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "已报到" }, {
              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                createTextVNode("当批次 Σ report_done", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "报到率" }, {
              default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                createTextVNode("已报到 ÷ 应报到 × 100，两位小数", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "缓报 / 退档" }, {
              default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                createTextVNode("Σ delay_count / Σ quit_count", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "缺口" }, {
              default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                createTextVNode("应报到 − 已报到", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "规则①" }, {
              default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                createTextVNode("学院报到率 < 批次均值 − 5 点", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "规则②" }, {
              default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                createTextVNode("学院缓报数 ≥ 学院缓报均值", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "规则③" }, {
              default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                createTextVNode("学院退档数 ≥ 15", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "结构区" }, {
              default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                createTextVNode("M20 独立生源统计，合计不等于 M19 已报到", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "时间窗" }, {
              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                createTextVNode("批次窗口 = MIN(stat_date) ~ MAX(stat_date)", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-33ff6ef4"]]);

export { Page, Page as default };
