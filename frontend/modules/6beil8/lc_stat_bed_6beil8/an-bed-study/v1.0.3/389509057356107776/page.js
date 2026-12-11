const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, createTextVNode, toDisplayString, unref, createStaticVNode, normalizeStyle, Fragment, renderList, normalizeClass, withKeys, createCommentVNode, withDirectives, vShow, withModifiers, createBlock, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "abs",
  "data-page-archetype": "A1"
};
const _hoisted_2 = { class: "abs-body" };
const _hoisted_3 = { class: "abs-ctx" };
const _hoisted_4 = { class: "abs-ctx__left" };
const _hoisted_5 = { class: "abs-ctx__cover" };
const _hoisted_6 = {
  key: 0,
  class: "abs-ctx__focus"
};
const _hoisted_7 = {
  key: 1,
  class: "abs-ctx__hint"
};
const _hoisted_8 = { class: "abs-ctx__right" };
const _hoisted_9 = { class: "abs-stamp" };
const _hoisted_10 = { class: "abs-stamp__v" };
const _hoisted_11 = { class: "abs-row abs-row--main" };
const _hoisted_12 = { class: "abs-card abs-card--matrix" };
const _hoisted_13 = { class: "abs-mx-wrap" };
const _hoisted_14 = {
  key: 0,
  class: "abs-state abs-state--loading"
};
const _hoisted_15 = {
  key: 1,
  class: "abs-state abs-state--error"
};
const _hoisted_16 = {
  key: 2,
  class: "abs-state abs-state--empty"
};
const _hoisted_17 = ["title"];
const _hoisted_18 = { class: "abs-mx__rowhead" };
const _hoisted_19 = ["tabindex", "title", "onClick", "onKeydown"];
const _hoisted_20 = { class: "abs-mx__rate" };
const _hoisted_21 = { class: "abs-mx__meta" };
const _hoisted_22 = {
  key: 1,
  class: "abs-mx__none"
};
const _hoisted_23 = { class: "abs-card abs-card--compose" };
const _hoisted_24 = { class: "abs-card__head" };
const _hoisted_25 = { class: "abs-card__title" };
const _hoisted_26 = { class: "abs-card__sub" };
const _hoisted_27 = {
  key: 0,
  class: "abs-state abs-state--loading"
};
const _hoisted_28 = {
  key: 1,
  class: "abs-state abs-state--empty"
};
const _hoisted_29 = {
  key: 2,
  class: "abs-cmp"
};
const _hoisted_30 = { class: "abs-cmp__nums" };
const _hoisted_31 = { class: "abs-num" };
const _hoisted_32 = { class: "abs-num__v" };
const _hoisted_33 = { class: "abs-num" };
const _hoisted_34 = {
  class: "abs-num__v",
  style: { color: '#2E9E5B' }
};
const _hoisted_35 = { class: "abs-num" };
const _hoisted_36 = {
  class: "abs-num__v",
  style: { color: '#1B5FA8' }
};
const _hoisted_37 = { class: "abs-bar" };
const _hoisted_38 = ["title"];
const _hoisted_39 = { class: "abs-bar__legend" };
const _hoisted_40 = { class: "abs-rates" };
const _hoisted_41 = { class: "abs-rate" };
const _hoisted_42 = { class: "abs-rate" };
const _hoisted_43 = { class: "abs-tags" };
const _hoisted_44 = { class: "abs-row abs-row--study" };
const _hoisted_45 = { class: "abs-card abs-card--bars" };
const _hoisted_46 = { class: "abs-card__head" };
const _hoisted_47 = { class: "abs-card__title" };
const _hoisted_48 = { class: "abs-card__sub" };
const _hoisted_49 = {
  key: 0,
  class: "abs-state abs-state--loading"
};
const _hoisted_50 = {
  key: 1,
  class: "abs-state abs-state--error"
};
const _hoisted_51 = {
  key: 2,
  class: "abs-state abs-state--empty"
};
const _hoisted_52 = {
  key: 3,
  class: "abs-bars"
};
const _hoisted_53 = ["onClick", "onKeydown"];
const _hoisted_54 = { class: "abs-bars__top" };
const _hoisted_55 = ["title"];
const _hoisted_56 = {
  key: 0,
  class: "abs-bars__now"
};
const _hoisted_57 = { class: "abs-bars__track" };
const _hoisted_58 = {
  key: 0,
  class: "abs-bars__flag"
};
const _hoisted_59 = { class: "abs-bars__meta" };
const _hoisted_60 = { class: "abs-card abs-card--trend" };
const _hoisted_61 = { class: "abs-card__head" };
const _hoisted_62 = { class: "abs-chart" };
const _hoisted_63 = {
  key: 0,
  class: "abs-state abs-state--loading"
};
const _hoisted_64 = {
  key: 1,
  class: "abs-state abs-state--empty"
};
const _hoisted_65 = { class: "abs-card abs-card--alerts" };
const _hoisted_66 = { class: "abs-card__head" };
const _hoisted_67 = { class: "abs-alert__counts" };
const _hoisted_68 = {
  class: "abs-alert__count",
  style: { color: '#C24B4B' }
};
const _hoisted_69 = {
  class: "abs-alert__count",
  style: { color: '#D98A1F' }
};
const _hoisted_70 = {
  key: 0,
  class: "abs-state abs-state--loading"
};
const _hoisted_71 = {
  key: 1,
  class: "abs-state abs-state--error"
};
const _hoisted_72 = {
  key: 2,
  class: "abs-state abs-state--empty"
};
const _hoisted_73 = ["onClick", "onKeydown"];
const _hoisted_74 = { class: "abs-alert__head" };
const _hoisted_75 = { class: "abs-alert__type" };
const _hoisted_76 = ["title"];
const _hoisted_77 = { class: "abs-alert__metric" };
const _hoisted_78 = { class: "abs-alert__gap" };
const _hoisted_79 = { class: "abs-card abs-card--sup" };
const _hoisted_80 = { class: "abs-card__head" };
const _hoisted_81 = { class: "abs-card__meta" };
const _hoisted_82 = {
  key: 0,
  class: "abs-state abs-state--loading"
};
const _hoisted_83 = {
  key: 1,
  class: "abs-state abs-state--error"
};
const _hoisted_84 = {
  key: 2,
  class: "abs-state abs-state--empty"
};
const _hoisted_85 = ["title"];
const _hoisted_86 = { style: { color: '#C24B4B' } };
const _hoisted_87 = { class: "abs-pager" };
const _hoisted_88 = { class: "abs-card abs-card--detail" };
const _hoisted_89 = { class: "abs-card__head" };
const _hoisted_90 = { class: "abs-card__meta" };
const _hoisted_91 = { class: "abs-pager" };
const _hoisted_92 = { class: "abs-pager" };
const APP = '6beil8';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { CircleClose, InfoFilled, Refresh  } = window.ElementPlusIconsVue || {};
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
  batches: '/api/lc/data-service/lc_stat_bed_6beil8_an_bed_study_batches',
  matrix: '/api/lc/data-service/lc_stat_bed_6beil8_an_bed_study_matrix',
  study: '/api/lc/data-service/lc_stat_bed_6beil8_an_bed_study_study',
  alerts: '/api/lc/data-service/lc_stat_bed_6beil8_an_bed_study_alerts',
  supervise: '/api/lc/data-service/lc_stat_bed_6beil8_an_bed_study_supervise',
  detail: '/api/lc/data-service/lc_stat_bed_6beil8_an_bed_study_detail'
};

const batches = ref([]);
const batch = ref('');
const dataAsOf = ref('');
const refreshing = ref(false);

const matrixRows = ref([]);
const matrixLoading = ref(false);
const matrixError = ref('');

const studyRows = ref([]);
const studyLoading = ref(false);
const studyError = ref('');
const studyScope = ref('current');
const trendMetric = ref('chapter');
const trendEl = ref(null);
let trendChart = null;
let chartRO = null;

const alerts = ref([]);
const alertLoading = ref(false);
const alertError = ref('');
const alertActive = ref(0);
const alertRefs = [];

const supRows = ref([]);
const supTotal = ref(0);
const supPage = ref(1);
const supPerPage = ref(10);
const supLoading = ref(false);
const supError = ref('');

const detailTab = ref('bed');
const detailPerPage = ref(10);
const bedDetail = ref({ rows: [], total: 0, page: 1 });
const studyDetail = ref({ rows: [], total: 0, page: 1 });
const detailLoading = ref(false);

const focusCampus = ref('');
const focusCampusLabel = ref('');
const focusBatch = ref('');
const focusCourse = ref('');

const adviceOpen = ref(false);
const adviceRow = ref(null);
const ruleOpen = ref(false);

let seqMatrix = 0;
let seqStudy = 0;
let seqAlert = 0;
let seqSup = 0;
let alertTimer = null;

const COLORS = {
  high: '#C24B4B',
  mid: '#D98A1F',
  low: '#1B5FA8',
  ok: '#2E9E5B',
  none: '#B9C4D4'
};

function num(v) {
  return v === null || v === undefined || v === '' ? null : Number(v)
}

function fmt(v) {
  const n = num(v);
  if (n === null || Number.isNaN(n)) return '—'
  return Number.isInteger(n) ? n.toLocaleString('zh-CN') : n.toFixed(2)
}

function fmtRate(v) {
  const n = num(v);
  if (n === null || Number.isNaN(n)) return '—'
  return Number(n).toFixed(1).replace(/\.0$/, '')
}

function unreported(v) {
  return v === null || v === undefined ? '未上报' : fmt(v)
}

function pct(v) {
  const n = num(v);
  return Math.max(0, Math.min(100, n === null ? 0 : n))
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

function readRouteBatch() {
  if (typeof window === 'undefined') return ''
  const raw = (window.location.search || '').replace(/^\?/, '');
  const hash = window.location.hash || '';
  const hashQuery = hash.indexOf('?') >= 0 ? hash.slice(hash.indexOf('?') + 1) : '';
  let out = ''
  ;(raw + '&' + hashQuery).split('&').forEach((pair) => {
    if (!pair) return
    const idx = pair.indexOf('=');
    if (idx < 0) return
    if (decodeURIComponent(pair.slice(0, idx)) === 'batch') out = decodeURIComponent(pair.slice(idx + 1));
  });
  return out
}

function shortBatch(name) {
  return String(name || '').replace('2026-秋季', '').replace('2026-春季', '') || '—'
}

function shortCourse(name) {
  return String(name || '').replace('【测试】入学教育·', '') || '—'
}

function batchSeq(name) {
  const n = String(name || '');
  const map = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
  const hit = n.match(/第([一二三四五六七八九十]+)批/);
  if (!hit) return 99
  const rawNum = hit[1];
  if (rawNum === '十') return 10
  if (rawNum === '十一') return 11
  if (rawNum === '十二') return 12
  return map[rawNum] || 99
}

const batchCount = computed(() => new Set(matrixRows.value.map((r) => r.batch_name)).size);
const campusCount = computed(() => new Set(matrixRows.value.map((r) => r.campus_id || r.campus_label)).size);

const batchCols = computed(() => {
  const seen = new Map();
  matrixRows.value.forEach((r) => {
    if (!seen.has(r.batch_name)) seen.set(r.batch_name, r.batch_name);
  });
  return Array.from(seen.keys())
    .sort((a, b) => batchSeq(a) - batchSeq(b))
    .map((name) => ({ name: name, short: shortBatch(name) }))
});

const campusRows = computed(() => {
  const seen = new Map();
  matrixRows.value.forEach((r) => {
    const key = r.campus_id || r.campus_label;
    if (!seen.has(key)) seen.set(key, { id: key, label: r.campus_label || key });
  });
  return Array.from(seen.values())
});

const matrixStyle = computed(() => ({
  gridTemplateColumns: '96px repeat(' + Math.max(batchCols.value.length, 1) + ', minmax(62px, 1fr))'
}));

const matrixMap = computed(() => {
  const map = {};
  matrixRows.value.forEach((r) => {
    map[(r.campus_id || r.campus_label) + '|' + r.batch_name] = r;
  });
  return map
});

function cell(campusId, batchName) {
  return matrixMap.value[campusId + '|' + batchName] || null
}

function cellTitle(c, b) {
  const row = cell(c.id, b.name);
  if (!row) return c.label + ' · ' + b.name + '：未上报'
  return c.label + ' · ' + b.name + '：使用率 ' + fmt(row.use_rate) + '%，已入住 ' + fmt(row.bed_used) + ' / ' + fmt(row.bed_total)
}

function cellClass(campusId, batchName) {
  const row = cell(campusId, batchName);
  const isFocus = focusCampus.value === campusId && focusBatch.value === batchName;
  return {
    'is-high': row && num(row.use_rate) > 90,
    'is-mid': row && num(row.use_rate) >= 60 && num(row.use_rate) <= 90,
    'is-low': row && num(row.use_rate) < 60,
    'is-empty': !row,
    'is-current': batchName === batch.value,
    'is-focus': isFocus
  }
}

const composeRow = computed(() => {
  if (!matrixRows.value.length) return null
  const campus = focusCampus.value || campusRows.value[0]?.id;
  const wantedBatch = focusBatch.value || batch.value;
  const hit = matrixRows.value.find((r) => (r.campus_id || r.campus_label) === campus && r.batch_name === wantedBatch);
  if (hit) return hit
  return matrixRows.value.find((r) => r.batch_name === wantedBatch) || null
});

const composeLoading = computed(() => matrixLoading.value);

function idleOf(row) {
  const idle = num(row.bed_idle);
  if (idle !== null) return idle
  const total = num(row.bed_total);
  const used = num(row.bed_used);
  const alloc = num(row.bed_alloc);
  const repair = num(row.bed_repair);
  if (total !== null && alloc !== null && repair !== null) return Math.max(total - alloc - repair, 0)
  if (total !== null && used !== null) return Math.max(total - used, 0)
  return null
}

const composeSegments = computed(() => {
  const row = composeRow.value;
  if (!row) return []
  const total = Math.max(num(row.bed_total) || 0, 1);
  const used = num(row.bed_used) || 0;
  const alloc = num(row.bed_alloc) || 0;
  const idle = idleOf(row) || 0;
  const repair = num(row.bed_repair) || 0;
  const pending = Math.max(alloc - used, 0);
  const segs = [
    { key: 'used', label: '已入住', value: used, color: '#2E9E5B', text: fmt(used) },
    { key: 'pending', label: '已分配未入住', value: pending, color: '#D98A1F', text: fmt(pending) },
    { key: 'idle', label: '空闲', value: idle, color: '#7FB6E8', text: fmt(idle) },
    { key: 'repair', label: '维修', value: repair, color: '#B9C4D4', text: fmt(repair) }
  ];
  return segs
    .filter((seg) => seg.value > 0 || seg.key === 'used')
    .map((seg) => Object.assign(seg, { pct: Math.round((seg.value * 10000) / total) / 100 }))
});

function ringOf(rate, banded) {
  const n = pct(rate);
  const color = banded === false ? COLORS.low : n > 90 ? COLORS.high : n < 60 ? COLORS.low : COLORS.mid;
  return 'conic-gradient(' + color + ' ' + n + '%, #E3ECF7 ' + n + '% 100%)'
}

const visibleStudy = computed(() => {
  const rows = studyScope.value === 'current'
    ? studyRows.value.filter((r) => r.batch_name === batch.value)
    : studyRows.value;
  return rows.slice().sort((a, b) => (num(a.chapter_rate) || 0) - (num(b.chapter_rate) || 0))
});

const currentStudy = computed(() => studyRows.value.filter((r) => r.batch_name === batch.value));

function isChapterAlert(row) {
  const v = num(row.chapter_rate);
  return v !== null && v < 80
}

function chapterColor(row) {
  const v = num(row.chapter_rate);
  if (v === null) return COLORS.none
  if (v < 80) return COLORS.high
  return COLORS.ok
}

function chapterGrad(row) {
  return num(row.chapter_rate) !== null && num(row.chapter_rate) < 80
    ? 'linear-gradient(90deg,#E8A0A0,#C24B4B)'
    : 'linear-gradient(90deg,#7FB6E8,#1B5FA8)'
}

const trendBatches = computed(() => {
  const seen = new Set(studyRows.value.map((r) => r.batch_name));
  return Array.from(seen).sort((a, b) => batchSeq(a) - batchSeq(b))
});

const trendCourses = computed(() => {
  const list = studyScope.value === 'current'
    ? Array.from(new Set(currentStudy.value.map((r) => r.course_name)))
    : Array.from(new Set(studyRows.value.map((r) => r.course_name)));
  return list.slice(0, 6)
});

const bedAlerts = computed(() => alerts.value.filter((a) => a.alert_type === 'bed'));
const studyAlerts = computed(() => alerts.value.filter((a) => a.alert_type !== 'bed'));

function alertClass(a) {
  if (a.level === 'bed_high' || a.level === 'chapter_low') return 'is-high'
  if (a.level === 'bed_low' || a.level === 'finish_low') return 'is-low'
  return 'is-mid'
}

function supKey(row) {
  return row.object_type + '|' + row.object_name + '|' + row.batch_name
}

function setAlertRef(el, i) {
  if (el) alertRefs[i] = el;
}

function stepAlert(dir) {
  if (alerts.value.length < 2) return
  const n = alerts.value.length;
  alertActive.value = (alertActive.value + dir + n) % n;
  focusAlertDom();
}

function focusAlertDom() {
  const el = alertRefs[alertActive.value];
  if (el && typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function pauseAlert() {
  if (alertTimer) {
    clearInterval(alertTimer);
    alertTimer = null;
  }
}

function resumeAlert() {
  pauseAlert();
  if (alerts.value.length < 2) return
  alertTimer = setInterval(() => {
    const n = alerts.value.length;
    alertActive.value = (alertActive.value + 1) % n;
    focusAlertDom();
  }, 5000);
}

function onCell(c, b) {
  const row = cell(c.id, b.name);
  if (!row) return
  if (focusCampus.value === c.id && focusBatch.value === b.name) {
    clearFocus();
    return
  }
  focusCampus.value = c.id;
  focusCampusLabel.value = c.label;
  focusBatch.value = b.name;
  focusCourse.value = '';
  supPage.value = 1;
  loadSupervise();
}

function nextCampus() {
  if (!campusRows.value.length) return
  const idx = campusRows.value.findIndex((c) => c.id === (focusCampus.value || campusRows.value[0].id));
  const next = campusRows.value[(idx + 1) % campusRows.value.length];
  focusCampus.value = next.id;
  focusCampusLabel.value = next.label;
  focusBatch.value = batch.value;
  supPage.value = 1;
  loadSupervise();
}

function onCourse(row) {
  if (focusCourse.value === row.course_name) {
    focusCourse.value = '';
  } else {
    focusCourse.value = row.course_name;
    focusCampus.value = '';
    focusCampusLabel.value = '';
    focusBatch.value = '';
  }
  supPage.value = 1;
  loadSupervise();
}

function onAlert(a) {
  if (a.alert_type === 'bed') {
    focusCampus.value = a.object_id || '';
    focusCampusLabel.value = a.object_name;
    focusBatch.value = a.batch_name;
    focusCourse.value = '';
  } else {
    focusCourse.value = a.object_name;
    focusCampus.value = '';
    focusCampusLabel.value = '';
    focusBatch.value = '';
  }
  supPage.value = 1;
  loadSupervise();
}

function clearFocus() {
  focusCampus.value = '';
  focusCampusLabel.value = '';
  focusBatch.value = '';
  focusCourse.value = '';
  supPage.value = 1;
  loadSupervise();
}

function onSupRow(row) {
  if (row.object_type === 'bed') {
    onAlert({ alert_type: 'bed', object_name: row.object_name, batch_name: row.batch_name });
  } else {
    onAlert({ alert_type: 'study', object_name: row.object_name, batch_name: row.batch_name });
  }
}

function openAdvice(row) {
  adviceRow.value = row;
  adviceOpen.value = true;
}

function goOverview() {
  const q = batch.value ? '?batch=' + encodeURIComponent(batch.value) : '';
  window.location.assign('/app/' + APP + '/dynamic/lc_stat_report_6beil8/an-overview' + q);
}

async function loadBatches() {
  const data = await callService(API.batches, {});
  const rows = rowsOf(data);
  batches.value = rows;
  if (!batch.value) {
    const fromRoute = readRouteBatch();
    const withStudy = rows.filter((r) => Number(r.study_rows) > 0);
    const pool = withStudy.length ? withStudy : rows;
    const sorted = pool.slice().sort((a, b) => Number(b.batch_seq) - Number(a.batch_seq));
    batch.value = fromRoute || (sorted[0] ? sorted[0].batch_name : '');
  }
  const hit = rows.find((r) => r.batch_name === batch.value);
  dataAsOf.value = hit ? hit.data_as_of : (rows[0] ? rows[0].data_as_of : '');
}

async function loadMatrix() {
  const seq = ++seqMatrix;
  matrixLoading.value = true;
  matrixError.value = '';
  try {
    const rows = rowsOf(await callService(API.matrix, {}));
    if (seq !== seqMatrix) return
    matrixRows.value = rows;
  } catch (e) {
    if (seq !== seqMatrix) return
    matrixRows.value = [];
    matrixError.value = e.message || '矩阵加载失败';
  } finally {
    if (seq === seqMatrix) matrixLoading.value = false;
  }
}

async function loadStudy() {
  const seq = ++seqStudy;
  studyLoading.value = true;
  studyError.value = '';
  try {
    const rows = rowsOf(await callService(API.study, {}));
    if (seq !== seqStudy) return
    studyRows.value = rows;
    await nextTick();
    renderTrend();
  } catch (e) {
    if (seq !== seqStudy) return
    studyRows.value = [];
    studyError.value = e.message || '学习加载失败';
  } finally {
    if (seq === seqStudy) studyLoading.value = false;
  }
}

async function loadAlerts() {
  const seq = ++seqAlert;
  alertLoading.value = true;
  alertError.value = '';
  try {
    const rows = rowsOf(await callService(API.alerts, { batch: batch.value || '' }));
    if (seq !== seqAlert) return
    alerts.value = rows;
    alertActive.value = 0;
    await nextTick();
    resumeAlert();
  } catch (e) {
    if (seq !== seqAlert) return
    alerts.value = [];
    alertError.value = e.message || '告警加载失败';
  } finally {
    if (seq === seqAlert) alertLoading.value = false;
  }
}

async function loadSupervise() {
  const seq = ++seqSup;
  supLoading.value = true;
  supError.value = '';
  try {
    const focusBatchName = focusCampus.value && focusBatch.value ? focusBatch.value : (batch.value || '');
    const payload = { page: supPage.value, perPage: supPerPage.value, batch: focusBatchName };
    if (focusCampus.value && !focusCourse.value) {
      payload.object_type = 'bed';
      payload.object_name = focusCampusLabel.value;
    } else if (focusCourse.value) {
      payload.object_type = 'study';
      payload.object_name = focusCourse.value;
      payload.batch = batch.value || '';
    }
    const data = await callService(API.supervise, payload);
    if (seq !== seqSup) return
    supRows.value = rowsOf(data);
    supTotal.value = totalOf(data, supRows.value);
  } catch (e) {
    if (seq !== seqSup) return
    supRows.value = [];
    supTotal.value = 0;
    supError.value = e.message || '督办加载失败';
  } finally {
    if (seq === seqSup) supLoading.value = false;
  }
}

async function loadDetail(kind) {
  const target = kind === 'study' ? studyDetail : bedDetail;
  detailLoading.value = true;
  try {
    const data = await callService(API.detail, { kind: kind, page: target.value.page, perPage: detailPerPage.value, batch: batch.value || '' });
    const rows = rowsOf(data);
    target.value = { rows: rows, total: totalOf(data, rows), page: target.value.page };
  } catch (e) {
    target.value = { rows: [], total: 0, page: target.value.page };
    if (kind === 'study') studyError.value = e.message || '明细加载失败';
    else matrixError.value = e.message || '明细加载失败';
    ElMessage.warning(e.message || '明细加载失败');
  } finally {
    detailLoading.value = false;
  }
}

async function onDetailTab(name) {
  if (name === 'study') {
    studyDetail.value.page = 1;
    await loadDetail('study');
  } else {
    bedDetail.value.page = 1;
    await loadDetail('bed');
  }
}

function onTrendMetric() {
  renderTrend();
}

function renderTrend() {
  if (!trendEl.value) return
  if (!trendChart) trendChart = echarts.init(trendEl.value);
  const batchesList = trendBatches.value;
  const series = trendCourses.value.map((course, idx) => {
    const palette = ['#1B5FA8', '#2E9E5B', '#D98A1F', '#7FB6E8', '#C24B4B', '#0B2A52'];
    return {
      name: shortCourse(course),
      type: 'line',
      smooth: true,
      connectNulls: false,
      symbolSize: 6,
      lineStyle: { width: 2, color: palette[idx % palette.length] },
      itemStyle: { color: palette[idx % palette.length] },
      data: batchesList.map((b) => {
        const hit = studyRows.value.find((r) => r.batch_name === b && r.course_name === course);
        return hit ? num(hit[trendMetric.value === 'chapter' ? 'chapter_rate' : 'quiz_rate']) : null
      })
    }
  });
  trendChart.setOption(
    {
      grid: { left: 44, right: 18, top: 12, bottom: 54 },
      tooltip: { trigger: 'axis', valueFormatter: (v) => (v === null ? '未上报' : v + '%') },
      legend: { type: 'scroll', bottom: 0, itemWidth: 12, itemHeight: 6, itemGap: 10, textStyle: { fontSize: 11, color: '#5B6B82' } },
      xAxis: {
        type: 'category',
        data: batchesList.map((b) => shortBatch(b)),
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        min: 50,
        max: 100,
        axisLabel: { formatter: '{value}%', color: '#5B6B82', fontSize: 11 },
        splitLine: { lineStyle: { color: '#EEF3FB' } }
      },
      series: series
    },
    true
  );
  trendChart.resize();
}

function observeChartSize() {
  if (typeof ResizeObserver === 'undefined' || !trendEl.value) return
  if (chartRO) chartRO.disconnect();
  chartRO = new ResizeObserver(() => {
    if (trendChart) trendChart.resize();
  });
  chartRO.observe(trendEl.value);
}

function resizeCharts() {
  if (trendChart) trendChart.resize();
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadBatches();
    await Promise.all([loadMatrix(), loadStudy(), loadAlerts(), loadSupervise(), loadDetail(detailTab.value)]);
    ElMessage.success('已刷新（批次与聚焦保持不变）');
  } catch (e) {
    ElMessage.warning(e.message || '刷新失败');
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  try {
    await loadBatches();
    await Promise.all([loadMatrix(), loadStudy(), loadAlerts(), loadSupervise(), loadDetail('bed')]);
  } catch (e) {
    ElMessage.warning(e.message || '初始化失败');
  }
  window.addEventListener('resize', resizeCharts);
  observeChartSize();
  setTimeout(resizeCharts, 200);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts);
  if (chartRO) chartRO.disconnect();
  chartRO = null;
  pauseAlert();
  if (trendChart) trendChart.dispose();
  trendChart = null;
});

return (_ctx, _cache) => {
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("section", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "abs-ctx__label" }, "继承批次", -1)),
          createVNode(_component_el_tag, {
            class: "abs-ctx__batch",
            effect: "plain"
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(batch.value || '无可用批次'), 1)
            ]),
            _: 1
          }),
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "abs-ctx__src" }, "来自迎新总览 · 页内不改时间窗", -1)),
          createElementVNode("span", _hoisted_5, [
            _cache[16] || (_cache[16] = createElementVNode("i", {
              class: "abs-dot",
              style: { background: '#1B5FA8' }
            }, null, -1)),
            createTextVNode(" 已上报 " + toDisplayString(matrixRows.value.length) + " 格 · " + toDisplayString(campusCount.value) + " 校区 × " + toDisplayString(batchCount.value) + " 批 ", 1)
          ]),
          (focusCampusLabel.value || focusCourse.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, [
                createTextVNode(" 聚焦：" + toDisplayString(focusCampusLabel.value || focusCourse.value) + " ", 1),
                createVNode(_component_el_button, {
                  class: "abs-link",
                  link: "",
                  onClick: clearFocus
                }, {
                  default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                    createTextVNode("清除", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock("span", _hoisted_7, "未设聚焦，全量口径"))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("span", _hoisted_9, [
            _cache[20] || (_cache[20] = createElementVNode("i", { class: "abs-stamp__dot" }, null, -1)),
            _cache[21] || (_cache[21] = createElementVNode("span", { class: "abs-stamp__k" }, "数据截至", -1)),
            createElementVNode("span", _hoisted_10, toDisplayString(dataAsOf.value || '—'), 1)
          ]),
          createVNode(_component_el_button, {
            class: "abs-btn abs-btn--ghost",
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
              _cache[22] || (_cache[22] = createElementVNode("span", null, "刷新", -1))
            ]),
            _: 1
          }, 8, ["loading"]),
          createVNode(_component_el_button, {
            class: "abs-btn abs-btn--ghost",
            onClick: _cache[0] || (_cache[0] = $event => (ruleOpen.value = true))
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(InfoFilled))
                ]),
                _: 1
              }),
              _cache[23] || (_cache[23] = createElementVNode("span", null, "口径", -1))
            ]),
            _: 1
          })
        ])
      ]),
      createElementVNode("section", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          _cache[29] || (_cache[29] = createStaticVNode("<div class=\"abs-card__head\" data-v-b75095ea><div class=\"abs-card__title\" data-v-b75095ea> 床位使用矩阵 <span class=\"abs-card__sub\" data-v-b75095ea>校区 × 批次 · 同批次同校区多行取最新一条 · 当前批次列高亮</span></div><div class=\"abs-legend\" data-v-b75095ea><span class=\"abs-legend__item\" data-v-b75095ea><i style=\"background:#C24B4B;\" data-v-b75095ea></i>使用率 &gt; 90%</span><span class=\"abs-legend__item\" data-v-b75095ea><i style=\"background:#D98A1F;\" data-v-b75095ea></i>60% ~ 90%</span><span class=\"abs-legend__item\" data-v-b75095ea><i style=\"background:#1B5FA8;\" data-v-b75095ea></i>&lt; 60%</span><span class=\"abs-legend__item\" data-v-b75095ea><i style=\"background:#B9C4D4;\" data-v-b75095ea></i>未上报</span></div></div>", 1)),
          createElementVNode("div", _hoisted_13, [
            (matrixLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_14, [...(_cache[24] || (_cache[24] = [
                  createElementVNode("span", { class: "abs-spinner" }, null, -1),
                  createElementVNode("span", null, "矩阵加载中…", -1)
                ]))]))
              : (matrixError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_15, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(matrixError.value), 1),
                    createVNode(_component_el_button, {
                      class: "abs-retry",
                      link: "",
                      onClick: loadMatrix
                    }, {
                      default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!matrixRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_16, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(InfoFilled))
                        ]),
                        _: 1
                      }),
                      _cache[27] || (_cache[27] = createElementVNode("span", null, "该批次没有床位上报", -1)),
                      createVNode(_component_el_button, {
                        class: "abs-retry",
                        link: "",
                        onClick: refreshAll
                      }, {
                        default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock("div", {
                      key: 3,
                      class: "abs-mx",
                      style: normalizeStyle(matrixStyle.value)
                    }, [
                      _cache[28] || (_cache[28] = createElementVNode("div", { class: "abs-mx__corner" }, "校区 \\ 批次", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(batchCols.value, (b) => {
                        return (openBlock(), createElementBlock("div", {
                          key: 'h-' + b.name,
                          class: normalizeClass(["abs-mx__head", { 'is-current': b.name === batch.value }]),
                          title: b.name
                        }, toDisplayString(b.short), 11, _hoisted_17))
                      }), 128)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(campusRows.value, (c) => {
                        return (openBlock(), createElementBlock(Fragment, {
                          key: 'r-' + c.id
                        }, [
                          createElementVNode("div", _hoisted_18, toDisplayString(c.label), 1),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(batchCols.value, (b) => {
                            return (openBlock(), createElementBlock("div", {
                              key: 'c-' + c.id + '-' + b.name,
                              class: normalizeClass(["abs-mx__cell", cellClass(c.id, b.name)]),
                              tabindex: cell(c.id, b.name) ? 0 : -1,
                              title: cellTitle(c, b),
                              onClick: $event => (onCell(c, b)),
                              onKeydown: withKeys($event => (onCell(c, b)), ["enter"])
                            }, [
                              (cell(c.id, b.name))
                                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                    createElementVNode("span", _hoisted_20, toDisplayString(fmtRate(cell(c.id, b.name).use_rate)) + "%", 1),
                                    createElementVNode("span", _hoisted_21, toDisplayString(fmt(cell(c.id, b.name).bed_used)) + " / " + toDisplayString(fmt(cell(c.id, b.name).bed_total)), 1)
                                  ], 64))
                                : (openBlock(), createElementBlock("span", _hoisted_22, "未上报"))
                            ], 42, _hoisted_19))
                          }), 128))
                        ], 64))
                      }), 128))
                    ], 4))
          ]),
          _cache[30] || (_cache[30] = createElementVNode("div", { class: "abs-card__foot" }, " 格内为使用率与「已入住 / 床位总数」；点格聚焦校区，再点取消；未上报格不参与告警与督办。 ", -1))
        ]),
        createElementVNode("div", _hoisted_23, [
          createElementVNode("div", _hoisted_24, [
            createElementVNode("div", _hoisted_25, [
              _cache[31] || (_cache[31] = createTextVNode(" 床位构成与两率 ", -1)),
              createElementVNode("span", _hoisted_26, toDisplayString(composeRow.value ? (composeRow.value.campus_label + ' · ' + composeRow.value.batch_name) : '未选对象'), 1)
            ]),
            createVNode(_component_el_button, {
              class: "abs-link",
              link: "",
              disabled: !campusRows.value.length,
              onClick: nextCampus
            }, {
              default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                createTextVNode("换校区", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ]),
          (composeLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_27, [...(_cache[33] || (_cache[33] = [
                createElementVNode("span", { class: "abs-spinner" }, null, -1),
                createElementVNode("span", null, "构成加载中…", -1)
              ]))]))
            : (!composeRow.value)
              ? (openBlock(), createElementBlock("div", _hoisted_28, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(InfoFilled))
                    ]),
                    _: 1
                  }),
                  _cache[35] || (_cache[35] = createElementVNode("span", null, "该校区本批次无上报", -1)),
                  createVNode(_component_el_button, {
                    class: "abs-retry",
                    link: "",
                    onClick: nextCampus
                  }, {
                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                      createTextVNode("换校区", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_29, [
                  createElementVNode("div", _hoisted_30, [
                    createElementVNode("div", _hoisted_31, [
                      _cache[36] || (_cache[36] = createElementVNode("span", { class: "abs-num__k" }, "床位总数", -1)),
                      createElementVNode("span", _hoisted_32, toDisplayString(fmt(composeRow.value.bed_total)), 1)
                    ]),
                    createElementVNode("div", _hoisted_33, [
                      _cache[37] || (_cache[37] = createElementVNode("span", { class: "abs-num__k" }, "已入住", -1)),
                      createElementVNode("span", _hoisted_34, toDisplayString(fmt(composeRow.value.bed_used)), 1)
                    ]),
                    createElementVNode("div", _hoisted_35, [
                      _cache[38] || (_cache[38] = createElementVNode("span", { class: "abs-num__k" }, "空闲（总数−已分配−维修）", -1)),
                      createElementVNode("span", _hoisted_36, toDisplayString(fmt(idleOf(composeRow.value))), 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_37, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(composeSegments.value, (seg) => {
                      return (openBlock(), createElementBlock("span", {
                        key: seg.key,
                        class: normalizeClass(["abs-bar__seg", { 'is-unreported': seg.unreported }]),
                        style: normalizeStyle({ width: seg.pct + '%', background: seg.color }),
                        title: seg.label + '：' + seg.text
                      }, null, 14, _hoisted_38))
                    }), 128))
                  ]),
                  createElementVNode("div", _hoisted_39, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(composeSegments.value, (seg) => {
                      return (openBlock(), createElementBlock("span", {
                        key: 'l-' + seg.key,
                        class: "abs-bar__lg"
                      }, [
                        createElementVNode("i", {
                          style: normalizeStyle({ background: seg.color })
                        }, null, 4),
                        createTextVNode(toDisplayString(seg.label) + " " + toDisplayString(seg.text), 1)
                      ]))
                    }), 128))
                  ]),
                  createElementVNode("div", _hoisted_40, [
                    createElementVNode("div", _hoisted_41, [
                      createElementVNode("div", {
                        class: "abs-rate__ring",
                        style: normalizeStyle({ background: ringOf(composeRow.value.use_rate) })
                      }, [
                        createElementVNode("span", null, toDisplayString(fmt(composeRow.value.use_rate)) + "%", 1)
                      ], 4),
                      _cache[39] || (_cache[39] = createElementVNode("span", { class: "abs-rate__k" }, "使用率", -1))
                    ]),
                    createElementVNode("div", _hoisted_42, [
                      createElementVNode("div", {
                        class: "abs-rate__ring",
                        style: normalizeStyle({ background: ringOf(composeRow.value.in_rate, false) })
                      }, [
                        createElementVNode("span", null, toDisplayString(composeRow.value.in_rate === null || composeRow.value.in_rate === undefined ? '未上报' : fmt(composeRow.value.in_rate) + '%'), 1)
                      ], 4),
                      _cache[40] || (_cache[40] = createElementVNode("span", { class: "abs-rate__k" }, "入住率", -1))
                    ])
                  ]),
                  createElementVNode("div", _hoisted_43, [
                    createVNode(_component_el_tag, {
                      size: "small",
                      type: "info",
                      effect: "plain"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("已分配 " + toDisplayString(unreported(composeRow.value.bed_alloc)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_tag, {
                      size: "small",
                      type: "info",
                      effect: "plain"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("空闲 " + toDisplayString(unreported(composeRow.value.bed_idle)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_tag, {
                      size: "small",
                      type: "info",
                      effect: "plain"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("维修 " + toDisplayString(unreported(composeRow.value.bed_repair)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_tag, {
                      size: "small",
                      effect: "plain"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" 空闲=总数−已分配−维修：" + toDisplayString(fmt(composeRow.value.bed_total)) + "−" + toDisplayString(fmt(composeRow.value.bed_alloc)) + "−" + toDisplayString(fmt(composeRow.value.bed_repair)), 1)
                      ]),
                      _: 1
                    })
                  ])
                ]))
        ])
      ]),
      createElementVNode("section", _hoisted_44, [
        createElementVNode("div", _hoisted_45, [
          createElementVNode("div", _hoisted_46, [
            createElementVNode("div", _hoisted_47, [
              _cache[41] || (_cache[41] = createTextVNode(" 课程学习进度 ", -1)),
              createElementVNode("span", _hoisted_48, toDisplayString(batch.value) + " · " + toDisplayString(currentStudy.value.length) + " 门 · 章节完成率升序（掉队课在前）", 1)
            ]),
            createVNode(_component_el_button, {
              class: "abs-link",
              link: "",
              onClick: _cache[1] || (_cache[1] = $event => (studyScope.value = studyScope.value === 'current' ? 'all' : 'current'))
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(studyScope.value === 'current' ? '看全部批次' : '只看本期'), 1)
              ]),
              _: 1
            })
          ]),
          (studyLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_49, [...(_cache[42] || (_cache[42] = [
                createElementVNode("span", { class: "abs-spinner" }, null, -1),
                createElementVNode("span", null, "学习数据加载中…", -1)
              ]))]))
            : (studyError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_50, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  createElementVNode("span", null, toDisplayString(studyError.value), 1),
                  createVNode(_component_el_button, {
                    class: "abs-retry",
                    link: "",
                    onClick: loadStudy
                  }, {
                    default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!visibleStudy.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_51, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(InfoFilled))
                      ]),
                      _: 1
                    }),
                    _cache[45] || (_cache[45] = createElementVNode("span", null, "本批次没有课程统计", -1)),
                    createVNode(_component_el_button, {
                      class: "abs-retry",
                      link: "",
                      onClick: _cache[2] || (_cache[2] = $event => (studyScope.value = 'all'))
                    }, {
                      default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                        createTextVNode("看全部批次", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_52, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(visibleStudy.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.batch_name + '|' + row.course_name,
                        class: normalizeClass(["abs-bars__row", { 'is-focus': focusCourse.value === row.course_name, 'is-alert': isChapterAlert(row) }]),
                        tabindex: "0",
                        onClick: $event => (onCourse(row)),
                        onKeydown: withKeys($event => (onCourse(row)), ["enter"])
                      }, [
                        createElementVNode("div", _hoisted_54, [
                          createElementVNode("span", {
                            class: "abs-bars__name",
                            title: row.course_name
                          }, [
                            createTextVNode(toDisplayString(shortCourse(row.course_name)) + " ", 1),
                            (row.batch_name === batch.value)
                              ? (openBlock(), createElementBlock("em", _hoisted_56, "本期"))
                              : createCommentVNode("", true)
                          ], 8, _hoisted_55),
                          createElementVNode("span", {
                            class: "abs-bars__val",
                            style: normalizeStyle({ color: chapterColor(row) })
                          }, toDisplayString(fmt(row.chapter_rate)) + "%", 5)
                        ]),
                        createElementVNode("div", _hoisted_57, [
                          createElementVNode("span", {
                            class: "abs-bars__fill",
                            style: normalizeStyle({ width: pct(row.chapter_rate), background: chapterGrad(row) })
                          }, null, 4),
                          (isChapterAlert(row))
                            ? (openBlock(), createElementBlock("span", _hoisted_58, "章节 < 80%"))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", _hoisted_59, [
                          createElementVNode("span", null, "批次 " + toDisplayString(row.batch_name), 1),
                          createElementVNode("span", null, "学习 " + toDisplayString(fmt(row.study_n)), 1),
                          createElementVNode("span", null, "测验 " + toDisplayString(fmt(row.quiz_rate)) + "%", 1),
                          createElementVNode("span", null, "结业 " + toDisplayString(row.finish_rate === null || row.finish_rate === undefined ? '未上报' : fmt(row.finish_rate) + '%'), 1)
                        ])
                      ], 42, _hoisted_53))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_60, [
          createElementVNode("div", _hoisted_61, [
            _cache[48] || (_cache[48] = createElementVNode("div", { class: "abs-card__title" }, [
              createTextVNode(" 学习达成趋势 "),
              createElementVNode("span", { class: "abs-card__sub" }, "课程 × 批次 · 多序列")
            ], -1)),
            createVNode(_component_el_radio_group, {
              modelValue: trendMetric.value,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((trendMetric).value = $event)),
              size: "small",
              class: "abs-seg",
              onChange: onTrendMetric
            }, {
              default: withCtx(() => [
                createVNode(_component_el_radio_button, { label: "chapter" }, {
                  default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                    createTextVNode("章节完成率", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_radio_button, { label: "quiz" }, {
                  default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                    createTextVNode("测验通过率", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_62, [
            (studyLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_63, [...(_cache[49] || (_cache[49] = [
                  createElementVNode("span", { class: "abs-spinner" }, null, -1),
                  createElementVNode("span", null, "趋势加载中…", -1)
                ]))]))
              : (!trendBatches.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_64, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(InfoFilled))
                      ]),
                      _: 1
                    }),
                    _cache[50] || (_cache[50] = createElementVNode("span", null, "没有可绘制的批次截面", -1))
                  ]))
                : createCommentVNode("", true),
            withDirectives(createElementVNode("div", {
              ref_key: "trendEl",
              ref: trendEl,
              class: "abs-chart__canvas"
            }, null, 512), [
              [vShow, !studyLoading.value && trendBatches.value.length]
            ])
          ]),
          _cache[51] || (_cache[51] = createElementVNode("div", { class: "abs-card__foot" }, "折线按课程分组，横轴为批次序号；切换章节/测验只在前端重绘，不重复请求服务。", -1))
        ])
      ]),
      createElementVNode("section", _hoisted_65, [
        createElementVNode("div", _hoisted_66, [
          _cache[54] || (_cache[54] = createElementVNode("div", { class: "abs-card__title" }, [
            createTextVNode(" 越限告警 "),
            createElementVNode("span", { class: "abs-card__sub" }, "床位 >90% 或 <60% · 章节 <80% · 结业 <70%（空值不判）")
          ], -1)),
          createElementVNode("div", _hoisted_67, [
            createElementVNode("span", _hoisted_68, "床位 " + toDisplayString(bedAlerts.value.length), 1),
            createElementVNode("span", _hoisted_69, "学习 " + toDisplayString(studyAlerts.value.length), 1),
            createVNode(_component_el_button, {
              class: "abs-link",
              link: "",
              disabled: alerts.value.length < 2,
              onClick: _cache[4] || (_cache[4] = $event => (stepAlert(-1)))
            }, {
              default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                createTextVNode("上一张", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              class: "abs-link",
              link: "",
              disabled: alerts.value.length < 2,
              onClick: _cache[5] || (_cache[5] = $event => (stepAlert(1)))
            }, {
              default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                createTextVNode("下一张", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        (alertLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_70, [...(_cache[55] || (_cache[55] = [
              createElementVNode("span", { class: "abs-spinner" }, null, -1),
              createElementVNode("span", null, "告警加载中…", -1)
            ]))]))
          : (alertError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_71, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(alertError.value), 1),
                createVNode(_component_el_button, {
                  class: "abs-retry",
                  link: "",
                  onClick: loadAlerts
                }, {
                  default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!alerts.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_72, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(InfoFilled))
                    ]),
                    _: 1
                  }),
                  _cache[58] || (_cache[58] = createElementVNode("span", null, "四条阈值均未命中，本批次无越限项", -1)),
                  createVNode(_component_el_button, {
                    class: "abs-retry",
                    link: "",
                    onClick: refreshAll
                  }, {
                    default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", {
                  key: 3,
                  class: "abs-alerts",
                  onMouseenter: pauseAlert,
                  onMouseleave: resumeAlert
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(alerts.value, (a, i) => {
                    return (openBlock(), createElementBlock("article", {
                      key: a.alert_type + '|' + a.batch_name + '|' + a.object_name + '|' + a.metric_label,
                      class: normalizeClass(["abs-alert", [alertClass(a), { 'is-active': i === alertActive.value }]]),
                      ref_for: true,
                      ref: (el) => setAlertRef(el, i),
                      tabindex: "0",
                      onClick: $event => (onAlert(a)),
                      onKeydown: withKeys($event => (onAlert(a)), ["enter"])
                    }, [
                      createElementVNode("div", _hoisted_74, [
                        createElementVNode("span", _hoisted_75, toDisplayString(a.alert_type === 'bed' ? '床位' : '学习'), 1),
                        createElementVNode("span", {
                          class: "abs-alert__name",
                          title: a.object_name
                        }, toDisplayString(shortCourse(a.object_name)), 9, _hoisted_76)
                      ]),
                      createElementVNode("div", _hoisted_77, [
                        createTextVNode(toDisplayString(a.metric_label) + " ", 1),
                        createElementVNode("b", null, toDisplayString(fmt(a.metric_value)) + "%", 1)
                      ]),
                      createElementVNode("div", _hoisted_78, "阈值 " + toDisplayString(a.threshold) + "% · 缺口 " + toDisplayString(fmt(a.gap_n)) + " 点 · " + toDisplayString(a.batch_name), 1)
                    ], 42, _hoisted_73))
                  }), 128))
                ], 32))
      ]),
      createElementVNode("section", _hoisted_79, [
        createElementVNode("div", _hoisted_80, [
          _cache[59] || (_cache[59] = createElementVNode("div", { class: "abs-card__title" }, [
            createTextVNode(" 督办清单 "),
            createElementVNode("span", { class: "abs-card__sub" }, "告警去重到对象 · 缺口降序 · 只读不写宿舍/学习业务表")
          ], -1)),
          createElementVNode("span", _hoisted_81, toDisplayString(supTotal.value) + " 个对象", 1)
        ]),
        (supLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_82, [...(_cache[60] || (_cache[60] = [
              createElementVNode("span", { class: "abs-spinner" }, null, -1),
              createElementVNode("span", null, "督办加载中…", -1)
            ]))]))
          : (supError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_83, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(supError.value), 1),
                createVNode(_component_el_button, {
                  class: "abs-retry",
                  link: "",
                  onClick: loadSupervise
                }, {
                  default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!supRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_84, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(InfoFilled))
                    ]),
                    _: 1
                  }),
                  _cache[63] || (_cache[63] = createElementVNode("span", null, "四条阈值均未命中，无督办项", -1)),
                  createVNode(_component_el_button, {
                    class: "abs-retry",
                    link: "",
                    onClick: refreshAll
                  }, {
                    default: withCtx(() => [...(_cache[62] || (_cache[62] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createVNode(_component_el_table, {
                    class: "abs-table",
                    data: supRows.value,
                    size: "small",
                    "row-key": supKey,
                    onRowClick: onSupRow
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        label: "对象",
                        "min-width": "200"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: "abs-cell__main",
                            title: row.object_name
                          }, toDisplayString(shortCourse(row.object_name)), 9, _hoisted_85)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "类型",
                        width: "86"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            type: row.object_type === 'bed' ? 'warning' : 'info'
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.object_type === 'bed' ? '校区' : '课程'), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "批次",
                        prop: "batch_name",
                        width: "150",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "命中",
                        width: "72",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.hit_n), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "最大缺口(点)",
                        width: "112",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", _hoisted_86, toDisplayString(fmt(row.worst_gap)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "建议动作",
                        width: "96"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            size: "small",
                            type: row.object_type === 'bed' ? 'warning' : 'success',
                            effect: "plain"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.advice), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "150",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            class: "abs-link",
                            link: "",
                            onClick: withModifiers($event => (openAdvice(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                              createTextVNode("建议", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            class: "abs-link",
                            link: "",
                            onClick: withModifiers(goOverview, ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                              createTextVNode("看总览", -1)
                            ]))]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  createElementVNode("div", _hoisted_87, [
                    createVNode(_component_el_pagination, {
                      "current-page": supPage.value,
                      "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((supPage).value = $event)),
                      "page-size": supPerPage.value,
                      total: supTotal.value,
                      layout: "total, prev, pager, next",
                      background: "",
                      small: "",
                      onCurrentChange: loadSupervise
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ], 64))
      ]),
      createElementVNode("section", _hoisted_88, [
        createElementVNode("div", _hoisted_89, [
          _cache[66] || (_cache[66] = createElementVNode("div", { class: "abs-card__title" }, [
            createTextVNode(" 统计明细 "),
            createElementVNode("span", { class: "abs-card__sub" }, "床位构成与课程学习原始上报行 · 未上报列按口径显示")
          ], -1)),
          createElementVNode("span", _hoisted_90, "每页 " + toDisplayString(detailPerPage.value) + " 条", 1)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: detailTab.value,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((detailTab).value = $event)),
          class: "abs-tabs",
          onTabChange: onDetailTab
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "床位构成明细",
              name: "bed"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table, {
                  class: "abs-table",
                  data: bedDetail.value.rows,
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "批次",
                      prop: "batch_name",
                      width: "150",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      label: "校区",
                      prop: "item_name",
                      width: "110"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "床位总数",
                      width: "96",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(fmt(row.bed_total)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "已分配",
                      width: "96",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(unreported(row.bed_alloc)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "已入住",
                      width: "96",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(fmt(row.bed_used)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "未入住(推导)",
                      width: "112",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(fmt(idleOf(row))), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "维修",
                      width: "90",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(unreported(row.bed_repair)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "使用率",
                      width: "94",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(fmt(row.use_rate)) + "%", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "入住率",
                      width: "94",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(row.in_rate === null || row.in_rate === undefined ? '未上报' : fmt(row.in_rate) + '%'), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                createElementVNode("div", _hoisted_91, [
                  createVNode(_component_el_pagination, {
                    "current-page": bedDetail.value.page,
                    "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((bedDetail.value.page) = $event)),
                    "page-size": detailPerPage.value,
                    total: bedDetail.value.total,
                    layout: "total, prev, pager, next",
                    background: "",
                    small: "",
                    onCurrentChange: _cache[8] || (_cache[8] = $event => (loadDetail('bed')))
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "课程学习明细",
              name: "study"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table, {
                  class: "abs-table",
                  data: studyDetail.value.rows,
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "批次",
                      prop: "batch_name",
                      width: "150",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      label: "课程",
                      "min-width": "220",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(shortCourse(row.item_name)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学习人数",
                      width: "104",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(fmt(row.study_n)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "章节完成率",
                      width: "116",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(fmt(row.chapter_rate)) + "%", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "测验通过率",
                      width: "116",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(fmt(row.quiz_rate)) + "%", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "结业率",
                      width: "100",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(row.finish_rate === null || row.finish_rate === undefined ? '未上报' : fmt(row.finish_rate) + '%'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "未学习人数",
                      width: "116",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(unreported(row.unstudy_n)), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                createElementVNode("div", _hoisted_92, [
                  createVNode(_component_el_pagination, {
                    "current-page": studyDetail.value.page,
                    "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((studyDetail.value.page) = $event)),
                    "page-size": detailPerPage.value,
                    total: studyDetail.value.total,
                    layout: "total, prev, pager, next",
                    background: "",
                    small: "",
                    onCurrentChange: _cache[10] || (_cache[10] = $event => (loadDetail('study')))
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: adviceOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((adviceOpen).value = $event)),
      title: "督办建议",
      width: "520px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "abs-btn abs-btn--ghost",
          onClick: _cache[12] || (_cache[12] = $event => (adviceOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[68] || (_cache[68] = [
            createTextVNode("关闭", -1)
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
                createVNode(_component_el_descriptions_item, { label: "对象" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.object_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "类型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.object_type === 'bed' ? '校区床位' : '入学教育课程'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "批次" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.batch_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "命中条数" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.hit_n) + " 条", 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "最大缺口" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmt(adviceRow.value.worst_gap)) + " 点", 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "建议动作" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(adviceRow.value.advice), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "口径" }, {
                  default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                    createTextVNode("按四条越限阈值自动生成；本页只读，不改宿舍与学习业务表。", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: ruleOpen.value,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((ruleOpen).value = $event)),
      title: "口径与数据边界",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "abs-btn abs-btn--ghost",
          onClick: _cache[14] || (_cache[14] = $event => (ruleOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[75] || (_cache[75] = [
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
            createVNode(_component_el_descriptions_item, { label: "床位去重" }, {
              default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                createTextVNode("同批次同校区唯一一行（36 行 = 12 批 × 3 校区）；若出现多行取 `MAX(stat_no)` 最新一条，避免重复计数。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "学习归并" }, {
              default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                createTextVNode("同批次同课程取 `MAX(stat_time)` 最新快照一条：人数、三率、未学习同取该行，不求和、不取均值。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "构成公式" }, {
              default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                createTextVNode("构成四段 = 已入住 / 已分配未入住 / 空闲 / 维修；空闲 = 床位总数 − 已分配 − 维修（四段之和 = 总数）。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "四条阈值" }, {
              default: withCtx(() => [...(_cache[72] || (_cache[72] = [
                createTextVNode("床位使用率 >90% 或 <60%；章节完成率 <80%；结业率 <70%（空值不判）。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "数据截至" }, {
              default: withCtx(() => [...(_cache[73] || (_cache[73] = [
                createTextVNode("取本页主表 M22 全表 `MAX(stat_time)`（2026-11-19 18:00）；M21 各自快照时间不参与页头时点。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "批次来源" }, {
              default: withCtx(() => [...(_cache[74] || (_cache[74] = [
                createTextVNode("由迎新总览页签传入 `?batch=`，页内不另设时间窗。", -1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b75095ea"]]);

export { Page, Page as default };
