const { ref, computed, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, toDisplayString, createVNode, withCtx, Fragment, renderList, unref, createTextVNode, createBlock, createCommentVNode, withModifiers, resolveDynamicComponent  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smg",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "smg-bar" };
const _hoisted_3 = { class: "smg-chips" };
const _hoisted_4 = { class: "smg-chip__val" };
const _hoisted_5 = { class: "smg-chip__sub" };
const _hoisted_6 = { class: "smg-chip smg-chip--blue smg-chip--static" };
const _hoisted_7 = { class: "smg-chip__val" };
const _hoisted_8 = { class: "smg-chip__val" };
const _hoisted_9 = { class: "smg-chip__val" };
const _hoisted_10 = { class: "smg-filter" };
const _hoisted_11 = { class: "smg-filter__at" };
const _hoisted_12 = { class: "smg-tabsbar" };
const _hoisted_13 = { class: "smg-tab__label" };
const _hoisted_14 = { class: "smg-tab__n" };
const _hoisted_15 = { class: "smg-batch" };
const _hoisted_16 = { class: "smg-batch__tip" };
const _hoisted_17 = { class: "smg-body" };
const _hoisted_18 = {
  key: 0,
  class: "smg-skeleton"
};
const _hoisted_19 = {
  key: 1,
  class: "smg-error"
};
const _hoisted_20 = { class: "smg-error__msg" };
const _hoisted_21 = { class: "smg-empty__ops" };
const _hoisted_22 = {
  key: 3,
  class: "smg-cards"
};
const _hoisted_23 = ["onClick"];
const _hoisted_24 = { class: "smg-card__no" };
const _hoisted_25 = { class: "smg-card__amount" };
const _hoisted_26 = { class: "smg-card__time" };
const _hoisted_27 = { class: "smg-card__toggle" };
const _hoisted_28 = { class: "smg-card__body" };
const _hoisted_29 = ["title"];
const _hoisted_30 = { class: "smg-card__foot" };
const _hoisted_31 = { class: "smg-card__foot-tip" };
const _hoisted_32 = { class: "smg-detail__grid" };
const _hoisted_33 = { class: "smg-detail__main" };
const _hoisted_34 = { class: "smg-detail__reason" };
const _hoisted_35 = {
  key: 0,
  class: "smg-attach"
};
const _hoisted_36 = {
  key: 1,
  class: "smg-attach smg-attach--none"
};
const _hoisted_37 = { class: "smg-opinions" };
const _hoisted_38 = { class: "smg-opinion" };
const _hoisted_39 = { class: "smg-opinion smg-opinion--finance" };
const _hoisted_40 = {
  key: 0,
  class: "smg-resubmit"
};
const _hoisted_41 = { class: "smg-resubmit__ops" };
const _hoisted_42 = { class: "smg-detail__side" };
const _hoisted_43 = {
  key: 0,
  class: "smg-stage__loading"
};
const _hoisted_44 = {
  key: 1,
  class: "smg-stage__error"
};
const _hoisted_45 = { class: "smg-stage__name" };
const _hoisted_46 = { class: "smg-stage__note" };
const _hoisted_47 = { class: "smg-pager" };
const FORM_PATH = '/dynamic/lc_green_channel_6beil8/form';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Search,
  Refresh,
  Plus,
  Document,
  EditPen,
  Upload,
  ArrowDown,
  ArrowUp,
  Clock,
  Loading,
  Warning,
  CircleCheck,
  CircleClose
 } = window.ElementPlusIconsVue || {};
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
  counts: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_counts',
  cards: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_cards',
  stage: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_stage',
  submit: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_submit',
  resubmit: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_resubmit'
};
const TYPE_OPTIONS = [
  { code: '389523783737806848', name: '学费缓交' },
  { code: '389523783767166976', name: '住宿费缓交' },
  { code: '389523783800721408', name: '教材费减免' },
  { code: '389523783830081536', name: '生活费补助' }
];
const TABS = [
  { key: 'all', name: '全部' },
  { key: 'draft', name: '待提交' },
  { key: 'review', name: '辅导员初审中' },
  { key: 'finance', name: '财务核定中' },
  { key: 'passed', name: '已通过' },
  { key: 'rejected', name: '已驳回' }
];
const ICONS = {
  待提交: Clock,
  辅导员初审中: Loading,
  财务核定中: Warning,
  已通过: CircleCheck,
  已驳回: CircleClose
};

const operatorId = ref('');
const formPath = computed(() => resolvePath(FORM_PATH));
const loadedAt = ref('—');
const activeTab = ref('all');
const filters = reactive({ type: '', kw: '' });
const page = ref(1);
const perPage = ref(10);
const cards = ref([]);
const total = ref(0);
const loading = ref(false);
const error = ref('');
const seq = ref(0);
const expandedId = ref('');
const resubmitNote = ref('');
const selectedIds = ref([]);
const allChecked = ref(false);
const batching = ref(false);
const submittingId = ref('');
const addOpen = ref(false);
const viewOpen = ref(false);
const editOpen = ref(false);
const viewTarget = reactive({ id: '' });
const editTarget = reactive({ id: '' });
const activeCard = ref(null);
const stageMap = reactive({});
const stageLoading = reactive({});
const stageError = reactive({});
const stats = reactive({
  all: 0,
  draft: 0,
  review: 0,
  finance: 0,
  passed: 0,
  rejected: 0,
  doing: 0,
  amount: 0
});

const hasFilter = computed(() => !!(filters.type || filters.kw));
const canBatchSubmit = computed(
  () => selectedIds.value.length > 0 && selectedIds.value.every((id) => isDraft(id)) && !batching.value
);
const indeterminate = computed(
  () => selectedIds.value.length > 0 && selectedIds.value.length < draftCards.value.length
);
const draftCards = computed(() => cards.value.filter((c) => Number(c.can_submit) === 1));

function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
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

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function fmtInt(value) {
  return String(num(value))
}

function fmtMoney(value) {
  return num(value).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function toneOf(name) {
  if (name === '已通过') return 'ok'
  if (name === '已驳回') return 'danger'
  if (name === '财务核定中') return 'warn'
  if (name === '辅导员初审中') return 'info'
  return 'mute'
}

function iconOf(name) {
  return ICONS[name] || Clock
}

function nodeType(state) {
  if (state === 'done') return 'success'
  if (state === 'current') return 'primary'
  if (state === 'rejected') return 'danger'
  return 'info'
}

function tabCount(key) {
  const map = {
    all: stats.all,
    draft: stats.draft,
    review: stats.review,
    finance: stats.finance,
    passed: stats.passed,
    rejected: stats.rejected
  };
  return map[key] || 0
}

function stepActive(card) {
  const name = card.status_name;
  if (name === '已通过') return 4
  if (name === '已驳回') return card.finance_opinion ? 2 : 1
  if (name === '财务核定中') return 2
  if (name === '辅导员初审中') return 1
  return 0
}

function stepStatus(card) {
  if (card.status_name === '已驳回') return 'error'
  if (card.status_name === '已通过') return 'success'
  return 'process'
}

function footTip(card) {
  if (card.status_name === '待提交') return '提交后进入辅导员初审'
  if (card.status_name === '已驳回') return '按退回意见补交后可重提'
  if (card.status_name === '已通过') return '核定结论见展开详情'
  return '等待下一环节处理'
}

function isDraft(id) {
  const hit = cards.value.find((c) => c.id === id);
  return !!(hit && Number(hit.can_submit) === 1)
}

function stageOf(id) {
  return stageMap[id] || []
}

function attachmentName(value) {
  if (!value) return ''
  const raw = String(value).trim();
  if (!raw) return ''
  const cut = raw.split(',').filter(Boolean).pop() || raw;
  const clean = cut.split('?')[0];
  const name = clean.split('/').filter(Boolean).pop() || clean;
  try {
    return decodeURIComponent(name)
  } catch (e) {
    return name
  }
}

function nowClock() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return (
    d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
  )
}

async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    operatorId.value = user && user.id ? String(user.id) : '';
  } catch (e) {
    operatorId.value = '';
  }
}

async function loadCounts() {
  try {
    const data = await callService(API.counts, { uid: operatorId.value });
    const row = rowsOf(data)[0] || {};
    stats.all = num(row.all_cnt);
    stats.draft = num(row.draft_cnt);
    stats.review = num(row.review_cnt);
    stats.finance = num(row.finance_cnt);
    stats.passed = num(row.passed_cnt);
    stats.rejected = num(row.rejected_cnt);
    stats.doing = num(row.doing_cnt);
    stats.amount = num(row.amount_total);
  } catch (e) {
    stats.all = 0;
    stats.draft = 0;
    stats.review = 0;
    stats.finance = 0;
    stats.passed = 0;
    stats.rejected = 0;
    stats.doing = 0;
    stats.amount = 0;
  }
}

async function loadCards(targetPage) {
  const token = ++seq.value;
  const want = Math.max(1, num(targetPage || page.value) || 1);
  page.value = want;
  loading.value = true;
  error.value = '';
  try {
    const data = await callService(API.cards, {
      uid: operatorId.value,
      status: activeTab.value,
      type: filters.type || '',
      kw: (filters.kw || '').trim(),
      page: want,
      perPage: perPage.value
    });
    if (token !== seq.value) return
    cards.value = rowsOf(data);
    total.value = data && data.total !== undefined && data.total !== null ? num(data.total) : cards.value.length;
    loadedAt.value = nowClock();
    selectedIds.value = [];
    allChecked.value = false;
    if (expandedId.value && !cards.value.some((c) => c.id === expandedId.value)) {
      expandedId.value = '';
    }
  } catch (e) {
    if (token !== seq.value) return
    error.value = e && e.message ? e.message : '申请列表加载失败';
    cards.value = [];
    total.value = 0;
  } finally {
    if (token === seq.value) loading.value = false;
  }
}

async function reloadAll() {
  await Promise.all([loadCounts(), loadCards(page.value)]);
  if (expandedId.value) loadStage(expandedId.value, true);
}

function onTabChange() {
  page.value = 1;
  selectedIds.value = [];
  loadCards(1);
}

function pickTab(key) {
  activeTab.value = key;
  onTabChange();
}

let kwTimer = null;
function onKeyword() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => {
    page.value = 1;
    loadCards(1);
  }, 300);
}

function onFilterChange() {
  page.value = 1;
  loadCards(1);
}

function clearFilter() {
  filters.type = '';
  filters.kw = '';
  page.value = 1;
  loadCards(1);
}

async function loadStage(id, force) {
  if (!id) return
  if (stageMap[id] && !force) return
  stageLoading[id] = true;
  stageError[id] = false;
  try {
    const data = await callService(API.stage, { uid: operatorId.value, mainid: id });
    stageMap[id] = rowsOf(data);
  } catch (e) {
    stageError[id] = true;
    stageMap[id] = [];
  } finally {
    stageLoading[id] = false;
  }
}

function toggleCard(card) {
  if (expandedId.value === card.id) {
    expandedId.value = '';
    return
  }
  expandedId.value = card.id;
  loadStage(card.id);
}

function onCheckCard(id, checked) {
  const set = new Set(selectedIds.value);
  if (checked) set.add(id);
  else set.delete(id);
  selectedIds.value = Array.from(set);
  allChecked.value = draftCards.value.length > 0 && selectedIds.value.length === draftCards.value.length;
}

function onCheckAll(checked) {
  selectedIds.value = checked ? draftCards.value.map((c) => c.id) : [];
}

async function doSubmit(card) {
  try {
    await ElMessageBox.confirm(
      '提交后进入「辅导员初审中」，本轮不能再修改申请内容，确定提交 ' + (card.apply_no || '该申请') + ' 吗？',
      '提交送审',
      { type: 'warning', confirmButtonText: '确认提交', cancelButtonText: '再检查一下' }
    );
  } catch (e) {
    return
  }
  submittingId.value = card.id;
  try {
    const data = await callService(API.submit, { uid: operatorId.value, id: card.id });
    if (num(data) < 1) {
      ElMessage.warning('该申请已被处理，已为你刷新');
    } else {
      ElMessage.success('已提交，等待辅导员初审');
    }
    await reloadAll();
  } catch (e) {
    ElMessage.error(e && e.message ? e.message : '提交失败，请重试');
  } finally {
    submittingId.value = '';
  }
}

async function doBatchSubmit() {
  if (!canBatchSubmit.value) return
  const ids = selectedIds.value.slice();
  try {
    await ElMessageBox.confirm(
      '将提交选中的 ' + ids.length + ' 条待提交申请，提交后进入辅导员初审，确定继续吗？',
      '批量提交',
      { type: 'warning', confirmButtonText: '确认提交', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  batching.value = true;
  let ok = 0;
  let skip = 0;
  try {
    for (const id of ids) {
      const data = await callService(API.submit, { uid: operatorId.value, id: id });
      if (num(data) >= 1) ok += 1;
      else skip += 1;
    }
    if (ok) ElMessage.success('已提交 ' + ok + ' 条');
    if (skip) ElMessage.warning(skip + ' 条已被处理，已刷新');
    await reloadAll();
  } catch (e) {
    ElMessage.error(e && e.message ? e.message : '批量提交失败，请重试');
    await reloadAll();
  } finally {
    batching.value = false;
  }
}

function openResubmit(card) {
  expandedId.value = card.id;
  loadStage(card.id);
  resubmitNote.value = '';
}

async function doResubmit(card) {
  const note = (resubmitNote.value || '').trim();
  if (!note) return
  try {
    await ElMessageBox.confirm(
      '提交补交后该申请回到「辅导员初审中」，补交说明会追加到申请原因，确定提交吗？',
      '提交补交',
      { type: 'warning', confirmButtonText: '确认补交', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  submittingId.value = card.id;
  try {
    const data = await callService(API.resubmit, { uid: operatorId.value, id: card.id, note: note });
    if (num(data) < 1) {
      ElMessage.warning('该申请状态已变化，已为你刷新');
    } else {
      ElMessage.success('补交已提交，等待辅导员初审');
      resubmitNote.value = '';
    }
    await reloadAll();
  } catch (e) {
    ElMessage.error(e && e.message ? e.message : '补交失败，请重试');
  } finally {
    submittingId.value = '';
  }
}

function openAdd() {
  addOpen.value = true;
}

function openView(card) {
  activeCard.value = card;
  viewTarget.id = card.id;
  viewOpen.value = true;
}

function openEdit(card) {
  activeCard.value = card;
  editTarget.id = card.id;
  editOpen.value = true;
}

async function onFormSuccess() {
  addOpen.value = false;
  viewOpen.value = false;
  editOpen.value = false;
  await reloadAll();
}

onMounted(async () => {
  await loadOperator();
  await loadCounts();
  await loadCards(1);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_step = resolveComponent("el-step");
  const _component_el_steps = resolveComponent("el-steps");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", {
          class: normalizeClass(["smg-chip", { 'is-on': activeTab.value === 'all' }]),
          onClick: _cache[0] || (_cache[0] = $event => (pickTab('all')))
        }, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "smg-chip__label" }, "全部申请", -1)),
          createElementVNode("b", _hoisted_4, toDisplayString(fmtInt(stats.all)), 1),
          createElementVNode("span", _hoisted_5, "累计 " + toDisplayString(fmtMoney(stats.amount)) + " 元", 1)
        ], 2),
        createElementVNode("div", _hoisted_6, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "smg-chip__label" }, "办理中", -1)),
          createElementVNode("b", _hoisted_7, toDisplayString(fmtInt(stats.doing)), 1),
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "smg-chip__sub" }, "初审 + 核定（按页签看）", -1))
        ]),
        createElementVNode("div", {
          class: normalizeClass(["smg-chip smg-chip--red", { 'is-on': activeTab.value === 'rejected' }]),
          onClick: _cache[1] || (_cache[1] = $event => (pickTab('rejected')))
        }, [
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "smg-chip__label" }, "待补交", -1)),
          createElementVNode("b", _hoisted_8, toDisplayString(fmtInt(stats.rejected)), 1),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "smg-chip__sub" }, "按意见补交后重提", -1))
        ], 2),
        createElementVNode("div", {
          class: normalizeClass(["smg-chip smg-chip--green", { 'is-on': activeTab.value === 'passed' }]),
          onClick: _cache[2] || (_cache[2] = $event => (pickTab('passed')))
        }, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "smg-chip__label" }, "已通过", -1)),
          createElementVNode("b", _hoisted_9, toDisplayString(fmtInt(stats.passed)), 1),
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "smg-chip__sub" }, "核定结论见卡内", -1))
        ], 2)
      ]),
      createElementVNode("div", _hoisted_10, [
        createVNode(_component_el_select, {
          modelValue: filters.type,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.type) = $event)),
          placeholder: "全部申请类型",
          clearable: "",
          size: "default",
          class: "smg-filter__type",
          onChange: onFilterChange
        }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock(Fragment, null, renderList(TYPE_OPTIONS, (item) => {
              return createVNode(_component_el_option, {
                key: item.code,
                label: item.name,
                value: item.code
              }, null, 8, ["label", "value"])
            }), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_input, {
          modelValue: filters.kw,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filters.kw) = $event)),
          placeholder: "申请编号 / 申请原因关键字",
          clearable: "",
          class: "smg-filter__kw",
          "prefix-icon": unref(Search),
          onInput: onKeyword
        }, null, 8, ["modelValue", "prefix-icon"]),
        createElementVNode("span", _hoisted_11, "数据截至 " + toDisplayString(loadedAt.value), 1),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          loading: loading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Plus),
          onClick: openAdd
        }, {
          default: withCtx(() => [...(_cache[22] || (_cache[22] = [
            createTextVNode("新建申请", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    createElementVNode("section", _hoisted_12, [
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((activeTab).value = $event)),
        class: "smg-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          (openBlock(), createElementBlock(Fragment, null, renderList(TABS, (tab) => {
            return createVNode(_component_el_tab_pane, {
              key: tab.key,
              name: tab.key
            }, {
              label: withCtx(() => [
                createElementVNode("span", _hoisted_13, [
                  createTextVNode(toDisplayString(tab.name), 1),
                  createElementVNode("i", _hoisted_14, toDisplayString(fmtInt(tabCount(tab.key))), 1)
                ])
              ]),
              _: 2
            }, 1032, ["name"])
          }), 64))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_15, [
        createElementVNode("span", _hoisted_16, [
          _cache[23] || (_cache[23] = createTextVNode("已选 ", -1)),
          createElementVNode("b", null, toDisplayString(selectedIds.value.length), 1),
          _cache[24] || (_cache[24] = createTextVNode(" 条", -1))
        ]),
        createVNode(_component_el_checkbox, {
          modelValue: allChecked.value,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((allChecked).value = $event)),
          indeterminate: indeterminate.value,
          disabled: !cards.value.length,
          onChange: onCheckAll
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode(" 全选本页 ", -1)
          ]))]),
          _: 1
        }, 8, ["modelValue", "indeterminate", "disabled"]),
        createVNode(_component_el_button, {
          size: "small",
          disabled: !canBatchSubmit.value,
          loading: batching.value,
          onClick: doBatchSubmit
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode(" 批量提交 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_17, [
      (loading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_18, [
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
              return createElementVNode("div", {
                key: n,
                class: "smg-skeleton__row"
              })
            }), 64))
          ]))
        : (error.value)
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
              createVNode(_component_el_icon, { class: "smg-error__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(Warning))
                ]),
                _: 1
              }),
              createElementVNode("p", _hoisted_20, toDisplayString(error.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                icon: unref(Refresh),
                onClick: reloadAll
              }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              }, 8, ["icon"])
            ]))
          : (!cards.value.length)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 2,
                class: "smg-empty",
                description: "该筛选下还没有申请"
              }, {
                default: withCtx(() => [
                  _cache[30] || (_cache[30] = createElementVNode("p", { class: "smg-empty__sub" }, "绿色通道每学期可申请一次；先新建申请，再在卡片上提交送审。", -1)),
                  createElementVNode("div", _hoisted_21, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: unref(Plus),
                      onClick: openAdd
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("发起申请", -1)
                      ]))]),
                      _: 1
                    }, 8, ["icon"]),
                    (hasFilter.value)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          onClick: clearFilter
                        }, {
                          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                            createTextVNode("清空筛选", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                _: 1
              }))
            : (openBlock(), createElementBlock("div", _hoisted_22, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cards.value, (card) => {
                  return (openBlock(), createElementBlock("article", {
                    key: card.id,
                    class: normalizeClass(["smg-card", ['is-' + toneOf(card.status_name), { 'is-open': expandedId.value === card.id }]])
                  }, [
                    createElementVNode("header", {
                      class: "smg-card__head",
                      onClick: $event => (toggleCard(card))
                    }, [
                      (card.can_submit === 1)
                        ? (openBlock(), createBlock(_component_el_checkbox, {
                            key: 0,
                            "model-value": selectedIds.value.includes(card.id),
                            class: "smg-card__check",
                            onClick: _cache[7] || (_cache[7] = withModifiers(() => {}, ["stop"])),
                            onChange: (v) => onCheckCard(card.id, v)
                          }, null, 8, ["model-value", "onChange"]))
                        : createCommentVNode("", true),
                      createElementVNode("span", _hoisted_24, toDisplayString(card.apply_no || '—'), 1),
                      createVNode(_component_el_tag, {
                        size: "small",
                        effect: "plain",
                        class: "smg-card__type"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(card.apply_type_name || '未分类'), 1)
                        ]),
                        _: 2
                      }, 1024),
                      createElementVNode("span", _hoisted_25, [
                        createTextVNode(toDisplayString(fmtMoney(card.apply_amount)), 1),
                        _cache[31] || (_cache[31] = createElementVNode("i", null, "元", -1))
                      ]),
                      createElementVNode("span", {
                        class: normalizeClass(["smg-card__status", 'is-' + toneOf(card.status_name)])
                      }, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            (openBlock(), createBlock(resolveDynamicComponent(iconOf(card.status_name))))
                          ]),
                          _: 2
                        }, 1024),
                        createTextVNode(" " + toDisplayString(card.status_name), 1)
                      ], 2),
                      createElementVNode("span", _hoisted_26, "申请 " + toDisplayString(card.apply_time || '—'), 1),
                      createElementVNode("span", _hoisted_27, [
                        createTextVNode(toDisplayString(expandedId.value === card.id ? '收起' : '展开详情') + " ", 1),
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            (openBlock(), createBlock(resolveDynamicComponent(expandedId.value === card.id ? unref(ArrowUp) : unref(ArrowDown))))
                          ]),
                          _: 2
                        }, 1024)
                      ])
                    ], 8, _hoisted_23),
                    createElementVNode("div", _hoisted_28, [
                      createElementVNode("p", {
                        class: "smg-card__reason",
                        title: card.apply_reason
                      }, toDisplayString(card.apply_reason || '未填写申请原因'), 9, _hoisted_29),
                      createVNode(_component_el_steps, {
                        class: "smg-steps",
                        active: stepActive(card),
                        "process-status": stepStatus(card),
                        "finish-status": "success",
                        simple: ""
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_step, { title: "提交申请" }),
                          createVNode(_component_el_step, { title: "辅导员初审" }),
                          createVNode(_component_el_step, { title: "财务核定" }),
                          createVNode(_component_el_step, { title: "核定结果" })
                        ]),
                        _: 1
                      }, 8, ["active", "process-status"])
                    ]),
                    createElementVNode("footer", _hoisted_30, [
                      (card.can_submit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            type: "primary",
                            size: "small",
                            loading: submittingId.value === card.id,
                            onClick: withModifiers($event => (doSubmit(card)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                              createTextVNode(" 提交送审 ", -1)
                            ]))]),
                            _: 1
                          }, 8, ["loading", "onClick"]))
                        : createCommentVNode("", true),
                      (card.can_resubmit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            type: "primary",
                            size: "small",
                            loading: submittingId.value === card.id,
                            onClick: withModifiers($event => (openResubmit(card)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                              createTextVNode(" 按意见补交 ", -1)
                            ]))]),
                            _: 1
                          }, 8, ["loading", "onClick"]))
                        : createCommentVNode("", true),
                      createVNode(_component_el_button, {
                        size: "small",
                        icon: unref(Document),
                        onClick: withModifiers($event => (openView(card)), ["stop"])
                      }, {
                        default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                          createTextVNode("查看记录", -1)
                        ]))]),
                        _: 1
                      }, 8, ["icon", "onClick"]),
                      (card.status_name !== '已通过')
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 2,
                            size: "small",
                            text: "",
                            icon: unref(EditPen),
                            onClick: withModifiers($event => (openEdit(card)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                              createTextVNode(" 补传证明 ", -1)
                            ]))]),
                            _: 1
                          }, 8, ["icon", "onClick"]))
                        : createCommentVNode("", true),
                      createElementVNode("span", _hoisted_31, toDisplayString(footTip(card)), 1)
                    ]),
                    (expandedId.value === card.id)
                      ? (openBlock(), createElementBlock("section", {
                          key: 0,
                          class: "smg-detail",
                          onClick: _cache[9] || (_cache[9] = withModifiers(() => {}, ["stop"]))
                        }, [
                          createElementVNode("div", _hoisted_32, [
                            createElementVNode("div", _hoisted_33, [
                              _cache[42] || (_cache[42] = createElementVNode("h4", { class: "smg-detail__title" }, "申请详情", -1)),
                              createVNode(_component_el_descriptions, {
                                column: 2,
                                size: "small",
                                border: "",
                                class: "smg-desc"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_descriptions_item, { label: "申请编号" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(card.apply_no || '—'), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_el_descriptions_item, { label: "申请类型" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(card.apply_type_name || '未分类'), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_el_descriptions_item, { label: "申请金额" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(fmtMoney(card.apply_amount)) + " 元", 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_el_descriptions_item, { label: "申请时间" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(card.apply_time || '—'), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_el_descriptions_item, { label: "最近更新" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(card.update_time || '—'), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_el_descriptions_item, { label: "当前状态" }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(card.status_name), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_el_descriptions_item, {
                                    label: "申请原因",
                                    span: 2
                                  }, {
                                    default: withCtx(() => [
                                      createElementVNode("span", _hoisted_34, toDisplayString(card.apply_reason || '未填写申请原因'), 1)
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createVNode(_component_el_descriptions_item, {
                                    label: "证明材料",
                                    span: 2
                                  }, {
                                    default: withCtx(() => [
                                      (attachmentName(card.attachment))
                                        ? (openBlock(), createElementBlock("span", _hoisted_35, [
                                            createVNode(_component_el_icon, null, {
                                              default: withCtx(() => [
                                                createVNode(unref(Document))
                                              ]),
                                              _: 1
                                            }),
                                            createTextVNode(toDisplayString(attachmentName(card.attachment)), 1)
                                          ]))
                                        : (openBlock(), createElementBlock("span", _hoisted_36, "未上传证明材料"))
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1024),
                              _cache[43] || (_cache[43] = createElementVNode("h4", { class: "smg-detail__title" }, "两级意见与核定结论", -1)),
                              createElementVNode("div", _hoisted_37, [
                                createElementVNode("div", _hoisted_38, [
                                  _cache[36] || (_cache[36] = createElementVNode("span", { class: "smg-opinion__tag" }, "辅导员初审", -1)),
                                  createElementVNode("p", {
                                    class: normalizeClass({ 'is-none': !card.counselor_opinion })
                                  }, toDisplayString(card.counselor_opinion || '暂无意见'), 3)
                                ]),
                                createElementVNode("div", _hoisted_39, [
                                  _cache[37] || (_cache[37] = createElementVNode("span", { class: "smg-opinion__tag" }, "财务核定", -1)),
                                  createElementVNode("p", {
                                    class: normalizeClass({ 'is-none': !card.finance_opinion })
                                  }, toDisplayString(card.finance_opinion || '暂无核定意见'), 3)
                                ])
                              ]),
                              (card.can_resubmit === 1)
                                ? (openBlock(), createElementBlock("div", _hoisted_40, [
                                    _cache[40] || (_cache[40] = createElementVNode("h4", { class: "smg-detail__title" }, "按退回意见补交", -1)),
                                    _cache[41] || (_cache[41] = createElementVNode("p", { class: "smg-resubmit__hint" }, " 先在上方「补传证明」更新证明材料，再填补交说明并提交；提交后回到「辅导员初审中」。 ", -1)),
                                    createVNode(_component_el_input, {
                                      modelValue: resubmitNote.value,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((resubmitNote).value = $event)),
                                      type: "textarea",
                                      rows: 3,
                                      maxlength: "500",
                                      "show-word-limit": "",
                                      placeholder: "写明本次补交的材料与家庭情况变化（必填）"
                                    }, null, 8, ["modelValue"]),
                                    createElementVNode("div", _hoisted_41, [
                                      createVNode(_component_el_button, {
                                        size: "small",
                                        icon: unref(Upload),
                                        onClick: $event => (openEdit(card))
                                      }, {
                                        default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                                          createTextVNode("补传证明", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["icon", "onClick"]),
                                      createVNode(_component_el_button, {
                                        type: "primary",
                                        size: "small",
                                        disabled: !resubmitNote.value.trim(),
                                        loading: submittingId.value === card.id,
                                        onClick: $event => (doResubmit(card))
                                      }, {
                                        default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                                          createTextVNode(" 提交补交 ", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["disabled", "loading", "onClick"])
                                    ])
                                  ]))
                                : createCommentVNode("", true)
                            ]),
                            createElementVNode("aside", _hoisted_42, [
                              _cache[46] || (_cache[46] = createElementVNode("h4", { class: "smg-detail__title" }, "环节时间线", -1)),
                              (stageLoading[card.id])
                                ? (openBlock(), createElementBlock("div", _hoisted_43, "加载环节…"))
                                : (stageError[card.id])
                                  ? (openBlock(), createElementBlock("div", _hoisted_44, [
                                      _cache[45] || (_cache[45] = createTextVNode(" 环节加载失败 ", -1)),
                                      createVNode(_component_el_button, {
                                        size: "small",
                                        text: "",
                                        onClick: $event => (loadStage(card.id, true))
                                      }, {
                                        default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                          createTextVNode("重试", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["onClick"])
                                    ]))
                                  : (openBlock(), createBlock(_component_el_timeline, {
                                      key: 2,
                                      class: "smg-stage"
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(stageOf(card.id), (node) => {
                                          return (openBlock(), createBlock(_component_el_timeline_item, {
                                            key: node.seq,
                                            timestamp: node.node_time || '—',
                                            type: nodeType(node.node_state),
                                            hollow: node.node_state === 'pending'
                                          }, {
                                            default: withCtx(() => [
                                              createElementVNode("div", _hoisted_45, toDisplayString(node.node_name), 1),
                                              createElementVNode("div", _hoisted_46, toDisplayString(node.node_note || '—'), 1)
                                            ]),
                                            _: 2
                                          }, 1032, ["timestamp", "type", "hollow"]))
                                        }), 128))
                                      ]),
                                      _: 2
                                    }, 1024))
                            ])
                          ])
                        ]))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128)),
                createElementVNode("div", _hoisted_47, [
                  createVNode(_component_el_pagination, {
                    "current-page": page.value,
                    "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((page).value = $event)),
                    "page-size": perPage.value,
                    total: total.value,
                    layout: "total, prev, pager, next, jumper",
                    background: "",
                    onCurrentChange: loadCards
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: addOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((addOpen).value = $event)),
      title: "新建绿色通道申请",
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 3,
          size: "small",
          border: "",
          class: "smg-dlg-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "当前登录人" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(operatorId.value || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "保存后状态" }, {
              default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                createTextVNode("待提交", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "送审方式" }, {
              default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                createTextVNode("保存后在卡片上点「提交送审」", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[49] || (_cache[49] = createElementVNode("p", { class: "smg-dlg__cap" }, " 申请编号、类型、金额、原因与本人为必填；审批状态请选「待提交」，证明材料在表单内上传。 ", -1)),
        (addOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: "add",
              onSuccess: onFormSuccess
            }, null, 8, ["path"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: viewOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((viewOpen).value = $event)),
      title: "申请记录",
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        (activeCard.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 3,
              size: "small",
              border: "",
              class: "smg-dlg-desc"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "申请编号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeCard.value.apply_no || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeCard.value.status_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "金额" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmtMoney(activeCard.value.apply_amount)) + " 元", 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[50] || (_cache[50] = createElementVNode("p", { class: "smg-dlg__cap" }, "只读查看该申请；关闭后保留当前页签与展开状态，修改请走「补传证明」。", -1)),
        (viewOpen.value && viewTarget.id)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
              path: formPath.value,
              mode: "view",
              id: viewTarget.id,
              onSuccess: onFormSuccess
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: editOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((editOpen).value = $event)),
      title: "补传证明材料",
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        (activeCard.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 3,
              size: "small",
              border: "",
              class: "smg-dlg-desc"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "申请编号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(activeCard.value.apply_no || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "当前材料" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(attachmentName(activeCard.value.attachment) || '未上传证明材料'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "补交入口" }, {
                  default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                    createTextVNode("返回卡片填「补交说明」后提交补交", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[52] || (_cache[52] = createElementVNode("p", { class: "smg-dlg__cap" }, "上传或替换证明材料后保存；状态不会因此改变，补交由卡内「提交补交」推进。", -1)),
        (editOpen.value && editTarget.id)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
              path: formPath.value,
              mode: "edit",
              id: editTarget.id,
              onSuccess: onFormSuccess
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c778f523"]]);

export { Page, Page as default };
