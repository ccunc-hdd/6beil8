const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, unref, createTextVNode, createCommentVNode, withKeys, normalizeClass, resolveDynamicComponent, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ara",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "ara-top" };
const _hoisted_3 = { class: "ara-top__grp" };
const _hoisted_4 = { class: "ara-top__asof" };
const _hoisted_5 = { class: "ara-top__v" };
const _hoisted_6 = { class: "ara-top__ops" };
const _hoisted_7 = { class: "ara-body" };
const _hoisted_8 = { class: "ara-chips" };
const _hoisted_9 = {
  key: 1,
  class: "ara-chips__hint"
};
const _hoisted_10 = {
  key: 2,
  class: "ara-chips__hint"
};
const _hoisted_11 = { class: "ara-kpis" };
const _hoisted_12 = ["onClick", "onKeyup"];
const _hoisted_13 = { class: "ara-kpi__head" };
const _hoisted_14 = { class: "ara-kpi__label" };
const _hoisted_15 = { class: "ara-kpi__pair" };
const _hoisted_16 = { class: "ara-kpi__cur" };
const _hoisted_17 = { class: "ara-kpi__num" };
const _hoisted_18 = { class: "ara-kpi__unit" };
const _hoisted_19 = { class: "ara-kpi__prev" };
const _hoisted_20 = { class: "ara-kpi__pv" };
const _hoisted_21 = { class: "ara-kpi__foot" };
const _hoisted_22 = { class: "ara-kpi__note" };
const _hoisted_23 = { class: "ara-tools" };
const _hoisted_24 = { class: "ara-tools__slider" };
const _hoisted_25 = { class: "ara-tools__k" };
const _hoisted_26 = { class: "ara-tools__v" };
const _hoisted_27 = { class: "ara-tools__hit" };
const _hoisted_28 = { key: 0 };
const _hoisted_29 = { class: "ara-tools__ops" };
const _hoisted_30 = { class: "ara-card ara-card--diff" };
const _hoisted_31 = { class: "ara-card__head" };
const _hoisted_32 = { class: "ara-card__sub" };
const _hoisted_33 = { class: "ara-card__right" };
const _hoisted_34 = { class: "ara-card__tag" };
const _hoisted_35 = {
  key: 0,
  class: "ara-state ara-state--loading"
};
const _hoisted_36 = {
  key: 1,
  class: "ara-state ara-state--error"
};
const _hoisted_37 = {
  key: 2,
  class: "ara-state ara-state--empty"
};
const _hoisted_38 = { class: "ara-card__foot" };
const _hoisted_39 = { class: "ara-card ara-card--matrix" };
const _hoisted_40 = { class: "ara-card__head" };
const _hoisted_41 = { class: "ara-card__right" };
const _hoisted_42 = {
  key: 0,
  class: "ara-state ara-state--loading"
};
const _hoisted_43 = {
  key: 1,
  class: "ara-state ara-state--error"
};
const _hoisted_44 = {
  key: 2,
  class: "ara-state ara-state--empty"
};
const _hoisted_45 = {
  key: 3,
  class: "ara-matrix"
};
const _hoisted_46 = { class: "ara-matrix__table" };
const _hoisted_47 = { class: "ara-matrix__dim" };
const _hoisted_48 = ["title"];
const _hoisted_49 = { class: "is-num" };
const _hoisted_50 = { class: "is-num" };
const _hoisted_51 = { class: "is-num" };
const _hoisted_52 = { class: "is-num" };
const _hoisted_53 = { class: "is-num" };
const _hoisted_54 = { class: "ara-bars" };
const _hoisted_55 = ["title"];
const _hoisted_56 = { class: "ara-bars__track" };
const _hoisted_57 = { class: "ara-bars__v" };
const _hoisted_58 = {
  key: 0,
  class: "ara-bars__empty"
};
const _hoisted_59 = { class: "ara-card ara-card--trend" };
const _hoisted_60 = { class: "ara-card__head" };
const _hoisted_61 = { class: "ara-card__sub" };
const _hoisted_62 = {
  key: 0,
  class: "ara-state ara-state--loading"
};
const _hoisted_63 = {
  key: 1,
  class: "ara-state ara-state--error"
};
const _hoisted_64 = {
  key: 2,
  class: "ara-state ara-state--empty"
};
const _hoisted_65 = { class: "ara-card ara-card--caliber" };
const APP = '6beil8';
const diffPerPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { CircleCheck, CircleClose, DataAnalysis, Download, InfoFilled, Refresh, Search, TrendCharts, Warning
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
  batches: '/api/lc/data-service/lc_stat_source_6beil8_an_report_batches',
  kpi: '/api/lc/data-service/lc_stat_source_6beil8_an_report_kpi',
  diff: '/api/lc/data-service/lc_stat_source_6beil8_an_report_diff',
  matrix: '/api/lc/data-service/lc_stat_source_6beil8_an_report_matrix',
  trend: '/api/lc/data-service/lc_stat_source_6beil8_an_report_trend'
};

const batches = ref([]);
const curBatch = ref('');
const prevBatch = ref('');
const dataAsOf = ref('');
const refreshing = ref(false);
const college = ref('');
const collegeLabel = ref('');

const kpi = ref({});
const kpiLoading = ref(false);
const kpiError = ref('');

const metric = ref('rate');
const threshold = ref(15);
const diffRows = ref([]);
const diffTotal = ref(0);
const diffPage = ref(1);
const diffLoading = ref(false);
const diffError = ref('');
const focusKey = ref('');
let diffSeq = 0;
let thresholdTimer = null;

const matrixDim = ref('region');
const matrixMetric = ref('count');
const matrixRows = ref([]);
const matrixLoading = ref(false);
const matrixError = ref('');
let matrixSeq = 0;

const trendRows = ref([]);
const trendLoading = ref(false);
const trendError = ref('');
const trendRef = ref(null);
let trendChart = null;

const reasonOpen = ref(false);
const reasonRow = ref({});
const caliberOpen = ref(false);
const caliberPanels = ref([]);

const DIM_LABEL = { region: '生源地', subject: '科类', gender: '性别', school: '中学' };
const REASON_RULE = {
  plan_adjusted: '应报到同比 ≥ 10%，判定为计划（规模）调整',
  report_lost: '报到率差 ≤ -5 点，判定为报到流失',
  report_gain: '报到率差 ≥ +5 点，判定为报到改善',
  batch_caliber: '两期科类/口径不同且人数同比 ≥ 100%，判定为批次口径差异',
  pending: '四条规则均未命中，显示待确认'
};

const thresholdMax = computed(() => (metric.value === 'rate' ? 30 : 100));
const thresholdStep = computed(() => (metric.value === 'rate' ? 1 : 5));
const thresholdLabel = computed(() => (metric.value === 'rate' ? '差异阈值' : '同比阈值'));
const diffReady = computed(() => !!curBatch.value);
const canExport = computed(() => diffTotal.value > 0 && diffRows.value.length > 0);
const diffRangeText = computed(() => {
  if (!diffTotal.value) return ''
  const from = (diffPage.value - 1) * diffPerPage + 1;
  const to = Math.min(diffPage.value * diffPerPage, diffTotal.value);
  return '第 ' + from + '-' + to + ' 行'
});
const dimLabel = computed(() => DIM_LABEL[matrixDim.value] || '维度项');
const trendLastYoyText = computed(() => {
  const last = trendRows.value[trendRows.value.length - 1];
  if (!last || last.yoy_pct == null) return '—'
  return (last.yoy_pct > 0 ? '+' : '') + Number(last.yoy_pct).toFixed(2) + '%'
});
const reasonRuleText = computed(() => REASON_RULE[reasonRow.value.reason_code] || '待确认');

function num(v) {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v);
  return Number.isFinite(n) ? n : null
}

function fmtInt(v) {
  const n = num(v);
  return n == null ? '—' : n.toLocaleString('zh-CN')
}

function fmtPct(v) {
  const n = num(v);
  return n == null ? '—' : n.toFixed(2) + '%'
}

function fmtSigned(v) {
  const n = num(v);
  if (n == null) return '—'
  return (n > 0 ? '+' : '') + n.toFixed(2)
}

function deltaTone(v) {
  const n = num(v);
  if (n == null) return 'is-flat'
  if (n > 0) return 'is-up'
  if (n < 0) return 'is-down'
  return 'is-flat'
}

function reasonTone(code) {
  if (code === 'report_lost') return 'danger'
  if (code === 'report_gain') return 'success'
  if (code === 'plan_adjusted') return 'warning'
  if (code === 'batch_caliber') return 'warning'
  return 'info'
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
  return Object.assign({
    cur_batch: curBatch.value || '',
    prev_batch: prevBatch.value || '',
    college: college.value || ''
  }, extra || {})
}

const kpiCards = computed(() => {
  const v = kpi.value || {};
  const hasPrev = v.prev_total != null || v.prev_student_n != null;
  const rateDelta = num(v.rate_delta);
  const cards = [
    {
      key: 'total', label: '应报到', cur: v.cur_total, prev: v.prev_total,
      curText: fmtInt(v.cur_total), prevText: hasPrev ? fmtInt(v.prev_total) : '无同期',
      delta: rateDelta == null ? null : num(v.cur_total) - num(v.prev_total),
      deltaText: num(v.cur_total) != null && num(v.prev_total) != null
        ? (num(v.cur_total) - num(v.prev_total) > 0 ? '+' : '') + fmtInt(num(v.cur_total) - num(v.prev_total))
        : '无同期',
      note: 'Σ report_total · 退档不减分母', tone: 'deep', icon: DataAnalysis, target: 'diff'
    },
    {
      key: 'done', label: '已报到', cur: v.cur_done, prev: v.prev_done,
      curText: fmtInt(v.cur_done), prevText: hasPrev ? fmtInt(v.prev_done) : '无同期',
      delta: num(v.cur_done), deltaText: hasPrev && num(v.cur_done) != null && num(v.prev_done) != null
        ? ((num(v.cur_done) - num(v.prev_done) > 0 ? '+' : '') + fmtInt(num(v.cur_done) - num(v.prev_done)))
        : '无同期',
      note: 'Σ report_done · 两期各自批次', tone: 'primary', icon: CircleCheck, target: 'diff'
    },
    {
      key: 'rate', label: '报到率', cur: v.cur_rate, prev: v.prev_rate,
      curText: fmtPct(v.cur_rate), prevText: hasPrev ? fmtPct(v.prev_rate) : '无同期',
      delta: rateDelta,
      deltaText: rateDelta == null ? '无同期' : (rateDelta > 0 ? '+' : '') + rateDelta.toFixed(2) + ' 点',
      note: '已报到 ÷ 应报到 · 差值用点', tone: 'primary', icon: TrendCharts, target: 'diff'
    },
    {
      key: 'student', label: '生源人数', cur: v.cur_student_n, prev: v.prev_student_n,
      curText: fmtInt(v.cur_student_n), prevText: hasPrev ? fmtInt(v.prev_student_n) : '无同期',
      delta: num(v.student_yoy),
      deltaText: num(v.student_yoy) == null ? '无同期' : (num(v.student_yoy) > 0 ? '+' : '') + Number(v.student_yoy).toFixed(2) + '%',
      note: 'Σ student_count · 生源统计口径', tone: 'teal', icon: DataAnalysis, target: 'matrix'
    },
    {
      key: 'yoy', label: '同比', cur: v.student_yoy, prev: rateDelta,
      curText: num(v.student_yoy) == null ? '无同期' : (num(v.student_yoy) > 0 ? '+' : '') + Number(v.student_yoy).toFixed(2) + '%',
      prevText: rateDelta == null ? '无同期' : (rateDelta > 0 ? '+' : '') + rateDelta.toFixed(2) + ' 点',
      delta: num(v.student_yoy),
      deltaText: '生源 / 报到率',
      note: '(本期−上期)÷上期', tone: 'warn', icon: Warning, target: 'matrix'
    }
  ];
  return cards.map((c) => {
    const neutral = c.key === 'total' || c.key === 'done';
    return Object.assign(c, {
      up: !neutral && num(c.delta) != null && num(c.delta) > 0,
      down: !neutral && num(c.delta) != null && num(c.delta) < 0
    })
  })
});

const matrixBars = computed(() => {
  const rows = matrixRows.value.filter((r) => num(r.cur_n) != null);
  if (!rows.length) return []
  const max = Math.max.apply(null, rows.map((r) => num(r.cur_n) || 0));
  return rows.slice(0, 8).map((r) => {
    const cur = num(r.cur_n) || 0;
    const prev = num(r.prev_n) || 0;
    return {
      dim_label: r.dim_label,
      curW: max ? Math.max(4, Math.round((cur / max) * 100)) + '%' : '0%',
      prevW: max ? Math.max(2, Math.round((prev / max) * 100)) + '%' : '0%',
      curRatioText: r.cur_ratio == null ? '—' : Number(r.cur_ratio).toFixed(2) + '%'
    }
  })
});

function metricText(row, key) {
  if (matrixMetric.value === 'ratio') {
    const ratio = key === 'cur_n' ? row.cur_ratio : row.prev_ratio;
    return ratio == null ? '—' : Number(ratio).toFixed(2) + '%'
  }
  const v = num(row[key]);
  return v == null ? '—' : v.toLocaleString('zh-CN')
}

function diffCellValue(row) {
  if (matrixMetric.value === 'ratio') return num(row.diff_ratio)
  if (matrixMetric.value === 'yoy') return num(row.yoy_pct)
  return num(row.diff_n)
}

function diffCellText(row) {
  const v = diffCellValue(row);
  if (v == null) return '—'
  const unit = matrixMetric.value === 'ratio' ? ' 点' : (matrixMetric.value === 'yoy' ? '%' : '');
  return (v > 0 ? '+' : '') + v.toFixed(2) + unit
}

function diffRowClass({ row }) {
  if (!row) return ''
  const key = focusKey.value || college.value;
  return key && row.college_id === key ? 'is-focus' : ''
}

async function loadBatches() {
  try {
    const data = await callService(API.batches, {});
    const rows = rowsOf(data).slice().sort((a, b) => Number(b.batch_seq) - Number(a.batch_seq));
    batches.value = rows;
    const query = readRouteParams();
    const keep = rows.find((r) => r.batch_name === curBatch.value);
    const wanted = rows.find((r) => r.batch_name === query.batch);
    if (keep) {
      curBatch.value = keep.batch_name;
    } else if (wanted) {
      curBatch.value = wanted.batch_name;
    } else if (rows.length) {
      curBatch.value = rows[0].batch_name;
    }
    const idx = rows.findIndex((r) => r.batch_name === curBatch.value);
    prevBatch.value = idx >= 0 && rows[idx + 1] ? rows[idx + 1].batch_name : '';
    if (rows.length) dataAsOf.value = rows[0].data_as_of || '';
    if (query.college) {
      college.value = query.college;
      collegeLabel.value = query.collegeLabel || '部门(' + query.college + ')';
      threshold.value = 0;
    }
  } catch (e) {
    batches.value = [];
    ElMessage.warning('批次加载失败：' + (e.message || '服务异常'));
  }
}

function readRouteParams() {
  const out = { batch: '', college: '', collegeLabel: '' };
  if (typeof window === 'undefined') return out
  const raw = (window.location.search || '').replace(/^\?/, '');
  const hash = window.location.hash || '';
  const hashQuery = hash.indexOf('?') >= 0 ? hash.slice(hash.indexOf('?') + 1) : '';
  const pairs = (raw + '&' + hashQuery).split('&');
  pairs.forEach((pair) => {
    if (!pair) return
    const idx = pair.indexOf('=');
    if (idx < 0) return
    const k = decodeURIComponent(pair.slice(0, idx));
    const v = decodeURIComponent(pair.slice(idx + 1));
    if (k === 'batch') out.batch = v;
    if (k === 'college') out.college = v;
  });
  return out
}

async function loadKpi() {
  kpiLoading.value = true;
  kpiError.value = '';
  try {
    const data = await callService(API.kpi, basePayload());
    const row = rowsOf(data)[0] || {};
    kpi.value = row;
    if (row.data_as_of) dataAsOf.value = row.data_as_of;
  } catch (e) {
    kpiError.value = e.message || '双期指标加载失败';
    kpi.value = {};
  } finally {
    kpiLoading.value = false;
  }
}

async function loadDiff() {
  if (!diffReady.value) {
    diffRows.value = [];
    diffTotal.value = 0;
    return
  }
  const seq = ++diffSeq;
  diffLoading.value = true;
  diffError.value = '';
  try {
    const data = await callService(API.diff, basePayload({
      metric: metric.value,
      threshold: threshold.value,
      page: diffPage.value,
      perPage: diffPerPage
    }));
    if (seq !== diffSeq) return
    const rows = rowsOf(data);
    diffRows.value = rows;
    diffTotal.value = totalOf(data, rows);
  } catch (e) {
    if (seq !== diffSeq) return
    diffError.value = e.message || '差异表加载失败';
    diffRows.value = [];
    diffTotal.value = 0;
  } finally {
    if (seq === diffSeq) diffLoading.value = false;
  }
}

function withRatio(rows) {
  const curSum = rows.reduce((s, r) => s + (num(r.cur_n) || 0), 0);
  const prevSum = rows.reduce((s, r) => s + (num(r.prev_n) || 0), 0);
  return rows.map((r) => Object.assign({}, r, {
    cur_ratio: curSum && num(r.cur_n) != null ? (num(r.cur_n) / curSum) * 100 : null,
    prev_ratio: prevSum && num(r.prev_n) != null ? (num(r.prev_n) / prevSum) * 100 : null,
    diff_ratio: curSum && prevSum && num(r.cur_n) != null && num(r.prev_n) != null
      ? ((num(r.cur_n) / curSum) - (num(r.prev_n) / prevSum)) * 100
      : null
  }))
}

async function loadMatrix() {
  const seq = ++matrixSeq;
  matrixLoading.value = true;
  matrixError.value = '';
  try {
    const data = await callService(API.matrix, basePayload({ dim: matrixDim.value }));
    if (seq !== matrixSeq) return
    matrixRows.value = withRatio(rowsOf(data));
  } catch (e) {
    if (seq !== matrixSeq) return
    matrixError.value = e.message || '维度矩阵加载失败';
    matrixRows.value = [];
  } finally {
    if (seq === matrixSeq) matrixLoading.value = false;
  }
}

async function loadTrend() {
  trendLoading.value = true;
  trendError.value = '';
  try {
    const data = await callService(API.trend, { cur_batch: curBatch.value || '' });
    trendRows.value = rowsOf(data);
  } catch (e) {
    trendError.value = e.message || '趋势加载失败';
    trendRows.value = [];
  } finally {
    trendLoading.value = false;
  }
  await nextTick();
  renderTrend();
}

function renderTrend() {
  if (!trendRef.value || trendRows.value.length < 2) return
  if (!trendChart) trendChart = echarts.init(trendRef.value);
  const labels = trendRows.value.map((r) => String(r.batch_name).replace('2026-秋季', ''));
  const values = trendRows.value.map((r) => num(r.student_n) || 0);
  trendChart.setOption({
    grid: { left: 44, right: 28, top: 32, bottom: 28 },
    tooltip: {
      trigger: 'axis',
      formatter: (items) => {
        const idx = items[0].dataIndex;
        const row = trendRows.value[idx] || {};
        const yoy = row.yoy_pct == null ? '—' : Number(row.yoy_pct).toFixed(2) + '%';
        return row.batch_name + '<br/>生源人数：' + values[idx] + '<br/>同比：' + yoy
      }
    },
    xAxis: {
      type: 'category',
      data: labels,
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      name: '人数',
      nameTextStyle: { color: '#7B8BA3', fontSize: 12 },
      splitLine: { lineStyle: { color: '#EEF3FB' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: [{
      type: 'line',
      smooth: true,
      symbolSize: 8,
      data: values,
      itemStyle: { color: '#1B5FA8' },
      lineStyle: { width: 3, color: '#1B5FA8' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(27,95,168,.28)' },
          { offset: 1, color: 'rgba(27,95,168,.02)' }
        ])
      },
      label: {
        show: true,
        position: 'top',
        color: '#12386E',
        fontSize: 12,
        formatter: (p) => {
          const row = trendRows.value[p.dataIndex] || {};
          if (row.yoy_pct == null) return String(p.value)
          const sign = Number(row.yoy_pct) > 0 ? '+' : '';
          return String(p.value) + ' / ' + sign + Number(row.yoy_pct).toFixed(2) + '%'
        }
      }
    }]
  });
  trendChart.resize();
}

function onCurChange(name) {
  if (!name) return
  if (prevBatch.value === name) {
    const idx = batches.value.findIndex((r) => r.batch_name === name);
    prevBatch.value = batches.value[idx + 1] ? batches.value[idx + 1].batch_name : '';
  }
  diffPage.value = 1;
  loadKpi();
  loadDiff();
  loadMatrix();
  loadTrend();
}

function onPrevChange() {
  diffPage.value = 1;
  loadKpi();
  loadDiff();
  loadMatrix();
}

function onMetricTab(name) {
  metric.value = name;
  threshold.value = name === 'rate' ? 15 : 20;
  diffPage.value = 1;
  loadDiff();
}

function onThresholdInput(value) {
  if (thresholdTimer) clearTimeout(thresholdTimer);
  thresholdTimer = setTimeout(() => {
    threshold.value = value;
    diffPage.value = 1;
    loadDiff();
  }, 150);
}

function resetThreshold() {
  threshold.value = metric.value === 'rate' ? 15 : 20;
  diffPage.value = 1;
  loadDiff();
}

function locateFirst() {
  if (!diffRows.value.length) return
  const first = diffRows.value[0];
  focusKey.value = first.college_id;
  const body = document.querySelector('.ara-body');
  const card = document.querySelector('.ara-card--diff');
  if (card) card.classList.add('is-locating');
  if (body && card) body.scrollTo({ top: card.offsetTop - 8, behavior: 'smooth' });
  window.setTimeout(() => {
    if (card) card.classList.remove('is-locating');
    focusKey.value = '';
  }, 3000);
  ElMessage.success('已定位首条差异：' + first.college_label);
}

function onDiffRow(row) {
  if (!row) return
  college.value = row.college_id;
  collegeLabel.value = row.college_label;
}

function onDiffPage(page) {
  diffPage.value = page;
  loadDiff();
}

function onMatrixDim(name) {
  matrixDim.value = name;
  loadMatrix();
}

function onMatrixMetric() {
  // 指标切换只改渲染列，不重复请求
}

function onKpiClick(card) {
  const target = card.target === 'matrix' ? '.ara-card--matrix' : '.ara-card--diff';
  const el = document.querySelector(target);
  const body = document.querySelector('.ara-body');
  if (el && body) body.scrollTo({ top: el.offsetTop - 8, behavior: 'smooth' });
}

function openReason(row) {
  reasonRow.value = row || {};
  reasonOpen.value = true;
}

function openCaliber() {
  caliberOpen.value = true;
}

function clearCollege() {
  college.value = '';
  collegeLabel.value = '';
  diffPage.value = 1;
  loadKpi();
  loadDiff();
}

function goOverview() {
  if (typeof window === 'undefined') return
  const query = '?batch=' + encodeURIComponent(curBatch.value || '');
  window.location.assign('/app/' + APP + '/dynamic/lc_stat_report_6beil8/an-overview' + query);
}

function onExport() {
  if (!canExport.value) {
    ElMessage.warning('当前阈值下无可导出差异项');
    return
  }
  const stamp = new Date().toISOString().slice(0, 10);
  const filename = '报到进度与生源差异_' + (curBatch.value || '全部') + '_对_' + (prevBatch.value || '无同期') + '_' + stamp + '.csv';
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  window.__HC_DOWNLOAD__({
    url: API.diff,
    method: 'post',
    params: {
      cur_batch: curBatch.value || '',
      prev_batch: prevBatch.value || '',
      metric: metric.value,
      threshold: threshold.value,
      college: college.value || '',
      page: 1,
      perPage: 500
    },
    filename: filename
  });
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadBatches();
    await Promise.all([loadKpi(), loadDiff(), loadMatrix(), loadTrend()]);
  } finally {
    refreshing.value = false;
  }
}

function onResize() {
  if (trendChart) trendChart.resize();
}

onMounted(async () => {
  await loadBatches();
  loadKpi();
  loadDiff();
  loadMatrix();
  loadTrend();
  window.addEventListener('resize', onResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (thresholdTimer) clearTimeout(thresholdTimer);
  if (trendChart) {
    trendChart.dispose();
    trendChart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_collapse_item = resolveComponent("el-collapse-item");
  const _component_el_collapse = resolveComponent("el-collapse");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[10] || (_cache[10] = createElementVNode("span", { class: "ara-top__k" }, "本期", -1)),
        createVNode(_component_el_select, {
          modelValue: curBatch.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((curBatch).value = $event)),
          class: "ara-top__sel",
          size: "small",
          placeholder: "本期批次",
          disabled: !batches.value.length,
          onChange: onCurChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(batches.value, (b) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: b.batch_name,
                label: b.batch_name,
                value: b.batch_name
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        _cache[11] || (_cache[11] = createElementVNode("span", { class: "ara-top__k" }, "上期", -1)),
        createVNode(_component_el_select, {
          modelValue: prevBatch.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((prevBatch).value = $event)),
          class: "ara-top__sel",
          size: "small",
          placeholder: "无同期",
          clearable: "",
          disabled: !batches.value.length,
          onChange: onPrevChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(batches.value, (b) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: b.batch_name,
                label: b.batch_name,
                value: b.batch_name
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"])
      ]),
      createElementVNode("div", _hoisted_4, [
        _cache[12] || (_cache[12] = createElementVNode("span", { class: "ara-top__dot" }, null, -1)),
        _cache[13] || (_cache[13] = createElementVNode("span", { class: "ara-top__k" }, "数据截至", -1)),
        createElementVNode("span", _hoisted_5, toDisplayString(dataAsOf.value || '—'), 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        createVNode(_component_el_button, {
          class: "ara-btn ara-btn--ghost",
          size: "small",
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
            _cache[14] || (_cache[14] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          class: "ara-btn ara-btn--main",
          size: "small",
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
            _cache[15] || (_cache[15] = createElementVNode("span", null, "导出", -1))
          ]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "ara-btn ara-btn--ghost",
          size: "small",
          onClick: _cache[2] || (_cache[2] = $event => (caliberOpen.value = true))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(InfoFilled))
              ]),
              _: 1
            }),
            _cache[16] || (_cache[16] = createElementVNode("span", null, "口径", -1))
          ]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "ara-btn ara-btn--ghost",
          size: "small",
          onClick: goOverview
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(TrendCharts))
              ]),
              _: 1
            }),
            _cache[17] || (_cache[17] = createElementVNode("span", null, "看单期", -1))
          ]),
          _: 1
        })
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      createElementVNode("section", _hoisted_8, [
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "ara-chips__lead" }, "双期口径", -1)),
        createVNode(_component_el_tag, {
          class: "ara-chip",
          type: "info",
          effect: "plain"
        }, {
          default: withCtx(() => [
            createTextVNode("本期：" + toDisplayString(curBatch.value || '全部批次'), 1)
          ]),
          _: 1
        }),
        createVNode(_component_el_tag, {
          class: "ara-chip ara-chip--prev",
          type: "info",
          effect: "plain"
        }, {
          default: withCtx(() => [
            createTextVNode(" 上期：" + toDisplayString(prevBatch.value || '无同期'), 1)
          ]),
          _: 1
        }),
        (college.value)
          ? (openBlock(), createBlock(_component_el_tag, {
              key: 0,
              class: "ara-chip ara-chip--college",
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
        (college.value)
          ? (openBlock(), createElementBlock("span", _hoisted_9, "已按跳转学院聚焦，阈值归零"))
          : (openBlock(), createElementBlock("span", _hoisted_10, "学院未限定，差异表为全部学院口径"))
      ]),
      createElementVNode("section", _hoisted_11, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (c) => {
          return (openBlock(), createElementBlock("article", {
            key: c.key,
            class: normalizeClass(["ara-kpi", 'ara-kpi--' + c.tone]),
            role: "button",
            tabindex: "0",
            onClick: $event => (onKpiClick(c)),
            onKeyup: withKeys($event => (onKpiClick(c)), ["enter"])
          }, [
            createElementVNode("header", _hoisted_13, [
              createElementVNode("span", _hoisted_14, toDisplayString(c.label), 1),
              createVNode(_component_el_icon, { class: "ara-kpi__icon" }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(c.icon)))
                ]),
                _: 2
              }, 1024)
            ]),
            createElementVNode("div", _hoisted_15, [
              createElementVNode("div", _hoisted_16, [
                createElementVNode("span", _hoisted_17, toDisplayString(c.curText), 1),
                createElementVNode("span", _hoisted_18, toDisplayString(c.unit), 1)
              ]),
              createElementVNode("div", _hoisted_19, [
                _cache[19] || (_cache[19] = createElementVNode("span", { class: "ara-kpi__pk" }, "上期", -1)),
                createElementVNode("span", _hoisted_20, toDisplayString(c.prevText), 1)
              ])
            ]),
            createElementVNode("footer", _hoisted_21, [
              createElementVNode("span", {
                class: normalizeClass(["ara-kpi__badge", { 'is-up': c.up, 'is-down': c.down }])
              }, toDisplayString(c.deltaText), 3),
              createElementVNode("span", _hoisted_22, toDisplayString(c.note), 1)
            ])
          ], 42, _hoisted_12))
        }), 128))
      ]),
      createElementVNode("section", _hoisted_23, [
        createVNode(_component_el_tabs, {
          class: "ara-tools__tabs",
          "model-value": metric.value,
          onTabChange: onMetricTab
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "报到率差",
              name: "rate"
            }),
            createVNode(_component_el_tab_pane, {
              label: "人数同比",
              name: "done_yoy"
            })
          ]),
          _: 1
        }, 8, ["model-value"]),
        createElementVNode("div", _hoisted_24, [
          createElementVNode("span", _hoisted_25, toDisplayString(thresholdLabel.value), 1),
          createVNode(_component_el_slider, {
            modelValue: threshold.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((threshold).value = $event)),
            min: 0,
            max: thresholdMax.value,
            step: thresholdStep.value,
            "show-tooltip": false,
            disabled: !diffReady.value,
            onInput: onThresholdInput
          }, null, 8, ["modelValue", "max", "step", "disabled"]),
          createElementVNode("span", _hoisted_26, toDisplayString(threshold.value) + toDisplayString(metric.value === 'rate' ? ' 点' : '%'), 1)
        ]),
        createElementVNode("div", _hoisted_27, [
          _cache[20] || (_cache[20] = createTextVNode(" 命中 ", -1)),
          createElementVNode("b", null, toDisplayString(diffTotal.value), 1),
          _cache[21] || (_cache[21] = createTextVNode(" 个学院", -1)),
          (diffRangeText.value)
            ? (openBlock(), createElementBlock("span", _hoisted_28, "·" + toDisplayString(diffRangeText.value), 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_29, [
          createVNode(_component_el_button, {
            class: "ara-btn ara-btn--ghost",
            size: "small",
            disabled: !diffTotal.value,
            onClick: resetThreshold
          }, {
            default: withCtx(() => [...(_cache[22] || (_cache[22] = [
              createTextVNode("复位", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"]),
          createVNode(_component_el_button, {
            class: "ara-btn ara-btn--locate",
            size: "small",
            disabled: !diffTotal.value,
            onClick: locateFirst
          }, {
            default: withCtx(() => [...(_cache[23] || (_cache[23] = [
              createTextVNode("定位首条", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ])
      ]),
      createElementVNode("article", _hoisted_30, [
        createElementVNode("header", _hoisted_31, [
          _cache[25] || (_cache[25] = createElementVNode("h3", { class: "ara-card__title" }, "差异表", -1)),
          createElementVNode("span", _hoisted_32, toDisplayString(metric.value === 'rate' ? '按报到率差（点）过滤' : '按已报到人数同比（%）过滤') + " · 差异原因由规则推导，不作为因果结论 ", 1),
          createElementVNode("div", _hoisted_33, [
            createElementVNode("span", _hoisted_34, "共 " + toDisplayString(diffTotal.value) + " 行", 1),
            createVNode(_component_el_button, {
              class: "ara-btn ara-btn--ghost",
              size: "small",
              onClick: openCaliber
            }, {
              default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                createTextVNode("口径", -1)
              ]))]),
              _: 1
            })
          ])
        ]),
        (diffLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_35, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "ara-skeleton ara-skeleton--row"
                })
              }), 64))
            ]))
          : (diffError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("p", null, toDisplayString(diffError.value), 1),
                createVNode(_component_el_button, {
                  class: "ara-btn ara-btn--ghost",
                  size: "small",
                  onClick: loadDiff
                }, {
                  default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!diffRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Search))
                    ]),
                    _: 1
                  }),
                  _cache[28] || (_cache[28] = createElementVNode("p", null, "当前阈值下没有差异项", -1)),
                  _cache[29] || (_cache[29] = createElementVNode("span", null, "可把阈值降到 5 点，或切换指标后重试", -1)),
                  createVNode(_component_el_button, {
                    class: "ara-btn ara-btn--ghost",
                    size: "small",
                    onClick: resetThreshold
                  }, {
                    default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                      createTextVNode("复位阈值", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createVNode(_component_el_table, {
                    class: "ara-table",
                    data: diffRows.value,
                    "row-key": "college_id",
                    size: "small",
                    border: "",
                    "row-class-name": diffRowClass,
                    onRowClick: onDiffRow
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "college_label",
                        label: "学院",
                        "min-width": "150",
                        fixed: "left",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "cur_rate",
                        label: "本期报到率",
                        width: "106",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtPct(row.cur_rate)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "prev_rate",
                        label: "上期报到率",
                        width: "106",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtPct(row.prev_rate)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "rate_delta",
                        label: "差异(点)",
                        width: "96",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["ara-delta", deltaTone(row.rate_delta)])
                          }, toDisplayString(fmtSigned(row.rate_delta)), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "cur_done",
                        label: "本期已报到",
                        width: "100",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "prev_done",
                        label: "上期已报到",
                        width: "100",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "done_yoy",
                        label: "同比(%)",
                        width: "92",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["ara-delta", deltaTone(row.done_yoy)])
                          }, toDisplayString(fmtSigned(row.done_yoy)), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "reason_code",
                        label: "差异原因",
                        width: "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            class: "ara-tag",
                            type: reasonTone(row.reason_code),
                            effect: "plain",
                            size: "small",
                            onClick: withModifiers($event => (openReason(row)), ["stop"])
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.reason_text), 1)
                            ]),
                            _: 2
                          }, 1032, ["type", "onClick"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "data_date",
                        label: "数据日期",
                        width: "104"
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  createElementVNode("footer", _hoisted_38, [
                    createVNode(_component_el_pagination, {
                      class: "ara-pager",
                      small: "",
                      background: "",
                      layout: "total, prev, pager, next",
                      total: diffTotal.value,
                      "page-size": diffPerPage,
                      "current-page": diffPage.value,
                      onCurrentChange: onDiffPage
                    }, null, 8, ["total", "current-page"])
                  ])
                ], 64))
      ]),
      createElementVNode("article", _hoisted_39, [
        createElementVNode("header", _hoisted_40, [
          _cache[33] || (_cache[33] = createElementVNode("h3", { class: "ara-card__title" }, "维度矩阵", -1)),
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "ara-card__sub" }, "本期占比按本期人数重算，合计 100.00%", -1)),
          createElementVNode("div", _hoisted_41, [
            createVNode(_component_el_radio_group, {
              modelValue: matrixMetric.value,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((matrixMetric).value = $event)),
              size: "small",
              onChange: onMatrixMetric
            }, {
              default: withCtx(() => [
                createVNode(_component_el_radio_button, { label: "count" }, {
                  default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                    createTextVNode("人数", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_radio_button, { label: "ratio" }, {
                  default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                    createTextVNode("占比", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_radio_button, { label: "yoy" }, {
                  default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                    createTextVNode("同比", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ]),
        createVNode(_component_el_tabs, {
          class: "ara-card__tabs",
          "model-value": matrixDim.value,
          onTabChange: onMatrixDim
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "生源地",
              name: "region"
            }),
            createVNode(_component_el_tab_pane, {
              label: "科类",
              name: "subject"
            }),
            createVNode(_component_el_tab_pane, {
              label: "性别",
              name: "gender"
            }),
            createVNode(_component_el_tab_pane, {
              label: "中学",
              name: "school"
            })
          ]),
          _: 1
        }, 8, ["model-value"]),
        (matrixLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_42, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "ara-skeleton ara-skeleton--row"
                })
              }), 64))
            ]))
          : (matrixError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_43, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("p", null, toDisplayString(matrixError.value), 1),
                createVNode(_component_el_button, {
                  class: "ara-btn ara-btn--ghost",
                  size: "small",
                  onClick: loadMatrix
                }, {
                  default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!matrixRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_44, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Search))
                    ]),
                    _: 1
                  }),
                  _cache[36] || (_cache[36] = createElementVNode("p", null, "该维度当批次无数据", -1)),
                  _cache[37] || (_cache[37] = createElementVNode("span", null, "可切换维度或更换本期批次", -1))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_45, [
                  createElementVNode("div", _hoisted_46, [
                    createElementVNode("table", null, [
                      createElementVNode("thead", null, [
                        createElementVNode("tr", null, [
                          createElementVNode("th", _hoisted_47, toDisplayString(dimLabel.value), 1),
                          _cache[38] || (_cache[38] = createElementVNode("th", null, "本期", -1)),
                          _cache[39] || (_cache[39] = createElementVNode("th", null, "上期", -1)),
                          _cache[40] || (_cache[40] = createElementVNode("th", null, "差异", -1)),
                          _cache[41] || (_cache[41] = createElementVNode("th", null, "同比", -1)),
                          _cache[42] || (_cache[42] = createElementVNode("th", null, "本期占比", -1)),
                          _cache[43] || (_cache[43] = createElementVNode("th", null, "原因", -1))
                        ])
                      ]),
                      createElementVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(matrixRows.value, (row) => {
                          return (openBlock(), createElementBlock("tr", {
                            key: row.dim_label,
                            class: "ara-matrix__row"
                          }, [
                            createElementVNode("td", {
                              class: "ara-matrix__dim",
                              title: row.dim_label
                            }, toDisplayString(row.dim_label), 9, _hoisted_48),
                            createElementVNode("td", _hoisted_49, toDisplayString(metricText(row, 'cur_n')), 1),
                            createElementVNode("td", _hoisted_50, toDisplayString(metricText(row, 'prev_n')), 1),
                            createElementVNode("td", _hoisted_51, [
                              createElementVNode("span", {
                                class: normalizeClass(["ara-delta", deltaTone(diffCellValue(row))])
                              }, toDisplayString(diffCellText(row)), 3)
                            ]),
                            createElementVNode("td", _hoisted_52, [
                              createElementVNode("span", {
                                class: normalizeClass(["ara-delta", deltaTone(row.yoy_pct)])
                              }, toDisplayString(fmtSigned(row.yoy_pct)), 3)
                            ]),
                            createElementVNode("td", _hoisted_53, toDisplayString(row.cur_ratio == null ? '—' : row.cur_ratio.toFixed(2) + '%'), 1),
                            createElementVNode("td", null, [
                              createVNode(_component_el_tag, {
                                class: "ara-tag",
                                type: reasonTone(row.reason_code),
                                effect: "plain",
                                size: "small"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(row.reason_text), 1)
                                ]),
                                _: 2
                              }, 1032, ["type"])
                            ])
                          ]))
                        }), 128))
                      ])
                    ])
                  ]),
                  createElementVNode("aside", _hoisted_54, [
                    _cache[44] || (_cache[44] = createElementVNode("header", { class: "ara-bars__head" }, [
                      createElementVNode("span", null, "本期占比"),
                      createElementVNode("span", { class: "ara-bars__legend" }, [
                        createElementVNode("i", { class: "ara-bars__dot ara-bars__dot--cur" }),
                        createTextVNode("本期 "),
                        createElementVNode("i", { class: "ara-bars__dot ara-bars__dot--prev" }),
                        createTextVNode("上期 ")
                      ])
                    ], -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(matrixBars.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.dim_label,
                        class: "ara-bars__row"
                      }, [
                        createElementVNode("span", {
                          class: "ara-bars__label",
                          title: row.dim_label
                        }, toDisplayString(row.dim_label), 9, _hoisted_55),
                        createElementVNode("div", _hoisted_56, [
                          createElementVNode("div", {
                            class: "ara-bars__cur",
                            style: normalizeStyle({ width: row.curW })
                          }, null, 4),
                          createElementVNode("div", {
                            class: "ara-bars__prev",
                            style: normalizeStyle({ width: row.prevW })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_57, toDisplayString(row.curRatioText), 1)
                      ]))
                    }), 128)),
                    (!matrixBars.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_58, "本期无人数可算占比"))
                      : createCommentVNode("", true)
                  ])
                ]))
      ]),
      createElementVNode("article", _hoisted_59, [
        createElementVNode("header", _hoisted_60, [
          _cache[45] || (_cache[45] = createElementVNode("h3", { class: "ara-card__title" }, "同比趋势", -1)),
          createElementVNode("span", _hoisted_61, "近三期同季生源人数；末点同比 " + toDisplayString(trendLastYoyText.value), 1)
        ]),
        (trendLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_62, [...(_cache[46] || (_cache[46] = [
              createElementVNode("div", { class: "ara-skeleton ara-skeleton--chart" }, null, -1)
            ]))]))
          : (trendError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_63, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("p", null, toDisplayString(trendError.value), 1),
                createVNode(_component_el_button, {
                  class: "ara-btn ara-btn--ghost",
                  size: "small",
                  onClick: loadTrend
                }, {
                  default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (trendRows.value.length < 2)
              ? (openBlock(), createElementBlock("div", _hoisted_64, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Search))
                    ]),
                    _: 1
                  }),
                  _cache[48] || (_cache[48] = createElementVNode("p", null, "有数据期数不足 2，无法看同比", -1)),
                  _cache[49] || (_cache[49] = createElementVNode("span", null, "更换本期批次后再试", -1))
                ]))
              : (openBlock(), createElementBlock("div", {
                  key: 3,
                  ref_key: "trendRef",
                  ref: trendRef,
                  class: "ara-trend"
                }, null, 512))
      ]),
      createElementVNode("article", _hoisted_65, [
        createVNode(_component_el_collapse, {
          modelValue: caliberPanels.value,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((caliberPanels).value = $event))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_collapse_item, {
              title: "双期定义与口径（点开查看）",
              name: "caliber"
            }, {
              default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                createElementVNode("ul", { class: "ara-caliber" }, [
                  createElementVNode("li", null, "上期＝本期批次的同季上一批次（数据只有 2026 三批，无独立上年同期统计期），不编造同期数据。"),
                  createElementVNode("li", null, "报到率＝已报到 ÷ 应报到 ×100，两位小数；差值单位「点」，同比单位「%」。"),
                  createElementVNode("li", null, "生源占比按 Σstudent_count 重算（不取落库 student_ratio），本期合计 100.00%。"),
                  createElementVNode("li", null, "差异原因：计划调整（应报到同比 ≥10%）→ 报到流失/报到改善（报到率差 ≤−5/+5 点）→ 待确认。"),
                  createElementVNode("li", null, "科类维度每批只落一个取值，跨期显示「批次口径差异」，不做跨期结论。")
                ], -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: reasonOpen.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((reasonOpen).value = $event)),
      title: "差异原因说明",
      width: "520px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "ara-btn ara-btn--ghost",
          size: "small",
          onClick: _cache[6] || (_cache[6] = $event => (reasonOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[52] || (_cache[52] = [
            createTextVNode("关闭", -1)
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
            createVNode(_component_el_descriptions_item, { label: "学院" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(reasonRow.value.college_label || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "原因" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(reasonRow.value.reason_text || '待确认'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "两期报到率" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fmtPct(reasonRow.value.cur_rate)) + " / " + toDisplayString(fmtPct(reasonRow.value.prev_rate)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "差异(点)" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fmtSigned(reasonRow.value.rate_delta)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "判定规则" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(reasonRuleText.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "口径限制" }, {
              default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                createTextVNode(" 原因标签只按规则推导（规模变化 / 报到率变化），不作因果结论；无原因字段落库。 ", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: caliberOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((caliberOpen).value = $event)),
      title: "双期口径说明",
      width: "520px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "ara-btn ara-btn--ghost",
          size: "small",
          onClick: _cache[8] || (_cache[8] = $event => (caliberOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("关闭", -1)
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
            createVNode(_component_el_descriptions_item, { label: "本期批次" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(curBatch.value || '全部批次'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "上期批次" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(prevBatch.value || '无同期'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "应报到 / 已报到" }, {
              default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                createTextVNode("Σ report_total / Σ report_done（M19）", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "生源人数" }, {
              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                createTextVNode("Σ student_count（M20）", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "占比" }, {
              default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                createTextVNode("本期人数 ÷ 本期合计 ×100，按人数重算", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "差异原因四规则" }, {
              default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                createTextVNode(" 批次口径差异 ＞ 计划调整 ＞ 报到流失/报到改善 ＞ 待确认 ", -1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a99aa6ba"]]);

export { Page, Page as default };
