const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, Fragment, renderList, createBlock, withKeys, normalizeClass, normalizeStyle, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pad",
  "data-page-archetype": "A4"
};
const _hoisted_2 = {
  class: "pad-col pad-col--queue",
  "aria-label": "阶段队列"
};
const _hoisted_3 = { class: "pad-head" };
const _hoisted_4 = { class: "pad-head__title" };
const _hoisted_5 = { class: "pad-head__badge" };
const _hoisted_6 = { class: "pad-tabs" };
const _hoisted_7 = { class: "pad-filter" };
const _hoisted_8 = { class: "pad-toolbar" };
const _hoisted_9 = { class: "pad-toolbar__time" };
const _hoisted_10 = {
  key: 0,
  class: "pad-skeleton"
};
const _hoisted_11 = {
  key: 1,
  class: "pad-state is-error"
};
const _hoisted_12 = {
  key: 2,
  class: "pad-state is-empty"
};
const _hoisted_13 = ["aria-selected", "onClick", "onDblclick"];
const _hoisted_14 = { class: "pad-card__top" };
const _hoisted_15 = { class: "pad-card__name" };
const _hoisted_16 = { class: "pad-card__meta" };
const _hoisted_17 = { class: "pad-card__no" };
const _hoisted_18 = {
  key: 0,
  class: "pad-card__risk"
};
const _hoisted_19 = { class: "pad-card__foot" };
const _hoisted_20 = { class: "pad-card__count" };
const _hoisted_21 = { class: "pad-card__count" };
const _hoisted_22 = {
  key: 0,
  class: "pad-pager"
};
const _hoisted_23 = {
  class: "pad-col pad-col--detail",
  "aria-label": "栏目属性与条款对照"
};
const _hoisted_24 = { class: "pad-head" };
const _hoisted_25 = { class: "pad-head__title" };
const _hoisted_26 = {
  key: 0,
  class: "pad-head__badge is-plain"
};
const _hoisted_27 = { class: "pad-head__right" };
const _hoisted_28 = {
  key: 0,
  class: "pad-head__no"
};
const _hoisted_29 = {
  key: 0,
  class: "pad-state is-empty pad-state--fill"
};
const _hoisted_30 = {
  key: 1,
  class: "pad-scroll pad-scroll--detail"
};
const _hoisted_31 = {
  key: 0,
  class: "pad-skeleton"
};
const _hoisted_32 = {
  key: 1,
  class: "pad-state is-error"
};
const _hoisted_33 = { class: "pad-section" };
const _hoisted_34 = { class: "pad-section__top" };
const _hoisted_35 = { class: "pad-section__name" };
const _hoisted_36 = { class: "pad-desc" };
const _hoisted_37 = { class: "pad-desc__item" };
const _hoisted_38 = { class: "pad-desc__item" };
const _hoisted_39 = { class: "pad-desc__item" };
const _hoisted_40 = { class: "pad-desc__item" };
const _hoisted_41 = { class: "pad-desc__item" };
const _hoisted_42 = { class: "pad-section__intro" };
const _hoisted_43 = { class: "pad-block" };
const _hoisted_44 = { class: "pad-block__bar" };
const _hoisted_45 = { class: "pad-block__sum" };
const _hoisted_46 = {
  key: 0,
  class: "pad-skeleton"
};
const _hoisted_47 = {
  key: 1,
  class: "pad-state is-error"
};
const _hoisted_48 = {
  key: 2,
  class: "pad-state is-empty"
};
const _hoisted_49 = {
  key: 0,
  class: "pad-pager pad-pager--inline"
};
const _hoisted_50 = { class: "pad-block pad-topic" };
const _hoisted_51 = { class: "pad-block__bar" };
const _hoisted_52 = { class: "pad-block__sum" };
const _hoisted_53 = {
  key: 0,
  class: "pad-state is-empty"
};
const _hoisted_54 = {
  key: 1,
  class: "pad-topic__row"
};
const _hoisted_55 = { class: "pad-topic__main" };
const _hoisted_56 = { class: "pad-topic__name" };
const _hoisted_57 = { class: "pad-topic__batch" };
const _hoisted_58 = {
  class: "pad-col pad-col--act",
  "aria-label": "处置与留痕"
};
const _hoisted_59 = { class: "pad-head" };
const _hoisted_60 = { class: "pad-head__title" };
const _hoisted_61 = {
  key: 0,
  class: "pad-head__badge is-plain"
};
const _hoisted_62 = {
  key: 0,
  class: "pad-state is-empty pad-state--fill"
};
const _hoisted_63 = {
  key: 1,
  class: "pad-scroll"
};
const _hoisted_64 = { class: "pad-check" };
const _hoisted_65 = { class: "pad-check__label" };
const _hoisted_66 = { class: "pad-check__val" };
const _hoisted_67 = {
  key: 0,
  class: "pad-alert"
};
const _hoisted_68 = { class: "pad-ops" };
const _hoisted_69 = { class: "pad-ops__label" };
const _hoisted_70 = { class: "pad-ops__row" };
const _hoisted_71 = { class: "pad-ops__hint" };
const _hoisted_72 = { class: "pad-timeline" };
const _hoisted_73 = { class: "pad-timeline__bar" };
const _hoisted_74 = {
  key: 0,
  class: "pad-skeleton"
};
const _hoisted_75 = {
  key: 1,
  class: "pad-state is-error"
};
const _hoisted_76 = {
  key: 2,
  class: "pad-state is-empty"
};
const _hoisted_77 = ["onClick"];
const _hoisted_78 = { class: "pad-node__top" };
const _hoisted_79 = { class: "pad-node__no" };
const _hoisted_80 = { class: "pad-node__meta" };
const _hoisted_81 = { class: "pad-dlg__tip" };
const _hoisted_82 = { class: "pad-dlg__line" };
const _hoisted_83 = { class: "pad-dlg__tip" };
const SEC_TABLE = 'lc_portal_section_6beil8';
const PUB_TABLE = 'lc_portal_publish_6beil8';
const BIND = '/lowCode/data/relations/bind';
const UNBIND = '/lowCode/data/relations/unbind';
const PER_QUEUE = 8;
const PER_GUIDE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Plus, Clock, Warning, CircleCheck, CircleClose, Pointer, Lock  } = window.ElementPlusIconsVue || {};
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
  metrics: '/api/lc/data-service/svc_pt_admin_desk_metrics',
  queue: '/api/lc/data-service/svc_pt_admin_desk_queue',
  stat: '/api/lc/data-service/svc_pt_admin_desk_stat',
  guides: '/api/lc/data-service/svc_pt_admin_desk_guides',
  timeline: '/api/lc/data-service/svc_pt_admin_desk_timeline',
  nextNo: '/api/lc/data-service/svc_pt_admin_desk_next_no',
  create: '/api/lc/data-service/svc_pt_admin_desk_create',
  sectionStatus: '/api/lc/data-service/svc_pt_admin_desk_section_status'
};

const PUB_ADD = '/lowCode/data/' + PUB_TABLE;
const TONE = {
  success: '#2E9E5B',
  warning: '#D98A1F',
  danger: '#C24B4B',
  muted: '#5B6B82'};

const router = useRouter();
const appId = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = typeof window !== 'undefined' && window.location.pathname.match(/^\/app\/([^/]+)\//);
  return hit ? hit[1] : ''
})();

const dicts = reactive({ sectionType: [], visibleScope: [], sectionStatus: [], publishType: [], publishStatus: [], publishRange: [] });
const metrics = reactive({ draft_cnt: 0, pending_cnt: 0, display_cnt: 0, total_cnt: 0, no_clause_cnt: 0, data_time: '' });

const stage = ref('draft');
const filters = reactive({ sectionType: '', visibleScope: '', keyword: '' });
const queueAll = ref([]);
const queueTotal = ref(0);
const queuePage = ref(1);
const queueLoading = ref(false);
const queueError = ref('');
const refreshing = ref(false);

const current = ref(null);
const stat = reactive({});
const statLoading = ref(false);
const statError = ref('');

const guides = ref([]);
const guidesTotal = ref(0);
const guidesPage = ref(1);
const guidesLoading = ref(false);
const guidesError = ref('');

const timeline = ref([]);
const timelineLoading = ref(false);
const timelineError = ref('');

const publishRange = ref('');
const submitting = ref(false);
const offlineBusy = ref(false);

const me = reactive({ id: '', userName: '', nickName: '' });

const createDlg = reactive({
  open: false,
  submitting: false,
  form: { sectionNo: '', sectionName: '', sectionType: '', sortNo: 1, visibleScope: '', desensitize: '0', sectionIntro: '' }
});
const detail = reactive({ open: false, title: '栏目详情（只读）', hint: '', id: '', mode: 'view', path: '' });
const opsDlg = reactive({ open: false, type: 'offline', tip: '', range: '', remark: '', submitting: false, target: null });

let listSeq = 0;
let statSeq = 0;
let guideSeq = 0;
let timeSeq = 0;

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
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
function ageText(days) {
  const d = num(days);
  if (d <= 0) return '今天'
  if (d < 30) return d + ' 天'
  return Math.floor(d / 30) + ' 个月 ' + (d % 30) + ' 天'
}
function labelById(list, id) {
  const hit = (list || []).find((x) => String(x.id) === String(id));
  return hit ? hit.label : ''
}
function idByLabel(list, label) {
  const hit = (list || []).find((x) => x.label === label);
  return hit ? hit.id : ''
}
function pagePath(table, code) {
  const tail = '/dynamic/' + table + '/' + code;
  return appId ? '/app/' + appId + tail : tail
}
async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}
async function callApi(url, method, data) {
  const res = await request({ url: url, method: method, data: data });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '接口调用失败')
  return res.data
}
function errText(err) {
  return (err && err.message) || '请求失败'
}

const queueRows = computed(() => {
  if (queueAll.value.length > PER_QUEUE) {
    const start = (queuePage.value - 1) * PER_QUEUE;
    return queueAll.value.slice(start, start + PER_QUEUE)
  }
  return queueAll.value
});

const checkScope = computed(() => num(stat.check_scope) === 1);
const checkDesens = computed(() => num(stat.check_desens) === 1);
const checkClause = computed(() => num(stat.check_clause) === 1);
const checkRange = computed(() => !!publishRange.value);
const allChecks = computed(() => checkScope.value && checkDesens.value && checkClause.value && checkRange.value);
const missingCount = computed(() => [checkScope.value, checkDesens.value, checkClause.value, checkRange.value].filter((x) => !x).length);
const checkItems = computed(() => [
  { key: 'scope', label: '可见范围已选', ok: checkScope.value, value: stat.visible_scope_name || '未选' },
  { key: 'desens', label: '脱敏已标记', ok: checkDesens.value, value: num(stat.desensitize_flag) === 1 ? '已脱敏' : '未脱敏' },
  { key: 'clause', label: '已发布条款≥1', ok: checkClause.value, value: num(stat.guide_pub) + ' 条' },
  { key: 'range', label: '公布范围已填', ok: checkRange.value, value: labelById(dicts.publishRange, publishRange.value) || '未选' }
]);
const missingText = computed(() => checkItems.value.filter((x) => !x.ok).map((x) => x.label).join('、'));
const canPublish = computed(
  () => !!current.value && stat.status_key !== 'display' && allChecks.value && !submitting.value
);
const canOffline = computed(() => !!current.value && stat.status_key === 'display' && !offlineBusy.value);

function statusStyle(key) {
  const color = key === 'display' ? TONE.success : key === 'pending' ? TONE.warning : TONE.muted;
  return { color: color, borderColor: color + '55', background: color + '12' }
}
function clauseStyle(name) {
  const color = name === '已发布' ? TONE.success : TONE.muted;
  return { color: color, borderColor: color + '55', background: color + '12' }
}
function topicStyle(name) {
  const color = name === '已上架' ? TONE.success : name === '已下架' ? TONE.danger : TONE.muted;
  return { color: color, borderColor: color + '55', background: color + '12' }
}
function typeStyle(name) {
  const color = name === '上架' ? TONE.success : name === '下架' ? TONE.danger : TONE.warning;
  return { color: color, borderColor: color + '55', background: color + '12' }
}
function typeColor(name) {
  return name === '上架' ? TONE.success : name === '下架' ? TONE.danger : TONE.warning
}

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const payload = (res && res.data) || res || {};
    const user = payload.user || (payload.data && payload.data.user) || (res && res.user) || {};
    me.id = String(user.id || user.userId || '');
    me.userName = user.userName || user.username || '';
    me.nickName = user.nickName || user.nick_name || me.userName;
  } catch (e) {
    me.id = '';
    me.userName = '';
    me.nickName = '';
  }
}

async function loadDict(categoryType) {
  const res = await request({ url: '/system/categoryTree/list', method: 'get', params: { categoryType: categoryType } });
  const list = (res && (res.data || res.rows)) || [];
  return (Array.isArray(list) ? list : [])
    .filter((x) => x && x.value !== null && x.value !== undefined)
    .map((x) => ({ id: String(x.id), label: x.label || x.value }))
}

async function loadDicts() {
  const keys = [
    ['sectionType', 'lc_portal_section_6beil8_section_type'],
    ['visibleScope', 'lc_portal_section_6beil8_visible_scope'],
    ['sectionStatus', 'lc_portal_section_6beil8_section_status'],
    ['publishType', 'lc_portal_publish_6beil8_publish_type'],
    ['publishStatus', 'lc_portal_publish_6beil8_publish_status'],
    ['publishRange', 'lc_portal_publish_6beil8_publish_range']
  ];
  for (const pair of keys) {
    try {
      dicts[pair[0]] = await loadDict(pair[1]);
    } catch (e) {
      dicts[pair[0]] = [];
    }
  }
}

async function loadMetrics() {
  try {
    const data = await callService(API.metrics, {});
    const row = rowsOf(data)[0] || {};
    metrics.draft_cnt = num(row.draft_cnt);
    metrics.pending_cnt = num(row.pending_cnt);
    metrics.display_cnt = num(row.display_cnt);
    metrics.total_cnt = num(row.total_cnt);
    metrics.no_clause_cnt = num(row.no_clause_cnt);
    metrics.data_time = row.data_time || '';
  } catch (e) {
    metrics.data_time = '';
  }
}

async function loadQueue(reset) {
  if (reset) queuePage.value = 1;
  const token = ++listSeq;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const data = await callService(API.queue, {
      stage: stage.value,
      sectionType: filters.sectionType,
      visibleScope: filters.visibleScope,
      keyword: filters.keyword,
      page: queuePage.value,
      perPage: PER_QUEUE
    });
    if (token !== listSeq) return
    const rows = rowsOf(data);
    queueAll.value = rows;
    queueTotal.value = totalOf(data) || rows.length;
    if (queuePage.value > 1 && !rows.length) {
      queuePage.value = 1;
      if (rows.length) queueAll.value = rows;
    }
    const keep = current.value ? rows.find((r) => String(r.id) === String(current.value.id)) : null;
    if (keep) {
      current.value = keep;
    } else if (rows.length) {
      selectSection(rows[0]);
    } else {
      current.value = null;
      clearDetail();
    }
  } catch (e) {
    if (token === listSeq) queueError.value = errText(e);
  } finally {
    if (token === listSeq) queueLoading.value = false;
  }
}

function clearDetail() {
  Object.keys(stat).forEach((k) => delete stat[k]);
  guides.value = [];
  guidesTotal.value = 0;
  timeline.value = [];
  publishRange.value = '';
}

async function loadStat(sectionId) {
  const token = ++statSeq;
  statLoading.value = true;
  statError.value = '';
  try {
    const data = await callService(API.stat, { sectionId: sectionId });
    if (token !== statSeq) return
    const row = rowsOf(data)[0] || {};
    Object.keys(stat).forEach((k) => delete stat[k]);
    Object.assign(stat, row);
    if (!publishRange.value) {
      publishRange.value = idByLabel(dicts.publishRange, row.prefer_range || '');
    }
  } catch (e) {
    if (token === statSeq) statError.value = errText(e);
  } finally {
    if (token === statSeq) statLoading.value = false;
  }
}

async function loadGuides(page) {
  if (!current.value) return
  const token = ++guideSeq;
  guidesPage.value = page || 1;
  guidesLoading.value = true;
  guidesError.value = '';
  try {
    const data = await callService(API.guides, {
      sectionId: current.value.id,
      page: guidesPage.value,
      perPage: PER_GUIDE
    });
    if (token !== guideSeq) return
    guides.value = rowsOf(data);
    guidesTotal.value = totalOf(data) || guides.value.length;
  } catch (e) {
    if (token === guideSeq) guidesError.value = errText(e);
  } finally {
    if (token === guideSeq) guidesLoading.value = false;
  }
}

async function loadTimeline() {
  if (!current.value) return
  const token = ++timeSeq;
  timelineLoading.value = true;
  timelineError.value = '';
  try {
    const data = await callService(API.timeline, { sectionId: current.value.id });
    if (token !== timeSeq) return
    timeline.value = rowsOf(data);
  } catch (e) {
    if (token === timeSeq) timelineError.value = errText(e);
  } finally {
    if (token === timeSeq) timelineLoading.value = false;
  }
}

function selectSection(row) {
  current.value = row;
  publishRange.value = '';
  statSeq++;
  guideSeq++;
  timeSeq++;
  loadStat(row.id);
  loadGuides(1);
  loadTimeline();
}

function onStage() {
  queuePage.value = 1;
  current.value = null;
  clearDetail();
  loadQueue(true);
}
function onFilter() {
  queuePage.value = 1;
  loadQueue(true);
}
function onQueuePage(page) {
  queuePage.value = page;
  loadQueue(false);
}
function onGuidePage(page) {
  loadGuides(page);
}
function clearFilters() {
  filters.sectionType = '';
  filters.visibleScope = '';
  filters.keyword = '';
  onFilter();
}
function onQueueKey(evt) {
  if (!queueRows.value.length) return
  if (evt.key !== 'ArrowDown' && evt.key !== 'ArrowUp') return
  evt.preventDefault();
  const idx = queueRows.value.findIndex((r) => current.value && r.id === current.value.id);
  const next = evt.key === 'ArrowDown' ? Math.min(idx + 1, queueRows.value.length - 1) : Math.max(idx - 1, 0);
  if (queueRows.value[next]) selectSection(queueRows.value[next]);
}

async function reloadAll() {
  refreshing.value = true;
  try {
    await loadMetrics();
    await loadQueue(false);
    if (current.value) {
      await loadStat(current.value.id);
      await loadGuides(guidesPage.value);
      await loadTimeline();
    }
  } finally {
    refreshing.value = false;
  }
}

function openDetail(row) {
  if (!row) return
  detail.title = '栏目详情（只读）';
  detail.hint = '只读预览 ' + (row.section_no || '') + '，关闭后返回管理台，不影响当前选中。';
  detail.id = String(row.id);
  detail.mode = 'view';
  detail.path = pagePath(SEC_TABLE, 'form');
  detail.open = true;
}

function goEditor(tab) {
  if (!current.value) return
  router.push({
    path: pagePath('lc_portal_guide_6beil8', 'pt-guide-editor'),
    query: { sectionId: current.value.id, sectionNo: current.value.section_no, tab: tab || 'clause', from: 'pt-admin-desk' }
  });
}
function openBoard(node) {
  router.push({
    path: pagePath(PUB_TABLE, 'pt-publish-board'),
    query: { publishNo: node.publish_no, sectionId: current.value ? current.value.id : '', from: 'pt-admin-desk' }
  });
}

async function openCreate() {
  createDlg.form.sectionNo = '';
  createDlg.form.sectionName = '';
  createDlg.form.sectionType = '';
  createDlg.form.sortNo = 1;
  createDlg.form.visibleScope = '';
  createDlg.form.desensitize = '0';
  createDlg.form.sectionIntro = '';
  try {
    const data = await callService(API.nextNo, {});
    const row = rowsOf(data)[0] || {};
    createDlg.form.sectionNo = row.next_no || '';
    createDlg.form.sortNo = num(row.next_sort) || 1;
  } catch (e) {
    ElMessage.warning('编号生成服务暂不可用，请稍后重试');
    return
  }
  createDlg.open = true;
}

async function submitCreate() {
  const f = createDlg.form;
  if (!f.sectionNo) {
    ElMessage.warning('未取到栏目编号，请关闭后重试');
    return
  }
  if (!f.sectionName || !String(f.sectionName).trim()) {
    ElMessage.warning('请填写栏目名称');
    return
  }
  if (!f.sectionType) {
    ElMessage.warning('请选择栏目类型');
    return
  }
  if (!f.visibleScope) {
    ElMessage.warning('请选择可见范围');
    return
  }
  if (!num(f.sortNo)) {
    ElMessage.warning('显示排序需大于 0');
    return
  }
  createDlg.submitting = true;
  try {
    const affected = await callService(API.create, {
      sectionNo: f.sectionNo,
      sectionName: String(f.sectionName).trim(),
      sectionType: f.sectionType,
      sortNo: String(f.sortNo),
      visibleScope: f.visibleScope,
      desensitize: f.desensitize,
      sectionIntro: f.sectionIntro || '',
      operator: me.userName || ''
    });
    if (!num(affected)) {
      throw new Error('栏目名称或编号已存在，未保存')
    }
    createDlg.open = false;
    ElMessage.success('已新建栏目 ' + f.sectionNo + '，状态为草稿');
    stage.value = 'draft';
    queuePage.value = 1;
    filters.sectionType = '';
    filters.visibleScope = '';
    filters.keyword = f.sectionNo;
    await loadMetrics();
    await loadQueue(true);
    const hit = queueAll.value.find((r) => r.section_no === f.sectionNo);
    if (hit) selectSection(hit);
  } catch (e) {
    ElMessage.error(errText(e));
  } finally {
    createDlg.submitting = false;
  }
}

function publishNo(sectionNo) {
  const d = new Date();
  const p = (v) => (v < 10 ? '0' + v : '' + v);
  const stamp = '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
  const tail = String(sectionNo || '').replace(/[^0-9]/g, '').slice(-3) || '000';
  return 'SJ-' + stamp + '-' + tail
}

async function insertRecord(typeLabel, statusLabel, rangeId, remark) {
  if (!me.id) throw new Error('未取到登录人，无法写入审核人')
  const typeId = idByLabel(dicts.publishType, typeLabel);
  const statusId = idByLabel(dicts.publishStatus, statusLabel);
  if (!typeId || !statusId) throw new Error('字典未就绪，无法写入' + typeLabel + '记录')
  const now = new Date();
  const p = (v) => (v < 10 ? '0' + v : '' + v);
  const time = now.getFullYear() + '-' + p(now.getMonth() + 1) + '-' + p(now.getDate()) + ' ' + p(now.getHours()) + ':' + p(now.getMinutes()) + ':' + p(now.getSeconds());
  const body = {
    publish_no: publishNo(current.value.section_no),
    publish_type: typeId,
    publish_time: time,
    auditor: me.id,
    publish_range: rangeId || '',
    publish_status: statusId,
    publish_remark: remark || ''
  };
  const id = await callApi(PUB_ADD, 'post', body);
  return id ? String(id) : ''
}

async function bindSection(publishId) {
  await callApi(BIND, 'post', {
    mainTable: PUB_TABLE,
    mainId: publishId,
    fieldName: 'section_ref',
    relateTable: SEC_TABLE,
    relateIds: [String(current.value.id)]
  });
}

async function compensate(publishId, bound) {
  if (!publishId) return
  if (bound) {
    try {
      await callApi(UNBIND, 'post', {
        mainTable: PUB_TABLE,
        mainId: publishId,
        fieldName: 'section_ref',
        relateTable: SEC_TABLE,
        relateIds: [String(current.value.id)]
      });
    } catch (e) {
      /* 解绑失败由平台关系表留下孤儿行，记录在开发记录未决 */
    }
  }
  try {
    await callApi(PUB_ADD + '/' + publishId, 'delete');
  } catch (e) {
    /* 删除失败同上 */
  }
}

async function doPublish() {
  if (!canPublish.value) return
  const rangeLabel = labelById(dicts.publishRange, publishRange.value);
  try {
    await ElMessageBox.confirm(
      '确认将「' + current.value.section_name + '」上架？公布范围：' + (rangeLabel || '未选') + '，上架后游客端同源即刻可见。',
      '上架确认',
      { confirmButtonText: '确认上架', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  submitting.value = true;
  let publishId = '';
  let bound = false;
  try {
    publishId = await insertRecord('上架', '已上架', publishRange.value, '上架操作：' + (rangeLabel || ''));
    if (!publishId) throw new Error('未取到上架记录 id')
    await bindSection(publishId);
    bound = true;
    const affected = await callService(API.sectionStatus, {
      id: current.value.id,
      target: '已上架',
      resetOnline: '1'
    });
    if (!num(affected)) throw new Error('栏目状态未变更（可能已被他人上架）')
    ElMessage.success('已上架「' + current.value.section_name + '」并登记留痕');
    await reloadAll();
  } catch (e) {
    await compensate(publishId, bound);
    ElMessage.error('上架未生效：' + errText(e));
    await reloadAll();
  } finally {
    submitting.value = false;
  }
}

function openOps(type) {
  if (!canOffline.value) return
  opsDlg.type = type;
  opsDlg.target = current.value;
  opsDlg.remark = '';
  opsDlg.range = publishRange.value || idByLabel(dicts.publishRange, stat.prefer_range || '');
  opsDlg.tip = type === 'offline'
    ? '下架后游客端同源即刻不可见，原上架记录保留。'
    : '改版只新增一条留痕，状态仍为已上架，原上架时间不重置。';
  opsDlg.open = true;
}

async function submitOps() {
  if (!current.value) return
  const type = opsDlg.type;
  const typeLabel = type === 'offline' ? '下架' : '改版';
  const statusLabel = type === 'offline' ? '已下架' : '已上架';
  const targetStatus = type === 'offline' ? '已下架' : '已上架';
  const resetOnline = type === 'revise' ? '0' : '0';
  opsDlg.submitting = true;
  let publishId = '';
  let bound = false;
  try {
    publishId = await insertRecord(typeLabel, statusLabel, opsDlg.range, opsDlg.remark || (typeLabel + '操作'));
    if (!publishId) throw new Error('未取到留痕记录 id')
    await bindSection(publishId);
    bound = true;
    const affected = await callService(API.sectionStatus, {
      id: current.value.id,
      target: targetStatus,
      resetOnline: resetOnline
    });
    if (!num(affected)) throw new Error('栏目当前状态不是已上架，未回写')
    opsDlg.open = false;
    ElMessage.success('已提交' + typeLabel + '并登记留痕');
    await reloadAll();
  } catch (e) {
    await compensate(publishId, bound);
    ElMessage.error(typeLabel + '未生效：' + errText(e));
    await reloadAll();
  } finally {
    opsDlg.submitting = false;
  }
}

onMounted(async () => {
  await loadMe();
  await loadDicts();
  await loadMetrics();
  await loadQueue(true);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("aside", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "pad-head__name" }, "阶段队列", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(metrics.total_cnt || 0), 1)
        ]),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          icon: unref(Plus),
          onClick: openCreate
        }, {
          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
            createTextVNode("新建栏目", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ]),
      createElementVNode("div", _hoisted_6, [
        createVNode(_component_el_tabs, {
          modelValue: stage.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((stage).value = $event)),
          stretch: "",
          onTabChange: onStage
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              name: "draft",
              label: '待编条款(' + (metrics.draft_cnt || 0) + ')'
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              name: "pending",
              label: '待上架(' + (metrics.pending_cnt || 0) + ')'
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              name: "display",
              label: '待陈列(' + (metrics.display_cnt || 0) + ')'
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_7, [
        createVNode(_component_el_select, {
          modelValue: filters.sectionType,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.sectionType) = $event)),
          class: "pad-filter__row",
          size: "small",
          clearable: "",
          placeholder: "全部栏目类型",
          onChange: onFilter
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.sectionType, (opt) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: opt.id,
                label: opt.label,
                value: opt.id
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_select, {
          modelValue: filters.visibleScope,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.visibleScope) = $event)),
          class: "pad-filter__row",
          size: "small",
          clearable: "",
          placeholder: "全部可见范围",
          onChange: onFilter
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.visibleScope, (opt) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: opt.id,
                label: opt.label,
                value: opt.id
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_input, {
          modelValue: filters.keyword,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.keyword) = $event)),
          class: "pad-filter__row",
          size: "small",
          clearable: "",
          placeholder: "栏目名称 / 编号",
          onKeyup: withKeys(onFilter, ["enter"]),
          onClear: onFilter
        }, null, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("span", _hoisted_9, [
            _cache[31] || (_cache[31] = createTextVNode("数据截至 ", -1)),
            createElementVNode("b", null, toDisplayString(metrics.data_time || '—'), 1)
          ]),
          createVNode(_component_el_button, {
            link: "",
            size: "small",
            loading: refreshing.value,
            onClick: reloadAll
          }, {
            default: withCtx(() => [...(_cache[32] || (_cache[32] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading"])
        ])
      ]),
      createElementVNode("div", {
        class: "pad-scroll",
        tabindex: "0",
        onKeydown: onQueueKey
      }, [
        (queueLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_10, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                return createElementVNode("div", {
                  key: i,
                  class: "pad-skeleton__row"
                })
              }), 64))
            ]))
          : (queueError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_11, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(queueError.value), 1),
                createVNode(_component_el_button, {
                  link: "",
                  size: "small",
                  onClick: _cache[4] || (_cache[4] = $event => (loadQueue(false)))
                }, {
                  default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                    createTextVNode("重试 retry", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!queueRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_12, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Clock))
                    ]),
                    _: 1
                  }),
                  _cache[35] || (_cache[35] = createElementVNode("span", null, "该阶段没有待办栏目", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    size: "small",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(queueRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.id,
                    class: normalizeClass(["pad-card", { 'is-active': current.value && current.value.id === row.id }]),
                    "aria-selected": current.value && current.value.id === row.id ? 'true' : 'false',
                    onClick: $event => (selectSection(row)),
                    onDblclick: $event => (openDetail(row))
                  }, [
                    createElementVNode("div", _hoisted_14, [
                      createElementVNode("span", _hoisted_15, toDisplayString(row.section_name), 1),
                      createVNode(_component_el_tag, {
                        size: "small",
                        effect: "plain",
                        style: normalizeStyle(statusStyle(row.status_key))
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(row.section_status_name || '未设状态'), 1)
                        ]),
                        _: 2
                      }, 1032, ["style"])
                    ]),
                    createElementVNode("div", _hoisted_16, [
                      createElementVNode("span", _hoisted_17, toDisplayString(row.section_no), 1),
                      _cache[36] || (_cache[36] = createElementVNode("span", { class: "pad-card__dot" }, "·", -1)),
                      createElementVNode("span", null, toDisplayString(row.section_type_name || '未分类'), 1),
                      _cache[37] || (_cache[37] = createElementVNode("span", { class: "pad-card__dot" }, "·", -1)),
                      createElementVNode("span", null, toDisplayString(row.visible_scope_name || '未设范围'), 1),
                      (num(row.desensitize_flag) === 0 && row.visible_scope_name === '游客')
                        ? (openBlock(), createElementBlock("span", _hoisted_18, "未脱敏"))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_19, [
                      createElementVNode("span", _hoisted_20, "条款 " + toDisplayString(num(row.guide_pub)) + "/" + toDisplayString(num(row.guide_all)), 1),
                      createElementVNode("span", _hoisted_21, "留痕 " + toDisplayString(num(row.publish_cnt)), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["pad-card__age", { 'is-slow': num(row.age_days) > 14 }])
                      }, " 已等 " + toDisplayString(ageText(row.age_days)), 3)
                    ])
                  ], 42, _hoisted_13))
                }), 128))
      ], 32),
      (queueTotal.value > PER_QUEUE)
        ? (openBlock(), createElementBlock("div", _hoisted_22, [
            createVNode(_component_el_pagination, {
              small: "",
              layout: "prev, pager, next",
              "page-size": PER_QUEUE,
              "current-page": queuePage.value,
              total: queueTotal.value,
              onCurrentChange: onQueuePage
            }, null, 8, ["current-page", "total"])
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("main", _hoisted_23, [
      createElementVNode("div", _hoisted_24, [
        createElementVNode("div", _hoisted_25, [
          _cache[38] || (_cache[38] = createElementVNode("span", { class: "pad-head__name" }, "栏目属性与条款对照", -1)),
          (current.value)
            ? (openBlock(), createElementBlock("span", _hoisted_26, toDisplayString(num(stat.guide_all)) + " 条条款", 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_27, [
          (current.value)
            ? (openBlock(), createElementBlock("span", _hoisted_28, toDisplayString(current.value.section_no), 1))
            : createCommentVNode("", true)
        ])
      ]),
      (!current.value)
        ? (openBlock(), createElementBlock("div", _hoisted_29, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Pointer))
              ]),
              _: 1
            }),
            _cache[39] || (_cache[39] = createElementVNode("span", null, "从左侧选择栏目后查看属性与条款", -1))
          ]))
        : (openBlock(), createElementBlock("div", _hoisted_30, [
            (statLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_31, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                    return createElementVNode("div", {
                      key: i,
                      class: "pad-skeleton__row"
                    })
                  }), 64))
                ]))
              : (statError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_32, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(statError.value), 1),
                    createVNode(_component_el_button, {
                      link: "",
                      size: "small",
                      onClick: _cache[5] || (_cache[5] = $event => (loadStat(current.value.id)))
                    }, {
                      default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                        createTextVNode("重试 retry", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    createElementVNode("div", _hoisted_33, [
                      createElementVNode("div", _hoisted_34, [
                        createElementVNode("h2", _hoisted_35, toDisplayString(stat.section_name || current.value.section_name), 1),
                        createVNode(_component_el_tag, {
                          size: "small",
                          effect: "plain",
                          style: normalizeStyle(statusStyle(stat.status_key))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(stat.section_status_name || '未设状态'), 1)
                          ]),
                          _: 1
                        }, 8, ["style"]),
                        createElementVNode("span", {
                          class: normalizeClass(["pad-section__flag", allChecks.value ? 'is-ok' : 'is-risk'])
                        }, toDisplayString(allChecks.value ? '检查项齐备' : missingCount.value + ' 项待补'), 3)
                      ]),
                      createElementVNode("div", _hoisted_36, [
                        createElementVNode("div", _hoisted_37, [
                          _cache[41] || (_cache[41] = createElementVNode("span", null, "栏目类型", -1)),
                          createElementVNode("b", null, toDisplayString(stat.section_type_name || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_38, [
                          _cache[42] || (_cache[42] = createElementVNode("span", null, "可见范围", -1)),
                          createElementVNode("b", null, toDisplayString(stat.visible_scope_name || '—'), 1)
                        ]),
                        createElementVNode("div", {
                          class: normalizeClass(["pad-desc__item", { 'is-danger': !checkDesens.value }])
                        }, [
                          _cache[43] || (_cache[43] = createElementVNode("span", null, "是否脱敏", -1)),
                          createElementVNode("b", null, toDisplayString(num(stat.desensitize_flag) === 1 ? '已脱敏' : '未脱敏'), 1)
                        ], 2),
                        createElementVNode("div", _hoisted_39, [
                          _cache[44] || (_cache[44] = createElementVNode("span", null, "显示排序", -1)),
                          createElementVNode("b", null, toDisplayString(num(stat.sort_no)), 1)
                        ]),
                        createElementVNode("div", _hoisted_40, [
                          _cache[45] || (_cache[45] = createElementVNode("span", null, "上架时间", -1)),
                          createElementVNode("b", null, toDisplayString(stat.online_at || '未上架'), 1)
                        ]),
                        createElementVNode("div", _hoisted_41, [
                          _cache[46] || (_cache[46] = createElementVNode("span", null, "建档时间", -1)),
                          createElementVNode("b", null, toDisplayString(stat.create_time || '—'), 1)
                        ])
                      ]),
                      createElementVNode("p", _hoisted_42, toDisplayString(stat.section_intro || '（未填写栏目说明）'), 1)
                    ]),
                    createElementVNode("div", _hoisted_43, [
                      createElementVNode("div", _hoisted_44, [
                        _cache[48] || (_cache[48] = createElementVNode("span", { class: "pad-block__title" }, "条款对照（只读）", -1)),
                        createElementVNode("span", _hoisted_45, "共 " + toDisplayString(num(guidesTotal.value)) + " 条 · 已发布 " + toDisplayString(num(stat.guide_pub)) + " 条", 1),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: _cache[6] || (_cache[6] = $event => (goEditor('clause')))
                        }, {
                          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                            createTextVNode("去编排台", -1)
                          ]))]),
                          _: 1
                        })
                      ]),
                      (guidesLoading.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_46, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                              return createElementVNode("div", {
                                key: i,
                                class: "pad-skeleton__row"
                              })
                            }), 64))
                          ]))
                        : (guidesError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_47, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(CircleClose))
                                ]),
                                _: 1
                              }),
                              createElementVNode("span", null, toDisplayString(guidesError.value), 1),
                              createVNode(_component_el_button, {
                                link: "",
                                size: "small",
                                onClick: _cache[7] || (_cache[7] = $event => (loadGuides(guidesPage.value)))
                              }, {
                                default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                                  createTextVNode("重试 retry", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!guides.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_48, [
                                _cache[51] || (_cache[51] = createElementVNode("span", null, "该栏目还没有条款，去编排台补齐后再上架", -1)),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  type: "primary",
                                  plain: "",
                                  onClick: _cache[8] || (_cache[8] = $event => (goEditor('clause')))
                                }, {
                                  default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                                    createTextVNode("去编排台补条款", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                            : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                createVNode(_component_el_table, {
                                  data: guides.value,
                                  size: "small",
                                  class: "pad-table",
                                  border: false
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_table_column, {
                                      prop: "clause_no",
                                      label: "序号",
                                      width: "64"
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "clause_title",
                                      label: "条款标题",
                                      "min-width": "200",
                                      "show-overflow-tooltip": ""
                                    }),
                                    createVNode(_component_el_table_column, {
                                      label: "常见问题",
                                      width: "90"
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createElementVNode("span", null, toDisplayString(num(row.faq_flag) === 1 ? '是' : '否'), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_table_column, {
                                      label: "游客可见",
                                      width: "90"
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createElementVNode("span", null, toDisplayString(num(row.visible_guest) === 1 ? '是' : '否'), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_table_column, {
                                      label: "状态",
                                      width: "92"
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createVNode(_component_el_tag, {
                                          size: "small",
                                          effect: "plain",
                                          style: normalizeStyle(clauseStyle(row.clause_status_name))
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(row.clause_status_name || '未设'), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["style"])
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["data"]),
                                (guidesTotal.value > PER_GUIDE)
                                  ? (openBlock(), createElementBlock("div", _hoisted_49, [
                                      createVNode(_component_el_pagination, {
                                        small: "",
                                        layout: "prev, pager, next",
                                        "page-size": PER_GUIDE,
                                        "current-page": guidesPage.value,
                                        total: guidesTotal.value,
                                        onCurrentChange: onGuidePage
                                      }, null, 8, ["current-page", "total"])
                                    ]))
                                  : createCommentVNode("", true)
                              ], 64))
                    ]),
                    createElementVNode("div", _hoisted_50, [
                      createElementVNode("div", _hoisted_51, [
                        _cache[53] || (_cache[53] = createElementVNode("span", { class: "pad-block__title" }, "专题陈列", -1)),
                        createElementVNode("span", _hoisted_52, "共 " + toDisplayString(num(stat.topic_cnt)) + " 个专题", 1),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: _cache[9] || (_cache[9] = $event => (goEditor('topic')))
                        }, {
                          default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                            createTextVNode("去编排台 · 专题陈列", -1)
                          ]))]),
                          _: 1
                        })
                      ]),
                      (!num(stat.topic_cnt))
                        ? (openBlock(), createElementBlock("div", _hoisted_53, [...(_cache[54] || (_cache[54] = [
                            createElementVNode("span", null, "该栏目暂无专题", -1)
                          ]))]))
                        : (openBlock(), createElementBlock("div", _hoisted_54, [
                            createElementVNode("div", _hoisted_55, [
                              createElementVNode("span", _hoisted_56, toDisplayString(stat.topic_name || '（专题名称待补）'), 1),
                              createElementVNode("span", _hoisted_57, toDisplayString(stat.topic_batch || '未设批次'), 1)
                            ]),
                            createVNode(_component_el_tag, {
                              size: "small",
                              effect: "plain",
                              style: normalizeStyle(topicStyle(stat.topic_status_name))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(stat.topic_status_name || '未设状态'), 1)
                              ]),
                              _: 1
                            }, 8, ["style"])
                          ]))
                    ])
                  ], 64))
          ]))
    ]),
    createElementVNode("aside", _hoisted_58, [
      createElementVNode("div", _hoisted_59, [
        createElementVNode("div", _hoisted_60, [
          _cache[55] || (_cache[55] = createElementVNode("span", { class: "pad-head__name" }, "处置与留痕", -1)),
          (current.value)
            ? (openBlock(), createElementBlock("span", _hoisted_61, toDisplayString(num(stat.publish_cnt)) + " 条留痕", 1))
            : createCommentVNode("", true)
        ])
      ]),
      (!current.value)
        ? (openBlock(), createElementBlock("div", _hoisted_62, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Pointer))
              ]),
              _: 1
            }),
            _cache[56] || (_cache[56] = createElementVNode("span", null, "从左侧选择栏目后核对检查项", -1))
          ]))
        : (openBlock(), createElementBlock("div", _hoisted_63, [
            createElementVNode("div", _hoisted_64, [
              _cache[58] || (_cache[58] = createElementVNode("div", { class: "pad-check__title" }, "上架检查项", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(checkItems.value, (item) => {
                return (openBlock(), createElementBlock("div", {
                  key: item.key,
                  class: normalizeClass(["pad-check__row", { 'is-fail': !item.ok }])
                }, [
                  createVNode(_component_el_icon, { class: "pad-check__icon" }, {
                    default: withCtx(() => [
                      (item.ok)
                        ? (openBlock(), createBlock(unref(CircleCheck), { key: 0 }))
                        : (openBlock(), createBlock(unref(CircleClose), { key: 1 }))
                    ]),
                    _: 2
                  }, 1024),
                  createElementVNode("span", _hoisted_65, toDisplayString(item.label), 1),
                  createElementVNode("span", _hoisted_66, toDisplayString(item.value), 1)
                ], 2))
              }), 128)),
              (missingCount.value)
                ? (openBlock(), createElementBlock("div", _hoisted_67, [
                    createElementVNode("span", null, "还差 " + toDisplayString(missingCount.value) + " 项：" + toDisplayString(missingText.value), 1),
                    (!checkClause.value)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          link: "",
                          size: "small",
                          onClick: _cache[10] || (_cache[10] = $event => (goEditor('clause')))
                        }, {
                          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                            createTextVNode("去编排台补条款", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ]))
                : createCommentVNode("", true)
            ]),
            createElementVNode("div", _hoisted_68, [
              createElementVNode("div", _hoisted_69, [
                _cache[59] || (_cache[59] = createElementVNode("span", null, "公布范围", -1)),
                createVNode(_component_el_select, {
                  modelValue: publishRange.value,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((publishRange).value = $event)),
                  size: "small",
                  placeholder: "请选择公布范围",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.publishRange, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.label,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createVNode(_component_el_button, {
                class: "pad-ops__main",
                type: "primary",
                disabled: !canPublish.value,
                loading: submitting.value,
                onClick: doPublish
              }, {
                default: withCtx(() => [...(_cache[60] || (_cache[60] = [
                  createTextVNode(" 提交上架 ", -1)
                ]))]),
                _: 1
              }, 8, ["disabled", "loading"]),
              createElementVNode("div", _hoisted_70, [
                createVNode(_component_el_button, {
                  size: "small",
                  disabled: !canOffline.value,
                  loading: offlineBusy.value,
                  onClick: _cache[12] || (_cache[12] = $event => (openOps('offline')))
                }, {
                  default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                    createTextVNode("下架", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "loading"]),
                createVNode(_component_el_button, {
                  size: "small",
                  disabled: !canOffline.value,
                  loading: offlineBusy.value,
                  onClick: _cache[13] || (_cache[13] = $event => (openOps('revise')))
                }, {
                  default: withCtx(() => [...(_cache[62] || (_cache[62] = [
                    createTextVNode("改版", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "loading"]),
                createVNode(_component_el_button, {
                  size: "small",
                  plain: "",
                  onClick: _cache[14] || (_cache[14] = $event => (openDetail(current.value)))
                }, {
                  default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                    createTextVNode("栏目详情", -1)
                  ]))]),
                  _: 1
                })
              ]),
              createElementVNode("div", _hoisted_71, toDisplayString(canPublish.value ? '检查项齐备，可提交上架；提交后同时写 M16 留痕并回写 M14 状态。' : '四项检查全通过后才可提交上架。'), 1)
            ]),
            createElementVNode("div", _hoisted_72, [
              createElementVNode("div", _hoisted_73, [
                _cache[65] || (_cache[65] = createElementVNode("span", { class: "pad-block__title" }, "公布留痕（最近 5 条）", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  size: "small",
                  onClick: loadTimeline
                }, {
                  default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                    createTextVNode("刷新", -1)
                  ]))]),
                  _: 1
                })
              ]),
              (timelineLoading.value)
                ? (openBlock(), createElementBlock("div", _hoisted_74, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(2, (i) => {
                      return createElementVNode("div", {
                        key: i,
                        class: "pad-skeleton__row"
                      })
                    }), 64))
                  ]))
                : (timelineError.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_75, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(CircleClose))
                        ]),
                        _: 1
                      }),
                      createElementVNode("span", null, toDisplayString(timelineError.value), 1),
                      createVNode(_component_el_button, {
                        link: "",
                        size: "small",
                        onClick: loadTimeline
                      }, {
                        default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                          createTextVNode("重试 retry", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (!timeline.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_76, [...(_cache[67] || (_cache[67] = [
                        createElementVNode("span", null, "尚无公布记录", -1)
                      ]))]))
                    : (openBlock(), createBlock(_component_el_timeline, {
                        key: 3,
                        class: "pad-timeline__list"
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (node) => {
                            return (openBlock(), createBlock(_component_el_timeline_item, {
                              key: node.id,
                              color: typeColor(node.publish_type_name),
                              timestamp: node.publish_time,
                              placement: "top"
                            }, {
                              default: withCtx(() => [
                                createElementVNode("div", {
                                  class: "pad-node",
                                  onClick: $event => (openBoard(node))
                                }, [
                                  createElementVNode("div", _hoisted_78, [
                                    createElementVNode("span", _hoisted_79, toDisplayString(node.publish_no), 1),
                                    createVNode(_component_el_tag, {
                                      size: "small",
                                      effect: "plain",
                                      style: normalizeStyle(typeStyle(node.publish_type_name))
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(node.publish_type_name || '操作'), 1)
                                      ]),
                                      _: 2
                                    }, 1032, ["style"])
                                  ]),
                                  createElementVNode("div", _hoisted_80, [
                                    createElementVNode("span", null, toDisplayString(node.auditor_name || '审核人未记录'), 1),
                                    _cache[68] || (_cache[68] = createElementVNode("span", { class: "pad-card__dot" }, "·", -1)),
                                    createElementVNode("span", null, toDisplayString(node.publish_range_name || '未填公布范围'), 1),
                                    _cache[69] || (_cache[69] = createElementVNode("span", { class: "pad-node__jump" }, "查看看板", -1))
                                  ])
                                ], 8, _hoisted_77)
                              ]),
                              _: 2
                            }, 1032, ["color", "timestamp"]))
                          }), 128))
                        ]),
                        _: 1
                      }))
            ])
          ]))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: createDlg.open,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((createDlg.open) = $event)),
      title: "新建栏目",
      width: "560px",
      "append-to-body": "",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[22] || (_cache[22] = $event => (createDlg.open = false))
        }, {
          default: withCtx(() => [...(_cache[70] || (_cache[70] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: createDlg.submitting,
          onClick: submitCreate
        }, {
          default: withCtx(() => [...(_cache[71] || (_cache[71] = [
            createTextVNode("保存", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        _cache[72] || (_cache[72] = createElementVNode("div", { class: "pad-dlg__tip" }, "编号由系统自动生成且不重复，保存后栏目状态为草稿。", -1)),
        createVNode(_component_el_form, {
          "label-width": "92px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "栏目编号" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: createDlg.form.sectionNo,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((createDlg.form.sectionNo) = $event)),
                  disabled: ""
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "栏目名称",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: createDlg.form.sectionName,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((createDlg.form.sectionName) = $event)),
                  maxlength: "100",
                  placeholder: "例如：现场报到五步走"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "栏目类型",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: createDlg.form.sectionType,
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((createDlg.form.sectionType) = $event)),
                  placeholder: "请选择栏目类型",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.sectionType, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.label,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "显示排序",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: createDlg.form.sortNo,
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((createDlg.form.sortNo) = $event)),
                  min: 1,
                  max: 9999,
                  "controls-position": "right"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "可见范围",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: createDlg.form.visibleScope,
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((createDlg.form.visibleScope) = $event)),
                  placeholder: "请选择可见范围",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.visibleScope, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.label,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "是否脱敏" }, {
              default: withCtx(() => [
                createVNode(_component_el_switch, {
                  modelValue: createDlg.form.desensitize,
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((createDlg.form.desensitize) = $event)),
                  "active-value": "1",
                  "inactive-value": "0"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "栏目说明" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: createDlg.form.sectionIntro,
                  "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((createDlg.form.sectionIntro) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "500",
                  "show-word-limit": ""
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
      modelValue: detail.open,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((detail.open) = $event)),
      title: detail.title,
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_81, toDisplayString(detail.hint), 1),
        createElementVNode("div", _hoisted_82, "记录编号 " + toDisplayString(detail.id) + " · 打开方式 " + toDisplayString(detail.mode === 'view' ? '只读' : '编辑') + " · 终端 " + toDisplayString(detail.path), 1),
        createVNode(_component_dynamic_renderer, {
          path: detail.path,
          mode: detail.mode,
          id: detail.id
        }, null, 8, ["path", "mode", "id"])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: opsDlg.open,
      "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((opsDlg.open) = $event)),
      title: opsDlg.type === 'offline' ? '下架确认' : '改版确认',
      width: "520px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[27] || (_cache[27] = $event => (opsDlg.open = false))
        }, {
          default: withCtx(() => [...(_cache[73] || (_cache[73] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: opsDlg.submitting,
          onClick: submitOps
        }, {
          default: withCtx(() => [...(_cache[74] || (_cache[74] = [
            createTextVNode("确认提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_83, toDisplayString(opsDlg.tip), 1),
        createVNode(_component_el_form, {
          "label-width": "92px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "公布范围" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: opsDlg.range,
                  "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((opsDlg.range) = $event)),
                  placeholder: "请选择公布范围",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(dicts.publishRange, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.label,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "操作说明" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: opsDlg.remark,
                  "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((opsDlg.remark) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "300",
                  "show-word-limit": "",
                  placeholder: "填写本次操作原因或改版要点"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ec7fa0d0"]]);

export { Page, Page as default };
