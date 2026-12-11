const { computed, reactive, ref, watch, nextTick, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, Fragment, renderList, withKeys, normalizeClass, createVNode, withCtx, createBlock, unref, withModifiers, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "mck",
  "data-page-archetype": "A7"
};
const _hoisted_2 = { class: "mck-head" };
const _hoisted_3 = { class: "mck-head__id" };
const _hoisted_4 = { class: "mck-head__sub" };
const _hoisted_5 = { class: "mck-head__time" };
const _hoisted_6 = { class: "mck-kpis" };
const _hoisted_7 = ["tabindex", "onClick", "onKeydown"];
const _hoisted_8 = { class: "mck-kpi__label" };
const _hoisted_9 = { class: "mck-kpi__value" };
const _hoisted_10 = { class: "mck-head__ops" };
const _hoisted_11 = { class: "mck-queue" };
const _hoisted_12 = { class: "mck-queue__bar" };
const _hoisted_13 = { class: "mck-queue__filters" };
const _hoisted_14 = { class: "mck-queue__nav" };
const _hoisted_15 = { class: "mck-queue__sum" };
const _hoisted_16 = {
  key: 0,
  class: "mck-strip",
  "aria-busy": "true"
};
const _hoisted_17 = {
  key: 1,
  class: "mck-strip__state mck-strip__state--error"
};
const _hoisted_18 = {
  key: 2,
  class: "mck-strip__state"
};
const _hoisted_19 = {
  key: 3,
  class: "mck-strip"
};
const _hoisted_20 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_21 = { class: "mck-strip__t" };
const _hoisted_22 = { class: "mck-strip__name" };
const _hoisted_23 = { class: "mck-strip__no" };
const _hoisted_24 = { class: "mck-strip__s" };
const _hoisted_25 = { class: "mck-strip__m" };
const _hoisted_26 = { class: "mck-strip__batch" };
const _hoisted_27 = { class: "mck-strip__f" };
const _hoisted_28 = { class: "mck-strip__prog" };
const _hoisted_29 = { class: "mck-body" };
const _hoisted_30 = { class: "mck-col mck-col--need" };
const _hoisted_31 = { class: "mck-col__head" };
const _hoisted_32 = { class: "mck-col__sub" };
const _hoisted_33 = { class: "mck-col__body" };
const _hoisted_34 = {
  key: 0,
  class: "mck-col__skeleton",
  "aria-busy": "true"
};
const _hoisted_35 = {
  key: 1,
  class: "mck-state mck-state--error"
};
const _hoisted_36 = { class: "mck-state__sub" };
const _hoisted_37 = {
  key: 2,
  class: "mck-state"
};
const _hoisted_38 = {
  key: 3,
  class: "mck-need"
};
const _hoisted_39 = ["aria-selected", "title", "onClick", "onKeydown"];
const _hoisted_40 = { class: "mck-need__t" };
const _hoisted_41 = { class: "mck-need__name" };
const _hoisted_42 = {
  key: 0,
  class: "mck-tag mck-tag--need"
};
const _hoisted_43 = {
  key: 1,
  class: "mck-tag mck-tag--pick"
};
const _hoisted_44 = ["title"];
const _hoisted_45 = { class: "mck-need__m" };
const _hoisted_46 = { class: "mck-need__pass" };
const _hoisted_47 = { class: "mck-need__miss" };
const _hoisted_48 = { class: "mck-need__bar" };
const _hoisted_49 = { class: "mck-need__f" };
const _hoisted_50 = { class: "mck-need__sum" };
const _hoisted_51 = { class: "mck-col mck-col--diff" };
const _hoisted_52 = { class: "mck-col__head" };
const _hoisted_53 = { class: "mck-col__title" };
const _hoisted_54 = { class: "mck-col__count" };
const _hoisted_55 = { class: "mck-slider" };
const _hoisted_56 = { class: "mck-slider__meta" };
const _hoisted_57 = { class: "mck-caps" };
const _hoisted_58 = ["disabled", "onClick"];
const _hoisted_59 = {
  key: 0,
  class: "mck-col__skeleton",
  "aria-busy": "true"
};
const _hoisted_60 = {
  key: 1,
  class: "mck-state mck-state--error"
};
const _hoisted_61 = { class: "mck-state__sub" };
const _hoisted_62 = {
  key: 2,
  class: "mck-state"
};
const _hoisted_63 = {
  key: 3,
  class: "mck-state"
};
const _hoisted_64 = { class: "mck-chart" };
const _hoisted_65 = {
  key: 0,
  class: "mck-state"
};
const _hoisted_66 = { class: "mck-state__main" };
const _hoisted_67 = { class: "mck-state__sub" };
const _hoisted_68 = {
  key: 1,
  class: "mck-rows"
};
const _hoisted_69 = { class: "mck-row__main" };
const _hoisted_70 = { class: "mck-row__t" };
const _hoisted_71 = { class: "mck-row__name" };
const _hoisted_72 = { class: "mck-row__type" };
const _hoisted_73 = { class: "mck-row__cmp" };
const _hoisted_74 = { class: "mck-row__cell" };
const _hoisted_75 = { class: "mck-row__cell" };
const _hoisted_76 = {
  key: 0,
  class: "mck-row__reason"
};
const _hoisted_77 = { class: "mck-row__side" };
const _hoisted_78 = {
  key: 0,
  class: "mck-row__ops"
};
const _hoisted_79 = {
  key: 1,
  class: "mck-row__ops mck-row__ops--hint"
};
const _hoisted_80 = { class: "mck-col__foot" };
const _hoisted_81 = { class: "mck-batch" };
const _hoisted_82 = { class: "mck-batch__txt" };
const _hoisted_83 = {
  key: 0,
  class: "mck-batch__result"
};
const _hoisted_84 = { class: "mck-col mck-col--got" };
const _hoisted_85 = { class: "mck-col__head" };
const _hoisted_86 = { class: "mck-col__sub" };
const _hoisted_87 = { class: "mck-col__body" };
const _hoisted_88 = {
  key: 0,
  class: "mck-col__skeleton",
  "aria-busy": "true"
};
const _hoisted_89 = {
  key: 1,
  class: "mck-state mck-state--error"
};
const _hoisted_90 = { class: "mck-state__sub" };
const _hoisted_91 = {
  key: 2,
  class: "mck-state"
};
const _hoisted_92 = {
  key: 3,
  class: "mck-got"
};
const _hoisted_93 = ["onClick", "onKeydown"];
const _hoisted_94 = { class: "mck-got__thumb" };
const _hoisted_95 = {
  key: 1,
  class: "mck-got__ph"
};
const _hoisted_96 = { class: "mck-got__body" };
const _hoisted_97 = { class: "mck-got__t" };
const _hoisted_98 = { class: "mck-got__name" };
const _hoisted_99 = { class: "mck-got__s" };
const _hoisted_100 = { class: "mck-got__m" };
const _hoisted_101 = { class: "mck-got__m" };
const _hoisted_102 = {
  key: 0,
  class: "mck-got__reason"
};
const _hoisted_103 = { class: "mck-dialog__hint" };
const _hoisted_104 = { class: "mck-dialog__hint" };
const _hoisted_105 = { class: "mck-return" };
const _hoisted_106 = { class: "mck-return__k" };
const _hoisted_107 = { class: "mck-return__k" };
const _hoisted_108 = { class: "mck-return__k" };
const PER_PAGE = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search  } = window.ElementPlusIconsVue || {};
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
  reports: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_reports',
  materials: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_materials',
  diff: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_diff',
  received: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_received',
  filters: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_filters',
  returnMat: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_return',
  pass: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_pass',
  batch: '/api/lc/data-service/lc_report_material_6beil8_bd_material_check_batch'
};

const capsules = computed(() => [
  { key: 'all', label: '全部', count: pairs.value.length },
  { key: 'reject', label: '不符', count: countState('reject') },
  { key: 'pending', label: '待核', count: countState('pending') },
  { key: 'todo', label: '未交', count: countState('todo') },
  { key: 'missing', label: '缺件', count: countState('missing') },
  { key: 'ok', label: '一致', count: countState('ok') }
]);

const filters = reactive({ college: '', batch: '', status: '', keyword: '' });
const filterOptions = reactive({ college: [], batch: [], status: [] });
const queue = ref([]);
const queueTotal = ref(0);
const page = ref(1);
const perPage = PER_PAGE;
const queueLoading = ref(false);
const queueError = ref('');
const current = ref(null);
const selectedIds = ref([]);
const updatedAt = ref('');

const need = ref([]);
const needLoading = ref(false);
const needError = ref('');
const needActive = ref('');
const needIndex = ref(0);

const pairs = ref([]);
const pairsLoading = ref(false);
const pairsError = ref('');
const capsule = ref('all');
const sliderValue = ref(1);
const locatedKey = ref('');
const locatedMaterialId = ref('');
const rowEls = {};
const gotEls = {};

const got = ref([]);
const gotLoading = ref(false);
const gotError = ref('');
const chartEl = ref(null);

const batchRunning = ref(false);
const batchResults = ref([]);
const returnOpen = ref(false);
const returnTarget = ref({});
const returnReason = ref('');
const returnSubmitting = ref(false);

const formOpen = ref(false);
const formMode = ref('view');
const formId = ref('');
const formTitle = ref('报到单');
const formPath = ref('/dynamic/lc_report_6beil8/form');
const matOpen = ref(false);
const matId = ref('');
const matRow = ref(null);
const matPath = ref('/dynamic/lc_report_material_6beil8/list');
const operatorId = ref('');

let queueSeq = 0;
let pairSeq = 0;
let keywordTimer = null;
let chart = null;

const diffItems = computed(() => {
  const rank = { reject: 0, pending: 1, todo: 2, missing: 3 };
  return pairs.value
    .filter((r) => r.pair_state !== 'ok')
    .slice()
    .sort((a, b) => (rank[a.pair_state] ?? 9) - (rank[b.pair_state] ?? 9))
});
const displayPairs = computed(() => {
  if (capsule.value === 'all') return diffItems.value.concat(pairs.value.filter((r) => r.pair_state === 'ok'))
  return pairs.value.filter((r) => r.pair_state === capsule.value)
});
const needTotal = computed(() => need.value.filter((r) => Number(r.required_rows) > 0).length);
const batchNeedSum = computed(() => {
  const sum = { required: 0, passed: 0, missing: 0 };
  need.value.forEach((r) => {
    sum.required += Number(r.required_rows) || 0;
    sum.passed += Number(r.passed_rows) || 0;
    sum.missing += Number(r.missing_rows) || 0;
  });
  return sum
});
const queueIndex = computed(() => {
  if (!current.value) return -1
  return queue.value.findIndex((r) => r.id === current.value.id)
});
const batchableCount = computed(() => queue.value.filter((r) => Number(r.diff_count) === 0).length);
const kpis = computed(() => [
  { key: 'need', label: '应收类目', value: needTotal.value, tone: 'blue', capsule: '' },
  { key: 'diff', label: '差异项', value: diffItems.value.length, tone: 'red', capsule: 'all' },
  { key: 'miss', label: '缺件', value: countState('missing'), tone: 'orange', capsule: 'missing' },
  { key: 'pass', label: '已通过', value: countState('ok'), tone: 'green', capsule: 'ok' }
]);

function countState(state) {
  return pairs.value.filter((r) => r.pair_state === state).length
}
function pairLabel(state) {
  return { ok: '一致', reject: '不符', pending: '待核', todo: '未交', missing: '缺件' }[state] || '待判'
}
function rowKey(row) {
  return row.material_name + '|' + row.material_type
}
function needRate(row) {
  const total = Number(row.batch_rows) || 0;
  if (!total) return 0
  return Math.min(100, Math.round(((Number(row.passed_rows) || 0) * 100) / total))
}
function tagStyle(name) {
  const map = {
    一致: '#2E9E5B',
    已通过: '#2E9E5B',
    必交: '#1B5FA8',
    待核验: '#D98A1F',
    待上传: '#5B6B82',
    未交: '#D98A1F',
    不符: '#C24B4B',
    已退回: '#C24B4B',
    缺件: '#C24B4B',
    选交: '#5B6B82',
    待现场核验: '#D98A1F',
    材料审核中: '#1B5FA8',
    已报到: '#2E9E5B',
    预报到已提交: '#1B5FA8',
    待填报: '#B9C4D4',
    缓报: '#D98A1F',
    退档: '#C24B4B'
  };
  const color = map[name] || '#5B6B82';
  return { color, borderColor: color, background: color + '1A' }
}
function fmtNow() {
  return new Date().toLocaleTimeString('zh-CN', { hour12: false })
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

async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const user = (res && (res.user || (res.data && res.data.user))) || null;
    operatorId.value = user && user.id ? String(user.id) : '';
  } catch (e) {
    operatorId.value = '';
  }
}
async function loadFilters() {
  try {
    const data = await callService(API.filters, {});
    const rows = rowsOf(data);
    filterOptions.college = rows.filter((r) => r.kind === 'college');
    filterOptions.batch = rows.filter((r) => r.kind === 'batch');
    filterOptions.status = rows.filter((r) => r.kind === 'status');
  } catch (e) {
    filterOptions.college = [];
    filterOptions.batch = [];
    filterOptions.status = [];
  }
}
async function reloadQueue() {
  const seq = ++queueSeq;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const data = await callService(API.reports, {
      college: filters.college,
      batch: filters.batch,
      status: filters.status,
      keyword: filters.keyword,
      page: page.value,
      perPage: perPage
    });
    if (seq !== queueSeq) return
    queue.value = rowsOf(data);
    queueTotal.value = totalOf(data);
    updatedAt.value = fmtNow();
    const keep = queue.value.find((r) => current.value && r.id === current.value.id);
    const next = keep || queue.value[0] || null;
    if (next) {
      await selectReport(next);
    } else {
      current.value = null;
      need.value = [];
      pairs.value = [];
      got.value = [];
      renderChart();
    }
  } catch (e) {
    if (seq === queueSeq) queueError.value = e.message || '请求失败';
  } finally {
    if (seq === queueSeq) queueLoading.value = false;
  }
}
async function selectReport(row) {
  if (!row) return
  current.value = row;
  const seq = ++pairSeq;
  need.value = [];
  pairs.value = [];
  got.value = [];
  locatedKey.value = '';
  locatedMaterialId.value = '';
  capsule.value = 'all';
  sliderValue.value = 1;
  needLoading.value = true;
  pairsLoading.value = true;
  gotLoading.value = true;
  needError.value = '';
  pairsError.value = '';
  gotError.value = '';
  loadNeed(seq);
  loadPairs(seq);
  loadGot(seq);
}
async function loadNeed(seq) {
  const my = seq || ++pairSeq;
  if (!seq) {
    needLoading.value = true;
    needError.value = '';
  }
  try {
    const data = await callService(API.materials, {
      batch: filters.batch,
      college: filters.college,
      id: current.value ? current.value.id : '',
      page: 1,
      perPage: 20
    });
    if (my !== pairSeq) return
    need.value = rowsOf(data);
    needActive.value = need.value.length ? need.value[0].name_id : '';
    needIndex.value = 0;
  } catch (e) {
    if (my === pairSeq) needError.value = e.message || '请求失败';
  } finally {
    if (my === pairSeq) needLoading.value = false;
  }
}
async function loadPairs(seq) {
  const my = seq || ++pairSeq;
  if (!seq) {
    pairsLoading.value = true;
    pairsError.value = '';
  }
  try {
    const data = await callService(API.diff, {
      id: current.value ? current.value.id : '',
      page: 1,
      perPage: 20
    });
    if (my !== pairSeq) return
    pairs.value = rowsOf(data);
    if (diffItems.value.length) {
      sliderValue.value = 1;
      await nextTick();
      locate(0);
    } else {
      sliderValue.value = 1;
    }
    await nextTick();
    renderChart();
  } catch (e) {
    if (my === pairSeq) pairsError.value = e.message || '请求失败';
  } finally {
    if (my === pairSeq) pairsLoading.value = false;
  }
}
async function loadGot(seq) {
  const my = seq || ++pairSeq;
  if (!seq) {
    gotLoading.value = true;
    gotError.value = '';
  }
  try {
    const data = await callService(API.received, {
      id: current.value ? current.value.id : '',
      page: 1,
      perPage: 20
    });
    if (my !== pairSeq) return
    got.value = rowsOf(data);
  } catch (e) {
    if (my === pairSeq) gotError.value = e.message || '请求失败';
  } finally {
    if (my === pairSeq) gotLoading.value = false;
  }
}
function reloadNeed() {
  loadNeed(++pairSeq);
}
function reloadPairs() {
  loadPairs(++pairSeq);
}
function reloadGot() {
  loadGot(++pairSeq);
}
function setRowRef(row, el) {
  if (el) rowEls[rowKey(row)] = el;
}
function setGotRef(row, el) {
  if (el) gotEls[String(row.id)] = el;
}
function locate(index) {
  const list = diffItems.value;
  if (!list.length) {
    locatedKey.value = '';
    locatedMaterialId.value = '';
    return
  }
  const i = ((index % list.length) + list.length) % list.length;
  const row = list[i];
  sliderValue.value = i + 1;
  locatedKey.value = rowKey(row);
  locatedMaterialId.value = row.material_id ? String(row.material_id) : '';
  const rowEl = rowEls[rowKey(row)];
  if (rowEl && rowEl.scrollIntoView) rowEl.scrollIntoView({ block: 'nearest' });
  const gotEl = row.material_id ? gotEls[String(row.material_id)] : null;
  if (gotEl && gotEl.scrollIntoView) gotEl.scrollIntoView({ block: 'nearest' });
}
function onSlide(v) {
  locate(Number(v) - 1);
}
function stepDiff(delta) {
  if (!diffItems.value.length) return
  locate(Number(sliderValue.value) - 1 + delta);
}
function focusCapsule(key) {
  capsule.value = key || 'all';
}
function focusNeed(row, i) {
  needActive.value = row.name_id;
  needIndex.value = i;
  const target = pairs.value.find((r) => r.material_name === row.material_name && r.pair_state !== 'ok');
  if (target) {
    const idx = diffItems.value.findIndex((r) => rowKey(r) === rowKey(target));
    if (idx >= 0) locate(idx);
  } else {
    locatedKey.value = '';
  }
}
function locateByMaterial(row) {
  const idx = diffItems.value.findIndex((r) => String(r.material_id) === String(row.id));
  if (idx >= 0) {
    locate(idx);
    return
  }
  locatedMaterialId.value = String(row.id);
  locatedKey.value = '';
}
function stepReport(delta) {
  if (!queue.value.length) return
  const i = queueIndex.value + delta;
  if (i < 0 || i >= queue.value.length) return
  selectReport(queue.value[i]);
}
function toggleSelect(row) {
  const i = selectedIds.value.indexOf(row.id);
  if (i >= 0) selectedIds.value.splice(i, 1);
  else selectedIds.value.push(row.id);
}
function selectBatchable() {
  const ids = queue.value.filter((r) => Number(r.diff_count) === 0).map((r) => r.id);
  selectedIds.value = ids;
  if (!ids.length) ElMessage.info('本页没有差异为 0 的报到单，可先逐项通过再批量');
}
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    page.value = 1;
    reloadQueue();
  }, 300);
}
function clearFilters() {
  filters.college = '';
  filters.batch = '';
  filters.status = '';
  filters.keyword = '';
  page.value = 1;
  reloadQueue();
}
async function reloadAll() {
  await reloadQueue();
}
async function passOne(row) {
  if (!row.material_id) return
  try {
    await ElMessageBox.confirm('确认将「' + row.material_name + '」置为已通过？', '通过确认', {
      type: 'warning',
      confirmButtonText: '确认通过',
      cancelButtonText: '取消'
    });
  } catch (e) {
    return
  }
  try {
    const data = await callService(API.pass, {
      materialId: row.material_id,
      reportId: current.value ? current.value.id : '',
      operator: operatorId.value
    });
    if (Number(data) === 0) ElMessage.warning('结论已变化，已为你刷新');
    else ElMessage.success('已通过');
    await refreshAfterWrite();
  } catch (e) {
    ElMessage.error('通过失败：' + (e.message || ''));
  }
}
function openReturn(row) {
  returnTarget.value = row;
  returnReason.value = '';
  returnOpen.value = true;
}
async function confirmReturn() {
  const reason = returnReason.value.trim();
  if (!reason) {
    ElMessage.warning('请填写退回原因');
    return
  }
  returnSubmitting.value = true;
  try {
    const data = await callService(API.returnMat, {
      materialId: returnTarget.value.material_id,
      reportId: current.value ? current.value.id : '',
      reason: reason,
      operator: operatorId.value
    });
    if (Number(data) === 0) ElMessage.warning('该材料已通过或已变化，已刷新');
    else ElMessage.success('已退回补交');
    returnOpen.value = false;
    await refreshAfterWrite();
  } catch (e) {
    ElMessage.error('退回失败：' + (e.message || ''));
  } finally {
    returnSubmitting.value = false;
  }
}
async function refreshAfterWrite() {
  const seq = ++queueSeq;
  try {
    const data = await callService(API.reports, {
      college: filters.college,
      batch: filters.batch,
      status: filters.status,
      keyword: filters.keyword,
      page: page.value,
      perPage: perPage
    });
    if (seq !== queueSeq) return
    queue.value = rowsOf(data);
    queueTotal.value = totalOf(data);
    updatedAt.value = fmtNow();
    const keep = queue.value.find((r) => current.value && r.id === current.value.id);
    if (keep) current.value = keep;
    selectedIds.value = selectedIds.value.filter((id) => queue.value.some((r) => r.id === id));
  } catch (e) {
    /* 队列刷新失败不阻断三栏刷新 */
  }
  await Promise.all([loadNeed(++pairSeq), loadPairs(pairSeq), loadGot(pairSeq)]);
}
async function batchApprove() {
  if (!selectedIds.value.length) return
  try {
    await ElMessageBox.confirm(
      '将对已选 ' + selectedIds.value.length + ' 张无差异报到单批量通过，逐单留痕，不可撤销。',
      '批量通过',
      { type: 'warning', confirmButtonText: '批量通过', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  batchRunning.value = true;
  const picked = queue.value.filter((r) => selectedIds.value.includes(r.id));
  const ids = picked.map((r) => r.id).join(',');
  try {
    await callService(API.batch, { ids: ids, operator: operatorId.value });
    const data = await callService(API.reports, {
      college: filters.college,
      batch: filters.batch,
      status: filters.status,
      keyword: filters.keyword,
      page: page.value,
      perPage: perPage
    });
    const latest = rowsOf(data);
    queue.value = latest;
    queueTotal.value = totalOf(data);
    batchResults.value = picked.map((r) => {
      const now = latest.find((x) => x.id === r.id);
      const left = now ? Number(now.diff_count) : 0;
      return {
        id: r.id,
        no: r.report_no,
        ok: left === 0,
        reason: left === 0 ? '' : '存在 ' + left + ' 项差异，需逐项核对'
      }
    });
    selectedIds.value = [];
    await refreshAfterWrite();
    const okN = batchResults.value.filter((x) => x.ok).length;
    ElMessage.success('批量通过 ' + okN + ' 单，失败 ' + (batchResults.value.length - okN) + ' 单');
  } catch (e) {
    ElMessage.error('批量通过失败：' + (e.message || ''));
  } finally {
    batchRunning.value = false;
  }
}
function openMaterial(row) {
  if (!row.material_id) return
  matRow.value = row;
  matId.value = String(row.material_id);
  matPath.value = resolvePath('/dynamic/lc_report_material_6beil8/list');
  matOpen.value = true;
}
function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
}
function onFormSuccess() {
  formOpen.value = false;
  reloadAll();
}
function onFormSwitchMode(mode) {
  if (mode) formMode.value = mode;
}
function onMatSuccess() {
  matOpen.value = false;
  reloadPairs();
}
function exportPairs() {
  const filename = '材料核验_' + (current.value ? current.value.report_no : '未选单') + '_' + new Date().toISOString().slice(0, 10) + '.csv';
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  window.__HC_DOWNLOAD__({
    url: API.diff,
    method: 'post',
    params: { id: current.value ? current.value.id : '', page: 1, perPage: 200 },
    filename: filename
  });
}
function renderChart() {
  if (!chartEl.value) return
  if (!chart) chart = echarts.init(chartEl.value);
  const states = ['reject', 'pending', 'todo', 'missing', 'ok'];
  const labels = { reject: '不符', pending: '待核', todo: '未交', missing: '缺件', ok: '一致' };
  const colors = { reject: '#C24B4B', pending: '#D98A1F', todo: '#D98A1F', missing: '#C24B4B', ok: '#2E9E5B' };
  chart.setOption(
    {
      grid: { left: 8, right: 8, top: 16, bottom: 18, containLabel: true },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: {
        type: 'category',
        data: states.map((s) => labels[s]),
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      yAxis: { type: 'value', minInterval: 1, splitLine: { lineStyle: { color: '#F0F4FA' } }, axisLabel: { color: '#5B6B82', fontSize: 11 } },
      series: [
        {
          type: 'bar',
          barWidth: 18,
          data: states.map((s) => ({ value: countState(s), itemStyle: { color: colors[s], borderRadius: [4, 4, 0, 0] } })),
          label: { show: true, position: 'top', color: '#5B6B82', fontSize: 11 }
        }
      ]
    },
    true
  );
  chart.resize();
}
function onResize() {
  if (chart) chart.resize();
}
watch(displayPairs, () => {
  nextTick(() => renderChart());
});

onMounted(async () => {
  await loadOperator();
  await loadFilters();
  await reloadQueue();
  window.addEventListener('resize', onResize);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (chart) {
    chart.dispose();
    chart = null;
  }
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_image = resolveComponent("el-image");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[28] || (_cache[28] = createElementVNode("div", { class: "mck-head__title" }, "报到材料核验比对台", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[26] || (_cache[26] = createTextVNode(" 新生辅导员 / 学院负责人 · 应收与实收逐项勾对 ", -1)),
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "mck-head__dot" }, "·", -1)),
          createElementVNode("span", _hoisted_5, "数据更新 " + toDisplayString(updatedAt.value || '—'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_6, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
          return (openBlock(), createElementBlock("div", {
            key: k.key,
            class: normalizeClass(["mck-kpi", ['mck-kpi--' + k.tone, { 'is-clickable': k.capsule }]]),
            role: "button",
            tabindex: k.capsule ? 0 : -1,
            onClick: $event => (k.capsule && focusCapsule(k.capsule)),
            onKeydown: withKeys($event => (k.capsule && focusCapsule(k.capsule)), ["enter"])
          }, [
            createElementVNode("span", _hoisted_8, toDisplayString(k.label), 1),
            createElementVNode("span", _hoisted_9, toDisplayString(k.value), 1),
            _cache[29] || (_cache[29] = createElementVNode("i", {
              class: "mck-kpi__bar",
              "aria-hidden": "true"
            }, null, -1))
          ], 42, _hoisted_7))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_10, [
        createVNode(_component_el_button, {
          size: "default",
          loading: queueLoading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          size: "default",
          type: "primary",
          disabled: !current.value,
          onClick: exportPairs
        }, {
          default: withCtx(() => [...(_cache[31] || (_cache[31] = [
            createTextVNode("导出勾对结果", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]),
    createElementVNode("section", _hoisted_11, [
      createElementVNode("div", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          createVNode(_component_el_select, {
            modelValue: filters.college,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.college) = $event)),
            placeholder: "全部学院",
            clearable: "",
            size: "small",
            class: "mck-sel",
            onChange: reloadQueue
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(filterOptions.college, (o) => {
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
            size: "small",
            class: "mck-sel",
            onChange: reloadQueue
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(filterOptions.batch, (o) => {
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
            modelValue: filters.status,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.status) = $event)),
            placeholder: "全部报到状态",
            clearable: "",
            size: "small",
            class: "mck-sel",
            onChange: reloadQueue
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(filterOptions.status, (o) => {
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
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.keyword) = $event)),
            placeholder: "姓名 / 单号 / 考生号",
            clearable: "",
            size: "small",
            class: "mck-kw",
            onInput: onKeyword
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
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_14, [
          createElementVNode("span", _hoisted_15, "共 " + toDisplayString(queueTotal.value) + " 单 · 可批量 " + toDisplayString(batchableCount.value) + " 单", 1),
          createVNode(_component_el_button, {
            size: "small",
            disabled: queueIndex.value <= 0,
            onClick: _cache[4] || (_cache[4] = $event => (stepReport(-1)))
          }, {
            default: withCtx(() => [...(_cache[32] || (_cache[32] = [
              createTextVNode("上一条", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"]),
          createVNode(_component_el_button, {
            size: "small",
            disabled: queueIndex.value >= queue.value.length - 1,
            onClick: _cache[5] || (_cache[5] = $event => (stepReport(1)))
          }, {
            default: withCtx(() => [...(_cache[33] || (_cache[33] = [
              createTextVNode("下一条", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"]),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((page).value = $event)),
            "page-size": unref(perPage),
            total: queueTotal.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: reloadQueue
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("div", {
        class: "mck-queue__strip",
        tabindex: "0",
        onKeydown: [
          _cache[8] || (_cache[8] = withKeys(withModifiers($event => (stepReport(1)), ["prevent"]), ["right"])),
          _cache[9] || (_cache[9] = withKeys(withModifiers($event => (stepReport(-1)), ["prevent"]), ["left"]))
        ]
      }, [
        (queueLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_16, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "mck-strip__card mck-skeleton"
                })
              }), 64))
            ]))
          : (queueError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                createElementVNode("span", null, "队列加载失败：" + toDisplayString(queueError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: reloadQueue
                }, {
                  default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!queue.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  _cache[36] || (_cache[36] = createElementVNode("span", null, "当前筛选下没有待核验报到单", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_19, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(queue.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.id,
                      class: normalizeClass(["mck-strip__card", { 'is-active': current.value && current.value.id === row.id }]),
                      role: "option",
                      "aria-selected": current.value && current.value.id === row.id ? 'true' : 'false',
                      tabindex: "0",
                      onClick: $event => (selectReport(row)),
                      onKeydown: withKeys($event => (selectReport(row)), ["enter"])
                    }, [
                      (Number(row.diff_count) === 0)
                        ? (openBlock(), createBlock(_component_el_checkbox, {
                            key: 0,
                            class: "mck-strip__check",
                            "model-value": selectedIds.value.includes(row.id),
                            onClick: _cache[7] || (_cache[7] = withModifiers(() => {}, ["stop"])),
                            onChange: $event => (toggleSelect(row))
                          }, null, 8, ["model-value", "onChange"]))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_21, [
                        createElementVNode("span", _hoisted_22, toDisplayString(row.student_name), 1),
                        createElementVNode("span", _hoisted_23, toDisplayString(row.report_no), 1)
                      ]),
                      createElementVNode("div", _hoisted_24, toDisplayString(row.college_name || '未填学院') + " · " + toDisplayString(row.major_name || '未填专业'), 1),
                      createElementVNode("div", _hoisted_25, [
                        createElementVNode("span", {
                          class: "mck-tag",
                          style: normalizeStyle(tagStyle(row.report_status_name))
                        }, toDisplayString(row.report_status_name), 5),
                        createElementVNode("span", _hoisted_26, toDisplayString(row.batch_no), 1)
                      ]),
                      createElementVNode("div", _hoisted_27, [
                        createElementVNode("span", _hoisted_28, "已通过 " + toDisplayString(row.passed_count) + "/" + toDisplayString(row.material_count), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["mck-strip__diff", { 'is-zero': Number(row.diff_count) === 0 }])
                        }, toDisplayString(Number(row.diff_count) === 0 ? '无差异' : '差异 ' + row.diff_count), 3)
                      ])
                    ], 42, _hoisted_20))
                  }), 128))
                ]))
      ], 32)
    ]),
    createElementVNode("div", _hoisted_29, [
      createElementVNode("section", _hoisted_30, [
        createElementVNode("div", _hoisted_31, [
          _cache[37] || (_cache[37] = createElementVNode("div", { class: "mck-col__title" }, "应收材料", -1)),
          createElementVNode("div", _hoisted_32, toDisplayString(current.value ? current.value.batch_no : '—') + " · 应收 " + toDisplayString(needTotal.value) + " 项 ", 1)
        ]),
        createElementVNode("div", _hoisted_33, [
          (needLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "mck-skeleton mck-skeleton--row"
                  })
                }), 64))
              ]))
            : (needError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_35, [
                  _cache[39] || (_cache[39] = createElementVNode("i", { class: "mck-state__icon" }, "!", -1)),
                  _cache[40] || (_cache[40] = createElementVNode("p", { class: "mck-state__main" }, "应收清单加载失败", -1)),
                  createElementVNode("p", _hoisted_36, toDisplayString(needError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[10] || (_cache[10] = $event => (reloadNeed()))
                  }, {
                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!need.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_37, [
                    _cache[42] || (_cache[42] = createElementVNode("i", { class: "mck-state__icon" }, "∅", -1)),
                    _cache[43] || (_cache[43] = createElementVNode("p", { class: "mck-state__main" }, "本批次还没有应收材料目录", -1)),
                    _cache[44] || (_cache[44] = createElementVNode("p", { class: "mck-state__sub" }, "先由零代码阶段维护材料名称字典", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[11] || (_cache[11] = $event => (reloadNeed()))
                    }, {
                      default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_38, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(need.value, (row, i) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.name_id,
                        class: normalizeClass(["mck-need__card", { 'is-active': needActive.value === row.name_id, 'is-miss': Number(row.in_report) === 0 }]),
                        role: "option",
                        "aria-selected": needActive.value === row.name_id ? 'true' : 'false',
                        tabindex: "0",
                        title: '本批次必交 ' + row.required_rows + ' 条，已通过 ' + row.passed_rows + ' 条',
                        onClick: $event => (focusNeed(row, i)),
                        onKeydown: withKeys($event => (focusNeed(row, i)), ["enter"])
                      }, [
                        createElementVNode("div", _hoisted_40, [
                          createElementVNode("span", _hoisted_41, toDisplayString(row.material_name), 1),
                          (Number(row.required_rows) > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_42, "必交"))
                            : (openBlock(), createElementBlock("span", _hoisted_43, "选交")),
                          (Number(row.in_report) === 0)
                            ? (openBlock(), createElementBlock("i", {
                                key: 2,
                                class: "mck-need__dot",
                                title: '本单缺件：' + row.material_name
                              }, null, 8, _hoisted_44))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", _hoisted_45, [
                          createElementVNode("span", null, "应收 " + toDisplayString(row.required_rows), 1),
                          createElementVNode("span", _hoisted_46, "已通过 " + toDisplayString(row.passed_rows), 1),
                          createElementVNode("span", _hoisted_47, "待补 " + toDisplayString(row.missing_rows), 1)
                        ]),
                        createElementVNode("div", _hoisted_48, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: needRate(row) + '%' })
                          }, null, 4)
                        ]),
                        createElementVNode("div", _hoisted_49, toDisplayString(Number(row.in_report) === 0 ? '本单未收' : '本单已收'), 1)
                      ], 42, _hoisted_39))
                    }), 128)),
                    createElementVNode("div", _hoisted_50, " 本批次应收 " + toDisplayString(batchNeedSum.value.required) + " 项 · 已通过 " + toDisplayString(batchNeedSum.value.passed) + " 项 · 待补 " + toDisplayString(batchNeedSum.value.missing) + " 项 ", 1)
                  ]))
        ])
      ]),
      createElementVNode("section", _hoisted_51, [
        createElementVNode("div", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            _cache[45] || (_cache[45] = createTextVNode(" 勾对结果 ", -1)),
            createElementVNode("span", _hoisted_54, toDisplayString(pairs.value.length) + " 项 · 差异 " + toDisplayString(diffItems.value.length) + " 项", 1)
          ]),
          createElementVNode("div", _hoisted_55, [
            createVNode(_component_el_slider, {
              modelValue: sliderValue.value,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((sliderValue).value = $event)),
              min: 1,
              max: Math.max(diffItems.value.length, 1),
              step: 1,
              disabled: !diffItems.value.length,
              size: "small",
              "show-tooltip": false,
              onInput: onSlide
            }, null, 8, ["modelValue", "max", "disabled"]),
            createElementVNode("div", _hoisted_56, [
              createElementVNode("span", null, toDisplayString(diffItems.value.length ? '第 ' + sliderValue.value + ' / ' + diffItems.value.length + ' 项' : '本单无差异'), 1),
              createVNode(_component_el_button, {
                size: "small",
                text: "",
                disabled: !diffItems.value.length,
                onClick: _cache[13] || (_cache[13] = $event => (stepDiff(-1)))
              }, {
                default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                  createTextVNode("上一项", -1)
                ]))]),
                _: 1
              }, 8, ["disabled"]),
              createVNode(_component_el_button, {
                size: "small",
                text: "",
                disabled: !diffItems.value.length,
                onClick: _cache[14] || (_cache[14] = $event => (stepDiff(1)))
              }, {
                default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                  createTextVNode("下一项", -1)
                ]))]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]),
          createElementVNode("div", _hoisted_57, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(capsules.value, (c) => {
              return (openBlock(), createElementBlock("button", {
                key: c.key,
                type: "button",
                class: normalizeClass(["mck-cap", { 'is-on': capsule.value === c.key }]),
                disabled: c.count === 0 && c.key !== 'all',
                onClick: $event => (capsule.value = c.key)
              }, [
                createTextVNode(toDisplayString(c.label), 1),
                createElementVNode("em", null, toDisplayString(c.count), 1)
              ], 10, _hoisted_58))
            }), 128))
          ])
        ]),
        createElementVNode("div", {
          class: "mck-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[17] || (_cache[17] = withKeys(withModifiers($event => (stepDiff(1)), ["prevent"]), ["right"])),
            _cache[18] || (_cache[18] = withKeys(withModifiers($event => (stepDiff(-1)), ["prevent"]), ["left"]))
          ]
        }, [
          (pairsLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_59, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "mck-skeleton mck-skeleton--row"
                  })
                }), 64))
              ]))
            : (pairsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_60, [
                  _cache[49] || (_cache[49] = createElementVNode("i", { class: "mck-state__icon" }, "!", -1)),
                  _cache[50] || (_cache[50] = createElementVNode("p", { class: "mck-state__main" }, "勾对结果加载失败", -1)),
                  createElementVNode("p", _hoisted_61, toDisplayString(pairsError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[15] || (_cache[15] = $event => (reloadPairs()))
                  }, {
                    default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!current.value)
                ? (openBlock(), createElementBlock("div", _hoisted_62, [...(_cache[51] || (_cache[51] = [
                    createElementVNode("i", { class: "mck-state__icon" }, "⇢", -1),
                    createElementVNode("p", { class: "mck-state__main" }, "请选择一张报到单", -1),
                    createElementVNode("p", { class: "mck-state__sub" }, "顶部队列条默认选中第一条", -1)
                  ]))]))
                : (!pairs.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_63, [
                      _cache[53] || (_cache[53] = createElementVNode("i", { class: "mck-state__icon" }, "∅", -1)),
                      _cache[54] || (_cache[54] = createElementVNode("p", { class: "mck-state__main" }, "该单还没有材料记录", -1)),
                      _cache[55] || (_cache[55] = createElementVNode("p", { class: "mck-state__sub" }, "可在报到材料生成页补录后再核验", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: _cache[16] || (_cache[16] = $event => (reloadPairs()))
                      }, {
                        default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 4 }, [
                      createElementVNode("div", _hoisted_64, [
                        createElementVNode("div", {
                          ref_key: "chartEl",
                          ref: chartEl,
                          class: "mck-chart__canvas",
                          role: "img",
                          "aria-label": "差异构成柱图"
                        }, null, 512)
                      ]),
                      (!displayPairs.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_65, [
                            _cache[56] || (_cache[56] = createElementVNode("i", { class: "mck-state__icon" }, "✓", -1)),
                            createElementVNode("p", _hoisted_66, toDisplayString(capsule.value === 'all' ? '该单材料已全部通过' : '该分类下没有条目'), 1),
                            createElementVNode("p", _hoisted_67, toDisplayString(capsule.value === 'all' ? '可点底部「批量通过」收口本单材料核验环节' : '切换上方胶囊查看其它分类'), 1)
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_68, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(displayPairs.value, (row) => {
                              return (openBlock(), createElementBlock("div", {
                                key: row.material_name + '|' + row.material_type,
                                ref_for: true,
                                ref: (el) => setRowRef(row, el),
                                class: normalizeClass(["mck-row", ['mck-row--' + row.pair_state, { 'is-located': locatedKey.value === rowKey(row) }]])
                              }, [
                                createElementVNode("div", _hoisted_69, [
                                  createElementVNode("div", _hoisted_70, [
                                    createElementVNode("span", _hoisted_71, toDisplayString(row.material_name), 1),
                                    createElementVNode("span", _hoisted_72, toDisplayString(row.material_type_name), 1),
                                    createElementVNode("span", {
                                      class: "mck-tag",
                                      style: normalizeStyle(tagStyle(row.required_flag === '1' ? '必交' : '选交'))
                                    }, toDisplayString(row.required_flag === '1' ? '必交' : '选交'), 5)
                                  ]),
                                  createElementVNode("div", _hoisted_73, [
                                    createElementVNode("span", _hoisted_74, [
                                      _cache[57] || (_cache[57] = createElementVNode("em", null, "应收", -1)),
                                      createTextVNode(toDisplayString(row.required_flag === '1' ? '必交一份' : '按需提交'), 1)
                                    ]),
                                    _cache[59] || (_cache[59] = createElementVNode("span", { class: "mck-row__arrow" }, "→", -1)),
                                    createElementVNode("span", _hoisted_75, [
                                      _cache[58] || (_cache[58] = createElementVNode("em", null, "实收", -1)),
                                      createTextVNode(toDisplayString(row.material_id ? (row.check_result_name + (row.submit_time ? ' · ' + row.submit_time : '')) : '未收'), 1)
                                    ])
                                  ]),
                                  (row.return_reason)
                                    ? (openBlock(), createElementBlock("div", _hoisted_76, "退回原因：" + toDisplayString(row.return_reason), 1))
                                    : createCommentVNode("", true)
                                ]),
                                createElementVNode("div", _hoisted_77, [
                                  createElementVNode("span", {
                                    class: "mck-tag",
                                    style: normalizeStyle(tagStyle(pairLabel(row.pair_state)))
                                  }, toDisplayString(pairLabel(row.pair_state)), 5),
                                  (row.material_id)
                                    ? (openBlock(), createElementBlock("div", _hoisted_78, [
                                        createVNode(_component_el_button, {
                                          size: "small",
                                          text: "",
                                          onClick: withModifiers($event => (openMaterial(row)), ["stop"])
                                        }, {
                                          default: withCtx(() => [...(_cache[60] || (_cache[60] = [
                                            createTextVNode("明细", -1)
                                          ]))]),
                                          _: 1
                                        }, 8, ["onClick"]),
                                        createVNode(_component_el_button, {
                                          size: "small",
                                          type: "primary",
                                          plain: "",
                                          disabled: row.pair_state === 'ok',
                                          onClick: withModifiers($event => (passOne(row)), ["stop"])
                                        }, {
                                          default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                                            createTextVNode("通过", -1)
                                          ]))]),
                                          _: 1
                                        }, 8, ["disabled", "onClick"]),
                                        createVNode(_component_el_button, {
                                          size: "small",
                                          type: "danger",
                                          plain: "",
                                          disabled: row.pair_state === 'ok',
                                          onClick: withModifiers($event => (openReturn(row)), ["stop"])
                                        }, {
                                          default: withCtx(() => [...(_cache[62] || (_cache[62] = [
                                            createTextVNode("退回", -1)
                                          ]))]),
                                          _: 1
                                        }, 8, ["disabled", "onClick"])
                                      ]))
                                    : (openBlock(), createElementBlock("div", _hoisted_79, "缺件·待补交"))
                                ])
                              ], 2))
                            }), 128))
                          ]))
                    ], 64))
        ], 32),
        createElementVNode("div", _hoisted_80, [
          createElementVNode("div", _hoisted_81, [
            createElementVNode("span", _hoisted_82, "已选 " + toDisplayString(selectedIds.value.length) + " 单", 1),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !selectedIds.value.length,
              onClick: selectBatchable
            }, {
              default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                createTextVNode("全选本页可批", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              type: "primary",
              disabled: !selectedIds.value.length,
              loading: batchRunning.value,
              onClick: batchApprove
            }, {
              default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                createTextVNode("批量通过", -1)
              ]))]),
              _: 1
            }, 8, ["disabled", "loading"])
          ]),
          (batchResults.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_83, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(batchResults.value, (r) => {
                  return (openBlock(), createElementBlock("div", {
                    key: r.id,
                    class: normalizeClass(["mck-batch__line", { 'is-fail': !r.ok }])
                  }, toDisplayString(r.no) + " · " + toDisplayString(r.ok ? '通过' : '失败：' + r.reason), 3))
                }), 128))
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_84, [
        createElementVNode("div", _hoisted_85, [
          _cache[65] || (_cache[65] = createElementVNode("div", { class: "mck-col__title" }, "实收材料", -1)),
          createElementVNode("div", _hoisted_86, toDisplayString(current.value ? current.value.student_name + ' · ' + current.value.report_no : '—'), 1)
        ]),
        createElementVNode("div", _hoisted_87, [
          (gotLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_88, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "mck-skeleton mck-skeleton--card"
                  })
                }), 64))
              ]))
            : (gotError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_89, [
                  _cache[67] || (_cache[67] = createElementVNode("i", { class: "mck-state__icon" }, "!", -1)),
                  _cache[68] || (_cache[68] = createElementVNode("p", { class: "mck-state__main" }, "实收材料加载失败", -1)),
                  createElementVNode("p", _hoisted_90, toDisplayString(gotError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[19] || (_cache[19] = $event => (reloadGot()))
                  }, {
                    default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!got.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_91, [
                    _cache[70] || (_cache[70] = createElementVNode("i", { class: "mck-state__icon" }, "∅", -1)),
                    _cache[71] || (_cache[71] = createElementVNode("p", { class: "mck-state__main" }, "该单未上传任何材料", -1)),
                    _cache[72] || (_cache[72] = createElementVNode("p", { class: "mck-state__sub" }, "先让新生在「我的报到」上传材料", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[20] || (_cache[20] = $event => (reloadGot()))
                    }, {
                      default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_92, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(got.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.id,
                        ref_for: true,
                        ref: (el) => setGotRef(row, el),
                        class: normalizeClass(["mck-got__card", { 'is-located': locatedMaterialId.value === String(row.id) }]),
                        tabindex: "0",
                        onClick: $event => (locateByMaterial(row)),
                        onKeydown: withKeys($event => (locateByMaterial(row)), ["enter"])
                      }, [
                        createElementVNode("div", _hoisted_94, [
                          (row.attachment)
                            ? (openBlock(), createBlock(_component_el_image, {
                                key: 0,
                                src: row.attachment,
                                fit: "cover",
                                class: "mck-got__img"
                              }, {
                                error: withCtx(() => [...(_cache[73] || (_cache[73] = [
                                  createElementVNode("span", { class: "mck-got__ph" }, "附件损坏", -1)
                                ]))]),
                                _: 1
                              }, 8, ["src"]))
                            : (openBlock(), createElementBlock("span", _hoisted_95, "未上传附件"))
                        ]),
                        createElementVNode("div", _hoisted_96, [
                          createElementVNode("div", _hoisted_97, [
                            createElementVNode("span", _hoisted_98, toDisplayString(row.material_name), 1),
                            createElementVNode("span", {
                              class: "mck-tag",
                              style: normalizeStyle(tagStyle(row.check_result_name || '待上传'))
                            }, toDisplayString(row.check_result_name || '待上传'), 5)
                          ]),
                          createElementVNode("div", _hoisted_99, toDisplayString(row.material_type_name) + " · " + toDisplayString(row.required_flag === '1' ? '必交' : '选交'), 1),
                          createElementVNode("div", _hoisted_100, "上传 " + toDisplayString(row.submit_time || '—'), 1),
                          createElementVNode("div", _hoisted_101, "核验 " + toDisplayString(row.check_time || '—') + " · " + toDisplayString(row.checker ? '核验人 #' + row.checker : '待核验人'), 1),
                          (row.return_reason)
                            ? (openBlock(), createElementBlock("div", _hoisted_102, toDisplayString(row.return_reason), 1))
                            : createCommentVNode("", true)
                        ])
                      ], 42, _hoisted_93))
                    }), 128))
                  ]))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "mck-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_103, toDisplayString(formTitle.value) + " · 记录 " + toDisplayString(formId.value) + " · 保存后返回本页刷新", 1),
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
      modelValue: matOpen.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((matOpen).value = $event)),
      title: "材料逐项明细",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "mck-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_104, "材料记录 " + toDisplayString(matId.value) + " · 只读查看后关闭，修改请到报到材料生成页", 1),
        (matRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              size: "small",
              border: "",
              class: "mck-desc"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "材料名称" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(matRow.value.material_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "材料类型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(matRow.value.material_type_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "核验结论" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(matRow.value.check_result_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "上传时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(matRow.value.submit_time || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, {
                  label: "退回原因",
                  span: 2
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(matRow.value.return_reason || '—'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (matOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
              path: matPath.value,
              mode: "view",
              id: matId.value,
              onSuccess: onMatSuccess
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: returnOpen.value,
      "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((returnOpen).value = $event)),
      title: "退回补交",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "mck-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[24] || (_cache[24] = $event => (returnOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[75] || (_cache[75] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "danger",
          loading: returnSubmitting.value,
          disabled: !returnReason.value.trim(),
          onClick: confirmReturn
        }, {
          default: withCtx(() => [...(_cache[76] || (_cache[76] = [
            createTextVNode("确认退回", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_105, [
          createElementVNode("div", _hoisted_106, "报到单：" + toDisplayString(current.value ? current.value.report_no : '—') + " · " + toDisplayString(current.value ? current.value.student_name : '—'), 1),
          createElementVNode("div", _hoisted_107, "材料：" + toDisplayString(returnTarget.value.material_name || '—') + "（" + toDisplayString(returnTarget.value.material_type_name || '—') + "）", 1),
          createElementVNode("div", _hoisted_108, "当前结论：" + toDisplayString(returnTarget.value.check_result_name || '—'), 1),
          createVNode(_component_el_input, {
            modelValue: returnReason.value,
            "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((returnReason).value = $event)),
            type: "textarea",
            rows: 3,
            maxlength: "200",
            "show-word-limit": "",
            placeholder: "退回原因（必填，≤200 字）"
          }, null, 8, ["modelValue"]),
          _cache[74] || (_cache[74] = createElementVNode("div", { class: "mck-return__tip" }, "退回后材料结论置「已退回」，报到单回到「材料审核中」，材料核验环节重开。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-db14c6a9"]]);

export { Page, Page as default };
