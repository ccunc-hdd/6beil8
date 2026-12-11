const { ref, reactive, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withCtx, createBlock, withKeys, withModifiers, createCommentVNode, normalizeStyle, unref  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "rds",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "rds-head" };
const _hoisted_3 = { class: "rds-head__left" };
const _hoisted_4 = { class: "rds-head__sub" };
const _hoisted_5 = { class: "rds-head__time" };
const _hoisted_6 = { class: "rds-kpis" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "rds-kpi__label" };
const _hoisted_9 = { class: "rds-kpi__value" };
const _hoisted_10 = { class: "rds-head__ops" };
const _hoisted_11 = { class: "rds-body" };
const _hoisted_12 = { class: "rds-col rds-col--queue" };
const _hoisted_13 = { class: "rds-col__head" };
const _hoisted_14 = { class: "rds-tabs__label" };
const _hoisted_15 = { class: "rds-tabs__num" };
const _hoisted_16 = { class: "rds-filters" };
const _hoisted_17 = {
  key: 0,
  class: "rds-skeleton",
  "aria-busy": "true"
};
const _hoisted_18 = {
  key: 1,
  class: "rds-state rds-state--error"
};
const _hoisted_19 = { class: "rds-state__sub" };
const _hoisted_20 = {
  key: 2,
  class: "rds-state"
};
const _hoisted_21 = { class: "rds-state__main" };
const _hoisted_22 = { class: "rds-state__ops" };
const _hoisted_23 = {
  key: 3,
  class: "rds-cards"
};
const _hoisted_24 = ["aria-selected", "onClick"];
const _hoisted_25 = { class: "rds-card__main" };
const _hoisted_26 = { class: "rds-card__t" };
const _hoisted_27 = { class: "rds-card__name" };
const _hoisted_28 = { class: "rds-card__no" };
const _hoisted_29 = { class: "rds-card__s" };
const _hoisted_30 = { class: "rds-card__m" };
const _hoisted_31 = { class: "rds-card__batch" };
const _hoisted_32 = {
  key: 0,
  class: "rds-card__done"
};
const _hoisted_33 = { class: "rds-card__f" };
const _hoisted_34 = ["onClick"];
const _hoisted_35 = { class: "rds-col__foot" };
const _hoisted_36 = { class: "rds-batch" };
const _hoisted_37 = { class: "rds-batch__txt" };
const _hoisted_38 = { class: "rds-col rds-col--detail" };
const _hoisted_39 = { class: "rds-col__head rds-col__head--detail" };
const _hoisted_40 = { class: "rds-sum" };
const _hoisted_41 = { class: "rds-sum__name" };
const _hoisted_42 = { class: "rds-sum__no" };
const _hoisted_43 = { class: "rds-sum__meta" };
const _hoisted_44 = {
  key: 1,
  class: "rds-sum__meta"
};
const _hoisted_45 = { class: "rds-sum__ops" };
const _hoisted_46 = { class: "rds-col__body" };
const _hoisted_47 = {
  key: 0,
  class: "rds-state"
};
const _hoisted_48 = {
  key: 0,
  class: "rds-skeleton",
  "aria-busy": "true"
};
const _hoisted_49 = {
  key: 1,
  class: "rds-state rds-state--error"
};
const _hoisted_50 = { class: "rds-state__sub" };
const _hoisted_51 = { class: "rds-progress__head" };
const _hoisted_52 = { class: "rds-progress__rate" };
const _hoisted_53 = { class: "rds-progress__track" };
const _hoisted_54 = { class: "rds-progress__nums" };
const _hoisted_55 = { class: "rds-progress__fold" };
const _hoisted_56 = {
  key: 0,
  class: "rds-major"
};
const _hoisted_57 = {
  key: 0,
  class: "rds-skeleton"
};
const _hoisted_58 = {
  key: 1,
  class: "rds-state rds-state--error"
};
const _hoisted_59 = {
  key: 2,
  class: "rds-state"
};
const _hoisted_60 = { class: "rds-major__name" };
const _hoisted_61 = { class: "rds-major__num" };
const _hoisted_62 = { class: "rds-major__rate" };
const _hoisted_63 = { class: "rds-block" };
const _hoisted_64 = { class: "rds-block__t" };
const _hoisted_65 = {
  key: 0,
  class: "rds-state rds-state--inline"
};
const _hoisted_66 = { class: "rds-step" };
const _hoisted_67 = { class: "rds-step__t" };
const _hoisted_68 = { class: "rds-step__name" };
const _hoisted_69 = {
  key: 0,
  class: "rds-step__over"
};
const _hoisted_70 = { class: "rds-step__m" };
const _hoisted_71 = { key: 0 };
const _hoisted_72 = {
  key: 0,
  class: "rds-step__remark"
};
const _hoisted_73 = { class: "rds-block" };
const _hoisted_74 = { class: "rds-block__t" };
const _hoisted_75 = {
  key: 0,
  class: "rds-state rds-state--inline"
};
const _hoisted_76 = { class: "rds-mat__name" };
const _hoisted_77 = {
  key: 0,
  class: "rds-mat__must"
};
const _hoisted_78 = { class: "rds-mat__body" };
const _hoisted_79 = { class: "rds-mat__k" };
const _hoisted_80 = { class: "rds-mat__k" };
const _hoisted_81 = { class: "rds-mat__k" };
const _hoisted_82 = { class: "rds-mat__ops" };
const _hoisted_83 = { class: "rds-col rds-col--action" };
const _hoisted_84 = { class: "rds-col__head rds-col__head--action" };
const _hoisted_85 = { class: "rds-col__sub" };
const _hoisted_86 = { class: "rds-col__body" };
const _hoisted_87 = {
  key: 0,
  class: "rds-state"
};
const _hoisted_88 = {
  key: 0,
  class: "rds-state rds-state--inline"
};
const _hoisted_89 = { class: "rds-state__main" };
const _hoisted_90 = {
  key: 1,
  class: "rds-form"
};
const _hoisted_91 = { class: "rds-form__ops" };
const _hoisted_92 = { class: "rds-block" };
const _hoisted_93 = { class: "rds-block__t" };
const _hoisted_94 = {
  key: 0,
  class: "rds-state rds-state--inline"
};
const _hoisted_95 = { class: "rds-trace" };
const _hoisted_96 = { class: "rds-trace__t" };
const _hoisted_97 = { class: "rds-trace__m" };
const _hoisted_98 = { class: "rds-dialog__hint" };
const _hoisted_99 = { class: "rds-return" };
const _hoisted_100 = { class: "rds-return__k" };
const _hoisted_101 = { class: "rds-return__k" };
const PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
  list: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_list',
  metrics: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_metrics',
  filters: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_filters',
  steps: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_steps',
  materials: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_materials',
  major: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_major',
  dispose: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_dispose',
  trace: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_trace',
  returnMat: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_return',
  back: '/api/lc/data-service/lc_report_6beil8_bd_report_desk_back'
};

const tabs = [
  { name: 'pending', label: '待复核', countKey: 'pending' },
  { name: 'verify', label: '待现场核验', countKey: 'verify' },
  { name: 'material', label: '材料审核中', countKey: 'material' }
];
const kpis = [
  { key: 'pending', label: '待复核', tone: 'blue', tab: 'pending' },
  { key: 'material', label: '材料审核中', tone: 'orange', tab: 'material' },
  { key: 'verify', label: '待现场核验', tone: 'cyan', tab: 'verify' },
  { key: 'delayed_count', label: '缓报 / 退档', tone: 'red', tab: '' }
];

const activeTab = ref('pending');
const filters = reactive({ batch: '', college: '', keyword: '' });
const filterOptions = reactive({ batch: [], college: [] });
const metrics = reactive({ total: 0, reported: 0, pending: 0, verify: 0, material: 0, delayed_count: 0, rejected: 0 });
const updatedAt = ref('');

const queue = ref([]);
const queueTotal = ref(0);
const page = ref(1);
const perPage = PER_PAGE;
const queueLoading = ref(false);
const queueError = ref('');
const selected = ref(null);
const selectedIds = ref([]);

const steps = ref([]);
const materials = ref([]);
const majorRows = ref([]);
const majorOpen = ref(false);
const majorLoading = ref(false);
const majorError = ref('');
const openMaterials = ref([]);
const detailLoading = ref(false);
const detailError = ref('');

const disposeForm = reactive({ target: '', deadline: '', reason: '' });
const submitting = ref(false);
const batching = ref(false);

const formOpen = ref(false);
const formMode = ref('view');
const formId = ref('');
const formTable = ref('lc_report_6beil8');
const formTitle = ref('报到单');

const returnOpen = ref(false);
const returnTarget = ref({});
const returnReason = ref('');
const returnSubmitting = ref(false);

let queueSeq = 0;
let detailSeq = 0;
let keywordTimer = null;

const progress = computed(() => {
  const should = Math.max(Number(metrics.total || 0) - Number(metrics.rejected || 0), 0);
  const reported = Number(metrics.reported || 0);
  const rate = should > 0 ? Number(((reported * 100) / should).toFixed(1)) : 0;
  return { should, reported, rate }
});

const canDispose = computed(() => !!selected.value && selected.value.report_status_name === '已报到');
const canSubmit = computed(() => {
  if (!disposeForm.target) return false
  if (disposeForm.target === '已报到') return true
  if (disposeForm.target === '缓报') return !!disposeForm.deadline && !!disposeForm.reason.trim()
  return !!disposeForm.reason.trim()
});
const emptyText = computed(() => {
  if (activeTab.value === 'pending') return '本页签暂无待复核报到单'
  if (activeTab.value === 'verify') return '本页签暂无待现场核验报到单'
  return '本页签暂无材料审核中报到单'
});
const traceItems = computed(() => steps.value.filter((s) => String(s.step_remark || '').includes('[复核]')));
const formPath = computed(() => {
  const appId = sessionStorage.getItem('App-Id') || '';
  const path = '/dynamic/' + formTable.value + '/form';
  return appId ? '/app/' + appId + path : path
});

function fmtDate(v) {
  if (!v) return ''
  const s = String(v).replace('T', ' ');
  return s.length > 16 ? s.slice(0, 16) : s
}
function statusStyle(name) {
  const map = {
    已报到: '#1B5FA8',
    待现场核验: '#D98A1F',
    缓报: '#D98A1F',
    退档: '#C24B4B',
    已完成: '#2E9E5B',
    已通过: '#2E9E5B',
    已退回: '#C24B4B',
    未开始: '#5B6B82',
    待上传: '#5B6B82',
    待核验: '#1B5FA8',
    材料审核中: '#1B5FA8',
    进行中: '#1B5FA8'
  };
  const color = map[name] || '#5B6B82';
  return { color, borderColor: color, background: color + '1A' }
}
function stepColor(s) {
  if (s.step_status_name === '已完成') return '#2E9E5B'
  if (isOverdue(s)) return '#C24B4B'
  if (s.step_status_name === '进行中') return '#1B5FA8'
  return '#B9C4D4'
}
function traceColor(t) {
  const text = String(t.step_remark || '');
  if (text.includes('缓报')) return '#D98A1F'
  if (text.includes('退档')) return '#C24B4B'
  return '#2E9E5B'
}
function isOverdue(s) {
  if (!s || s.step_status_name === '已完成' || !s.plan_end) return false
  return new Date(String(s.plan_end).replace(/-/g, '/')) < new Date()
}
function traceText(t) {
  const text = String(t.step_remark || '');
  const idx = text.indexOf('[复核]');
  return idx >= 0 ? text.slice(idx + 4).trim() : text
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
    const rows = rowsOf(data);
    filterOptions.batch = rows.filter((r) => r.kind === 'batch');
    filterOptions.college = rows.filter((r) => r.kind === 'college');
  } catch (e) {
    filterOptions.batch = [];
    filterOptions.college = [];
  }
}

async function loadMetrics() {
  const data = await callService(API.metrics, { batch: filters.batch, college: filters.college });
  const row = rowsOf(data)[0] || {};
  Object.keys(metrics).forEach((k) => {
    metrics[k] = row[k] == null ? 0 : Number(row[k]);
  });
  updatedAt.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
}

async function reloadQueue() {
  const seq = ++queueSeq;
  page.value = page.value || 1;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const data = await callService(API.list, {
      tab: activeTab.value,
      batch: filters.batch,
      college: filters.college,
      keyword: filters.keyword,
      page: page.value,
      perPage: perPage
    });
    if (seq !== queueSeq) return
    queue.value = rowsOf(data);
    queueTotal.value = totalOf(data);
    selectedIds.value = [];
    if (queue.value.length) {
      const keep = selected.value && queue.value.find((r) => r.id === selected.value.id);
      selectRow(keep || queue.value[0], true);
    } else {
      selected.value = null;
      clearDetail();
    }
  } catch (e) {
    if (seq !== queueSeq) return
    queueError.value = e.message || '查询失败';
    queue.value = [];
    queueTotal.value = 0;
  } finally {
    if (seq === queueSeq) queueLoading.value = false;
  }
}

function clearDetail() {
  detailSeq++;
  steps.value = [];
  materials.value = [];
  majorRows.value = [];
  majorOpen.value = false;
  openMaterials.value = [];
  detailError.value = '';
}

function selectRow(row, silent) {
  if (!row) return
  if (selected.value && selected.value.id === row.id && !silent) {
    loadDetail(row.id);
    return
  }
  selected.value = row;
  resetDispose();
  loadDetail(row.id);
}

async function loadDetail(id) {
  if (!id) return
  const seq = ++detailSeq;
  detailLoading.value = true;
  detailError.value = '';
  steps.value = [];
  materials.value = [];
  majorRows.value = [];
  openMaterials.value = [];
  try {
    const [s, m] = await Promise.all([callService(API.steps, { id }), callService(API.materials, { id })]);
    if (seq !== detailSeq) return
    steps.value = rowsOf(s);
    materials.value = rowsOf(m);
  } catch (e) {
    if (seq !== detailSeq) return
    detailError.value = e.message || '详情加载失败';
  } finally {
    if (seq === detailSeq) detailLoading.value = false;
  }
}

async function loadMajor() {
  majorLoading.value = true;
  majorError.value = '';
  try {
    const data = await callService(API.major, { batch: filters.batch, college: filters.college });
    majorRows.value = rowsOf(data);
  } catch (e) {
    majorError.value = e.message || '加载失败';
    majorRows.value = [];
  } finally {
    majorLoading.value = false;
  }
}
function toggleMajor() {
  majorOpen.value = !majorOpen.value;
  if (majorOpen.value && !majorRows.value.length) loadMajor();
}

function onTabChange() {
  page.value = 1;
  selected.value = null;
  clearDetail();
  reloadQueue();
}
watch(activeTab, () => onTabChange());
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    page.value = 1;
    reloadQueue();
  }, 300);
}
function clearFilters() {
  filters.batch = '';
  filters.college = '';
  filters.keyword = '';
  page.value = 1;
  reloadQueue();
}
function jumpTab(tab) {
  if (!tab) return
  if (activeTab.value === tab) return
  activeTab.value = tab;
}
function move(step) {
  if (!queue.value.length) return
  const idx = queue.value.findIndex((r) => selected.value && r.id === selected.value.id);
  const next = Math.min(Math.max(idx + step, 0), queue.value.length - 1);
  if (next === idx) return
  selectRow(queue.value[next]);
}

function toggleSelect(row) {
  const id = row.id;
  if (selectedIds.value.includes(id)) {
    selectedIds.value = selectedIds.value.filter((x) => x !== id);
  } else {
    selectedIds.value = selectedIds.value.concat(id);
  }
}
function selectPageAll() {
  const all = queue.value.filter((r) => r.report_status_name === '已报到').map((r) => r.id);
  selectedIds.value = selectedIds.value.length === all.length ? [] : all;
}

async function refreshAll() {
  try {
    await loadMetrics();
  } catch (e) {
    ElMessage.error('指标加载失败：' + (e.message || ''));
  }
  reloadQueue();
}

function resetDispose() {
  disposeForm.target = '';
  disposeForm.deadline = '';
  disposeForm.reason = '';
}
function operatorName() {
  return sessionStorage.getItem('nickName') || sessionStorage.getItem('userName') || '当前登录人'
}
function nowText() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}

async function submitDispose() {
  if (!selected.value || !canSubmit.value) return
  const row = selected.value;
  const target = disposeForm.target;
  const label = target === '已报到' ? '复核通过' : target;
  const reason = target === '缓报'
    ? '期限:' + disposeForm.deadline + '；原因:' + disposeForm.reason.trim()
    : (target === '退档' ? disposeForm.reason.trim() : '');
  try {
    await ElMessageBox.confirm(
      '确认对「' + row.student_name + '（' + row.report_no + '）」提交「' + label + '」？提交后写入报到状态并留痕，不可撤销。',
      '复核确认',
      { type: 'warning', confirmButtonText: '确认提交', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  submitting.value = true;
  try {
    const res = await callService(API.dispose, { id: row.id, target, expect: row.report_status_name, reason });
    if (Number(res) === 0) {
      ElMessage.warning('状态已变化，已为你刷新');
      refreshAll();
      return
    }
    const trace = '[复核] ' + label + ' | ' + operatorName() + ' | ' + nowText() + (reason ? ' | ' + reason : '');
    try {
      await callService(API.trace, { id: row.id, trace });
    } catch (e) {
      ElMessage.warning('状态已更新，但留痕写入失败：' + (e.message || ''));
    }
    ElMessage.success(label + '已提交');
    resetDispose();
    await refreshAll();
  } catch (e) {
    ElMessage.error('提交失败：' + (e.message || ''));
  } finally {
    submitting.value = false;
  }
}

async function batchApprove() {
  const rows = queue.value.filter((r) => selectedIds.value.includes(r.id));
  if (!rows.length) return
  try {
    await ElMessageBox.confirm('确认对已选 ' + rows.length + ' 条「已报到」执行批量复核通过？逐单留痕，失败单会列出原因。', '批量复核', {
      type: 'warning',
      confirmButtonText: '确认通过',
      cancelButtonText: '取消'
    });
  } catch (e) {
    return
  }
  batching.value = true;
  const failed = [];
  for (const row of rows) {
    try {
      const res = await callService(API.dispose, { id: row.id, target: '已报到', expect: row.report_status_name, reason: '' });
      if (Number(res) === 0) {
        failed.push(row.report_no + '：状态已变化');
        continue
      }
      await callService(API.trace, { id: row.id, trace: '[复核] 复核通过 | ' + operatorName() + ' | ' + nowText() + ' | 批量通过' });
    } catch (e) {
      failed.push(row.report_no + '：' + (e.message || '失败'));
    }
  }
  batching.value = false;
  if (failed.length) {
    ElMessage.warning('成功 ' + (rows.length - failed.length) + ' 条，失败 ' + failed.length + ' 条：' + failed.join('；'));
  } else {
    ElMessage.success('已通过 ' + rows.length + ' 条');
  }
  selectedIds.value = [];
  await refreshAll();
}

function openForm(mode) {
  if (mode !== 'add' && !selected.value) return
  formTable.value = 'lc_report_6beil8';
  formMode.value = mode;
  formId.value = mode === 'add' ? '' : selected.value.id;
  formTitle.value = mode === 'add' ? '新增报到单' : (mode === 'edit' ? '修改报到单' : '查看报到单');
  formOpen.value = true;
}
function onFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}
function onFormSuccess() {
  formOpen.value = false;
  ElMessage.success('已保存');
  refreshAll();
}

function openDelete(row) {
  if (!row) return
  formTable.value = 'lc_report_6beil8';
  formMode.value = 'view';
  formId.value = row.id;
  formTitle.value = '删除报到单（在列表中勾选后删除）';
  formOpen.value = true;
}
function openMaterialList(m) {
  formTable.value = 'lc_report_material_6beil8';
  formMode.value = 'view';
  formId.value = m.id;
  formTitle.value = '材料明细';
  formOpen.value = true;
}
function openReturn(m) {
  returnTarget.value = m;
  returnReason.value = '';
  returnOpen.value = true;
}
async function submitReturn() {
  const m = returnTarget.value;
  if (!m || !returnReason.value.trim()) return
  returnSubmitting.value = true;
  try {
    const res = await callService(API.returnMat, { materialId: m.id, reason: returnReason.value.trim() });
    if (Number(res) === 0) {
      ElMessage.warning('该材料已是已通过状态，不能退回');
      return
    }
    if (selected.value) {
      await callService(API.back, { id: selected.value.id });
      await callService(API.trace, {
        id: selected.value.id,
        trace: '[复核] 退回重核 | ' + operatorName() + ' | ' + nowText() + ' | ' + m.material_name + '：' + returnReason.value.trim()
      });
    }
    returnOpen.value = false;
    ElMessage.success('已退回，报到单回到材料审核中');
    await refreshAll();
  } catch (e) {
    ElMessage.error('退回失败：' + (e.message || ''));
  } finally {
    returnSubmitting.value = false;
  }
}

function exportQueue() {
  const filename = '报到台账_' + (filters.batch || '全部批次') + '_' + new Date().toISOString().slice(0, 10) + '.csv';
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  window.__HC_DOWNLOAD__({
    url: API.list,
    method: 'post',
    params: {
      tab: activeTab.value,
      batch: filters.batch,
      college: filters.college,
      keyword: filters.keyword,
      page: 1,
      perPage: 200
    },
    filename
  });
}

onMounted(async () => {
  await loadFilters();
  try {
    await loadMetrics();
  } catch (e) {
    ElMessage.error('指标加载失败：' + (e.message || ''));
  }
  await reloadQueue();
});
onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
  queueSeq++;
  detailSeq++;
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_collapse_item = resolveComponent("el-collapse-item");
  const _component_el_collapse = resolveComponent("el-collapse");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[23] || (_cache[23] = createElementVNode("div", { class: "rds-head__title" }, "报到台账工作台", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[22] || (_cache[22] = createTextVNode(" 学院迎新负责人 · 报到季逐单复核 ", -1)),
          createElementVNode("span", _hoisted_5, "数据更新 " + toDisplayString(updatedAt.value || '—'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_6, [
        (openBlock(), createElementBlock(Fragment, null, renderList(kpis, (k) => {
          return createElementVNode("button", {
            key: k.key,
            class: normalizeClass(["rds-kpi", 'rds-kpi--' + k.tone]),
            type: "button",
            onClick: $event => (jumpTab(k.tab))
          }, [
            createElementVNode("span", _hoisted_8, toDisplayString(k.label), 1),
            createElementVNode("span", _hoisted_9, toDisplayString(metrics[k.key] == null ? '—' : metrics[k.key]), 1),
            _cache[24] || (_cache[24] = createElementVNode("i", {
              class: "rds-kpi__bar",
              "aria-hidden": "true"
            }, null, -1))
          ], 10, _hoisted_7)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_10, [
        createVNode(_component_el_button, {
          type: "primary",
          size: "default",
          onClick: _cache[0] || (_cache[0] = $event => (openForm('add')))
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode("新增报到单", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "default",
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "default",
          onClick: exportQueue
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("导出", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          createVNode(_component_el_tabs, {
            modelValue: activeTab.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
            class: "rds-tabs"
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (t) => {
                return createVNode(_component_el_tab_pane, {
                  key: t.name,
                  name: t.name
                }, {
                  label: withCtx(() => [
                    createElementVNode("span", _hoisted_14, [
                      createTextVNode(toDisplayString(t.label), 1),
                      createElementVNode("em", _hoisted_15, toDisplayString(metrics[t.countKey] == null ? 0 : metrics[t.countKey]), 1)
                    ])
                  ]),
                  _: 2
                }, 1032, ["name"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_16, [
            createVNode(_component_el_select, {
              modelValue: filters.batch,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.batch) = $event)),
              placeholder: "全部批次",
              clearable: "",
              size: "small",
              class: "rds-filters__sel",
              onChange: reloadQueue
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(filterOptions.batch, (b) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: b.value,
                    label: b.label,
                    value: b.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: filters.college,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.college) = $event)),
              placeholder: "全部学院",
              clearable: "",
              size: "small",
              class: "rds-filters__sel",
              onChange: reloadQueue
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(filterOptions.college, (c) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: c.value,
                    label: c.label,
                    value: c.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: filters.keyword,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filters.keyword) = $event)),
              placeholder: "姓名/单号/考生号",
              clearable: "",
              size: "small",
              class: "rds-filters__kw",
              onInput: onKeyword
            }, null, 8, ["modelValue"])
          ])
        ]),
        createElementVNode("div", {
          class: "rds-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[6] || (_cache[6] = withKeys(withModifiers($event => (move(-1)), ["prevent"]), ["up"])),
            _cache[7] || (_cache[7] = withKeys(withModifiers($event => (move(1)), ["prevent"]), ["down"])),
            _cache[8] || (_cache[8] = withKeys(withModifiers($event => (selected.value && openForm('view')), ["prevent"]), ["enter"]))
          ]
        }, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "rds-skeleton__row"
                  })
                }), 64))
              ]))
            : (queueError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  _cache[29] || (_cache[29] = createElementVNode("i", { class: "rds-state__icon" }, "!", -1)),
                  _cache[30] || (_cache[30] = createElementVNode("p", { class: "rds-state__main" }, "队列加载失败", -1)),
                  createElementVNode("p", _hoisted_19, toDisplayString(queueError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: reloadQueue
                  }, {
                    default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!queue.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    _cache[33] || (_cache[33] = createElementVNode("i", { class: "rds-state__icon" }, "∅", -1)),
                    createElementVNode("p", _hoisted_21, toDisplayString(emptyText.value), 1),
                    _cache[34] || (_cache[34] = createElementVNode("p", { class: "rds-state__sub" }, "可切换页签或清除筛选后再看", -1)),
                    createElementVNode("div", _hoisted_22, [
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: reloadQueue
                      }, {
                        default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: clearFilters
                      }, {
                        default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_23, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(queue.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.id,
                        class: normalizeClass(["rds-card", { 'is-active': selected.value && selected.value.id === row.id, 'is-reviewed': String(row.reviewed) === '1' }]),
                        role: "option",
                        "aria-selected": selected.value && selected.value.id === row.id ? 'true' : 'false',
                        tabindex: "0",
                        onClick: $event => (selectRow(row))
                      }, [
                        (row.report_status_name === '已报到')
                          ? (openBlock(), createBlock(_component_el_checkbox, {
                              key: 0,
                              class: "rds-card__check",
                              "model-value": selectedIds.value.includes(row.id),
                              onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"])),
                              onChange: $event => (toggleSelect(row))
                            }, null, 8, ["model-value", "onChange"]))
                          : createCommentVNode("", true),
                        createElementVNode("div", _hoisted_25, [
                          createElementVNode("div", _hoisted_26, [
                            createElementVNode("span", _hoisted_27, toDisplayString(row.student_name), 1),
                            createElementVNode("span", _hoisted_28, toDisplayString(row.report_no), 1)
                          ]),
                          createElementVNode("div", _hoisted_29, toDisplayString(row.college_name || '未填学院') + " · " + toDisplayString(row.major_name || '未填专业'), 1),
                          createElementVNode("div", _hoisted_30, [
                            createElementVNode("span", {
                              class: "rds-tag",
                              style: normalizeStyle(statusStyle(row.report_status_name))
                            }, toDisplayString(row.report_status_name), 5),
                            createElementVNode("span", _hoisted_31, toDisplayString(row.batch_no), 1),
                            (String(row.reviewed) === '1')
                              ? (openBlock(), createElementBlock("span", _hoisted_32, "已复核"))
                              : createCommentVNode("", true)
                          ]),
                          createElementVNode("div", _hoisted_33, [
                            createElementVNode("span", null, toDisplayString(fmtDate(row.report_time)) + " · " + toDisplayString(row.check_point || '未填报到点'), 1),
                            createElementVNode("button", {
                              class: "rds-card__del",
                              type: "button",
                              onClick: withModifiers($event => (openDelete(row)), ["stop"])
                            }, "删除", 8, _hoisted_34)
                          ])
                        ])
                      ], 10, _hoisted_24))
                    }), 128))
                  ]))
        ], 32),
        createElementVNode("div", _hoisted_35, [
          createElementVNode("div", _hoisted_36, [
            createElementVNode("span", _hoisted_37, "已选 " + toDisplayString(selectedIds.value.length) + " 条", 1),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !selectedIds.value.length,
              onClick: selectPageAll
            }, {
              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                createTextVNode("全选本页", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              type: "primary",
              disabled: !selectedIds.value.length || batching.value,
              loading: batching.value,
              onClick: batchApprove
            }, {
              default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                createTextVNode("批量复核通过", -1)
              ]))]),
              _: 1
            }, 8, ["disabled", "loading"])
          ]),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((page).value = $event)),
            "page-size": unref(perPage),
            total: queueTotal.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: reloadQueue
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_38, [
        createElementVNode("div", _hoisted_39, [
          (selected.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("div", _hoisted_40, [
                  createElementVNode("span", _hoisted_41, toDisplayString(selected.value.student_name), 1),
                  createElementVNode("span", {
                    class: "rds-tag",
                    style: normalizeStyle(statusStyle(selected.value.report_status_name))
                  }, toDisplayString(selected.value.report_status_name), 5),
                  createElementVNode("span", _hoisted_42, toDisplayString(selected.value.report_no), 1)
                ]),
                createElementVNode("div", _hoisted_43, toDisplayString(selected.value.college_name) + " · " + toDisplayString(selected.value.major_name || '未填专业') + " · " + toDisplayString(selected.value.batch_no) + " · " + toDisplayString(selected.value.check_point || '未填报到点'), 1)
              ], 64))
            : (openBlock(), createElementBlock("div", _hoisted_44, "请选择报到单")),
          createElementVNode("div", _hoisted_45, [
            createVNode(_component_el_button, {
              size: "small",
              disabled: !selected.value,
              onClick: _cache[10] || (_cache[10] = $event => (openForm('view')))
            }, {
              default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                createTextVNode("查看", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !selected.value,
              onClick: _cache[11] || (_cache[11] = $event => (openForm('edit')))
            }, {
              default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                createTextVNode("修改", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        createElementVNode("div", _hoisted_46, [
          (!selected.value)
            ? (openBlock(), createElementBlock("div", _hoisted_47, [...(_cache[39] || (_cache[39] = [
                createElementVNode("i", { class: "rds-state__icon" }, "←", -1),
                createElementVNode("p", { class: "rds-state__main" }, "先从左侧选择一条报到单", -1),
                createElementVNode("p", { class: "rds-state__sub" }, "选中后这里显示环节进度与材料结论", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (detailLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_48, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                        return createElementVNode("div", {
                          key: n,
                          class: "rds-skeleton__row"
                        })
                      }), 64))
                    ]))
                  : (detailError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_49, [
                        _cache[41] || (_cache[41] = createElementVNode("i", { class: "rds-state__icon" }, "!", -1)),
                        _cache[42] || (_cache[42] = createElementVNode("p", { class: "rds-state__main" }, "详情加载失败", -1)),
                        createElementVNode("p", _hoisted_50, toDisplayString(detailError.value), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: _cache[12] || (_cache[12] = $event => (loadDetail(selected.value.id)))
                        }, {
                          default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                        createElementVNode("div", {
                          class: normalizeClass(["rds-progress", { 'is-open': majorOpen.value }]),
                          onClick: toggleMajor
                        }, [
                          createElementVNode("div", _hoisted_51, [
                            _cache[43] || (_cache[43] = createElementVNode("span", null, "本批次报到进度", -1)),
                            createElementVNode("span", _hoisted_52, toDisplayString(progress.value.rate) + "%", 1)
                          ]),
                          createElementVNode("div", _hoisted_53, [
                            createElementVNode("div", {
                              class: "rds-progress__fill",
                              style: normalizeStyle({ width: Math.min(progress.value.rate, 100) + '%' })
                            }, null, 4)
                          ]),
                          createElementVNode("div", _hoisted_54, [
                            createElementVNode("span", null, "应报到 " + toDisplayString(progress.value.should), 1),
                            createElementVNode("span", null, "已报到 " + toDisplayString(progress.value.reported), 1),
                            createElementVNode("span", _hoisted_55, toDisplayString(majorOpen.value ? '收起专业下钻' : '展开专业下钻'), 1)
                          ])
                        ], 2),
                        (majorOpen.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_56, [
                              (majorLoading.value)
                                ? (openBlock(), createElementBlock("div", _hoisted_57, [...(_cache[44] || (_cache[44] = [
                                    createElementVNode("div", { class: "rds-skeleton__row" }, null, -1)
                                  ]))]))
                                : (majorError.value)
                                  ? (openBlock(), createElementBlock("div", _hoisted_58, [
                                      _cache[46] || (_cache[46] = createElementVNode("p", { class: "rds-state__main" }, "专业进度加载失败", -1)),
                                      createVNode(_component_el_button, {
                                        size: "small",
                                        onClick: loadMajor
                                      }, {
                                        default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                          createTextVNode("重试", -1)
                                        ]))]),
                                        _: 1
                                      })
                                    ]))
                                  : (!majorRows.value.length)
                                    ? (openBlock(), createElementBlock("div", _hoisted_59, [...(_cache[47] || (_cache[47] = [
                                        createElementVNode("p", { class: "rds-state__main" }, "当前筛选下没有专业数据", -1)
                                      ]))]))
                                    : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(majorRows.value, (m) => {
                                        return (openBlock(), createElementBlock("div", {
                                          class: "rds-major__row",
                                          key: m.major_name
                                        }, [
                                          createElementVNode("span", _hoisted_60, toDisplayString(m.major_name), 1),
                                          createElementVNode("span", _hoisted_61, toDisplayString(m.reported_count) + "/" + toDisplayString(m.should_count), 1),
                                          createElementVNode("span", _hoisted_62, toDisplayString(m.report_rate) + "%", 1)
                                        ]))
                                      }), 128))
                            ]))
                          : createCommentVNode("", true),
                        createElementVNode("div", _hoisted_63, [
                          createElementVNode("div", _hoisted_64, [
                            _cache[48] || (_cache[48] = createTextVNode("环节进度", -1)),
                            createElementVNode("em", null, toDisplayString(steps.value.length) + " 条", 1)
                          ]),
                          (!steps.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_65, [
                                _cache[50] || (_cache[50] = createElementVNode("p", { class: "rds-state__main" }, "该报到单还没有环节记录", -1)),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  onClick: _cache[13] || (_cache[13] = $event => (loadDetail(selected.value.id)))
                                }, {
                                  default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                                    createTextVNode("刷新", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                            : (openBlock(), createBlock(_component_el_timeline, {
                                key: 1,
                                class: "rds-timeline"
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (s) => {
                                    return (openBlock(), createBlock(_component_el_timeline_item, {
                                      key: s.id,
                                      color: stepColor(s),
                                      hollow: s.step_status_name !== '已完成',
                                      placement: "top"
                                    }, {
                                      default: withCtx(() => [
                                        createElementVNode("div", _hoisted_66, [
                                          createElementVNode("div", _hoisted_67, [
                                            createElementVNode("span", _hoisted_68, toDisplayString(s.step_no) + ". " + toDisplayString(s.step_name), 1),
                                            createElementVNode("span", {
                                              class: "rds-tag rds-tag--sm",
                                              style: normalizeStyle(statusStyle(s.step_status_name))
                                            }, toDisplayString(s.step_status_name), 5),
                                            (isOverdue(s))
                                              ? (openBlock(), createElementBlock("span", _hoisted_69, "已超计划"))
                                              : createCommentVNode("", true)
                                          ]),
                                          createElementVNode("div", _hoisted_70, [
                                            createTextVNode(" 计划 " + toDisplayString(fmtDate(s.plan_start)) + " ~ " + toDisplayString(fmtDate(s.plan_end)) + " ", 1),
                                            (s.actual_end)
                                              ? (openBlock(), createElementBlock("span", _hoisted_71, "· 实际 " + toDisplayString(fmtDate(s.actual_end)), 1))
                                              : createCommentVNode("", true),
                                            createElementVNode("span", null, "· 责任人 " + toDisplayString(s.duty_user || '—'), 1)
                                          ]),
                                          (s.step_remark)
                                            ? (openBlock(), createElementBlock("div", _hoisted_72, toDisplayString(s.step_remark), 1))
                                            : createCommentVNode("", true)
                                        ])
                                      ]),
                                      _: 2
                                    }, 1032, ["color", "hollow"]))
                                  }), 128))
                                ]),
                                _: 1
                              }))
                        ]),
                        createElementVNode("div", _hoisted_73, [
                          createElementVNode("div", _hoisted_74, [
                            _cache[51] || (_cache[51] = createTextVNode("材料结论", -1)),
                            createElementVNode("em", null, toDisplayString(materials.value.length) + " 条", 1)
                          ]),
                          (!materials.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_75, [...(_cache[52] || (_cache[52] = [
                                createElementVNode("p", { class: "rds-state__main" }, "该报到单还没有材料记录", -1)
                              ]))]))
                            : (openBlock(), createBlock(_component_el_collapse, {
                                key: 1,
                                modelValue: openMaterials.value,
                                "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((openMaterials).value = $event)),
                                class: "rds-mat"
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(materials.value, (m) => {
                                    return (openBlock(), createBlock(_component_el_collapse_item, {
                                      key: m.id,
                                      name: m.id
                                    }, {
                                      title: withCtx(() => [
                                        createElementVNode("span", _hoisted_76, toDisplayString(m.material_name), 1),
                                        (String(m.required_flag) === '1')
                                          ? (openBlock(), createElementBlock("span", _hoisted_77, "必交"))
                                          : createCommentVNode("", true),
                                        createElementVNode("span", {
                                          class: "rds-tag rds-tag--sm",
                                          style: normalizeStyle(statusStyle(m.check_result_name))
                                        }, toDisplayString(m.check_result_name), 5)
                                      ]),
                                      default: withCtx(() => [
                                        createElementVNode("div", _hoisted_78, [
                                          createElementVNode("div", _hoisted_79, "材料类型：" + toDisplayString(m.material_type || '—'), 1),
                                          createElementVNode("div", _hoisted_80, "上传时间：" + toDisplayString(fmtDate(m.submit_time) || '—'), 1),
                                          createElementVNode("div", _hoisted_81, "退回原因：" + toDisplayString(m.return_reason || '—'), 1),
                                          createElementVNode("div", _hoisted_82, [
                                            createVNode(_component_el_button, {
                                              size: "small",
                                              disabled: m.check_result_name === '已通过',
                                              onClick: $event => (openReturn(m))
                                            }, {
                                              default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                                                createTextVNode("退回重核", -1)
                                              ]))]),
                                              _: 1
                                            }, 8, ["disabled", "onClick"]),
                                            createVNode(_component_el_button, {
                                              size: "small",
                                              onClick: $event => (openMaterialList(m))
                                            }, {
                                              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                                                createTextVNode("明细", -1)
                                              ]))]),
                                              _: 1
                                            }, 8, ["onClick"])
                                          ])
                                        ])
                                      ]),
                                      _: 2
                                    }, 1032, ["name"]))
                                  }), 128))
                                ]),
                                _: 1
                              }, 8, ["modelValue"]))
                        ])
                      ], 64))
              ], 64))
        ])
      ]),
      createElementVNode("section", _hoisted_83, [
        createElementVNode("div", _hoisted_84, [
          _cache[55] || (_cache[55] = createElementVNode("span", null, "复核处置", -1)),
          createElementVNode("span", _hoisted_85, toDisplayString(selected.value ? selected.value.report_no : '未选单'), 1)
        ]),
        createElementVNode("div", _hoisted_86, [
          (!selected.value)
            ? (openBlock(), createElementBlock("div", _hoisted_87, [...(_cache[56] || (_cache[56] = [
                createElementVNode("p", { class: "rds-state__main" }, "先选报到单再处置", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (!canDispose.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_88, [
                      createElementVNode("p", _hoisted_89, "当前状态「" + toDisplayString(selected.value.report_status_name) + "」不在本页处置范围", 1),
                      _cache[57] || (_cache[57] = createElementVNode("p", { class: "rds-state__sub" }, "仅「已报到」可缓报、退档或复核通过", -1))
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_90, [
                      _cache[65] || (_cache[65] = createElementVNode("div", { class: "rds-form__k" }, "复核结论", -1)),
                      createVNode(_component_el_radio_group, {
                        modelValue: disposeForm.target,
                        "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((disposeForm.target) = $event)),
                        class: "rds-form__radios"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_radio_button, { label: "已报到" }, {
                            default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                              createTextVNode("复核通过", -1)
                            ]))]),
                            _: 1
                          }),
                          createVNode(_component_el_radio_button, { label: "缓报" }, {
                            default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                              createTextVNode("缓报", -1)
                            ]))]),
                            _: 1
                          }),
                          createVNode(_component_el_radio_button, { label: "退档" }, {
                            default: withCtx(() => [...(_cache[60] || (_cache[60] = [
                              createTextVNode("退档", -1)
                            ]))]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      (disposeForm.target === '缓报')
                        ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            _cache[61] || (_cache[61] = createElementVNode("div", { class: "rds-form__k" }, "缓报期限", -1)),
                            createVNode(_component_el_date_picker, {
                              modelValue: disposeForm.deadline,
                              "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((disposeForm.deadline) = $event)),
                              type: "date",
                              "value-format": "YYYY-MM-DD",
                              placeholder: "选择缓报截止日",
                              class: "rds-form__ctl"
                            }, null, 8, ["modelValue"])
                          ], 64))
                        : createCommentVNode("", true),
                      (disposeForm.target && disposeForm.target !== '已报到')
                        ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                            _cache[62] || (_cache[62] = createElementVNode("div", { class: "rds-form__k" }, "原因", -1)),
                            createVNode(_component_el_input, {
                              modelValue: disposeForm.reason,
                              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((disposeForm.reason) = $event)),
                              type: "textarea",
                              rows: 3,
                              maxlength: "200",
                              "show-word-limit": "",
                              placeholder: "写明缓报/退档原因"
                            }, null, 8, ["modelValue"])
                          ], 64))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_91, [
                        createVNode(_component_el_button, {
                          type: "primary",
                          disabled: !canSubmit.value,
                          loading: submitting.value,
                          onClick: submitDispose
                        }, {
                          default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                            createTextVNode("提交复核结论", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled", "loading"]),
                        createVNode(_component_el_button, {
                          disabled: submitting.value,
                          onClick: resetDispose
                        }, {
                          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                            createTextVNode("重置", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"])
                      ]),
                      _cache[66] || (_cache[66] = createElementVNode("div", { class: "rds-form__tip" }, "提交后写入报到状态并追加复核留痕，该单移出「待复核」。", -1))
                    ])),
                createElementVNode("div", _hoisted_92, [
                  createElementVNode("div", _hoisted_93, [
                    _cache[67] || (_cache[67] = createTextVNode("复核留痕", -1)),
                    createElementVNode("em", null, toDisplayString(traceItems.value.length) + " 条", 1)
                  ]),
                  (!traceItems.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_94, [...(_cache[68] || (_cache[68] = [
                        createElementVNode("p", { class: "rds-state__main" }, "尚无复核记录", -1)
                      ]))]))
                    : (openBlock(), createBlock(_component_el_timeline, {
                        key: 1,
                        class: "rds-timeline rds-timeline--trace"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(traceItems.value, (t, i) => {
                            return (openBlock(), createBlock(_component_el_timeline_item, {
                              key: i,
                              color: traceColor(t),
                              placement: "top"
                            }, {
                              default: withCtx(() => [
                                createElementVNode("div", _hoisted_95, [
                                  createElementVNode("div", _hoisted_96, toDisplayString(traceText(t)), 1),
                                  createElementVNode("div", _hoisted_97, "环节 " + toDisplayString(t.step_no) + " · " + toDisplayString(t.step_name), 1)
                                ])
                              ]),
                              _: 2
                            }, 1032, ["color"]))
                          }), 128))
                        ]),
                        _: 1
                      }))
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "rds-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_98, toDisplayString(formTitle.value) + " · 记录 " + toDisplayString(formId.value || '新增') + " · 保存成功后返回本页", 1),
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
      modelValue: returnOpen.value,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((returnOpen).value = $event)),
      title: "退回重核",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "rds-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[20] || (_cache[20] = $event => (returnOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[69] || (_cache[69] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: returnSubmitting.value,
          disabled: !returnReason.value.trim(),
          onClick: submitReturn
        }, {
          default: withCtx(() => [...(_cache[70] || (_cache[70] = [
            createTextVNode("确认退回", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_99, [
          createElementVNode("div", _hoisted_100, "材料：" + toDisplayString(returnTarget.value.material_name || '—'), 1),
          createElementVNode("div", _hoisted_101, "当前结论：" + toDisplayString(returnTarget.value.check_result_name || '—'), 1),
          createVNode(_component_el_input, {
            modelValue: returnReason.value,
            "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((returnReason).value = $event)),
            type: "textarea",
            rows: 3,
            maxlength: "200",
            "show-word-limit": "",
            placeholder: "退回原因（必填）"
          }, null, 8, ["modelValue"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9b8ac928"]]);

export { Page, Page as default };
