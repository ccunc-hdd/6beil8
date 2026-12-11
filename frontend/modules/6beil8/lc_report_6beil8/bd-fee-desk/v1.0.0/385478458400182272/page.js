const { ref, reactive, computed, watch, nextTick, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, Fragment, renderList, normalizeClass, createTextVNode, withDirectives, createBlock, withKeys, createCommentVNode, withModifiers, vShow  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "fcd",
  "data-page-archetype": "A11",
  "data-source": "green_channel"
};
const _hoisted_2 = { class: "fcd-head" };
const _hoisted_3 = { class: "fcd-head__ops" };
const _hoisted_4 = { class: "fcd-updated" };
const _hoisted_5 = {
  class: "fcd-kpis",
  "aria-label": "核定指标"
};
const _hoisted_6 = { class: "fcd-kpi__label" };
const _hoisted_7 = { class: "fcd-kpi__value" };
const _hoisted_8 = { class: "fcd-kpi__foot" };
const _hoisted_9 = {
  class: "fcd-steps",
  "aria-label": "核定步骤"
};
const _hoisted_10 = ["disabled", "onClick"];
const _hoisted_11 = { class: "fcd-step__no" };
const _hoisted_12 = { class: "fcd-step__text" };
const _hoisted_13 = { class: "fcd-step__count" };
const _hoisted_14 = { class: "fcd-body" };
const _hoisted_15 = { class: "fcd-panel" };
const _hoisted_16 = { class: "fcd-split" };
const _hoisted_17 = { class: "fcd-card fcd-todo" };
const _hoisted_18 = { class: "fcd-card__head" };
const _hoisted_19 = { class: "fcd-tag fcd-tag--warn" };
const _hoisted_20 = { class: "fcd-filters" };
const _hoisted_21 = {
  key: 0,
  class: "fcd-state fcd-state--loading"
};
const _hoisted_22 = {
  key: 1,
  class: "fcd-state fcd-state--error"
};
const _hoisted_23 = { class: "fcd-cell__main" };
const _hoisted_24 = { class: "fcd-cell__sub" };
const _hoisted_25 = { class: "fcd-cell__main" };
const _hoisted_26 = { class: "fcd-cell__sub" };
const _hoisted_27 = {
  key: 0,
  class: "fcd-cell__sub fcd-cell__sub--danger"
};
const _hoisted_28 = {
  key: 0,
  class: "fcd-draft-dot",
  title: "有服务端草稿"
};
const _hoisted_29 = {
  key: 1,
  class: "fcd-muted"
};
const _hoisted_30 = {
  key: 0,
  class: "fcd-state fcd-state--empty"
};
const _hoisted_31 = { class: "fcd-state__ops" };
const _hoisted_32 = { class: "fcd-todo__foot" };
const _hoisted_33 = { class: "fcd-picked" };
const _hoisted_34 = { class: "fcd-picked__name" };
const _hoisted_35 = { class: "fcd-picked__meta" };
const _hoisted_36 = {
  key: 1,
  class: "fcd-muted"
};
const _hoisted_37 = { class: "fcd-aside" };
const _hoisted_38 = { class: "fcd-card fcd-chart-card" };
const _hoisted_39 = { class: "fcd-card__head" };
const _hoisted_40 = {
  key: 0,
  class: "fcd-state fcd-state--inline"
};
const _hoisted_41 = {
  key: 1,
  class: "fcd-state fcd-state--inline"
};
const _hoisted_42 = { class: "fcd-chart__foot" };
const _hoisted_43 = { class: "fcd-panel" };
const _hoisted_44 = { class: "fcd-split" };
const _hoisted_45 = { class: "fcd-card fcd-form-card" };
const _hoisted_46 = { class: "fcd-card__head" };
const _hoisted_47 = { key: 0 };
const _hoisted_48 = { class: "fcd-summary" };
const _hoisted_49 = { class: "fcd-actions" };
const _hoisted_50 = { class: "fcd-actions__right" };
const _hoisted_51 = { class: "fcd-aside" };
const _hoisted_52 = { class: "fcd-card" };
const _hoisted_53 = { class: "fcd-check" };
const _hoisted_54 = { class: "fcd-check__dot" };
const _hoisted_55 = { class: "fcd-card fcd-preview-mini" };
const _hoisted_56 = { class: "fcd-panel" };
const _hoisted_57 = {
  key: 0,
  class: "fcd-result"
};
const _hoisted_58 = { class: "fcd-result__icon" };
const _hoisted_59 = { class: "fcd-result__sub" };
const _hoisted_60 = { class: "fcd-result__grid" };
const _hoisted_61 = { class: "fcd-result__ops" };
const _hoisted_62 = {
  key: 1,
  class: "fcd-card fcd-preview"
};
const _hoisted_63 = { class: "fcd-card__head" };
const _hoisted_64 = { class: "fcd-diff" };
const _hoisted_65 = { class: "fcd-timeline" };
const _hoisted_66 = { class: "fcd-warn" };
const _hoisted_67 = { class: "fcd-actions" };
const _hoisted_68 = { class: "fcd-dialog__hint" };
const _hoisted_69 = { class: "fcd-batch" };
const _hoisted_70 = { class: "fcd-batch__head" };
const _hoisted_71 = { class: "fcd-tag fcd-tag--warn" };
const _hoisted_72 = {
  key: 0,
  class: "fcd-batch__result"
};
const _hoisted_73 = { class: "fcd-batch__ok" };
const _hoisted_74 = {
  key: 0,
  class: "fcd-batch__fail"
};
const DRAFT_KEY = 'bd-fee-desk:draft';
const PER_PAGE = 8;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Download, Search, Warning, DocumentChecked, CircleCheck, CircleClose,
  ArrowLeft, ArrowRight, Loading, Files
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
  list: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_list',
  metrics: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_metrics',
  filters: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_filters',
  college: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_college',
  draftLoad: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_draft_load',
  draftSave: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_draft_save',
  submit: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_submit',
  reject: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_reject',
  batch: '/api/lc/data-service/lc_report_6beil8_bd_fee_desk_batch'
};

const steps = [
  { key: 'pick', label: '选择待办', hint: '领待核定单' },
  { key: 'fill', label: '核定填报', hint: '资助与缓缴' },
  { key: 'check', label: '预览回写', hint: '确认并留痕' }
];
const kpis = [
  { key: 'pending', label: '待核定', unit: ' 单', tone: 'warn', hint: '缴费环节未完成' },
  { key: 'done_today', label: '今日已核定', unit: ' 单', tone: 'ok', hint: '按实际完成时间统计' },
  { key: 'deferred', label: '缓缴登记', unit: ' 单', tone: 'info', hint: '报到状态为缓报' },
  { key: 'college_count', label: '涉及学院', unit: ' 个', tone: 'muted', hint: '待核定单覆盖学院' }
];

const step = ref(0);
const maxStep = ref(0);
const rows = ref([]);
const listTotal = ref(0);
const listLoading = ref(false);
const listError = ref('');
const page = ref(1);
const perPage = PER_PAGE;
const refreshing = ref(false);
const updatedAt = ref('');

const filters = reactive({ college: '', batch: '', keyword: '' });
const filterRows = ref([]);
const metrics = reactive({ pending: 0, done_today: 0, deferred: 0, college_count: 0, batch_count: 0 });

const selected = ref(null);
const form = reactive({ aidType: '', conclusion: '', deferDate: '', remark: '' });
const errors = reactive({ aidType: '', conclusion: '', deferDate: '', remark: '' });
const draftState = ref('idle');
const draftAt = ref('');
const submitting = ref(false);
const result = ref(null);
const collegeRows = ref([]);
const collegeChartEl = ref(null);
const chartError = ref('');
let chart = null;
let listSeq = 0;

const formOpen = ref(false);
const formMode = ref('view');
const formId = ref('');
const formTable = ref('lc_report_6beil8');
const formTitle = ref('');
const formHint = ref('');
const formPurpose = ref('');

const batchOpen = ref(false);
const batchRows = ref([]);
const batchSelected = ref([]);
const batchSubmitting = ref(false);
const batchResult = ref(null);

const aidOptions = computed(() => filterRows.value.filter((x) => x.kind === 'aid'));
const conclusionOptions = computed(() => filterRows.value.filter((x) => x.kind === 'conclusion'));
const collegeOptions = computed(() => filterRows.value.filter((x) => x.kind === 'college'));
const batchOptions = computed(() => filterRows.value.filter((x) => x.kind === 'batch'));
const dictValue = (kind, label) => {
  const hit = filterRows.value.find((x) => x.kind === kind && x.label === label);
  return hit ? hit.value : ''
};
const stepDoneId = computed(() => dictValue('step_status', '已完成'));
const stepPendingId = computed(() => dictValue('step_status', '未开始'));
const materialStatusId = computed(() => dictValue('report_status', '材料审核中'));
const needDefer = computed(() => form.conclusion === '缓缴核定' || form.aidType === '缓缴');
const targetStatusName = computed(() => {
  if (form.conclusion === '予以核定') return '已报到'
  if (form.conclusion === '缓缴核定') return '缓报'
  return '材料审核中'
});
const targetStatusId = computed(() => dictValue('report_status', targetStatusName.value));
const operatorName = (() => {
  try {
    return sessionStorage.getItem('nickName') || sessionStorage.getItem('userName') || '当前登录人'
  } catch (e) {
    return '当前登录人'
  }
})();

const canNext = computed(() => {
  if (!selected.value) return false
  if (!form.aidType || !form.conclusion) return false
  if (needDefer.value) {
    if (!form.deferDate) return false
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(form.deferDate.replace(/-/g, '/')) < today) return false
  }
  return form.remark.trim().length >= 5
});
const checks = computed(() => [
  { key: 'aid', label: '资助方式已选', ok: !!form.aidType },
  { key: 'conclusion', label: '核定结论已选', ok: !!form.conclusion },
  { key: 'defer', label: needDefer.value ? '缓缴期限已填且不早于今日' : '缓缴期限（不涉及）', ok: !needDefer.value || (!!form.deferDate && new Date(form.deferDate.replace(/-/g, '/')) >= new Date(new Date().setHours(0, 0, 0, 0))) },
  { key: 'remark', label: '核定说明不少于 5 字', ok: form.remark.trim().length >= 5 }
]);
const collegePendingSum = computed(() => collegeRows.value.reduce((n, r) => n + Number(r.pending || 0), 0));
const draftText = computed(() => {
  if (draftState.value === 'saving') return '保存中…'
  if (draftState.value === 'saved') return '已保存 ' + draftAt.value
  if (draftState.value === 'error') return '保存失败'
  return '草稿未变更'
});
const writeRemark = computed(() => {
  const defer = needDefer.value ? '缓缴至' + (form.deferDate || '待填') : '无缓缴';
  return '[核定] ' + (form.aidType || '—') + ' | ' + (form.conclusion || '—') + ' | ' + defer + ' | ' + form.remark.trim() + ' | ' + operatorName + ' | ' + nowText()
});
const previewRows = computed(() => {
  if (!selected.value) return []
  const target = targetStatusName.value;
  return [
    { key: 'step', label: '缴费环节状态', before: selected.value.step_status_name || '—', after: '已完成', changed: selected.value.step_status_name !== '已完成' },
    { key: 'time', label: '实际完成时间', before: selected.value.actual_end || '—', after: nowText(), changed: true },
    { key: 'status', label: '报到状态', before: selected.value.report_status_name || '—', after: target, changed: selected.value.report_status_name !== target },
    { key: 'delay', label: '缓缴原因', before: selected.value.delay_reason || '—', after: needDefer.value ? '缓缴至' + form.deferDate + '；' + form.remark.trim() : '（清空）', changed: needDefer.value },
    { key: 'remark', label: '环节说明', before: '（原说明保留在历史）', after: writeRemark.value, changed: true }
  ]
});
const formPath = computed(() => {
  let appId = '';
  try {
    appId = sessionStorage.getItem('App-Id') || window.__HC_APP_ID__ || '';
  } catch (e) {
    appId = window.__HC_APP_ID__ || '';
  }
  const p = '/dynamic/' + formTable.value + '/form';
  return appId ? '/app/' + appId + p : p
});

function fmtNum(v) {
  return Number(v || 0)
}
function nowText() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}
function hhmmss() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}
function isOverdue(row) {
  if (!row || row.step_status_name === '已完成' || !row.plan_end) return false
  return new Date(row.plan_end.replace(/-/g, '/')) < new Date()
}
function statusClass(name) {
  if (name === '已完成') return 'fcd-tag--ok'
  if (name === '缓报' || name === '待现场核验') return 'fcd-tag--warn'
  if (name === '退档' || name === '驳回补正') return 'fcd-tag--danger'
  if (name === '已报到' || name === '进行中') return 'fcd-tag--info'
  return 'fcd-tag--muted'
}
function rowClass({ row }) {
  return selected.value && row.id === selected.value.id ? 'is-active' : ''
}
function stepCount(i) {
  if (i === 0) return metrics.pending + ' 单'
  if (i === 1) return metrics.done_today + ' 单'
  return metrics.deferred + ' 单'
}
function disablePast(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date.getTime() < today.getTime()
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
  if (data && typeof data.total !== 'undefined') return Number(data.total) || 0
  return rowsOf(data).length
}

async function loadFilters() {
  try {
    const data = await callService(API.filters, {});
    filterRows.value = rowsOf(data);
  } catch (e) {
    filterRows.value = [];
    ElMessage.error('字典加载失败：' + (e.message || '请稍后重试'));
  }
}
async function loadMetrics() {
  try {
    const data = await callService(API.metrics, { college: filters.college, batch: filters.batch });
    const row = rowsOf(data)[0] || {};
    Object.keys(metrics).forEach((k) => { metrics[k] = Number(row[k] || 0); });
    updatedAt.value = hhmmss();
  } catch (e) {
    ElMessage.error('指标加载失败：' + (e.message || '请稍后重试'));
  }
}

async function reloadList() {
  const seq = ++listSeq;
  listLoading.value = true;
  listError.value = '';
  try {
    const data = await callService(API.list, {
      college: filters.college,
      batch: filters.batch,
      keyword: filters.keyword,
      page: page.value,
      perPage
    });
    if (seq !== listSeq) return
    rows.value = rowsOf(data);
    listTotal.value = totalOf(data);
    if (rows.value.length) {
      const keep = selected.value && rows.value.find((r) => r.id === selected.value.id);
      selected.value = keep || rows.value[0];
      maxStep.value = Math.max(maxStep.value, 1);
    } else {
      selected.value = null;
      maxStep.value = 0;
    }
  } catch (e) {
    if (seq !== listSeq) return
    listError.value = e.message || '待办加载失败';
  } finally {
    if (seq === listSeq) listLoading.value = false;
  }
}

async function loadCollege() {
  chartError.value = '';
  try {
    const data = await callService(API.college, { college: filters.college, batch: filters.batch });
    collegeRows.value = rowsOf(data);
    await nextTick();
    renderChart();
  } catch (e) {
    chartError.value = e.message || '学院分布加载失败';
  }
}
function renderChart() {
  if (!collegeChartEl.value || !collegeRows.value.length) {
    if (chart) { chart.dispose(); chart = null; }
    return
  }
  if (!chart) chart = echarts.init(collegeChartEl.value);
  const names = collegeRows.value.map((r) => r.college_name);
  chart.setOption({
    grid: { left: 6, right: 18, top: 8, bottom: 6, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { top: 0, right: 0, itemWidth: 10, itemHeight: 10, textStyle: { color: '#5B6B82', fontSize: 12 } },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#E3ECF7' } }, axisLabel: { color: '#5B6B82', fontSize: 12 } },
    yAxis: { type: 'category', data: names, axisTick: { show: false }, axisLine: { show: false }, axisLabel: { color: '#06122A', fontSize: 12 } },
    series: [
      { name: '待核定', type: 'bar', stack: 'total', barWidth: 12, itemStyle: { color: '#D98A1F', borderRadius: [0, 0, 0, 0] }, data: collegeRows.value.map((r) => Number(r.pending || 0)) },
      { name: '缓缴', type: 'bar', stack: 'total', barWidth: 12, itemStyle: { color: '#1B5FA8', borderRadius: [0, 6, 6, 0] }, data: collegeRows.value.map((r) => Number(r.deferred || 0)) }
    ]
  }, true);
  chart.off('click');
  chart.on('click', (p) => {
    const hit = collegeRows.value.find((r) => r.college_name === p.name);
    if (!hit) return
    filters.college = hit.college;
    page.value = 1;
    reloadList();
    loadMetrics();
  });
}
function onResize() {
  if (chart) chart.resize();
}

function onFilter() {
  page.value = 1;
  reloadList();
  loadMetrics();
  loadCollege();
}
let kwTimer = null;
function onKeyword() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(onFilter, 300);
}
function resetFilters() {
  filters.college = '';
  filters.batch = '';
  filters.keyword = '';
  onFilter();
}
function onPage(p) {
  page.value = p;
  reloadList();
}

function selectRow(row) {
  if (!row) return
  if (selected.value && row.id === selected.value.id) return
  selected.value = row;
  resetForm();
  maxStep.value = Math.max(maxStep.value, 1);
  restoreServerDraft(row);
}
function startCheck() {
  if (!selected.value) {
    ElMessage.warning('先选择一条待核定单');
    return
  }
  step.value = 1;
  maxStep.value = Math.max(maxStep.value, 1);
  persistLocal(1);
}
function goStep(target) {
  if (target > maxStep.value) {
    ElMessage.info('先完成当前步骤');
    return
  }
  if (target === 2 && !canNext.value) {
    ElMessage.warning('核定信息未填完整，先补齐再预览');
    return
  }
  if (step.value === 1 && target !== 1) persistLocal(target);
  step.value = target;
  if (target === 0) {
    loadCollege();
  }
}
function onConclusion() {
  if (!needDefer.value) form.deferDate = '';
  touchForm();
}
function touchForm() {
  errors.aidType = '';
  errors.conclusion = '';
  errors.deferDate = '';
  errors.remark = '';
  scheduleDraft();
}
function resetForm() {
  form.aidType = '';
  form.conclusion = '';
  form.deferDate = '';
  form.remark = '';
  errors.aidType = '';
  errors.conclusion = '';
  errors.deferDate = '';
  errors.remark = '';
  draftState.value = 'idle';
  draftAt.value = '';
  result.value = null;
}

let draftTimer = null;
let draftSeq = 0;
function scheduleDraft() {
  if (step.value !== 1 || !selected.value) return
  if (draftTimer) clearTimeout(draftTimer);
  draftState.value = 'saving';
  persistLocal(1);
  draftTimer = setTimeout(() => { saveDraftNow(); }, 800);
}
async function saveDraftNow() {
  if (!selected.value) return
  const seq = ++draftSeq;
  draftState.value = 'saving';
  const payload = JSON.stringify({
    step: 1,
    source: 'green_channel',
    values: { aidType: form.aidType, conclusion: form.conclusion, deferDate: form.deferDate, remark: form.remark },
    ts: Date.now()
  });
  persistLocal(1);
  try {
    const data = await callService(API.draftSave, { step_id: selected.value.step_id, payload });
    if (seq !== draftSeq) return
    draftState.value = Number(data) > 0 || data === true ? 'saved' : 'error';
    if (draftState.value === 'saved') {
      draftAt.value = hhmmss();
      selected.value.has_draft = 1;
    }
  } catch (e) {
    if (seq !== draftSeq) return
    draftState.value = 'error';
  }
}
function persistLocal(curStep) {
  if (!selected.value) return
  try {
    const body = {
      reportId: selected.value.id,
      reportNo: selected.value.report_no,
      step: curStep,
      values: { aidType: form.aidType, conclusion: form.conclusion, deferDate: form.deferDate, remark: form.remark },
      ts: Date.now()
    };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(body));
  } catch (e) {
    // localStorage 不可用时仅保留服务端草稿
  }
}
function clearLocal() {
  try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ }
}
function applyValues(values) {
  if (!values) return
  form.aidType = values.aidType || '';
  form.conclusion = values.conclusion || '';
  form.deferDate = values.deferDate || '';
  form.remark = values.remark || '';
}
function parseDraft(text) {
  const raw = String(text || '');
  if (!raw.startsWith('[草稿]')) return null
  try {
    const obj = JSON.parse(raw.slice(3));
    if (!obj || obj.source !== 'green_channel') return null
    return obj
  } catch (e) {
    return null
  }
}
async function restoreServerDraft(row) {
  if (!row || !row.has_draft) return
  try {
    const data = await callService(API.draftLoad, { report_id: row.id });
    const cur = rowsOf(data)[0];
    const draft = cur && parseDraft(cur.step_remark);
    if (draft && draft.values) {
      applyValues(draft.values);
      draftState.value = 'saved';
      draftAt.value = hhmmss();
    }
  } catch (e) {
    // 草稿回读失败不阻塞填写
  }
}
async function restoreOnMount() {
  let local = null;
  try { local = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null'); } catch (e) { local = null; }
  if (local && local.reportId) {
    try {
      const data = await callService(API.draftLoad, { report_id: local.reportId });
      const cur = rowsOf(data)[0];
      if (cur && cur.step_status_name !== '已完成' && cur.report_status_name !== '退档') {
        selected.value = Object.assign({}, rows.value.find((r) => r.id === cur.report_id) || {}, cur);
        selected.value.id = cur.report_id;
        applyValues(local.values || {});
        const target = Math.min(Number(local.step || 0), 2);
        if (target === 2 && !canNext.value) {
          step.value = 1;
        } else {
          step.value = target;
        }
        maxStep.value = Math.max(1, step.value);
        ElMessage.success('已恢复上次未完成的核定草稿');
        return
      }
    } catch (e) {
      // 落回服务端草稿扫描
    }
  }
  const hit = rows.value.find((r) => r.has_draft);
  if (hit) {
    selected.value = hit;
    await restoreServerDraft(hit);
    if (form.aidType || form.conclusion) {
      step.value = 1;
      maxStep.value = 1;
      ElMessage.success('已恢复服务端核定草稿');
    }
  }
}

function validate() {
  errors.aidType = form.aidType ? '' : '请选择资助方式';
  errors.conclusion = form.conclusion ? '' : '请选择核定结论';
  errors.deferDate = '';
  errors.remark = '';
  if (needDefer.value) {
    if (!form.deferDate) errors.deferDate = '缓缴必须填期限';
    else {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (new Date(form.deferDate.replace(/-/g, '/')) < today) errors.deferDate = '期限不得早于今日';
    }
  }
  if (form.remark.trim().length < 5) errors.remark = '核定说明至少 5 字';
  return canNext.value
}
function toPreview() {
  if (!validate()) {
    ElMessage.warning('请先补齐必填项');
    return
  }
  persistLocal(2);
  step.value = 2;
  maxStep.value = 2;
}
async function confirmSubmit() {
  if (!selected.value || !canNext.value) return
  try {
    await ElMessageBox.confirm(
      '确认对「' + selected.value.student_name + '（' + selected.value.report_no + '）」执行核定？\n环节：进行中 → 已完成；报到状态：' + selected.value.report_status_name + ' → ' + targetStatusName.value + (needDefer.value ? '；缓缴至 ' + form.deferDate : '') + '。',
      '确认回写',
      { type: 'warning', confirmButtonText: '确认回写', cancelButtonText: '再想想' }
    );
  } catch (e) {
    return
  }
  submitting.value = true;
  try {
    const delayReason = needDefer.value ? '缓缴至' + form.deferDate + '；' + form.remark.trim() : '';
    const affected = await callService(API.submit, {
      step_id: selected.value.step_id,
      step_done: stepDoneId.value,
      target_status: targetStatusId.value,
      delay_reason: delayReason,
      remark: writeRemark.value,
      operator: operatorName
    });
    if (!Number(affected)) {
      ElMessage.warning('该单已被他人核定，已刷新列表');
      clearLocal();
      backToTodo();
      await refreshAll();
      return
    }
    const back = await callService(API.draftLoad, { report_id: selected.value.id });
    result.value = Object.assign({}, selected.value, rowsOf(back)[0] || {});
    clearLocal();
    ElMessage.success('核定已回写并回读成功');
    await Promise.all([loadMetrics(), loadCollege()]);
  } catch (e) {
    ElMessage.error('回写失败：' + (e.message || '请重试'));
  } finally {
    submitting.value = false;
  }
}
function backToTodo() {
  result.value = null;
  step.value = 0;
  maxStep.value = 0;
  resetForm();
  reloadList();
}
async function nextTicket() {
  result.value = null;
  step.value = 0;
  maxStep.value = 0;
  resetForm();
  await reloadList();
  const next = rows.value.find((r) => !selected.value || r.id !== selected.value.id) || rows.value[0];
  if (next) {
    selected.value = next;
    maxStep.value = 1;
    startCheck();
  } else {
    ElMessage.info('没有更多待核定单');
  }
}

function openReport(row) {
  if (!row) return
  formTable.value = 'lc_report_6beil8';
  formMode.value = 'view';
  formId.value = row.id;
  formTitle.value = '查看报到单';
  formHint.value = '生成 form 只读打开，关闭后回到本页，不离开核定流程。';
  formPurpose.value = 'report';
  formOpen.value = true;
}
function openStep() {
  if (!selected.value) return
  formTable.value = 'lc_report_step_6beil8';
  formMode.value = 'view';
  formId.value = selected.value.step_id;
  formTitle.value = '查看缴费环节';
  formHint.value = '生成 form 只读打开，便于核对环节说明与时间。';
  formPurpose.value = 'stepview';
  formOpen.value = true;
}
function openReject() {
  if (!selected.value) return
  formTable.value = 'lc_report_step_6beil8';
  formMode.value = 'edit';
  formId.value = selected.value.step_id;
  formTitle.value = '驳回补正 · 填写退回原因';
  formHint.value = '请在「环节说明」中写清补正要求并保存；保存成功后本页将把该环节回退为未开始。';
  formPurpose.value = 'reject';
  formOpen.value = true;
}
function onFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}
async function onFormSuccess() {
  const purpose = formPurpose.value;
  formOpen.value = false;
  if (purpose === 'reject') {
    await finishReject();
    return
  }
  if (purpose === 'stepview') {
    ElMessage.success('环节已更新');
  }
  await reloadList();
}
async function finishReject() {
  if (!selected.value) return
  try {
    const data = await callService(API.draftLoad, { report_id: selected.value.id });
    const cur = rowsOf(data)[0] || {};
    const reason = String(cur.step_remark || '').replace(/^\[草稿\]/, '').trim();
    if (!reason) {
      ElMessage.warning('退回原因为空：请重新打开驳回并填写「环节说明」');
      return
    }
    await ElMessageBox.confirm('确认驳回「' + selected.value.report_no + '」并要求补正？\n退回原因：' + reason, '驳回确认', { type: 'warning', confirmButtonText: '确认驳回', cancelButtonText: '取消' });
    const affected = await callService(API.reject, {
      step_id: selected.value.step_id,
      step_pending: stepPendingId.value,
      material_status: materialStatusId.value,
      reason,
      operator: operatorName,
      step_done: stepDoneId.value
    });
    if (!Number(affected)) {
      ElMessage.warning('该单状态已变更，未执行驳回');
    } else {
      ElMessage.success('已驳回并回退缴费环节');
    }
    clearLocal();
    backToTodo();
    await refreshAll();
  } catch (e) {
    if (e !== 'cancel' && e !== 'close') ElMessage.error('驳回失败：' + (e.message || '请重试'));
  }
}

async function openBatch() {
  if (!selected.value) return
  batchResult.value = null;
  batchSelected.value = [];
  try {
    const data = await callService(API.list, { college: filters.college, batch: filters.batch, page: 1, perPage: 100 });
    batchRows.value = rowsOf(data).filter((r) => r.step_status_name !== '已完成');
    batchOpen.value = true;
  } catch (e) {
    ElMessage.error('批量列表加载失败：' + (e.message || '请重试'));
  }
}
function batchSelectable(row) {
  return row.step_status_name !== '已完成'
}
function onBatchSelect(sel) {
  batchSelected.value = sel;
}
async function confirmBatch() {
  if (!batchSelected.value.length) return
  if (!canNext.value) {
    ElMessage.warning('先在本页填好当前资助方式、结论与说明');
    return
  }
  batchSubmitting.value = true;
  const ids = batchSelected.value.map((r) => r.step_id);
  const picked = batchSelected.value.slice();
  try {
    const delayReason = needDefer.value ? '缓缴至' + form.deferDate + '；' + form.remark.trim() : '';
    const remark = '[批量核定] ' + form.aidType + ' | ' + form.conclusion + ' | ' + (needDefer.value ? '缓缴至' + form.deferDate : '无缓缴') + ' | ' + form.remark.trim() + ' | ' + operatorName + ' | ' + nowText();
    const affected = await callService(API.batch, {
      ids: ids.join(','),
      step_done: stepDoneId.value,
      target_status: targetStatusId.value,
      delay_reason: delayReason,
      remark,
      operator: operatorName
    });
    await reloadList();
    const still = new Set(rows.value.map((r) => r.step_id));
    const fails = picked.filter((r) => still.has(r.step_id)).map((r) => ({ id: r.id, report_no: r.report_no, reason: '状态已变更或已被他人核定' }));
    batchResult.value = { success: Math.max(0, Number(affected ? picked.length - fails.length : 0)), fails };
    if (!fails.length) ElMessage.success('批量核定完成 ' + picked.length + ' 单');
    else ElMessage.warning('批量完成，失败 ' + fails.length + ' 单已列原因');
    await Promise.all([loadMetrics(), loadCollege()]);
    batchSelected.value = [];
  } catch (e) {
    ElMessage.error('批量核定失败：' + (e.message || '请重试'));
  } finally {
    batchSubmitting.value = false;
  }
}

function exportTodo() {
  const filename = '缴费待核定_' + (filters.batch || '全部批次') + '_' + new Date().toISOString().slice(0, 10) + '.csv';
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  window.__HC_DOWNLOAD__({
    url: API.list,
    method: 'post',
    params: {
      college: filters.college,
      batch: filters.batch,
      keyword: filters.keyword,
      page: 1,
      perPage: 200
    },
    filename
  });
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadFilters();
    await Promise.all([loadMetrics(), reloadList(), loadCollege()]);
  } finally {
    refreshing.value = false;
  }
}

watch(
  () => [form.aidType, form.conclusion, form.deferDate, form.remark],
  () => { if (step.value === 1 && selected.value) scheduleDraft(); }
);
watch(step, (v) => {
  if (v === 0) nextTick(() => { if (chart) chart.resize(); });
});

onMounted(async () => {
  await loadFilters();
  await Promise.all([loadMetrics(), reloadList(), loadCollege()]);
  await restoreOnMount();
  window.addEventListener('resize', onResize);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (draftTimer) clearTimeout(draftTimer);
  if (kwTimer) clearTimeout(kwTimer);
  if (chart) { chart.dispose(); chart = null; }
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form = resolveComponent("el-form");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[17] || (_cache[17] = createElementVNode("div", { class: "fcd-head__main" }, [
        createElementVNode("div", { class: "fcd-eyebrow" }, "报到办理 · 财务缴费核验员"),
        createElementVNode("h1", { class: "fcd-title" }, "缴费资助核验台"),
        createElementVNode("p", { class: "fcd-desc" }, "按「选择待办 → 核定填报 → 预览回写」三步核定绿色通道资助与缓缴；每步自动存草稿，退出再进回到原步骤。")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "口径时间 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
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
            _cache[15] || (_cache[15] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: exportTodo
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Download))
              ]),
              _: 1
            }),
            _cache[16] || (_cache[16] = createElementVNode("span", null, "导出待办", -1))
          ]),
          _: 1
        })
      ])
    ]),
    createElementVNode("section", _hoisted_5, [
      (openBlock(), createElementBlock(Fragment, null, renderList(kpis, (k) => {
        return createElementVNode("article", {
          key: k.key,
          class: normalizeClass(["fcd-kpi", 'fcd-kpi--' + k.tone])
        }, [
          createElementVNode("div", _hoisted_6, toDisplayString(k.label), 1),
          createElementVNode("div", _hoisted_7, [
            createTextVNode(toDisplayString(fmtNum(metrics[k.key])), 1),
            createElementVNode("em", null, toDisplayString(k.unit), 1)
          ]),
          createElementVNode("div", _hoisted_8, toDisplayString(k.hint), 1)
        ], 2)
      }), 64))
    ]),
    createElementVNode("nav", _hoisted_9, [
      (openBlock(), createElementBlock(Fragment, null, renderList(steps, (s, i) => {
        return createElementVNode("button", {
          key: s.key,
          type: "button",
          class: normalizeClass(["fcd-step", { 'is-current': step.value === i, 'is-done': i < maxStep.value && step.value !== i, 'is-locked': i > maxStep.value }]),
          disabled: i > maxStep.value,
          onClick: $event => (goStep(i))
        }, [
          createElementVNode("span", _hoisted_11, toDisplayString(i < maxStep.value && step.value !== i ? '✓' : i + 1), 1),
          createElementVNode("span", _hoisted_12, [
            createElementVNode("strong", null, toDisplayString(s.label), 1),
            createElementVNode("small", null, toDisplayString(s.hint), 1)
          ]),
          createElementVNode("span", _hoisted_13, toDisplayString(stepCount(i)), 1)
        ], 10, _hoisted_10)
      }), 64))
    ]),
    createElementVNode("main", _hoisted_14, [
      withDirectives(createElementVNode("section", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          createElementVNode("div", _hoisted_17, [
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", null, [
                _cache[18] || (_cache[18] = createElementVNode("h2", null, "缴费待核定", -1)),
                createElementVNode("p", null, "共 " + toDisplayString(listTotal.value) + " 单，按报到时间倒序；点行选中后进入核定。", 1)
              ]),
              createElementVNode("span", _hoisted_19, toDisplayString(listTotal.value) + " 单待办", 1)
            ]),
            createElementVNode("div", _hoisted_20, [
              createVNode(_component_el_select, {
                modelValue: filters.college,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.college) = $event)),
                placeholder: "全部学院",
                clearable: "",
                size: "default",
                onChange: onFilter
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(collegeOptions.value, (o) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: o.value,
                      label: o.label,
                      value: o.value
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              createVNode(_component_el_select, {
                modelValue: filters.batch,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.batch) = $event)),
                placeholder: "全部批次",
                clearable: "",
                size: "default",
                onChange: onFilter
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(batchOptions.value, (o) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: o.value,
                      label: o.label,
                      value: o.value
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              createVNode(_component_el_input, {
                modelValue: filters.keyword,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.keyword) = $event)),
                placeholder: "单号 / 姓名 / 考生号",
                clearable: "",
                size: "default",
                onInput: onKeyword,
                onKeyup: withKeys(onFilter, ["enter"])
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
              createVNode(_component_el_button, { onClick: resetFilters }, {
                default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              })
            ]),
            (listLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_21, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("div", {
                      key: n,
                      class: "fcd-skeleton"
                    })
                  }), 64)),
                  _cache[20] || (_cache[20] = createElementVNode("p", null, "正在加载待核定单…", -1))
                ]))
              : (listError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_22, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Warning))
                      ]),
                      _: 1
                    }),
                    createElementVNode("p", null, toDisplayString(listError.value), 1),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: reloadList
                    }, {
                      default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    createVNode(_component_el_table, {
                      data: rows.value,
                      class: "fcd-table",
                      "highlight-current-row": "",
                      "row-key": "id",
                      "row-class-name": rowClass,
                      onRowClick: selectRow
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          label: "报到单",
                          "min-width": "150"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("div", _hoisted_23, toDisplayString(row.report_no), 1),
                            createElementVNode("div", _hoisted_24, toDisplayString(row.student_name) + " · " + toDisplayString(row.major_name || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "学院 / 批次",
                          "min-width": "140"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("div", _hoisted_25, toDisplayString(row.college_name), 1),
                            createElementVNode("div", _hoisted_26, toDisplayString(row.batch_no), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "报到状态",
                          "min-width": "104"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: normalizeClass(["fcd-tag", statusClass(row.report_status_name)])
                            }, toDisplayString(row.report_status_name), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "缴费环节",
                          "min-width": "96"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: normalizeClass(["fcd-tag", statusClass(row.step_status_name)])
                            }, toDisplayString(row.step_status_name), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "计划完成",
                          "min-width": "112"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: normalizeClass({ 'fcd-overdue': isOverdue(row) })
                            }, toDisplayString(row.plan_end || '—'), 3),
                            (isOverdue(row))
                              ? (openBlock(), createElementBlock("div", _hoisted_27, "已逾期"))
                              : createCommentVNode("", true)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "草稿",
                          width: "70",
                          align: "center"
                        }, {
                          default: withCtx(({ row }) => [
                            (row.has_draft)
                              ? (openBlock(), createElementBlock("span", _hoisted_28, "●"))
                              : (openBlock(), createElementBlock("span", _hoisted_29, "—"))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "88",
                          align: "right"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_button, {
                              link: "",
                              type: "primary",
                              onClick: withModifiers($event => (openReport(row)), ["stop"])
                            }, {
                              default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"]),
                    (!rows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_30, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(DocumentChecked))
                            ]),
                            _: 1
                          }),
                          _cache[25] || (_cache[25] = createElementVNode("p", null, "当前筛选下没有待核定单", -1)),
                          _cache[26] || (_cache[26] = createElementVNode("small", null, "可以清空学院/批次筛选，或稍后刷新再试。", -1)),
                          createElementVNode("div", _hoisted_31, [
                            createVNode(_component_el_button, { onClick: resetFilters }, {
                              default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                                createTextVNode("清空筛选", -1)
                              ]))]),
                              _: 1
                            }),
                            createVNode(_component_el_button, {
                              type: "primary",
                              onClick: reloadList
                            }, {
                              default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                                createTextVNode("刷新待办", -1)
                              ]))]),
                              _: 1
                            })
                          ])
                        ]))
                      : createCommentVNode("", true),
                    createElementVNode("div", _hoisted_32, [
                      createElementVNode("div", _hoisted_33, [
                        (selected.value)
                          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                              createElementVNode("span", _hoisted_34, toDisplayString(selected.value.student_name), 1),
                              createElementVNode("span", _hoisted_35, toDisplayString(selected.value.report_no) + " · " + toDisplayString(selected.value.college_name) + " · " + toDisplayString(selected.value.batch_no), 1)
                            ], 64))
                          : (openBlock(), createElementBlock("span", _hoisted_36, "尚未选择待办，先点一行"))
                      ]),
                      createVNode(_component_el_button, {
                        type: "primary",
                        disabled: !selected.value,
                        onClick: startCheck
                      }, {
                        default: withCtx(() => [
                          _cache[27] || (_cache[27] = createTextVNode(" 开始核定 ", -1)),
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(ArrowRight))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    createVNode(_component_el_pagination, {
                      "current-page": page.value,
                      "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
                      class: "fcd-pager",
                      background: "",
                      layout: "prev, pager, next, total",
                      "page-size": unref(perPage),
                      total: listTotal.value,
                      onCurrentChange: onPage
                    }, null, 8, ["current-page", "page-size", "total"])
                  ], 64))
          ]),
          createElementVNode("aside", _hoisted_37, [
            _cache[32] || (_cache[32] = createElementVNode("div", { class: "fcd-card fcd-note" }, [
              createElementVNode("h3", null, "核定口径"),
              createElementVNode("ul", null, [
                createElementVNode("li", null, [
                  createElementVNode("b", null, "待办口径"),
                  createTextVNode("：报到单「缴费核验」环节未完成，且报到状态不是「退档」。")
                ]),
                createElementVNode("li", null, [
                  createElementVNode("b", null, "缓缴口径"),
                  createTextVNode("：结论为缓缴核定时必须填期限，写入报到单缓报原因。")
                ]),
                createElementVNode("li", null, [
                  createElementVNode("b", null, "回写口径"),
                  createTextVNode("：环节置已完成并写实际完成时间，报到状态按结论映射。")
                ])
              ]),
              createElementVNode("p", { class: "fcd-note__source" }, "数据来源：M01 报到单 + M02 缴费环节；M24 建表后切回申请来源。")
            ], -1)),
            createElementVNode("div", _hoisted_38, [
              createElementVNode("div", _hoisted_39, [
                _cache[29] || (_cache[29] = createElementVNode("div", null, [
                  createElementVNode("h3", null, "学院待核定分布"),
                  createElementVNode("p", null, "点条按学院过滤待办")
                ], -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: loadCollege
                }, {
                  default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                    createTextVNode("刷新", -1)
                  ]))]),
                  _: 1
                })
              ]),
              (chartError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_40, [
                    createElementVNode("p", null, toDisplayString(chartError.value), 1),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: loadCollege
                    }, {
                      default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!collegeRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[31] || (_cache[31] = [
                      createElementVNode("p", null, "当前筛选下没有可统计的学院", -1)
                    ]))]))
                  : createCommentVNode("", true),
              withDirectives(createElementVNode("div", {
                ref_key: "collegeChartEl",
                ref: collegeChartEl,
                class: "fcd-chart"
              }, null, 512), [
                [vShow, collegeRows.value.length]
              ]),
              createElementVNode("p", _hoisted_42, "合计 " + toDisplayString(collegePendingSum.value) + " 单 · " + toDisplayString(collegeRows.value.length) + " 个学院", 1)
            ])
          ])
        ])
      ], 512), [
        [vShow, step.value === 0]
      ]),
      withDirectives(createElementVNode("section", _hoisted_43, [
        createElementVNode("div", _hoisted_44, [
          createElementVNode("div", _hoisted_45, [
            createElementVNode("div", _hoisted_46, [
              createElementVNode("div", null, [
                _cache[33] || (_cache[33] = createElementVNode("h2", null, "核定填报", -1)),
                (selected.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_47, toDisplayString(selected.value.report_no) + " · " + toDisplayString(selected.value.student_name) + " · " + toDisplayString(selected.value.college_name), 1))
                  : createCommentVNode("", true)
              ]),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                disabled: !selected.value,
                onClick: openStep
              }, {
                default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                  createTextVNode("查看环节", -1)
                ]))]),
                _: 1
              }, 8, ["disabled"]),
              createElementVNode("span", {
                class: normalizeClass(["fcd-draft-badge", 'is-' + draftState.value])
              }, [
                (draftState.value === 'saving')
                  ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                      default: withCtx(() => [
                        createVNode(unref(Loading))
                      ]),
                      _: 1
                    }))
                  : (draftState.value === 'saved')
                    ? (openBlock(), createBlock(_component_el_icon, { key: 1 }, {
                        default: withCtx(() => [
                          createVNode(unref(CircleCheck))
                        ]),
                        _: 1
                      }))
                    : (draftState.value === 'error')
                      ? (openBlock(), createBlock(_component_el_icon, { key: 2 }, {
                          default: withCtx(() => [
                            createVNode(unref(Warning))
                          ]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                createElementVNode("span", null, toDisplayString(draftText.value), 1),
                (draftState.value === 'error')
                  ? (openBlock(), createElementBlock("button", {
                      key: 3,
                      type: "button",
                      class: "fcd-link",
                      onClick: saveDraftNow
                    }, "重试"))
                  : createCommentVNode("", true)
              ], 2)
            ]),
            createElementVNode("div", _hoisted_48, [
              createElementVNode("div", null, [
                _cache[35] || (_cache[35] = createElementVNode("span", null, "报到状态", -1)),
                createElementVNode("b", null, toDisplayString(selected.value ? selected.value.report_status_name : '—'), 1)
              ]),
              createElementVNode("div", null, [
                _cache[36] || (_cache[36] = createElementVNode("span", null, "缴费环节", -1)),
                createElementVNode("b", null, toDisplayString(selected.value ? selected.value.step_status_name : '—'), 1)
              ]),
              createElementVNode("div", null, [
                _cache[37] || (_cache[37] = createElementVNode("span", null, "计划完成", -1)),
                createElementVNode("b", null, toDisplayString(selected.value ? selected.value.plan_end || '—' : '—'), 1)
              ]),
              createElementVNode("div", null, [
                _cache[38] || (_cache[38] = createElementVNode("span", null, "批次", -1)),
                createElementVNode("b", null, toDisplayString(selected.value ? selected.value.batch_no : '—'), 1)
              ])
            ]),
            createVNode(_component_el_form, {
              class: "fcd-form",
              "label-position": "top",
              onSubmit: _cache[8] || (_cache[8] = withModifiers(() => {}, ["prevent"]))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: "资助方式",
                  required: "",
                  error: errors.aidType
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.aidType,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.aidType) = $event)),
                      placeholder: "请选择资助方式",
                      class: "fcd-field",
                      onChange: touchForm
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(aidOptions.value, (o) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: o.value,
                            label: o.label,
                            value: o.label
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["error"]),
                createVNode(_component_el_form_item, {
                  label: "核定结论",
                  required: "",
                  error: errors.conclusion
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: form.conclusion,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.conclusion) = $event)),
                      class: "fcd-radios",
                      onChange: onConclusion
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(conclusionOptions.value, (o) => {
                          return (openBlock(), createBlock(_component_el_radio_button, {
                            key: o.value,
                            label: o.label
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(o.label), 1)
                            ]),
                            _: 2
                          }, 1032, ["label"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["error"]),
                (needDefer.value)
                  ? (openBlock(), createBlock(_component_el_form_item, {
                      key: 0,
                      label: "缓缴期限",
                      required: "",
                      error: errors.deferDate
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_date_picker, {
                          modelValue: form.deferDate,
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.deferDate) = $event)),
                          type: "date",
                          "value-format": "YYYY-MM-DD",
                          placeholder: "选择缓缴截止日",
                          class: "fcd-field",
                          "disabled-date": disablePast,
                          onChange: touchForm
                        }, null, 8, ["modelValue"]),
                        _cache[39] || (_cache[39] = createElementVNode("span", { class: "fcd-hint" }, "不得早于今日，建议不超过 90 天。", -1))
                      ]),
                      _: 1
                    }, 8, ["error"]))
                  : createCommentVNode("", true),
                createVNode(_component_el_form_item, {
                  label: "核定说明",
                  required: "",
                  error: errors.remark
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.remark,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.remark) = $event)),
                      type: "textarea",
                      rows: 4,
                      maxlength: "300",
                      "show-word-limit": "",
                      placeholder: "写清证明材料核验情况、资助依据与缓缴约定（至少 5 字）",
                      onInput: touchForm
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["error"])
              ]),
              _: 1
            }),
            createElementVNode("div", _hoisted_49, [
              createVNode(_component_el_button, {
                onClick: _cache[9] || (_cache[9] = $event => (goStep(0)))
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(ArrowLeft))
                    ]),
                    _: 1
                  }),
                  _cache[40] || (_cache[40] = createTextVNode("上一步 ", -1))
                ]),
                _: 1
              }),
              createElementVNode("div", _hoisted_50, [
                createVNode(_component_el_button, {
                  disabled: !selected.value,
                  onClick: saveDraftNow
                }, {
                  default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                    createTextVNode("存草稿", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_el_button, {
                  disabled: !selected.value,
                  onClick: openReject
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    _cache[42] || (_cache[42] = createTextVNode("驳回补正 ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_el_button, {
                  disabled: !selected.value,
                  onClick: openBatch
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Files))
                      ]),
                      _: 1
                    }),
                    _cache[43] || (_cache[43] = createTextVNode("批量核定 ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_el_button, {
                  type: "primary",
                  disabled: !canNext.value,
                  onClick: toPreview
                }, {
                  default: withCtx(() => [
                    _cache[44] || (_cache[44] = createTextVNode(" 下一步", -1)),
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(ArrowRight))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ])
          ]),
          createElementVNode("aside", _hoisted_51, [
            createElementVNode("div", _hoisted_52, [
              _cache[45] || (_cache[45] = createElementVNode("h3", null, "提交前校验", -1)),
              createElementVNode("ul", _hoisted_53, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                  return (openBlock(), createElementBlock("li", {
                    key: c.key,
                    class: normalizeClass({ 'is-ok': c.ok })
                  }, [
                    createElementVNode("span", _hoisted_54, toDisplayString(c.ok ? '✓' : '·'), 1),
                    createElementVNode("span", null, toDisplayString(c.label), 1),
                    createElementVNode("em", null, toDisplayString(c.ok ? '已就绪' : '待补充'), 1)
                  ], 2))
                }), 128))
              ])
            ]),
            createElementVNode("div", _hoisted_55, [
              _cache[50] || (_cache[50] = createElementVNode("h3", null, "将写入", -1)),
              createElementVNode("dl", null, [
                createElementVNode("div", null, [
                  _cache[46] || (_cache[46] = createElementVNode("dt", null, "环节状态", -1)),
                  createElementVNode("dd", null, toDisplayString(selected.value ? selected.value.step_status_name : '—') + " → 已完成", 1)
                ]),
                createElementVNode("div", null, [
                  _cache[47] || (_cache[47] = createElementVNode("dt", null, "报到状态", -1)),
                  createElementVNode("dd", null, toDisplayString(selected.value ? selected.value.report_status_name : '—') + " → " + toDisplayString(targetStatusName.value), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[48] || (_cache[48] = createElementVNode("dt", null, "缓缴期限", -1)),
                  createElementVNode("dd", null, toDisplayString(needDefer.value ? (form.deferDate || '待填') : '不涉及'), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[49] || (_cache[49] = createElementVNode("dt", null, "操作人", -1)),
                  createElementVNode("dd", null, toDisplayString(unref(operatorName)), 1)
                ])
              ]),
              _cache[51] || (_cache[51] = createElementVNode("p", { class: "fcd-hint" }, "提交后写入 M02 缴费环节与 M01 报到单，并立即回读校验。", -1))
            ])
          ])
        ])
      ], 512), [
        [vShow, step.value === 1]
      ]),
      withDirectives(createElementVNode("section", _hoisted_56, [
        (result.value)
          ? (openBlock(), createElementBlock("div", _hoisted_57, [
              createElementVNode("div", _hoisted_58, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleCheck))
                  ]),
                  _: 1
                })
              ]),
              _cache[59] || (_cache[59] = createElementVNode("h2", null, "已核定并回写", -1)),
              createElementVNode("p", _hoisted_59, toDisplayString(result.value.report_no) + " · " + toDisplayString(result.value.student_name), 1),
              createElementVNode("dl", _hoisted_60, [
                createElementVNode("div", null, [
                  _cache[52] || (_cache[52] = createElementVNode("dt", null, "缴费环节", -1)),
                  createElementVNode("dd", null, toDisplayString(result.value.step_status_name), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[53] || (_cache[53] = createElementVNode("dt", null, "实际完成", -1)),
                  createElementVNode("dd", null, toDisplayString(result.value.actual_end || '—'), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[54] || (_cache[54] = createElementVNode("dt", null, "报到状态", -1)),
                  createElementVNode("dd", null, toDisplayString(result.value.report_status_name), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[55] || (_cache[55] = createElementVNode("dt", null, "缓缴原因", -1)),
                  createElementVNode("dd", null, toDisplayString(result.value.delay_reason || '—'), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_61, [
                createVNode(_component_el_button, { onClick: backToTodo }, {
                  default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                    createTextVNode("回到待办", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: nextTicket
                }, {
                  default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                    createTextVNode("继续下一单", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[10] || (_cache[10] = $event => (openReport(selected.value)))
                }, {
                  default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                    createTextVNode("查看报到单", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_62, [
              createElementVNode("div", _hoisted_63, [
                createElementVNode("div", null, [
                  _cache[60] || (_cache[60] = createElementVNode("h2", null, "确认回写", -1)),
                  createElementVNode("p", null, toDisplayString(selected.value ? selected.value.report_no + ' · ' + selected.value.student_name : '—'), 1)
                ]),
                _cache[61] || (_cache[61] = createElementVNode("span", { class: "fcd-tag fcd-tag--info" }, "待确认", -1))
              ]),
              createElementVNode("table", _hoisted_64, [
                _cache[62] || (_cache[62] = createElementVNode("thead", null, [
                  createElementVNode("tr", null, [
                    createElementVNode("th", null, "项目"),
                    createElementVNode("th", null, "当前值"),
                    createElementVNode("th", null, "写入值")
                  ])
                ], -1)),
                createElementVNode("tbody", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(previewRows.value, (d) => {
                    return (openBlock(), createElementBlock("tr", {
                      key: d.key,
                      class: normalizeClass({ 'is-changed': d.changed })
                    }, [
                      createElementVNode("td", null, toDisplayString(d.label), 1),
                      createElementVNode("td", null, toDisplayString(d.before), 1),
                      createElementVNode("td", null, [
                        createElementVNode("b", null, toDisplayString(d.after), 1)
                      ])
                    ], 2))
                  }), 128))
                ])
              ]),
              createElementVNode("div", _hoisted_65, [
                _cache[64] || (_cache[64] = createElementVNode("span", { class: "fcd-timeline__dot" }, null, -1)),
                createElementVNode("div", null, [
                  _cache[63] || (_cache[63] = createElementVNode("b", null, "缴费核验 · 核定完成", -1)),
                  createElementVNode("p", null, toDisplayString(writeRemark.value), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_66, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[65] || (_cache[65] = createElementVNode("span", null, "确认后写入报到单与缴费环节，不可原地撤销；如需更正请走驳回补正。", -1))
              ]),
              createElementVNode("div", _hoisted_67, [
                createVNode(_component_el_button, {
                  onClick: _cache[11] || (_cache[11] = $event => (goStep(1)))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(ArrowLeft))
                      ]),
                      _: 1
                    }),
                    _cache[66] || (_cache[66] = createTextVNode("上一步 ", -1))
                  ]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  loading: submitting.value,
                  onClick: confirmSubmit
                }, {
                  default: withCtx(() => [
                    _cache[67] || (_cache[67] = createTextVNode(" 确认回写 ", -1)),
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DocumentChecked))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]))
      ], 512), [
        [vShow, step.value === 2]
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "fcd-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_68, toDisplayString(formTitle.value) + " · " + toDisplayString(formHint.value), 1),
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              id: formId.value,
              onSuccess: onFormSuccess,
              onSwitchMode: onFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: batchOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((batchOpen).value = $event)),
      title: "批量核定",
      width: "90%",
      "align-center": "",
      "append-to-body": "",
      class: "fcd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[13] || (_cache[13] = $event => (batchOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[69] || (_cache[69] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: batchSubmitting.value,
          disabled: !batchSelected.value.length || !canNext.value,
          onClick: confirmBatch
        }, {
          default: withCtx(() => [
            createTextVNode(" 批量核定 " + toDisplayString(batchSelected.value.length) + " 单 ", 1)
          ]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_69, [
          createElementVNode("div", _hoisted_70, [
            createElementVNode("div", null, [
              _cache[68] || (_cache[68] = createElementVNode("b", null, "仅可勾选缴费环节未完成的单", -1)),
              createElementVNode("p", null, "沿用当前「" + toDisplayString(form.aidType || '未选资助方式') + " · " + toDisplayString(form.conclusion || '未选结论') + "」批量回写，逐单留痕。", 1)
            ]),
            createElementVNode("span", _hoisted_71, "已选 " + toDisplayString(batchSelected.value.length) + " 单", 1)
          ]),
          createVNode(_component_el_table, {
            data: batchRows.value,
            height: "330",
            onSelectionChange: onBatchSelect
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                type: "selection",
                width: "46",
                selectable: batchSelectable
              }),
              createVNode(_component_el_table_column, {
                prop: "report_no",
                label: "报到单",
                "min-width": "130"
              }),
              createVNode(_component_el_table_column, {
                prop: "student_name",
                label: "新生",
                "min-width": "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "college_name",
                label: "学院",
                "min-width": "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "batch_no",
                label: "批次",
                "min-width": "120"
              }),
              createVNode(_component_el_table_column, {
                prop: "report_status_name",
                label: "报到状态",
                "min-width": "100"
              }),
              createVNode(_component_el_table_column, {
                prop: "step_status_name",
                label: "缴费环节",
                "min-width": "90"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          (batchResult.value)
            ? (openBlock(), createElementBlock("div", _hoisted_72, [
                createElementVNode("div", _hoisted_73, "成功 " + toDisplayString(batchResult.value.success) + " 单", 1),
                (batchResult.value.fails.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_74, [
                      createTextVNode(" 失败 " + toDisplayString(batchResult.value.fails.length) + " 单： ", 1),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(batchResult.value.fails, (f) => {
                        return (openBlock(), createElementBlock("span", {
                          key: f.id
                        }, toDisplayString(f.report_no) + "（" + toDisplayString(f.reason) + "）；", 1))
                      }), 128))
                    ]))
                  : createCommentVNode("", true)
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-74e9ef5f"]]);

export { Page, Page as default };
