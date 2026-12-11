const { reactive, ref, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, normalizeClass, createTextVNode, toDisplayString, withCtx, Fragment, renderList, createBlock, createCommentVNode, normalizeStyle, resolveDynamicComponent, isRef, unref, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "esd",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "esd-top" };
const _hoisted_3 = { class: "esd-top__win" };
const _hoisted_4 = { class: "esd-top__right" };
const _hoisted_5 = { class: "esd-top__time" };
const _hoisted_6 = { class: "esd-body" };
const _hoisted_7 = {
  key: 1,
  class: "esd-link__none"
};
const _hoisted_8 = ["disabled"];
const _hoisted_9 = {
  key: 0,
  class: "esd-kpierr"
};
const _hoisted_10 = {
  class: "esd-kpis",
  "aria-label": "关键指标"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "esd-kpi__label" };
const _hoisted_13 = { class: "esd-kpi__value" };
const _hoisted_14 = { class: "esd-kpi__sub" };
const _hoisted_15 = { class: "esd-card esd-card--trend" };
const _hoisted_16 = { class: "esd-card__head" };
const _hoisted_17 = {
  class: "esd-seg",
  role: "group",
  "aria-label": "时间窗预设"
};
const _hoisted_18 = { class: "esd-card__body" };
const _hoisted_19 = {
  key: 0,
  class: "esd-veil is-loading"
};
const _hoisted_20 = {
  key: 1,
  class: "esd-veil is-error"
};
const _hoisted_21 = {
  key: 2,
  class: "esd-veil is-empty"
};
const _hoisted_22 = { class: "esd-row" };
const _hoisted_23 = { class: "esd-card esd-card--struct" };
const _hoisted_24 = { class: "esd-card__body" };
const _hoisted_25 = {
  key: 0,
  class: "esd-veil is-loading"
};
const _hoisted_26 = {
  key: 1,
  class: "esd-veil is-error"
};
const _hoisted_27 = {
  key: 2,
  class: "esd-veil is-empty"
};
const _hoisted_28 = { class: "esd-card__foot" };
const _hoisted_29 = { class: "esd-card esd-card--rank" };
const _hoisted_30 = { class: "esd-card__body" };
const _hoisted_31 = {
  key: 0,
  class: "esd-veil is-loading"
};
const _hoisted_32 = {
  key: 1,
  class: "esd-veil is-error"
};
const _hoisted_33 = {
  key: 2,
  class: "esd-veil is-empty"
};
const _hoisted_34 = { class: "esd-card esd-card--detail" };
const _hoisted_35 = { class: "esd-card__head" };
const _hoisted_36 = { class: "esd-card__hint" };
const _hoisted_37 = { class: "esd-tablewrap" };
const _hoisted_38 = {
  key: 0,
  class: "esd-tableload"
};
const _hoisted_39 = { class: "esd-sub" };
const _hoisted_40 = { class: "esd-sub__head" };
const _hoisted_41 = ["onClick"];
const _hoisted_42 = { class: "esd-course-name" };
const _hoisted_43 = {
  key: 1,
  class: "esd-tableerr"
};
const _hoisted_44 = { class: "esd-card__foot esd-card__foot--pager" };
const _hoisted_45 = { class: "esd-dialog__hint" };
const DETAIL_PER = 10;
const formTable = 'lc_course_6beil8';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Download, Document, CircleCheck, Warning, DataAnalysis  } = window.ElementPlusIconsVue || {};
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
  kpi: '/api/lc/data-service/lc_course_6beil8_edu_study_dashboard_kpi',
  trend: '/api/lc/data-service/lc_course_6beil8_edu_study_dashboard_trend',
  structure: '/api/lc/data-service/lc_course_6beil8_edu_study_dashboard_structure',
  ranking: '/api/lc/data-service/lc_course_6beil8_edu_study_dashboard_ranking',
  detail: '/api/lc/data-service/lc_course_6beil8_edu_study_dashboard_detail',
  options: '/api/lc/data-service/lc_course_6beil8_edu_study_dashboard_options'
};

const TONE = {
  primary: '#1B5FA8',
  success: '#2E9E5B',
  warning: '#D98A1F',
  danger: '#C24B4B',
  muted: '#5B6B82'};
const STATUS_TONE = {
  草稿: '#5B6B82',
  待审核: '#D98A1F',
  已上架: '#2E9E5B',
  已下架: '#C24B4B'
};

const appId = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = typeof window !== 'undefined' && window.location.pathname.match(/^\/app\/([^/]+)\//);
  return hit ? hit[1] : ''
})();

const kpi = reactive({
  course_total: 0,
  online_cnt: 0,
  pending_cnt: 0,
  ready_courses: 0,
  ready_rate: 0,
  pass_ready: 0,
  chapter_total: 0,
  quiz_total: 0
});
const dataTime = ref('');
const refreshing = ref(false);
const win = reactive({ start: '', end: '' });
const winMode = ref('all');
const filters = reactive({ courseType: '', shelfStatus: '', courseId: '', incomplete: '' });
const courseLabel = ref('');

const options = reactive({ courseType: [], shelfStatus: [] });
const trendRows = ref([]);
const structRows = ref([]);
const rankRows = ref([]);
const detailRows = ref([]);
const detailTotal = ref(0);
const detailPage = ref(1);
const detailPerPage = DETAIL_PER;
const expandedKeys = ref([]);

const kpiLoading = ref(false);
const trendLoading = ref(false);
const structLoading = ref(false);
const rankLoading = ref(false);
const detailLoading = ref(false);
const exporting = ref(false);
const kpiError = ref('');
const trendError = ref('');
const structError = ref('');
const rankError = ref('');
const detailError = ref('');

const formOpen = ref(false);
const formMode = ref('view');
const formId = ref('');
const formPath = computed(() => {
  const base = '/dynamic/' + formTable + '/form';
  return appId ? '/app/' + appId + base : base
});

const trendEl = ref(null);
const structEl = ref(null);
const rankEl = ref(null);
let trendChart = null;
let structChart = null;
let rankChart = null;
let seq = 0;
let detailSeq = 0;

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}
function fmtRate(part, all) {
  const a = num(all);
  if (!a) return '—'
  return (num(part) * 100 / a).toFixed(1) + '%'
}
function statusStyle(name) {
  const color = STATUS_TONE[name] || TONE.muted;
  return { color, borderColor: color + '55', background: color + '14' }
}
function readyStyle(row) {
  const ok = num(row.ready) === 1;
  const color = ok ? TONE.success : TONE.danger;
  return { color, borderColor: color + '55', background: color + '14' }
}
function nowText() {
  const d = new Date();
  const p = (v) => (v < 10 ? '0' + v : '' + v);
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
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
function baseParams() {
  const p = { page: 1, perPage: 200 };
  if (filters.courseType) p.courseType = filters.courseType;
  if (filters.shelfStatus) p.shelfStatus = filters.shelfStatus;
  if (filters.incomplete) p.incomplete = filters.incomplete;
  if (win.start) p.startDate = win.start;
  if (win.end) p.endDate = win.end;
  return p
}

const typeOptions = computed(() => options.courseType || []);
computed(() => options.shelfStatus || []);
function optionLabel(list, value) {
  const hit = (list || []).find((o) => String(o.value) === String(value));
  return hit ? hit.label : ''
}
function statusIdOf(name) {
  const hit = (options.shelfStatus || []).find((o) => o.label === name);
  return hit ? hit.value : ''
}
function typeIdOf(name) {
  const hit = (options.courseType || []).find((o) => o.label === name);
  return hit ? hit.value : ''
}

const activeTags = computed(() => {
  const tags = [];
  if (filters.courseType) tags.push({ key: 'courseType', label: '类型：' + (optionLabel(options.courseType, filters.courseType) || filters.courseType) });
  if (filters.shelfStatus) tags.push({ key: 'shelfStatus', label: '状态：' + (optionLabel(options.shelfStatus, filters.shelfStatus) || filters.shelfStatus) });
  if (filters.courseId) tags.push({ key: 'courseId', label: '课程：' + (courseLabel.value || '已选课程') });
  if (filters.incomplete) tags.push({ key: 'incomplete', label: '配题未齐' });
  return tags
});

const kpiCards = computed(() => {
  const total = num(kpi.course_total);
  return [
    {
      key: 'total',
      label: '课程总数',
      value: total ? String(total) : '—',
      sub: '结业分值齐备 ' + num(kpi.pass_ready) + '/' + total + ' · ' + fmtRate(kpi.pass_ready, total),
      tone: TONE.primary,
      icon: Document,
      dim: 'total',
      on: !filters.courseType && !filters.shelfStatus && !filters.courseId && !filters.incomplete
    },
    {
      key: 'online',
      label: '已上架',
      value: num(kpi.online_cnt) ? String(num(kpi.online_cnt)) : '—',
      sub: '占全部 ' + fmtRate(kpi.online_cnt, total),
      tone: TONE.success,
      icon: CircleCheck,
      dim: 'online',
      on: !!filters.shelfStatus && filters.shelfStatus === statusIdOf('已上架')
    },
    {
      key: 'pending',
      label: '待审核',
      value: num(kpi.pending_cnt) ? String(num(kpi.pending_cnt)) : '—',
      sub: '配题齐备 ' + num(kpi.ready_courses) + ' 门待放行',
      tone: TONE.warning,
      icon: Warning,
      dim: 'pending',
      on: !!filters.shelfStatus && filters.shelfStatus === statusIdOf('待审核')
    },
    {
      key: 'ready',
      label: '配题完备率',
      value: total ? num(kpi.ready_rate).toFixed(1) + '%' : '—',
      sub: num(kpi.ready_courses) + '/' + total + ' 门 测验数≥章节数',
      tone: TONE.danger,
      icon: DataAnalysis,
      dim: 'ready',
      on: filters.incomplete === '1'
    }
  ]
});

async function loadKpi(cur, params) {
  kpiLoading.value = true;
  kpiError.value = '';
  try {
    const data = await callService(API.kpi, params);
    if (cur !== seq) return
    const row = rowsOf(data)[0] || {};
    Object.keys(kpi).forEach((k) => { kpi[k] = num(row[k]); });
    if (row.ready_rate !== undefined) kpi.ready_rate = num(row.ready_rate);
    dataTime.value = row.data_time || nowText();
  } catch (e) {
    if (cur === seq) kpiError.value = '指标加载失败：' + (e.message || '服务异常');
  } finally {
    if (cur === seq) kpiLoading.value = false;
  }
}

async function loadTrend(cur, params) {
  trendLoading.value = true;
  trendError.value = '';
  try {
    const data = await callService(API.trend, params);
    if (cur !== seq) return
    trendRows.value = rowsOf(data);
    renderTrend();
  } catch (e) {
    if (cur === seq) trendError.value = '趋势加载失败：' + (e.message || '服务异常');
  } finally {
    if (cur === seq) trendLoading.value = false;
  }
}

async function loadStructure(cur, params) {
  structLoading.value = true;
  structError.value = '';
  try {
    const data = await callService(API.structure, params);
    if (cur !== seq) return
    structRows.value = rowsOf(data);
    renderStructure();
  } catch (e) {
    if (cur === seq) structError.value = '结构加载失败：' + (e.message || '服务异常');
  } finally {
    if (cur === seq) structLoading.value = false;
  }
}

async function loadRanking(cur, params) {
  rankLoading.value = true;
  rankError.value = '';
  try {
    const data = await callService(API.ranking, params);
    if (cur !== seq) return
    rankRows.value = rowsOf(data);
    renderRanking();
  } catch (e) {
    if (cur === seq) rankError.value = '排名加载失败：' + (e.message || '服务异常');
  } finally {
    if (cur === seq) rankLoading.value = false;
  }
}

async function loadDetail(page) {
  const cur = ++detailSeq;
  if (page) detailPage.value = page;
  detailLoading.value = true;
  detailError.value = '';
  const p = baseParams();
  p.page = detailPage.value;
  p.perPage = detailPerPage;
  if (filters.courseId) p.courseKey = filters.courseId;
  try {
    const data = await callService(API.detail, p);
    if (cur !== detailSeq) return
    detailRows.value = rowsOf(data);
    detailTotal.value = totalOf(data);
    if (filters.courseId && detailRows.value.length) {
      expandedKeys.value = [String(detailRows.value[0].course_id)];
    } else if (!filters.courseId) {
      expandedKeys.value = [];
    }
  } catch (e) {
    if (cur === detailSeq) detailError.value = '明细加载失败：' + (e.message || '服务异常');
  } finally {
    if (cur === detailSeq) detailLoading.value = false;
  }
}

async function loadOptions() {
  try {
    const data = await callService(API.options, { page: 1, perPage: 50 });
    const rows = rowsOf(data);
    options.courseType = rows.filter((r) => r.kind === 'courseType');
    options.shelfStatus = rows.filter((r) => r.kind === 'shelfStatus');
  } catch (e) {
    options.courseType = [];
    options.shelfStatus = [];
  }
}

async function reloadAll(byUser) {
  const cur = ++seq;
  if (byUser) refreshing.value = true;
  const params = baseParams();
  await Promise.all([loadKpi(cur, params), loadTrend(cur, params), loadStructure(cur, params), loadRanking(cur, params)]);
  await loadDetail(1);
  if (byUser) {
    refreshing.value = false;
    ElMessage.success('已按当前口径刷新');
  }
}

function onWindowChange() {
  if (win.start && win.end && win.start > win.end) {
    const t = win.start;
    win.start = win.end;
    win.end = t;
    ElMessage.warning('起止已互换');
  }
  winMode.value = win.start || win.end ? 'custom' : 'all';
  reloadAll();
}
function resetWindow() {
  win.start = '';
  win.end = '';
  winMode.value = 'all';
  reloadAll();
}
function setWin(mode) {
  if (mode === 'all') {
    winMode.value = 'all';
    win.start = '';
    win.end = '';
    reloadAll();
    return
  }
  winMode.value = '3m';
  const last = trendRows.value.length ? String(trendRows.value[trendRows.value.length - 1].ym) : '';
  const base = last ? new Date(last + '-01T00:00:00') : new Date();
  const start = new Date(base.getFullYear(), base.getMonth() - 2, 1);
  const end = new Date(base.getFullYear(), base.getMonth() + 1, 0);
  const fmt = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  win.start = fmt(start);
  win.end = fmt(end);
  reloadAll();
}
function onFilterChange() {
  reloadAll();
}

function pickKpi(card) {
  if (card.dim === 'total') {
    filters.courseType = '';
    filters.shelfStatus = '';
    filters.courseId = '';
    filters.incomplete = '';
  } else if (card.dim === 'online' || card.dim === 'pending') {
    filters.incomplete = '';
    filters.courseId = '';
    courseLabel.value = '';
    const id = card.dim === 'online' ? statusIdOf('已上架') : statusIdOf('待审核');
    filters.shelfStatus = filters.shelfStatus === id ? '' : id;
  } else if (card.dim === 'ready') {
    filters.courseId = '';
    courseLabel.value = '';
    filters.incomplete = filters.incomplete ? '' : '1';
  }
  reloadAll();
}

function pickCell(typeName, statusName, cnt) {
  if (!num(cnt)) return
  const typeId = typeIdOf(typeName);
  const statusId = statusIdOf(statusName);
  if (filters.courseType === typeId && filters.shelfStatus === statusId) {
    filters.courseType = '';
    filters.shelfStatus = '';
  } else {
    filters.courseType = typeId;
    filters.shelfStatus = statusId;
  }
  filters.courseId = '';
  courseLabel.value = '';
  filters.incomplete = '';
  reloadAll();
}

function highlightCourseCell(row) {
  if (!structChart || structChart.isDisposed()) return
  const types = typeNames();
  const statuses = statusNames();
  const xi = statuses.indexOf(row.shelf_status_name);
  const yi = types.indexOf(row.course_type_name);
  structChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
  if (xi >= 0 && yi >= 0) {
    structChart.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: xi * types.length + yi });
  }
}

function pickCourse(row) {
  if (!row || !row.course_id) return
  const same = String(filters.courseId) === String(row.course_id);
  filters.courseId = same ? '' : String(row.course_id);
  courseLabel.value = same ? '' : (row.course_name || row.course_no);
  highlightCourseCell(row);
  loadDetail(1);
}

function removeTag(tag) {
  if (tag.key === 'courseId') {
    filters.courseId = '';
    courseLabel.value = '';
  } else {
    filters[tag.key] = '';
  }
  reloadAll();
}

function clearFilters() {
  filters.courseType = '';
  filters.shelfStatus = '';
  filters.courseId = '';
  filters.incomplete = '';
  courseLabel.value = '';
  win.start = '';
  win.end = '';
  winMode.value = 'all';
  reloadAll();
}

function chaptersOf(row) {
  const raw = row && row.chapters_json ? String(row.chapters_json) : '';
  if (!raw) return []
  return raw.split(';;').map((seg) => {
    const parts = seg.split('|');
    return { no: parts[0] || '—', title: parts[1] || '（未填章节标题）', duration: parts[2] ? parts[2] + ' 学时' : '0 学时' }
  })
}

function onDetailRowClick(row, column) {
  if (!row || !row.course_id) return
  const key = String(row.course_id);
  const at = expandedKeys.value.indexOf(key);
  if (at >= 0) expandedKeys.value.splice(at, 1);
  else expandedKeys.value = [key];
}

function openCourse(row) {
  if (!row || !row.course_id) return
  formId.value = String(row.course_id);
  formMode.value = 'view';
  formOpen.value = true;
}
function onFormSuccess() {
  ElMessage.success('课程详情已更新');
}

async function onExport() {
  if (!detailTotal.value) {
    ElMessage.warning('当前口径无可导出数据');
    return
  }
  const stamp = dataTime.value ? String(dataTime.value).slice(0, 10) : new Date().toISOString().slice(0, 10);
  try {
    await ElMessageBox.confirm(
      '将导出当前筛选口径下的配题未齐课程名单（' + detailTotal.value + ' 门），文件名含「配题未齐」与数据截止日期。',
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
  exporting.value = true;
  const p = baseParams();
  p.incomplete = '1';
  p.page = 1;
  p.perPage = 200;
  try {
    window.__HC_DOWNLOAD__({
      url: API.detail,
      method: 'post',
      params: p,
      filename: '配题未齐课程名单_' + stamp + '.csv'
    });
    ElMessage.success('已开始下载');
  } catch (e) {
    ElMessage.warning('导出失败，请稍后重试');
  } finally {
    exporting.value = false;
  }
}

function heatColor(cnt, max) {
  const v = num(cnt);
  if (!v) return '#F1F5FA'
  const ratio = Math.max(0.18, Math.min(1, v / (max || 1)));
  const from = [220, 233, 250];
  const to = [27, 95, 168];
  const rgb = from.map((c, i) => Math.round(c + (to[i] - c) * ratio));
  return 'rgb(' + rgb.join(',') + ')'
}

function typeNames() {
  const out = [];
  structRows.value.forEach((r) => { if (out.indexOf(r.course_type_name) < 0) out.push(r.course_type_name); });
  return out
}
function statusNames() {
  const out = [];
  structRows.value.forEach((r) => { if (out.indexOf(r.shelf_status_name) < 0) out.push(r.shelf_status_name); });
  return out
}

function ensureChart(el, current) {
  if (!el) return current
  if (!current || current.isDisposed() || current.getDom() !== el) {
    if (current && !current.isDisposed()) current.dispose();
    return echarts.init(el)
  }
  return current
}

function renderTrend() {
  if (!trendEl.value) return
  trendChart = ensureChart(trendEl.value, trendChart);
  if (!trendChart) return
  if (!trendRows.value.length) {
    trendChart.clear();
    return
  }
  const xs = trendRows.value.map((r) => String(r.ym));
  const months = trendRows.value.map((r) => num(r.month_cnt));
  const cums = trendRows.value.map((r) => num(r.cum_cnt));
  trendChart.setOption({
    grid: { left: 48, right: 24, top: 34, bottom: 30 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { top: 2, right: 8, itemWidth: 10, itemHeight: 8, textStyle: { color: '#5B6B82', fontSize: 12 } },
    xAxis: {
      type: 'category',
      data: xs,
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      name: '门',
      nameTextStyle: { color: '#7B8BA3', fontSize: 12 },
      splitLine: { lineStyle: { color: '#EEF3FB' } },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: [
      {
        name: '当月上架',
        type: 'bar',
        barWidth: 26,
        itemStyle: {
          borderRadius: [6, 6, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2E7BC4' },
            { offset: 1, color: '#7FB6E8' }
          ])
        },
        data: months
      },
      {
        name: '累计上架',
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 7,
        lineStyle: { width: 2, color: '#1B5FA8' },
        itemStyle: { color: '#1B5FA8' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(27,95,168,.22)' },
            { offset: 1, color: 'rgba(27,95,168,0)' }
          ])
        },
        data: cums
      }
    ]
  }, true);
}

function renderStructure() {
  if (!structEl.value) return
  structChart = ensureChart(structEl.value, structChart);
  if (!structChart) return
  const types = typeNames();
  const statuses = statusNames();
  if (!types.length || !statuses.length) {
    structChart.clear();
    return
  }
  const max = structRows.value.reduce((m, r) => Math.max(m, num(r.cnt)), 0);
  const cells = [];
  statuses.forEach((st, xi) => {
    types.forEach((tp, yi) => {
      const hit = structRows.value.find((r) => r.course_type_name === tp && r.shelf_status_name === st);
      const cnt = hit ? num(hit.cnt) : 0;
      const hours = hit ? num(hit.hours) : 0;
      cells.push({
        value: [xi, yi, cnt, hours],
        itemStyle: { color: heatColor(cnt, max), borderColor: '#FFFFFF', borderWidth: 2 },
        label: { color: cnt ? '#06122A' : '#9FB2CC' }
      });
    });
  });
  const colTotal = statuses.map((st) => structRows.value.filter((r) => r.shelf_status_name === st).reduce((s, r) => s + num(r.cnt), 0));
  const rowTotal = types.map((tp) => structRows.value.filter((r) => r.course_type_name === tp).reduce((s, r) => s + num(r.cnt), 0));
  structChart.setOption({
    grid: { left: 96, right: 18, top: 18, bottom: 44 },
    tooltip: {
      position: 'top',
      formatter: (p) => {
        const v = p.value || [];
        const tp = types[v[1]] || '';
        const st = statuses[v[0]] || '';
        return tp + ' × ' + st + '<br/>课程 ' + num(v[2]) + ' 门 · 学时 ' + num(v[3])
      }
    },
    xAxis: {
      type: 'category',
      data: statuses.map((s, i) => s + ' · ' + colTotal[i]),
      splitArea: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    yAxis: {
      type: 'category',
      data: types.map((t, i) => t + ' · ' + rowTotal[i]),
      splitArea: { show: false },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: [{
      type: 'heatmap',
      data: cells,
      label: {
        show: true,
        formatter: (p) => {
          const v = p.value || [];
          if (!num(v[2])) return '无数据'
          return num(v[2]) + ' 门\n' + num(v[3]) + ' 学时'
        },
        fontSize: 12,
        lineHeight: 16
      },
      emphasis: { itemStyle: { borderColor: '#1B5FA8', borderWidth: 2 } }
    }]
  }, true);
  structChart.off('click');
  structChart.on('click', (p) => {
    const v = p.value || [];
    pickCell(types[v[1]], statuses[v[0]], v[2]);
  });
}

function renderRanking() {
  if (!rankEl.value) return
  rankChart = ensureChart(rankEl.value, rankChart);
  if (!rankChart) return
  if (!rankRows.value.length) {
    rankChart.clear();
    return
  }
  const rows = rankRows.value.slice().reverse();
  rankChart.setOption({
    grid: { left: 8, right: 132, top: 8, bottom: 8, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (ps) => {
        const p = ps[0];
        const row = rows[p.dataIndex] || {};
        return row.course_name + '<br/>' + row.course_type_name + ' · ' + row.shelf_status_name +
          '<br/>学时 ' + num(row.credit_hour) + ' · ' + num(row.chapter_count) + ' 章 · ' + num(row.quiz_count) + ' 题'
      }
    },
    xAxis: { type: 'value', show: false, max: (v) => v.max * 1.35 },
    yAxis: {
      type: 'category',
      data: rows.map((r) => r.course_no),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#5B6B82', fontSize: 12 }
    },
    series: [{
      type: 'bar',
      barWidth: 14,
      itemStyle: {
        borderRadius: [0, 7, 7, 0],
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: '#7FB6E8' },
          { offset: 1, color: '#1B5FA8' }
        ])
      },
      label: {
        show: true,
        position: 'right',
        color: '#12386E',
        fontSize: 12,
        formatter: (p) => {
          const row = rows[p.dataIndex] || {};
          return num(row.credit_hour) + ' 学时 · ' + num(row.chapter_count) + ' 章 · ' + num(row.quiz_count) + ' 题'
        }
      },
      data: rows.map((r) => num(r.credit_hour))
    }]
  }, true);
  rankChart.off('click');
  rankChart.on('click', (p) => {
    const row = rows[p.dataIndex];
    if (row) pickCourse(row);
  });
}

function resizeCharts() {
[trendChart, structChart, rankChart].forEach((c) => { if (c && !c.isDisposed()) c.resize(); });
}

onMounted(async () => {
  await nextTick();
  trendChart = ensureChart(trendEl.value, trendChart);
  structChart = ensureChart(structEl.value, structChart);
  rankChart = ensureChart(rankEl.value, rankChart);
  window.addEventListener('resize', resizeCharts);
  await loadOptions();
  await reloadAll();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts)
  ;[trendChart, structChart, rankChart].forEach((c) => { if (c && !c.isDisposed()) c.dispose(); });
  trendChart = null;
  structChart = null;
  rankChart = null;
});

return (_ctx, _cache) => {
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[13] || (_cache[13] = createElementVNode("span", { class: "esd-top__label" }, "上架时间窗", -1)),
        createVNode(_component_el_date_picker, {
          modelValue: win.start,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((win.start) = $event)),
          class: "esd-date",
          type: "date",
          size: "small",
          "value-format": "YYYY-MM-DD",
          placeholder: "起始日期",
          clearable: true,
          onChange: onWindowChange
        }, null, 8, ["modelValue"]),
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "esd-top__sep" }, "至", -1)),
        createVNode(_component_el_date_picker, {
          modelValue: win.end,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((win.end) = $event)),
          class: "esd-date",
          type: "date",
          size: "small",
          "value-format": "YYYY-MM-DD",
          placeholder: "截止日期",
          clearable: true,
          onChange: onWindowChange
        }, null, 8, ["modelValue"]),
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["esd-chip", { 'is-on': !win.start && !win.end }]),
          onClick: resetWindow
        }, " 全部时间 ", 2)
      ]),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("span", _hoisted_5, [
          _cache[15] || (_cache[15] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(dataTime.value || '—'), 1)
        ]),
        createVNode(_component_el_button, {
          size: "small",
          loading: refreshing.value,
          onClick: _cache[2] || (_cache[2] = $event => (reloadAll(true)))
        }, {
          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_6, [
      createElementVNode("div", {
        class: normalizeClass(["esd-link", { 'is-idle': !activeTags.value.length }])
      }, [
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "esd-link__label" }, "联动筛选", -1)),
        (activeTags.value.length)
          ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(activeTags.value, (tag) => {
              return (openBlock(), createBlock(_component_el_tag, {
                key: tag.key,
                class: "esd-link__tag",
                closable: "",
                effect: "plain",
                onClose: $event => (removeTag(tag))
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(tag.label), 1)
                ]),
                _: 2
              }, 1032, ["onClose"]))
            }), 128))
          : (openBlock(), createElementBlock("span", _hoisted_7, "未设联动维度，四区块为全量口径")),
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "esd-link__spacer" }, null, -1)),
        createVNode(_component_el_select, {
          modelValue: filters.courseType,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.courseType) = $event)),
          class: "esd-link__select",
          size: "small",
          placeholder: "全部课程类型",
          clearable: "",
          onChange: onFilterChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (o) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: o.value,
                label: o.label + '（' + o.cnt + '）',
                value: o.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("button", {
          type: "button",
          class: "esd-link__clear",
          disabled: !activeTags.value.length && !win.start && !win.end,
          onClick: clearFilters
        }, " 清空筛选 ", 8, _hoisted_8)
      ], 2),
      (kpiError.value)
        ? (openBlock(), createElementBlock("p", _hoisted_9, toDisplayString(kpiError.value), 1))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_10, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("button", {
            key: card.key,
            type: "button",
            class: normalizeClass(["esd-kpi", { 'is-on': card.on }]),
            style: normalizeStyle({ '--kpi-tone': card.tone }),
            onClick: $event => (pickKpi(card))
          }, [
            _cache[19] || (_cache[19] = createElementVNode("span", { class: "esd-kpi__bar" }, null, -1)),
            createElementVNode("span", _hoisted_12, toDisplayString(card.label), 1),
            createElementVNode("span", _hoisted_13, toDisplayString(card.value), 1),
            createElementVNode("span", _hoisted_14, toDisplayString(card.sub), 1),
            createVNode(_component_el_icon, { class: "esd-kpi__icon" }, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
              ]),
              _: 2
            }, 1024)
          ], 14, _hoisted_11))
        }), 128))
      ]),
      createElementVNode("section", _hoisted_15, [
        createElementVNode("header", _hoisted_16, [
          _cache[20] || (_cache[20] = createElementVNode("h3", { class: "esd-card__title" }, "上架节奏", -1)),
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "esd-card__hint" }, "按 publish_time 月份统计，含已下架；累计为同一口径内累加", -1)),
          createElementVNode("div", _hoisted_17, [
            createElementVNode("button", {
              type: "button",
              class: normalizeClass({ 'is-on': winMode.value === 'all' }),
              onClick: _cache[4] || (_cache[4] = $event => (setWin('all')))
            }, "全程", 2),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass({ 'is-on': winMode.value === '3m' }),
              onClick: _cache[5] || (_cache[5] = $event => (setWin('3m')))
            }, "近 3 月", 2)
          ])
        ]),
        createElementVNode("div", _hoisted_18, [
          createElementVNode("div", {
            ref_key: "trendEl",
            ref: trendEl,
            class: "esd-chart esd-chart--trend"
          }, null, 512),
          (trendLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [...(_cache[22] || (_cache[22] = [
                createElementVNode("span", { class: "esd-spin" }, null, -1),
                createTextVNode("加载中…", -1)
              ]))]))
            : (trendError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_20, [
                  _cache[23] || (_cache[23] = createElementVNode("i", { class: "esd-veil__icon" }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(trendError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "esd-retry",
                    onClick: _cache[6] || (_cache[6] = $event => (loadTrend(isRef(seq) ? ++seq.value : ++seq, baseParams())))
                  }, "重试")
                ]))
              : (!trendRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_21, [
                    _cache[24] || (_cache[24] = createElementVNode("i", { class: "esd-veil__icon" }, "∅", -1)),
                    _cache[25] || (_cache[25] = createElementVNode("p", null, "该口径下无已填上架时间的课程", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "esd-retry",
                      onClick: resetWindow
                    }, "全部时间")
                  ]))
                : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_22, [
        createElementVNode("section", _hoisted_23, [
          _cache[31] || (_cache[31] = createElementVNode("header", { class: "esd-card__head" }, [
            createElementVNode("h3", { class: "esd-card__title" }, "课程类型 × 上架状态"),
            createElementVNode("span", { class: "esd-card__hint" }, "格内为课程数与学时；0 门显示「无数据」")
          ], -1)),
          createElementVNode("div", _hoisted_24, [
            createElementVNode("div", {
              ref_key: "structEl",
              ref: structEl,
              class: "esd-chart esd-chart--struct"
            }, null, 512),
            (structLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_25, [...(_cache[26] || (_cache[26] = [
                  createElementVNode("span", { class: "esd-spin" }, null, -1),
                  createTextVNode("加载中…", -1)
                ]))]))
              : (structError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_26, [
                    _cache[27] || (_cache[27] = createElementVNode("i", { class: "esd-veil__icon" }, "!", -1)),
                    createElementVNode("p", null, toDisplayString(structError.value), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "esd-retry",
                      onClick: _cache[7] || (_cache[7] = $event => (loadStructure(isRef(seq) ? ++seq.value : ++seq, baseParams())))
                    }, "重试")
                  ]))
                : (!structRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_27, [
                      _cache[28] || (_cache[28] = createElementVNode("i", { class: "esd-veil__icon" }, "∅", -1)),
                      _cache[29] || (_cache[29] = createElementVNode("p", null, "当前口径下没有可统计的课程类型", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "esd-retry",
                        onClick: clearFilters
                      }, "清空筛选")
                    ]))
                  : createCommentVNode("", true)
          ]),
          createElementVNode("footer", _hoisted_28, [
            createElementVNode("span", null, "合计 " + toDisplayString(num(kpi.course_total)) + " 门 · 章节 " + toDisplayString(num(kpi.chapter_total)) + " · 题 " + toDisplayString(num(kpi.quiz_total)), 1),
            _cache[30] || (_cache[30] = createElementVNode("span", { class: "esd-legend" }, [
              createElementVNode("i", { class: "esd-legend__bar" }),
              createTextVNode("少 → 多")
            ], -1))
          ])
        ]),
        createElementVNode("section", _hoisted_29, [
          _cache[36] || (_cache[36] = createElementVNode("header", { class: "esd-card__head" }, [
            createElementVNode("h3", { class: "esd-card__title" }, "学时 Top 10 课程"),
            createElementVNode("span", { class: "esd-card__hint" }, "点条下钻该课程章节清单")
          ], -1)),
          createElementVNode("div", _hoisted_30, [
            createElementVNode("div", {
              ref_key: "rankEl",
              ref: rankEl,
              class: "esd-chart esd-chart--rank"
            }, null, 512),
            (rankLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_31, [...(_cache[32] || (_cache[32] = [
                  createElementVNode("span", { class: "esd-spin" }, null, -1),
                  createTextVNode("加载中…", -1)
                ]))]))
              : (rankError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_32, [
                    _cache[33] || (_cache[33] = createElementVNode("i", { class: "esd-veil__icon" }, "!", -1)),
                    createElementVNode("p", null, toDisplayString(rankError.value), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "esd-retry",
                      onClick: _cache[8] || (_cache[8] = $event => (loadRanking(isRef(seq) ? ++seq.value : ++seq, baseParams())))
                    }, "重试")
                  ]))
                : (!rankRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_33, [
                      _cache[34] || (_cache[34] = createElementVNode("i", { class: "esd-veil__icon" }, "∅", -1)),
                      _cache[35] || (_cache[35] = createElementVNode("p", null, "当前口径下没有可排名的课程", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "esd-retry",
                        onClick: clearFilters
                      }, "清空筛选")
                    ]))
                  : createCommentVNode("", true)
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_34, [
        createElementVNode("header", _hoisted_35, [
          _cache[38] || (_cache[38] = createElementVNode("h3", { class: "esd-card__title" }, "课程明细", -1)),
          createElementVNode("span", _hoisted_36, "共 " + toDisplayString(num(detailTotal.value)) + " 门 · 每页 " + toDisplayString(unref(detailPerPage)) + " 条 · 按课程编号升序", 1),
          _cache[39] || (_cache[39] = createElementVNode("span", { class: "esd-card__spacer" }, null, -1)),
          createVNode(_component_el_button, {
            size: "small",
            disabled: !detailTotal.value || exporting.value,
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
              _cache[37] || (_cache[37] = createTextVNode("导出配题未齐 ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        createElementVNode("div", _hoisted_37, [
          (detailLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_38, [...(_cache[40] || (_cache[40] = [
                createElementVNode("span", { class: "esd-spin" }, null, -1),
                createTextVNode("加载中…", -1)
              ]))]))
            : createCommentVNode("", true),
          createVNode(_component_el_table, {
            ref: "detailTable",
            data: detailRows.value,
            "row-key": "course_id",
            "expand-row-keys": expandedKeys.value,
            size: "small",
            class: "esd-table",
            "empty-text": "当前筛选下没有课程",
            onRowClick: onDetailRowClick
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, { type: "expand" }, {
                default: withCtx(({ row }) => [
                  createElementVNode("div", _hoisted_39, [
                    createElementVNode("p", _hoisted_40, toDisplayString(row.course_name) + " · 章节清单（" + toDisplayString(row.chapter_count) + " 章 / " + toDisplayString(row.quiz_count) + " 题，题数为课程级） ", 1),
                    createVNode(_component_el_table, {
                      data: chaptersOf(row),
                      size: "small",
                      class: "esd-sub__table"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "no",
                          label: "章序",
                          width: "70"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "title",
                          label: "章节标题",
                          "show-overflow-tooltip": ""
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "duration",
                          label: "学时",
                          width: "80"
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "课程",
                "min-width": "220",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("button", {
                    type: "button",
                    class: "esd-linkbtn",
                    onClick: withModifiers($event => (openCourse(row)), ["stop"])
                  }, toDisplayString(row.course_no), 9, _hoisted_41),
                  createElementVNode("span", _hoisted_42, toDisplayString(row.course_name), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "course_type_name",
                label: "课程类型",
                width: "120"
              }),
              createVNode(_component_el_table_column, {
                label: "上架状态",
                width: "104"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: "esd-tag",
                    style: normalizeStyle(statusStyle(row.shelf_status_name))
                  }, toDisplayString(row.shelf_status_name || '未填'), 5)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "credit_hour",
                label: "学时",
                width: "76"
              }),
              createVNode(_component_el_table_column, {
                label: "上架日期",
                width: "110"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.publish_date || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "章/题",
                width: "92"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.chapter_count) + " / " + toDisplayString(row.quiz_count), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "配题",
                width: "96"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: "esd-tag",
                    style: normalizeStyle(readyStyle(row))
                  }, toDisplayString(num(row.ready) === 1 ? '齐备' : '未齐'), 5)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data", "expand-row-keys"]),
          (detailError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_43, [
                createElementVNode("span", null, toDisplayString(detailError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "esd-retry",
                  onClick: _cache[9] || (_cache[9] = $event => (loadDetail(detailPage.value)))
                }, "重试")
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("footer", _hoisted_44, [
          _cache[41] || (_cache[41] = createElementVNode("span", { class: "esd-card__hint" }, "翻页保留筛选；点行展开该课程章节", -1)),
          createVNode(_component_el_pagination, {
            "current-page": detailPage.value,
            "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((detailPage).value = $event)),
            "page-size": unref(detailPerPage),
            total: detailTotal.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[11] || (_cache[11] = $event => (loadDetail()))
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formOpen).value = $event)),
      title: "课程详情",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_45, " 课程记录 " + toDisplayString(formId.value || '—') + " · " + toDisplayString(formMode.value === 'view' ? '只读查看' : '编辑') + " · 关闭后看板筛选与页码不变 ", 1),
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              id: formId.value,
              onSuccess: onFormSuccess
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d5a19eb7"]]);

export { Page, Page as default };
