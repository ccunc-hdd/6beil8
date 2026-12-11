const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, unref, createTextVNode, withDirectives, createBlock, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sma",
  "data-page-archetype": "A4"
};
const _hoisted_2 = {
  class: "sma-bar",
  "aria-label": "审核队列筛选条"
};
const _hoisted_3 = { class: "sma-bar__chips" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "sma-chip__num" };
const _hoisted_6 = { class: "sma-chip__label" };
const _hoisted_7 = { class: "sma-bar__ops" };
const _hoisted_8 = { class: "sma-bar__clock" };
const _hoisted_9 = { class: "sma-grid" };
const _hoisted_10 = { class: "sma-col__head" };
const _hoisted_11 = { class: "sma-col__title" };
const _hoisted_12 = { class: "sma-col__sub" };
const _hoisted_13 = {
  key: 0,
  class: "sma-skel"
};
const _hoisted_14 = {
  key: 1,
  class: "sma-state is-error"
};
const _hoisted_15 = { class: "sma-state__sub" };
const _hoisted_16 = {
  key: 2,
  class: "sma-state is-empty"
};
const _hoisted_17 = {
  key: 3,
  ref: "queueList",
  class: "sma-queue",
  role: "listbox",
  "aria-label": "待审材料"
};
const _hoisted_18 = ["aria-selected", "onClick"];
const _hoisted_19 = { class: "sma-card__top" };
const _hoisted_20 = { class: "sma-card__name" };
const _hoisted_21 = { class: "sma-card__mat" };
const _hoisted_22 = { class: "sma-card__material" };
const _hoisted_23 = { class: "sma-card__round" };
const _hoisted_24 = { class: "sma-card__meta" };
const _hoisted_25 = { class: "sma-card__time" };
const _hoisted_26 = { class: "sma-col__foot" };
const _hoisted_27 = {
  class: "sma-col sma-col--compare",
  "aria-label": "填报信息与材料对照"
};
const _hoisted_28 = { class: "sma-col__head" };
const _hoisted_29 = { class: "sma-col__title" };
const _hoisted_30 = { class: "sma-col__sub" };
const _hoisted_31 = { class: "sma-col__ops" };
const _hoisted_32 = { class: "sma-col__body" };
const _hoisted_33 = {
  key: 0,
  class: "sma-skel"
};
const _hoisted_34 = {
  key: 1,
  class: "sma-state is-error"
};
const _hoisted_35 = { class: "sma-state__sub" };
const _hoisted_36 = {
  key: 2,
  class: "sma-state is-empty"
};
const _hoisted_37 = { class: "sma-gap__item" };
const _hoisted_38 = { class: "sma-gap__item" };
const _hoisted_39 = { class: "sma-gap__names" };
const _hoisted_40 = {
  class: "sma-block",
  "aria-label": "填报信息"
};
const _hoisted_41 = {
  class: "sma-block",
  "aria-label": "材料对照"
};
const _hoisted_42 = {
  key: 0,
  class: "sma-reason"
};
const _hoisted_43 = {
  key: 1,
  class: "sma-muted"
};
const _hoisted_44 = {
  key: 2,
  class: "sma-muted"
};
const _hoisted_45 = { class: "sma-block__foot" };
const _hoisted_46 = {
  class: "sma-col sma-col--act",
  "aria-label": "处置与记录"
};
const _hoisted_47 = { class: "sma-col__head" };
const _hoisted_48 = { class: "sma-col__title" };
const _hoisted_49 = { class: "sma-col__sub" };
const _hoisted_50 = { class: "sma-col__body sma-col__body--act" };
const _hoisted_51 = { class: "sma-current" };
const _hoisted_52 = { class: "sma-current__line" };
const _hoisted_53 = { class: "sma-current__meta" };
const _hoisted_54 = { class: "sma-actions" };
const _hoisted_55 = {
  key: 0,
  class: "sma-tip"
};
const _hoisted_56 = {
  class: "sma-block sma-block--timeline",
  "aria-label": "处置时间轴"
};
const _hoisted_57 = {
  key: 0,
  class: "sma-skel"
};
const _hoisted_58 = {
  key: 1,
  class: "sma-state is-error"
};
const _hoisted_59 = {
  key: 2,
  class: "sma-state is-empty"
};
const _hoisted_60 = { class: "sma-timeline__title" };
const _hoisted_61 = { class: "sma-timeline__op" };
const _hoisted_62 = {
  key: 0,
  class: "sma-timeline__memo"
};
const _hoisted_63 = {
  key: 1,
  class: "sma-timeline__sup"
};
const _hoisted_64 = {
  key: 0,
  class: "sma-skel"
};
const _hoisted_65 = {
  key: 1,
  class: "sma-state is-error"
};
const _hoisted_66 = {
  key: 2,
  class: "sma-state is-empty"
};
const _hoisted_67 = {
  key: 3,
  class: "sma-record"
};
const _hoisted_68 = ["onClick"];
const _hoisted_69 = { class: "sma-record__top" };
const _hoisted_70 = { class: "sma-record__mat" };
const _hoisted_71 = { class: "sma-record__meta" };
const _hoisted_72 = {
  key: 0,
  class: "sma-record__reason"
};
const _hoisted_73 = { class: "sma-reason" };
const _hoisted_74 = { class: "sma-quick" };
const _hoisted_75 = ["onClick"];
const _hoisted_76 = { class: "sma-dialog__body" };
const _hoisted_77 = { class: "sma-dialog__body" };
const _hoisted_78 = { class: "sma-dialog__body" };
const perPage = 8;
const recordPerPage = 6;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { CircleCheck,
  CircleClose,
  Clock,
  Document,
  Files,
  Lock,
  Refresh,
  Search,
  Tickets,
  Upload
 } = window.ElementPlusIconsVue || {};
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
  counts: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_counts',
  queue: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_queue',
  compare: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_compare',
  materials: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_materials',
  timeline: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_timeline',
  records: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_records',
  pass: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_pass',
  return: '/api/lc/data-service/lc_material_audit_6beil8_st_my_audit_return'
};

const operatorId = ref('');
const updatedAt = ref('');
const refreshing = ref(false);
const activeTab = ref('act');

const counts = reactive({ total: 0, pending: 0, returned: 0, passed: 0, today_passed: 0, queue_total: 0, record_total: 0 });

const keyword = ref('');
const stateFilter = ref('');
const queue = ref([]);
const queueTotal = ref(0);
const queuePage = ref(1);
const queueLoading = ref(false);
const queueError = ref('');
const selectedId = ref('');
const queueBody = ref(null);

const compare = reactive({
  audit_id: '',
  prereg_id: '',
  prereg_no: '',
  student_name: '',
  exam_no: '',
  id_card_tail: '',
  college_name: '',
  prereg_status_name: '',
  contact_phone: '',
  arrive_time: '',
  transport_type_name: '',
  report_code: '',
  submit_time: '',
  material_count: 0,
  passed_count: 0,
  returned_count: 0,
  pending_count: 0,
  expected_count: 0,
  received_count: 0,
  missing_count: 0,
  missing_names: ''
});
const compareLoading = ref(false);
const compareError = ref('');
const materials = ref([]);
const materialsLoading = ref(false);
const timeline = ref([]);
const timelineLoading = ref(false);
const timelineError = ref('');

const records = ref([]);
const recordTotal = ref(0);
const recordPage = ref(1);
const recordKeyword = ref('');
const recordsLoading = ref(false);
const recordsError = ref('');

const passOpen = ref(false);
const passRemark = ref('');
const passing = ref(false);
const returnOpen = ref(false);
const returning = ref(false);
const returnFormRef = ref(null);
const returnForm = reactive({ reason: '', deadline: '' });
const formOpen = ref(false);
const materialFormOpen = ref(false);
const entryOpen = ref(false);
const entry = reactive({ key: '', title: '', pageCode: '', path: '', params: '', id: '' });

let detailSeq = 0;
let keywordTimer = null;
let recordTimer = null;

const quickReasons = [
  '证件照片模糊，请重新上传清晰原件照片',
  '材料缺少盖章页，请补盖后重新上传',
  '填报姓名与证件不一致，请核对后重提'
];

const returnRules = {
  reason: [{ required: true, message: '填写退回原因', trigger: 'blur' }],
  deadline: [{ required: true, message: '选择补正期限', trigger: 'change' }]
};

const currentMaterial = computed(() => {
  if (!selectedId.value) return {}
  const hit = queue.value.find((row) => row.id === selectedId.value);
  return hit || {}
});

const canPass = computed(
  () => Boolean(selectedId.value) && currentMaterial.value.audit_result_name === '待审核' && !passing.value
);
const canReturn = computed(
  () => Boolean(selectedId.value) && currentMaterial.value.audit_result_name === '待审核' && !returning.value
);

const compareHeadline = computed(() => {
  if (!compare.prereg_id) return '未选中材料'
  return (compare.student_name || '—') + ' · ' + (compare.prereg_no || '—')
});

const chipList = computed(() => [
  { key: 'pending', label: '待审核', value: counts.pending, tone: 'warn', state: '待审核' },
  { key: 'returned', label: '待补交', value: counts.returned, tone: 'info', state: '已退回' },
  { key: 'today', label: '今日已审', value: counts.today_passed, tone: 'ok', state: '' },
  { key: 'passed', label: '本人已审', value: counts.passed, tone: 'plain', state: '' }
]);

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

const preregFormPath = computed(() => resolvePath('/dynamic/lc_prereg_6beil8/form'));
const materialFormPath = computed(() => resolvePath('/dynamic/lc_material_audit_6beil8/form'));
const materialCheckPath = computed(() => resolvePath('/dynamic/lc_material_audit_6beil8/st-material-check'));
const myClassPath = computed(() => resolvePath('/dynamic/lc_material_audit_6beil8/st-my-class'));

function resultTone(name) {
  if (name === '已通过') return 'ok'
  if (name === '已退回') return 'danger'
  if (name === '待审核') return 'warn'
  return 'mute'
}

function timelineColor(name) {
  if (name === '已通过') return '#2E9E5B'
  if (name === '已退回') return '#C24B4B'
  return '#D98A1F'
}

function materialRowClass({ row }) {
  return row.is_current ? 'is-current' : ''
}

function nowClock() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return (
    d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
  )
}

async function loadOperator() {
  const res = await request({ url: '/getInfo', method: 'get' });
  const user = (res && (res.user || (res.data && res.data.user))) || {};
  operatorId.value = user && user.id ? String(user.id) : '';
  return operatorId.value
}

async function loadCounts() {
  try {
    const data = await callService(API.counts, { uid: operatorId.value });
    const row = rowsOf(data)[0] || {};
    counts.total = num(row.total);
    counts.pending = num(row.pending);
    counts.returned = num(row.returned);
    counts.passed = num(row.passed);
    counts.today_passed = num(row.today_passed);
    counts.queue_total = num(row.queue_total);
    counts.record_total = num(row.record_total);
  } catch (e) {
    counts.pending = 0;
    counts.returned = 0;
    counts.passed = 0;
    counts.today_passed = 0;
  }
}

async function reloadQueue(page) {
  if (!operatorId.value) return
  const target = page || 1;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const data = await callService(API.queue, {
      uid: operatorId.value,
      kw: keyword.value,
      state: stateFilter.value,
      page: target,
      perPage
    });
    const list = rowsOf(data);
    queue.value = list;
    queueTotal.value = totalOf(data, list);
    queuePage.value = target;
    if (!list.length) {
      selectedId.value = '';
      clearDetail();
      return
    }
    const keep = list.find((row) => row.id === selectedId.value);
    if (keep) {
      await selectRow(keep, true);
    } else {
      await selectRow(list[0]);
    }
  } catch (e) {
    queue.value = [];
    queueTotal.value = 0;
    queueError.value = e.message || '请重试';
  } finally {
    queueLoading.value = false;
  }
}

function clearDetail() {
  Object.keys(compare).forEach((k) => {
    compare[k] = typeof compare[k] === 'number' ? 0 : '';
  });
  materials.value = [];
  timeline.value = [];
}

async function selectRow(row, silent) {
  if (!row) return
  selectedId.value = row.id;
  const mySeq = ++detailSeq;
  compareLoading.value = true;
  compareError.value = '';
  materialsLoading.value = true;
  timelineLoading.value = true;
  timelineError.value = '';
  if (!silent) {
    materials.value = [];
    timeline.value = [];
  }
  try {
    const [compareData, materialData, timelineData] = await Promise.all([
      callService(API.compare, { uid: operatorId.value, mainid: row.id }),
      callService(API.materials, { uid: operatorId.value, mainid: row.id }),
      callService(API.timeline, { uid: operatorId.value, mainid: row.id })
    ]);
    if (mySeq !== detailSeq) return
    applyCompare(rowsOf(compareData)[0] || {});
    materials.value = rowsOf(materialData);
    timeline.value = rowsOf(timelineData);
  } catch (e) {
    if (mySeq !== detailSeq) return
    compareError.value = e.message || '请重试';
    materials.value = [];
    timeline.value = [];
    timelineError.value = e.message || '';
  } finally {
    if (mySeq === detailSeq) {
      compareLoading.value = false;
      materialsLoading.value = false;
      timelineLoading.value = false;
    }
  }
}

function applyCompare(row) {
  Object.keys(compare).forEach((key) => {
    const value = row[key];
    if (typeof compare[key] === 'number') compare[key] = num(value);
    else compare[key] = value === undefined || value === null ? '' : String(value);
  });
}

async function reloadCompare() {
  const row = currentMaterial.value;
  if (row && row.id) await selectRow(row, true);
}

async function loadTimeline() {
  const row = currentMaterial.value;
  if (!row || !row.id) return
  const mySeq = ++detailSeq;
  timelineLoading.value = true;
  timelineError.value = '';
  try {
    const data = await callService(API.timeline, { uid: operatorId.value, mainid: row.id });
    if (mySeq !== detailSeq) return
    timeline.value = rowsOf(data);
  } catch (e) {
    if (mySeq !== detailSeq) return
    timelineError.value = e.message || '请重试';
  } finally {
    if (mySeq === detailSeq) timelineLoading.value = false;
  }
}

async function loadRecords(page) {
  if (!operatorId.value) return
  const target = page || 1;
  recordsLoading.value = true;
  recordsError.value = '';
  try {
    const data = await callService(API.records, {
      uid: operatorId.value,
      kw: recordKeyword.value,
      page: target,
      perPage: recordPerPage
    });
    const list = rowsOf(data);
    records.value = list;
    recordTotal.value = totalOf(data, list);
    recordPage.value = target;
  } catch (e) {
    records.value = [];
    recordTotal.value = 0;
    recordsError.value = e.message || '请重试';
  } finally {
    recordsLoading.value = false;
  }
}

function pickState(state) {
  stateFilter.value = state;
  reloadQueue(1);
}

function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    reloadQueue(1);
  }, 300);
}

function onRecordKeyword() {
  if (recordTimer) clearTimeout(recordTimer);
  recordTimer = setTimeout(() => {
    loadRecords(1);
  }, 300);
}

function onTabChange(name) {
  if (name === 'record') loadRecords(recordPage.value);
}

function locateRecord(row) {
  const hit = queue.value.find((item) => item.id === row.id);
  if (hit) {
    selectRow(hit);
    ElMessage.success('已在左栏定位该材料');
  } else {
    ElMessage.info('该材料已不在当前待审队列（可能已通过或被筛掉）');
  }
}

function onQueueKey(event) {
  if (!queue.value.length) return
  const idx = queue.value.findIndex((row) => row.id === selectedId.value);
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    const next = queue.value[Math.min(queue.value.length - 1, idx + 1)];
    if (next) selectRow(next);
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    const prev = queue.value[Math.max(0, idx - 1)];
    if (prev) selectRow(prev);
  } else if (event.key === 'Enter' && canPass.value) {
    event.preventDefault();
    openPass();
  }
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadCounts();
    await reloadQueue(queuePage.value);
    await loadRecords(recordPage.value);
    updatedAt.value = nowClock();
  } finally {
    refreshing.value = false;
  }
}

function openPass() {
  if (!canPass.value) return
  passRemark.value = '';
  passOpen.value = true;
}

async function doPass() {
  if (!selectedId.value) return
  passing.value = true;
  try {
    await callService(API.pass, {
      uid: operatorId.value,
      mainid: selectedId.value,
      remark: passRemark.value
    });
    passOpen.value = false;
    ElMessage.success('已通过归档：M25 轮次与结论时间已写入');
    selectedId.value = '';
    await loadCounts();
    await reloadQueue(queuePage.value);
    await loadRecords(recordPage.value);
    updatedAt.value = nowClock();
  } catch (e) {
    ElMessage.error(e.message || '通过失败，请重试');
  } finally {
    passing.value = false;
  }
}

function openReturn() {
  if (!canReturn.value) return
  returnForm.reason = '';
  returnForm.deadline = '';
  returnOpen.value = true;
}

function disablePastDate(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date.getTime() < today.getTime()
}

async function doReturn() {
  if (!returnFormRef.value) return
  try {
    await returnFormRef.value.validate();
  } catch (e) {
    return
  }
  returning.value = true;
  try {
    await callService(API.return, {
      uid: operatorId.value,
      mainid: selectedId.value,
      reason: returnForm.reason,
      deadline: returnForm.deadline
    });
    returnOpen.value = false;
    ElMessage.success('已退回：原因与补正期限已写入 M25');
    await loadCounts();
    await reloadQueue(queuePage.value);
    await loadRecords(recordPage.value);
    updatedAt.value = nowClock();
  } catch (e) {
    ElMessage.error(e.message || '退回失败，请重试');
  } finally {
    returning.value = false;
  }
}

function openForm(mode) {
  if (!compare.prereg_id) return
  formOpen.value = true;
}

function openMaterialForm() {
  if (!selectedId.value) return
  materialFormOpen.value = true;
}

async function onMaterialSaved() {
  materialFormOpen.value = false;
  ElMessage.success('证明材料已保存');
  await reloadCompare();
  await loadTimeline();
}

function openEntry(key) {
  if (key === 'material') {
    entry.key = key;
    entry.title = '材料核验';
    entry.pageCode = 'st-material-check';
    entry.path = materialCheckPath.value;
    entry.params = 'prereg_id=' + (compare.prereg_id || '') + '、mainid=' + (selectedId.value || '');
    entry.id = compare.prereg_id || '';
  } else {
    entry.key = key;
    entry.title = '班级报到';
    entry.pageCode = 'st-my-class';
    entry.path = myClassPath.value;
    entry.params = 'college=' + (compare.college_name || '') + '、uid=' + (operatorId.value || '');
    entry.id = '';
  }
  entryOpen.value = true;
}

onMounted(async () => {
  await loadOperator();
  if (!operatorId.value) {
    queueError.value = '未取到登录人，无法领取本班队列';
    return
  }
  await loadCounts();
  await reloadQueue(1);
  await loadRecords(1);
  updatedAt.value = nowClock();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(chipList.value, (c) => {
          return (openBlock(), createElementBlock("button", {
            key: c.key,
            type: "button",
            class: normalizeClass(["sma-chip", ['is-' + c.tone, { 'is-on': stateFilter.value === c.state }]]),
            onClick: $event => (pickState(c.state))
          }, [
            createElementVNode("span", _hoisted_5, toDisplayString(c.value), 1),
            createElementVNode("span", _hoisted_6, toDisplayString(c.label), 1)
          ], 10, _hoisted_4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_7, [
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
          class: "sma-search",
          size: "default",
          clearable: "",
          placeholder: "姓名 / 填报编号 / 材料 / 审核编号",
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
        }, 8, ["modelValue"]),
        createVNode(_component_el_select, {
          modelValue: stateFilter.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((stateFilter).value = $event)),
          class: "sma-filter",
          size: "default",
          placeholder: "全部待处置",
          onChange: _cache[2] || (_cache[2] = $event => (reloadQueue(1)))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部待处置",
              value: ""
            }),
            createVNode(_component_el_option, {
              label: "待审核",
              value: "待审核"
            }),
            createVNode(_component_el_option, {
              label: "已退回（待补交）",
              value: "已退回"
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "sma-btn sma-btn--ghost",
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
            _cache[21] || (_cache[21] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_9, [
      createElementVNode("article", {
        class: "sma-col sma-col--queue",
        "aria-label": "待审队列",
        onKeydown: onQueueKey
      }, [
        createElementVNode("header", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            _cache[22] || (_cache[22] = createElementVNode("span", { class: "sma-col__cap" }, "待审队列", -1)),
            createElementVNode("span", _hoisted_12, "共 " + toDisplayString(queueTotal.value) + " 条 · 待审核在前", 1)
          ]),
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "sma-sort" }, "按提交时间倒序", -1))
        ]),
        createElementVNode("div", {
          ref_key: "queueBody",
          ref: queueBody,
          class: "sma-col__body"
        }, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_13, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "sma-skel__row"
                  })
                }), 64))
              ]))
            : (queueError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_14, [
                  createVNode(_component_el_icon, { class: "sma-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[25] || (_cache[25] = createElementVNode("p", { class: "sma-state__title" }, "队列加载失败", -1)),
                  createElementVNode("p", _hoisted_15, toDisplayString(queueError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[3] || (_cache[3] = $event => (reloadQueue(queuePage.value)))
                  }, {
                    default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!queue.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_16, [
                    createVNode(_component_el_icon, { class: "sma-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Tickets))
                      ]),
                      _: 1
                    }),
                    _cache[27] || (_cache[27] = createElementVNode("p", { class: "sma-state__title" }, "本班暂无待审材料", -1)),
                    _cache[28] || (_cache[28] = createElementVNode("p", { class: "sma-state__sub" }, "学生提交材料后会出现在这里，可先刷新", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: refreshAll
                    }, {
                      default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_17, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(queue.value, (row) => {
                      return (openBlock(), createElementBlock("button", {
                        key: row.id,
                        type: "button",
                        role: "option",
                        class: normalizeClass(["sma-card", { 'is-active': row.id === selectedId.value }]),
                        "aria-selected": row.id === selectedId.value ? 'true' : 'false',
                        onClick: $event => (selectRow(row))
                      }, [
                        createElementVNode("span", {
                          class: normalizeClass(["sma-card__bar", 'is-' + resultTone(row.audit_result_name)])
                        }, null, 2),
                        createElementVNode("span", _hoisted_19, [
                          createElementVNode("b", _hoisted_20, toDisplayString(row.student_name || '未命名新生'), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["sma-tag", 'is-' + resultTone(row.audit_result_name)])
                          }, toDisplayString(row.audit_result_name || '待审核'), 3)
                        ]),
                        createElementVNode("span", _hoisted_21, [
                          createElementVNode("span", _hoisted_22, toDisplayString(row.material_name || '未登记材料'), 1),
                          createElementVNode("span", _hoisted_23, "第 " + toDisplayString(row.audit_round || 1) + " 轮", 1)
                        ]),
                        createElementVNode("span", _hoisted_24, [
                          createElementVNode("span", null, toDisplayString(row.college_name || '学院待补'), 1),
                          createElementVNode("span", _hoisted_25, toDisplayString(row.audit_time || row.submit_time || '—'), 1)
                        ])
                      ], 10, _hoisted_18))
                    }), 128))
                  ], 512))
        ], 512),
        createElementVNode("footer", _hoisted_26, [
          createVNode(_component_el_pagination, {
            class: "sma-pager",
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: queueTotal.value,
            "page-size": perPage,
            "current-page": queuePage.value,
            onCurrentChange: reloadQueue
          }, null, 8, ["total", "current-page"])
        ])
      ], 32),
      createElementVNode("article", _hoisted_27, [
        createElementVNode("header", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            _cache[29] || (_cache[29] = createElementVNode("span", { class: "sma-col__cap" }, "对照与证据", -1)),
            createElementVNode("span", _hoisted_30, toDisplayString(compareHeadline.value), 1)
          ]),
          createElementVNode("div", _hoisted_31, [
            createVNode(_component_el_button, {
              class: "sma-btn sma-btn--ghost",
              size: "small",
              disabled: !compare.prereg_id,
              onClick: _cache[4] || (_cache[4] = $event => (openForm()))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Document))
                  ]),
                  _: 1
                }),
                _cache[30] || (_cache[30] = createTextVNode("查看填报单 ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        createElementVNode("div", _hoisted_32, [
          (compareLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_33, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "sma-skel__row"
                  })
                }), 64))
              ]))
            : (compareError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_34, [
                  createVNode(_component_el_icon, { class: "sma-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[32] || (_cache[32] = createElementVNode("p", { class: "sma-state__title" }, "对照数据加载失败", -1)),
                  createElementVNode("p", _hoisted_35, toDisplayString(compareError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: reloadCompare
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!compare.prereg_id)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    createVNode(_component_el_icon, { class: "sma-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Files))
                      ]),
                      _: 1
                    }),
                    _cache[33] || (_cache[33] = createElementVNode("p", { class: "sma-state__title" }, "请选择左侧待审材料", -1)),
                    _cache[34] || (_cache[34] = createElementVNode("p", { class: "sma-state__sub" }, "选中材料后这里显示该单填报信息与该单材料清单", -1))
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", {
                      class: normalizeClass(["sma-gap", { 'is-warn': compare.missing_count > 0 }])
                    }, [
                      createElementVNode("span", _hoisted_37, [
                        _cache[35] || (_cache[35] = createTextVNode("应收 ", -1)),
                        createElementVNode("b", null, toDisplayString(compare.expected_count), 1),
                        _cache[36] || (_cache[36] = createTextVNode(" 项", -1))
                      ]),
                      createElementVNode("span", _hoisted_38, [
                        _cache[37] || (_cache[37] = createTextVNode("实收 ", -1)),
                        createElementVNode("b", null, toDisplayString(compare.received_count), 1),
                        _cache[38] || (_cache[38] = createTextVNode(" 项", -1))
                      ]),
                      createElementVNode("span", {
                        class: normalizeClass(["sma-gap__item", { 'is-danger': compare.missing_count > 0 }])
                      }, [
                        _cache[39] || (_cache[39] = createTextVNode(" 缺项 ", -1)),
                        createElementVNode("b", null, toDisplayString(compare.missing_count), 1),
                        _cache[40] || (_cache[40] = createTextVNode(" 项 ", -1))
                      ], 2),
                      createElementVNode("span", _hoisted_39, toDisplayString(compare.missing_names || '应收材料齐全'), 1)
                    ], 2),
                    createElementVNode("section", _hoisted_40, [
                      _cache[41] || (_cache[41] = createElementVNode("h4", { class: "sma-block__title" }, "填报信息（M23 同源只读）", -1)),
                      createVNode(_component_el_descriptions, {
                        column: 2,
                        border: "",
                        size: "small",
                        class: "sma-desc"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_descriptions_item, { label: "填报编号" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.prereg_no || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "新生姓名" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.student_name || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "录取学院" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.college_name || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "填报状态" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.prereg_status_name || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "联系电话" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.contact_phone || '未填'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "预计到校" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.arrive_time || '未填'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "交通方式" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.transport_type_name || '未填'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "报到码" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.report_code || '未生成'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "提交时间" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.submit_time || '未提交'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "身份证后四位" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(compare.id_card_tail ? '****' + compare.id_card_tail : '未填'), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    createElementVNode("section", _hoisted_41, [
                      _cache[42] || (_cache[42] = createElementVNode("h4", { class: "sma-block__title" }, [
                        createTextVNode(" 证件材料对照 "),
                        createElementVNode("span", { class: "sma-block__hint" }, "待审核=缺结论，已退回=不符，原因逐字展示")
                      ], -1)),
                      withDirectives((openBlock(), createBlock(_component_el_table, {
                        data: materials.value,
                        size: "small",
                        border: "",
                        class: "sma-table",
                        "table-layout": "fixed",
                        "row-class-name": materialRowClass
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            prop: "material_name",
                            label: "材料名称",
                            "min-width": "112",
                            "show-overflow-tooltip": ""
                          }),
                          createVNode(_component_el_table_column, {
                            label: "轮次",
                            width: "62",
                            align: "center"
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode("第 " + toDisplayString(row.audit_round || 1) + " 轮", 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "结论",
                            width: "88",
                            align: "center"
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("span", {
                                class: normalizeClass(["sma-tag", 'is-' + resultTone(row.audit_result_name)])
                              }, toDisplayString(row.audit_result_name || '待审核'), 3)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "auditor_name",
                            label: "审核人",
                            width: "86",
                            "show-overflow-tooltip": ""
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "audit_time",
                            label: "审核时间",
                            width: "122",
                            "show-overflow-tooltip": ""
                          }),
                          createVNode(_component_el_table_column, {
                            label: "原因 / 证据",
                            "min-width": "150",
                            "show-overflow-tooltip": ""
                          }, {
                            default: withCtx(({ row }) => [
                              (row.return_reason)
                                ? (openBlock(), createElementBlock("span", _hoisted_42, toDisplayString(row.return_reason), 1))
                                : (row.audit_remark)
                                  ? (openBlock(), createElementBlock("span", _hoisted_43, toDisplayString(row.audit_remark), 1))
                                  : (openBlock(), createElementBlock("span", _hoisted_44, toDisplayString(row.file_count ? '附件 ' + row.file_count + ' 个' : '未上传附件'), 1))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["data"])), [
                        [_directive_loading, materialsLoading.value]
                      ]),
                      createElementVNode("p", _hoisted_45, " 该单共 " + toDisplayString(compare.material_count) + " 项材料：已通过 " + toDisplayString(compare.passed_count) + "、待审核 " + toDisplayString(compare.pending_count) + "、已退回 " + toDisplayString(compare.returned_count), 1)
                    ])
                  ], 64))
        ])
      ]),
      createElementVNode("article", _hoisted_46, [
        createElementVNode("header", _hoisted_47, [
          createElementVNode("div", _hoisted_48, [
            _cache[43] || (_cache[43] = createElementVNode("span", { class: "sma-col__cap" }, "处置", -1)),
            createElementVNode("span", _hoisted_49, toDisplayString(currentMaterial.value.material_name || '未选中材料'), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_50, [
          createVNode(_component_el_tabs, {
            modelValue: activeTab.value,
            "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((activeTab).value = $event)),
            class: "sma-tabs",
            onTabChange: onTabChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: "处置",
                name: "act"
              }, {
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_51, [
                    createElementVNode("span", _hoisted_52, [
                      createElementVNode("b", null, toDisplayString(currentMaterial.value.material_name || '—'), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["sma-tag", 'is-' + resultTone(currentMaterial.value.audit_result_name)])
                      }, toDisplayString(currentMaterial.value.audit_result_name || '未选中'), 3)
                    ]),
                    createElementVNode("span", _hoisted_53, " 第 " + toDisplayString(currentMaterial.value.audit_round || 1) + " 轮 · " + toDisplayString(currentMaterial.value.auditor_name || '待审核人') + " · " + toDisplayString(currentMaterial.value.audit_time || '尚未处置'), 1)
                  ]),
                  createElementVNode("div", _hoisted_54, [
                    createVNode(_component_el_button, {
                      class: "sma-btn sma-btn--main",
                      type: "primary",
                      disabled: !canPass.value,
                      loading: passing.value,
                      onClick: openPass
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleCheck))
                          ]),
                          _: 1
                        }),
                        _cache[44] || (_cache[44] = createTextVNode("通过归档 ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled", "loading"]),
                    createVNode(_component_el_button, {
                      class: "sma-btn sma-btn--warn",
                      disabled: !canReturn.value,
                      onClick: openReturn
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        _cache[45] || (_cache[45] = createTextVNode("退回补正 ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      class: "sma-btn sma-btn--ghost",
                      disabled: !selectedId.value,
                      onClick: openMaterialForm
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Upload))
                          ]),
                          _: 1
                        }),
                        _cache[46] || (_cache[46] = createTextVNode("补传证明材料 ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      class: "sma-btn sma-btn--ghost",
                      disabled: !compare.prereg_id,
                      onClick: _cache[5] || (_cache[5] = $event => (openForm()))
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Document))
                          ]),
                          _: 1
                        }),
                        _cache[47] || (_cache[47] = createTextVNode("查看填报单 ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      class: "sma-btn sma-btn--link",
                      onClick: _cache[6] || (_cache[6] = $event => (openEntry('material')))
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Files))
                          ]),
                          _: 1
                        }),
                        _cache[48] || (_cache[48] = createTextVNode("材料核验 ", -1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      class: "sma-btn sma-btn--link",
                      onClick: _cache[7] || (_cache[7] = $event => (openEntry('class')))
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Tickets))
                          ]),
                          _: 1
                        }),
                        _cache[49] || (_cache[49] = createTextVNode("班级报到 ", -1))
                      ]),
                      _: 1
                    })
                  ]),
                  (!canPass.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_55, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Lock))
                          ]),
                          _: 1
                        }),
                        createTextVNode(" " + toDisplayString(selectedId.value ? '当前材料不在待审核状态，可查看时间轴或等待学生补交' : '先从左栏选择一条待审材料'), 1)
                      ]))
                    : createCommentVNode("", true),
                  createElementVNode("section", _hoisted_56, [
                    _cache[53] || (_cache[53] = createElementVNode("h4", { class: "sma-block__title" }, [
                      createTextVNode(" 处置时间轴 "),
                      createElementVNode("span", { class: "sma-block__hint" }, "按轮次倒序，含退回原因与补交时间")
                    ], -1)),
                    (timelineLoading.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_57, [
                          (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                            return createElementVNode("span", {
                              key: n,
                              class: "sma-skel__row"
                            })
                          }), 64))
                        ]))
                      : (timelineError.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_58, [
                            _cache[51] || (_cache[51] = createElementVNode("p", { class: "sma-state__title" }, "时间轴加载失败", -1)),
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: loadTimeline
                            }, {
                              default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                                createTextVNode("重试", -1)
                              ]))]),
                              _: 1
                            })
                          ]))
                        : (!timeline.value.length)
                          ? (openBlock(), createElementBlock("div", _hoisted_59, [...(_cache[52] || (_cache[52] = [
                              createElementVNode("p", { class: "sma-state__title" }, "该材料暂无处置轨迹", -1)
                            ]))]))
                          : (openBlock(), createBlock(_component_el_timeline, {
                              key: 3,
                              class: "sma-timeline"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (item) => {
                                  return (openBlock(), createBlock(_component_el_timeline_item, {
                                    key: item.seq + '-' + item.happen_time,
                                    timestamp: item.happen_time || '时间未登记',
                                    color: timelineColor(item.state_name),
                                    placement: "top"
                                  }, {
                                    default: withCtx(() => [
                                      createElementVNode("p", _hoisted_60, [
                                        createTextVNode(" 第 " + toDisplayString(item.round_no || 1) + " 轮 · " + toDisplayString(item.state_name || '待审核') + " ", 1),
                                        createElementVNode("span", _hoisted_61, toDisplayString(item.operator_name || '—'), 1)
                                      ]),
                                      (item.memo)
                                        ? (openBlock(), createElementBlock("p", _hoisted_62, toDisplayString(item.memo), 1))
                                        : createCommentVNode("", true),
                                      (item.supplement_time)
                                        ? (openBlock(), createElementBlock("p", _hoisted_63, " 补交时间：" + toDisplayString(item.supplement_time), 1))
                                        : createCommentVNode("", true)
                                    ]),
                                    _: 2
                                  }, 1032, ["timestamp", "color"]))
                                }), 128))
                              ]),
                              _: 1
                            }))
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_tab_pane, {
                label: "记录",
                name: "record"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: recordKeyword.value,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((recordKeyword).value = $event)),
                    class: "sma-search sma-search--record",
                    size: "small",
                    clearable: "",
                    placeholder: "搜索姓名 / 编号 / 材料",
                    onInput: onRecordKeyword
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
                  (recordsLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_64, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                          return createElementVNode("span", {
                            key: n,
                            class: "sma-skel__row"
                          })
                        }), 64))
                      ]))
                    : (recordsError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_65, [
                          _cache[55] || (_cache[55] = createElementVNode("p", { class: "sma-state__title" }, "审核记录加载失败", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[9] || (_cache[9] = $event => (loadRecords(recordPage.value)))
                          }, {
                            default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (!records.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_66, [
                            createVNode(_component_el_icon, { class: "sma-state__icon" }, {
                              default: withCtx(() => [
                                createVNode(unref(Clock))
                              ]),
                              _: 1
                            }),
                            _cache[56] || (_cache[56] = createElementVNode("p", { class: "sma-state__title" }, "还没有审核记录", -1)),
                            _cache[57] || (_cache[57] = createElementVNode("p", { class: "sma-state__sub" }, "处置过的材料会在这里留痕", -1))
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_67, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(records.value, (row) => {
                              return (openBlock(), createElementBlock("button", {
                                key: row.id,
                                type: "button",
                                class: normalizeClass(["sma-record__item", { 'is-active': row.id === selectedId.value }]),
                                onClick: $event => (locateRecord(row))
                              }, [
                                createElementVNode("span", _hoisted_69, [
                                  createElementVNode("b", null, toDisplayString(row.student_name || '—'), 1),
                                  createElementVNode("span", {
                                    class: normalizeClass(["sma-tag", 'is-' + resultTone(row.audit_result_name)])
                                  }, toDisplayString(row.audit_result_name), 3)
                                ]),
                                createElementVNode("span", _hoisted_70, toDisplayString(row.material_name) + " · 第 " + toDisplayString(row.audit_round || 1) + " 轮", 1),
                                createElementVNode("span", _hoisted_71, toDisplayString(row.audit_time || '—') + " · " + toDisplayString(row.audit_no || '未编号'), 1),
                                (row.return_reason)
                                  ? (openBlock(), createElementBlock("span", _hoisted_72, toDisplayString(row.return_reason), 1))
                                  : createCommentVNode("", true)
                              ], 10, _hoisted_68))
                            }), 128))
                          ])),
                  (recordTotal.value > recordPerPage)
                    ? (openBlock(), createBlock(_component_el_pagination, {
                        key: 4,
                        class: "sma-pager sma-pager--record",
                        small: "",
                        background: "",
                        layout: "prev, pager, next",
                        total: recordTotal.value,
                        "page-size": recordPerPage,
                        "current-page": recordPage.value,
                        onCurrentChange: loadRecords
                      }, null, 8, ["total", "current-page"]))
                    : createCommentVNode("", true)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: passOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((passOpen).value = $event)),
      title: "通过归档",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      class: "sma-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[12] || (_cache[12] = $event => (passOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: passing.value,
          onClick: doPass
        }, {
          default: withCtx(() => [...(_cache[59] || (_cache[59] = [
            createTextVNode("确认通过", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "sma-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "新生姓名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.student_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "填报编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.prereg_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "材料名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentMaterial.value.material_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "审核轮次" }, {
              default: withCtx(() => [
                createTextVNode("第 " + toDisplayString(currentMaterial.value.audit_round || 1) + " 轮", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前结论" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentMaterial.value.audit_result_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "缺项" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.missing_count) + " 项", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[60] || (_cache[60] = createElementVNode("p", { class: "sma-dialog__lead" }, " 确认后写 M25：结论=已通过、轮次 +1、审核时间=当前时间；该材料移出待审组。 ", -1)),
        createVNode(_component_el_form, {
          "label-position": "top",
          class: "sma-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "审核说明" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: passRemark.value,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((passRemark).value = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "例如：原件与复印件一致，材料齐全"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: returnOpen.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((returnOpen).value = $event)),
      title: "退回补正",
      width: "620px",
      "align-center": "",
      "append-to-body": "",
      class: "sma-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[16] || (_cache[16] = $event => (returnOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[62] || (_cache[62] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: returning.value,
          onClick: doReturn
        }, {
          default: withCtx(() => [...(_cache[63] || (_cache[63] = [
            createTextVNode("确认退回", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "sma-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "新生姓名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.student_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "填报编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.prereg_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "材料名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentMaterial.value.material_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "审核轮次" }, {
              default: withCtx(() => [
                createTextVNode("第 " + toDisplayString(currentMaterial.value.audit_round || 1) + " 轮", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "历史退回原因",
              span: 2
            }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_73, toDisplayString(currentMaterial.value.return_reason || '本轮尚无退回记录'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_form, {
          ref_key: "returnFormRef",
          ref: returnFormRef,
          model: returnForm,
          rules: returnRules,
          "label-position": "top",
          class: "sma-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "退回原因",
              prop: "reason"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: returnForm.reason,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((returnForm.reason) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "逐字写入 M25 return_reason，学生按此原因补正"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createElementVNode("div", _hoisted_74, [
              _cache[61] || (_cache[61] = createElementVNode("span", { class: "sma-quick__cap" }, "常用原因", -1)),
              (openBlock(), createElementBlock(Fragment, null, renderList(quickReasons, (q) => {
                return createElementVNode("button", {
                  key: q,
                  type: "button",
                  class: "sma-quick__btn",
                  onClick: $event => (returnForm.reason = q)
                }, toDisplayString(q), 9, _hoisted_75)
              }), 64))
            ]),
            createVNode(_component_el_form_item, {
              label: "补正期限",
              prop: "deadline"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: returnForm.deadline,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((returnForm.deadline) = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  placeholder: "选择补正截止日期",
                  "disabled-date": disablePastDate,
                  class: "sma-date"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"]),
        _cache[64] || (_cache[64] = createElementVNode("p", { class: "sma-dialog__lead sma-dialog__lead--warn" }, " 提交后写 M25：结论=已退回、原因与补正期限落库，该材料转「待补交」等学生重新提交。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((formOpen).value = $event)),
      title: "查看填报单",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "sma-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "sma-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "填报编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.prereg_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "新生姓名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.student_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "填报状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.prereg_status_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "报到码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.report_code || '未生成'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_76, [
          (formOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: preregFormPath.value,
                mode: "view",
                id: compare.prereg_id
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: materialFormOpen.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((materialFormOpen).value = $event)),
      title: "补传证明材料",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "sma-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "sma-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "材料名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentMaterial.value.material_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "审核轮次" }, {
              default: withCtx(() => [
                createTextVNode("第 " + toDisplayString(currentMaterial.value.audit_round || 1) + " 轮", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前结论" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentMaterial.value.audit_result_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "审核编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(currentMaterial.value.audit_no || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_77, [
          (materialFormOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: materialFormPath.value,
                mode: "edit",
                id: currentMaterial.value.id,
                onSuccess: onMaterialSaved
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: entryOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((entryOpen).value = $event)),
      title: entry.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "sma-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "sma-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "入口来源" }, {
              default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                createTextVNode("我的审核任务 · 右栏动作区", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标页面" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(entry.pageCode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "携带参数",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(entry.params), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "说明",
              span: 2
            }, {
              default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                createTextVNode(" 该入口在页内浮层打开目标页，不跳页、不新窗口；目标页尚未发布时浮层内会提示页面不存在。 ", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_78, [
          (entryOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: entry.path,
                mode: "view",
                id: entry.id
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-58255e54"]]);

export { Page, Page as default };
