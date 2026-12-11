const { ref, computed, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, toDisplayString, createVNode, unref, withCtx, createTextVNode, Fragment, renderList, createCommentVNode, createBlock, withModifiers, withDirectives, vShow, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smga",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "smga-top" };
const _hoisted_3 = { class: "smga-top__row" };
const _hoisted_4 = { class: "smga-chips" };
const _hoisted_5 = { class: "smga-chip__val" };
const _hoisted_6 = { class: "smga-chip__val" };
const _hoisted_7 = { class: "smga-chip__val" };
const _hoisted_8 = { class: "smga-chip__val" };
const _hoisted_9 = { class: "smga-chip smga-chip--static" };
const _hoisted_10 = { class: "smga-chip__val" };
const _hoisted_11 = { class: "smga-tools" };
const _hoisted_12 = { class: "smga-tools__at" };
const _hoisted_13 = { class: "smga-strip" };
const _hoisted_14 = ["disabled"];
const _hoisted_15 = { class: "smga-strip__page" };
const _hoisted_16 = {
  key: 0,
  class: "smga-strip__list smga-strip__list--loading"
};
const _hoisted_17 = {
  key: 1,
  class: "smga-strip__err"
};
const _hoisted_18 = {
  key: 2,
  class: "smga-strip__empty"
};
const _hoisted_19 = {
  key: 3,
  class: "smga-strip__list"
};
const _hoisted_20 = ["data-queue-id", "onClick"];
const _hoisted_21 = { class: "smga-card__line1" };
const _hoisted_22 = { class: "smga-card__no" };
const _hoisted_23 = {
  key: 0,
  class: "smga-card__dot",
  title: "证明材料未上传"
};
const _hoisted_24 = { class: "smga-card__line2" };
const _hoisted_25 = { class: "smga-card__line3" };
const _hoisted_26 = ["disabled"];
const _hoisted_27 = { class: "smga-desk" };
const _hoisted_28 = { class: "smga-main" };
const _hoisted_29 = { class: "smga-main__head" };
const _hoisted_30 = { class: "smga-main__no" };
const _hoisted_31 = { class: "smga-main__who" };
const _hoisted_32 = {
  key: 0,
  class: "smga-skeleton"
};
const _hoisted_33 = {
  key: 1,
  class: "smga-error"
};
const _hoisted_34 = {
  key: 3,
  class: "smga-pairs"
};
const _hoisted_35 = ["data-pair"];
const _hoisted_36 = { class: "smga-pair__idx" };
const _hoisted_37 = { class: "smga-pair__side is-a" };
const _hoisted_38 = { class: "smga-pair__label" };
const _hoisted_39 = ["title"];
const _hoisted_40 = { class: "smga-pair__link" };
const _hoisted_41 = { class: "smga-pair__side is-b" };
const _hoisted_42 = { class: "smga-pair__label" };
const _hoisted_43 = ["title"];
const _hoisted_44 = {
  key: 0,
  class: "smga-pair__badge"
};
const _hoisted_45 = { class: "smga-mark" };
const _hoisted_46 = {
  class: "smga-mark__tip",
  title: '说明不足 4 字不能记入'
};
const _hoisted_47 = { class: "smga-diff" };
const _hoisted_48 = { class: "smga-diff__head" };
const _hoisted_49 = { class: "smga-diff__count" };
const _hoisted_50 = {
  key: 0,
  class: "smga-diff__empty"
};
const _hoisted_51 = {
  key: 1,
  class: "smga-diff__empty is-error"
};
const _hoisted_52 = {
  key: 2,
  class: "smga-diff__empty"
};
const _hoisted_53 = { class: "smga-rail" };
const _hoisted_54 = { class: "smga-rail__head" };
const _hoisted_55 = { class: "smga-rail__sum" };
const _hoisted_56 = { class: "smga-rail__row" };
const _hoisted_57 = { class: "smga-rail__row" };
const _hoisted_58 = { class: "smga-rail__row" };
const _hoisted_59 = { class: "smga-rail__row" };
const _hoisted_60 = { class: "smga-rail__row" };
const _hoisted_61 = { class: "smga-rail__stat" };
const _hoisted_62 = { class: "smga-rail__pill is-ok" };
const _hoisted_63 = { class: "smga-rail__pill is-danger" };
const _hoisted_64 = { class: "smga-rail__pill is-warn" };
const _hoisted_65 = { class: "smga-rail__label" };
const _hoisted_66 = { class: "smga-rail__num" };
const _hoisted_67 = { class: "smga-rail__quick" };
const _hoisted_68 = ["disabled", "onClick"];
const _hoisted_69 = { class: "smga-rail__footer" };
const _hoisted_70 = { class: "smga-rail__acts" };
const _hoisted_71 = {
  key: 0,
  class: "smga-rail__guard"
};
const _hoisted_72 = {
  key: 1,
  class: "smga-rail__guard is-ok"
};
const _hoisted_73 = {
  key: 0,
  class: "smga-rail__old"
};
const _hoisted_74 = { class: "smga-hist" };
const _hoisted_75 = { class: "smga-hist__bar" };
const _hoisted_76 = { class: "smga-hist__dists" };
const _hoisted_77 = ["onClick"];
const _hoisted_78 = { class: "smga-hist__total" };
const _hoisted_79 = { class: "smga-hist__body" };
const _hoisted_80 = { class: "smga-hist__tabs" };
const _hoisted_81 = { class: "smga-tabs__label" };
const _hoisted_82 = {
  key: 0,
  class: "smga-skeleton smga-skeleton--hist"
};
const _hoisted_83 = {
  key: 1,
  class: "smga-error"
};
const _hoisted_84 = {
  key: 2,
  class: "smga-hist__empty"
};
const _hoisted_85 = { class: "smga-hist__pager" };
const _hoisted_86 = { class: "smga-modal" };
const _hoisted_87 = { class: "smga-modal__lead" };
const _hoisted_88 = { class: "smga-modal__box" };
const _hoisted_89 = {
  key: 0,
  class: "smga-modal__none"
};
const _hoisted_90 = { class: "smga-modal" };
const _hoisted_91 = { class: "smga-modal__prev" };
const _hoisted_92 = { class: "smga-form-wrap" };
const _hoisted_93 = { class: "smga-proof" };
const _hoisted_94 = { class: "smga-proof__meta" };
const _hoisted_95 = { class: "smga-proof__imgs" };
const _hoisted_96 = { class: "smga-proof__broken" };
const FORM_PATH = '/dynamic/lc_green_channel_6beil8/form';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Clock,
  Loading,
  Warning,
  CircleCheck,
  CircleClose,
  Lock,
  Search,
  Refresh,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  View
 } = window.ElementPlusIconsVue || {};
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
  counts: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_audit_counts',
  queue: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_audit_queue',
  compare: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_audit_compare',
  diff: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_audit_diff',
  dist: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_audit_dist',
  history: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_audit_history',
  decide: '/api/lc/data-service/lc_green_channel_6beil8_st_my_green_audit_decide'
};
const HIST_TABS = [
  { key: 'all', name: '全部' },
  { key: 'return', name: '退回待补' },
  { key: 'finance', name: '核定中' },
  { key: 'done', name: '已出结果' }
];
const MARK_ITEMS = [
  { value: 'amount', label: '金额凭证' },
  { value: 'reason', label: '情况说明' },
  { value: 'type', label: '困难/缓缴证明' },
  { value: 'time', label: '签章与日期' }
];
const MARK_TYPES = [
  { value: '不符', label: '不符' },
  { value: '不清晰', label: '不清晰' }
];
const RETURN_ITEMS = ['困难情况证明', '金额凭证（缴费单/缓缴单）', '签章与日期完整的证明', '情况说明（≥20 字）'];
const QUICK_OPINIONS = [
  '申报与证明一致，同意转财务核定',
  '证明已核，金额在缓交上限内，同意转核定',
  '证明未上传，退回补正'
];

const operatorId = ref('');
const formPath = computed(() => resolvePath(FORM_PATH));
const loadedAt = ref('—');
const loading = ref(false);
const filters = reactive({ kw: '' });
const queueTab = ref('wait');
const stats = reactive({ wait: 0, ret: 0, finance: 0, done: 0, hist: 0, amount: 0 });

const queue = ref([]);
const queuePage = ref(1);
const queuePerPage = ref(5);
const queueTotal = ref(0);
const queueLoading = ref(false);
const queueError = ref('');
const currentId = ref('');

const compare = reactive({
  id: '',
  apply_no: '',
  applicant_name: '',
  apply_type_name: '',
  apply_amount: 0,
  apply_time: '',
  status_name: '',
  apply_reason: '',
  counselor_opinion: '',
  attachment: '',
  file_cnt: 0,
  file_names: '',
  upload_time: ''
});
const compareLoading = ref(false);
const compareError = ref('');
const compareSeq = ref(0);

const diffRows = ref([]);
const diffLoading = ref(false);
const diffError = ref('');
const onlyManual = ref(false);
const flashKey = ref('');

const opinion = ref('');
const marks = ref([]);
const drafts = reactive({});
const markForm = reactive({ item: 'amount', type: '不符', note: '' });

const passOpen = ref(false);
const verifyChecked = ref(false);
const returnOpen = ref(false);
const returnItems = ref([]);
const returnNote = ref('');
const returnDeadline = ref('');
const deciding = ref(false);

const histOpen = ref(false);
const histTab = ref('all');
const histRows = ref([]);
const histPage = ref(1);
const histPerPage = ref(10);
const histTotal = ref(0);
const histLoading = ref(false);
const histError = ref('');

const viewOpen = ref(false);
const viewTarget = reactive({ id: '' });
const proofOpen = ref(false);

const distRows = ref([]);

const queueIndex = computed(() => queue.value.findIndex((c) => c.id === currentId.value));
const canPrev = computed(() => queueIndex.value > 0 || queuePage.value > 1);
const canNext = computed(
  () => queueIndex.value >= 0 && (queueIndex.value < queue.value.length - 1 || queuePage.value * queuePerPage.value < queueTotal.value)
);
const opinionLen = computed(() => (opinion.value || '').trim().length);
const canDecide = computed(() => !!currentId.value && opinionLen.value >= 10 && !deciding.value);
const guardTip = computed(() => {
  if (!currentId.value) return '先从队列条选一条待初审申请'
  if (opinionLen.value < 10) return '意见至少 10 字才能出结论'
  return '写结论中…'
});
const canMark = computed(() => !!currentId.value && (markForm.note || '').trim().length >= 4);
const canSubmitReturn = computed(() => returnItems.value.length > 0 && (returnNote.value || '').trim().length >= 10);
const proofNames = computed(() => (compare.file_names ? String(compare.file_names).split(',').filter(Boolean) : []));
const pairOkCount = computed(() => pairs.value.filter((p) => p.tone === 'ok').length);

const pairs = computed(() => {
  const diffMap = {};
  diffRows.value.forEach((row) => {
    const key = pairKeyOf(row);
    if (!diffMap[key] || Number(row.severity) < Number(diffMap[key].severity)) diffMap[key] = row;
  });
  const list = [
    {
      key: 'applicant',
      label: '申请人',
      a: (compare.applicant_name || '—') + '（' + (compare.apply_no || '—') + '）',
      b: compare.file_cnt ? '学生证/录取通知书：已上传' : '学生证/录取通知书：未上传'
    },
    {
      key: 'type',
      label: '申请类型',
      a: compare.apply_type_name || '未选择类型',
      b: compare.file_cnt ? '困难/缓缴证明：已上传' : '困难/缓缴证明：未上传'
    },
    {
      key: 'amount',
      label: '申请金额',
      a: fmtMoney(compare.apply_amount) + ' 元',
      b: compare.file_cnt ? '金额凭证：见证明材料' : '金额凭证：未上传（无凭证可核）'
    },
    {
      key: 'reason',
      label: '申请原因',
      a: compare.apply_reason || '未填写申请原因',
      b: compare.file_cnt ? '情况说明：见证明材料' : '情况说明：未上传（无内容可对读）'
    },
    {
      key: 'time',
      label: '申请时间',
      a: compare.apply_time || '—',
      b: compare.upload_time ? '签章日期：上传于 ' + compare.upload_time : '签章日期：未上传'
    }
  ];
  return list.map((row) => {
    const hit = diffMap[row.key];
    return {
      ...row,
      diff: hit ? hit.diff_type : '',
      tone: hit ? (Number(hit.severity) === 1 ? 'danger' : 'warn') : 'ok'
    }
  })
});

const distList = computed(() => {
  const meta = {
    待提交: { key: 'return', name: '退回待补', tone: 'warn' },
    财务核定中: { key: 'finance', name: '核定中', tone: 'info' },
    已通过: { key: 'done', name: '已通过', tone: 'ok' },
    已驳回: { key: 'done', name: '已驳回', tone: 'danger' }
  };
  const order = { 待提交: 1, 财务核定中: 2, 已通过: 3, 已驳回: 4 };
  return distRows.value
    .map((row) => {
      const hit = meta[row.state_name] || { key: 'all', name: row.state_name || '其他', tone: 'mute' };
      return { ...hit, cnt: num(row.cnt), sort: order[row.state_name] || 9 }
    })
    .sort((a, b) => a.sort - b.sort)
});

const returnPreview = computed(() => {
  const items = returnItems.value.length ? '补交：' + returnItems.value.join('、') : '';
  const note = (returnNote.value || '').trim();
  const deadline = returnDeadline.value ? '请于 ' + returnDeadline.value + ' 前补交。' : '';
  return ['【退回补正】', note, items, deadline].filter(Boolean).join(' ')
});

const visibleDiffRows = computed(() => (onlyManual.value ? diffRows.value.filter((r) => !Number(r.auto)) : diffRows.value));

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

function affectedOf(data) {
  const list = rowsOf(data);
  if (list.length && list[0] && list[0].affected !== undefined) return num(list[0].affected)
  if (data && !Array.isArray(data) && data.affected !== undefined) return num(data.affected)
  return num(data)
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

function waitTone(days) {
  const d = num(days);
  if (d >= 7) return 'danger'
  if (d >= 3) return 'warn'
  return 'ok'
}

function severityTone(severity) {
  const s = Number(severity);
  if (s === 1) return 'danger'
  if (s === 2) return 'warn'
  return 'info'
}

function severityText(severity) {
  const s = Number(severity);
  if (s === 1) return '高'
  if (s === 2) return '中'
  return '低'
}

function pairKeyOf(row) {
  const type = row.diff_type || '';
  if (type.indexOf('金额') >= 0) return 'amount'
  if (type.indexOf('理由') >= 0) return 'reason'
  if (type.indexOf('类型') >= 0) return 'type'
  if (type.indexOf('时间') >= 0) return 'time'
  return 'applicant'
}

function tabCount(key) {
  const map = { all: stats.hist, return: stats.ret, finance: stats.finance, done: stats.done };
  return map[key] || 0
}

function diffRowClass({ row }) {
  return 'smga-row is-' + severityTone(row.severity)
}

function nowClock() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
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
    stats.wait = num(row.wait_cnt);
    stats.ret = num(row.return_cnt);
    stats.finance = num(row.finance_cnt);
    stats.done = num(row.done_cnt);
    stats.hist = num(row.hist_all);
    stats.amount = num(row.amount_total);
    loadedAt.value = row.data_cutoff || nowClock();
  } catch (e) {
    stats.wait = 0;
    stats.ret = 0;
    stats.finance = 0;
    stats.done = 0;
    stats.hist = 0;
    stats.amount = 0;
    loadedAt.value = '—';
  }
}

async function loadDist() {
  try {
    const data = await callService(API.dist, { uid: operatorId.value });
    distRows.value = rowsOf(data);
  } catch (e) {
    distRows.value = [];
  }
}

async function loadQueue(targetPage) {
  const want = Math.max(1, num(targetPage || queuePage.value) || 1);
  queuePage.value = want;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const data = await callService(API.queue, {
      uid: operatorId.value,
      kw: filters.kw,
      page: want,
      perPage: queuePerPage.value
    });
    queue.value = rowsOf(data);
    queueTotal.value = num(data && data.total);
    if (!queue.value.length && want > 1) {
      await loadQueue(want - 1);
      return
    }
    const stillHere = queue.value.some((c) => c.id === currentId.value);
    if (!stillHere) {
      const first = queue.value[0];
      await selectCard(first ? first.id : '');
      if (!first) clearCompare();
    }
  } catch (e) {
    queue.value = [];
    queueTotal.value = 0;
    queueError.value = e.message || '待初审队列加载失败';
  } finally {
    queueLoading.value = false;
  }
}

function clearCompare() {
  currentId.value = '';
  Object.assign(compare, {
    id: '',
    apply_no: '',
    applicant_name: '',
    apply_type_name: '',
    apply_amount: 0,
    apply_time: '',
    status_name: '',
    apply_reason: '',
    counselor_opinion: '',
    attachment: '',
    file_cnt: 0,
    file_names: '',
    upload_time: ''
  });
  diffRows.value = [];
  opinion.value = '';
  marks.value = [];
}

function restoreDraft(id) {
  const hit = drafts[id];
  opinion.value = hit ? hit.opinion : '';
  marks.value = hit ? JSON.parse(JSON.stringify(hit.marks || [])) : [];
}

function keepDraft() {
  if (!currentId.value) return
  drafts[currentId.value] = { opinion: opinion.value, marks: JSON.parse(JSON.stringify(marks.value)) };
}

async function selectCard(id) {
  if (!id) {
    clearCompare();
    return
  }
  if (currentId.value && currentId.value !== id) keepDraft();
  currentId.value = id;
  restoreDraft(id);
  await Promise.all([loadCompare(id), loadDiff(id)]);
  await nextTick();
  const node = document.querySelector('[data-queue-id="' + id + '"]');
  if (node && node.scrollIntoView) node.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

async function loadCompare(mainid) {
  if (!mainid) return
  const token = ++compareSeq.value;
  compareLoading.value = true;
  compareError.value = '';
  try {
    const data = await callService(API.compare, { uid: operatorId.value, mainid });
    if (token !== compareSeq.value) return
    const row = rowsOf(data)[0] || {};
    Object.assign(compare, {
      id: row.id || mainid,
      apply_no: row.apply_no || '',
      applicant_name: row.applicant_name || '',
      apply_type_name: row.apply_type_name || '',
      apply_amount: num(row.apply_amount),
      apply_time: row.apply_time || '',
      status_name: row.status_name || '',
      apply_reason: row.apply_reason || '',
      counselor_opinion: row.counselor_opinion || '',
      attachment: row.attachment || '',
      file_cnt: num(row.file_cnt),
      file_names: row.file_names || '',
      upload_time: row.upload_time || ''
    });
  } catch (e) {
    if (token !== compareSeq.value) return
    compareError.value = e.message || '对照数据加载失败';
  } finally {
    if (token === compareSeq.value) compareLoading.value = false;
  }
}

async function loadDiff(mainid) {
  if (!mainid) return
  diffLoading.value = true;
  diffError.value = '';
  try {
    const data = await callService(API.diff, { uid: operatorId.value, mainid });
    const sys = rowsOf(data).map((row, idx) => ({
      seq: 'auto-' + (row.seq || idx),
      diff_type: row.diff_type || '',
      side_a: row.side_a || '',
      side_b: row.side_b || '',
      severity: num(row.severity) || 3,
      evidence: row.evidence || '',
      auto: 1
    }));
    const manual = marks.value.map((mark, idx) => ({
      seq: 'mark-' + idx,
      diff_type: '人工' + (mark.type || '不符'),
      side_a: '人工判读',
      side_b: mark.note || '',
      severity: 2,
      evidence: markLabel(mark.item),
      auto: 0
    }));
    diffRows.value = sys.concat(manual).sort((a, b) => num(a.severity) - num(b.severity));
  } catch (e) {
    diffError.value = e.message || '差异判定失败';
    diffRows.value = marks.value.map((mark, idx) => ({
      seq: 'mark-' + idx,
      diff_type: '人工' + (mark.type || '不符'),
      side_a: '人工判读',
      side_b: mark.note || '',
      severity: 2,
      evidence: markLabel(mark.item),
      auto: 0
    }));
  } finally {
    diffLoading.value = false;
  }
}

function markLabel(item) {
  const hit = MARK_ITEMS.find((opt) => opt.value === item);
  return hit ? hit.label : '证明材料'
}

function addMark() {
  const note = (markForm.note || '').trim();
  if (!currentId.value || note.length < 4) {
    ElMessage.warning('标记说明至少 4 字');
    return
  }
  marks.value.push({ item: markForm.item, type: markForm.type, note });
  markForm.note = '';
  keepDraft();
  loadDiff(currentId.value);
}

async function locate(row) {
  const key = pairKeyOf(row);
  flashKey.value = '';
  await nextTick();
  flashKey.value = key;
  const node = document.querySelector('[data-pair="' + key + '"]');
  if (node && node.scrollIntoView) node.scrollIntoView({ block: 'center', behavior: 'smooth' });
  setTimeout(() => {
    if (flashKey.value === key) flashKey.value = '';
  }, 2000);
}

function stepCard(delta) {
  const idx = queueIndex.value;
  if (idx >= 0) {
    const target = queue.value[idx + delta];
    if (target) {
      selectCard(target.id);
      return
    }
  }
  if (delta < 0 && queuePage.value > 1) {
    loadQueue(queuePage.value - 1).then(() => {
      const last = queue.value[queue.value.length - 1];
      if (last) selectCard(last.id);
    });
    return
  }
  if (delta > 0 && queuePage.value * queuePerPage.value < queueTotal.value) {
    loadQueue(queuePage.value + 1).then(() => {
      const first = queue.value[0];
      if (first) selectCard(first.id);
    });
  }
}

function onKeyword() {
  clearTimeout(onKeyword.timer);
  onKeyword.timer = setTimeout(() => loadQueue(1), 300);
}

function pickChip(key) {
  queueTab.value = 'wait';
  if (key === 'wait') {
    histOpen.value = false;
    return
  }
  histTab.value = key === 'return' ? 'return' : key === 'finance' ? 'finance' : 'done';
  histOpen.value = true;
  loadHistory(1);
}

function applyQuick(text) {
  opinion.value = text;
  keepDraft();
}

function toggleHist() {
  histOpen.value = !histOpen.value;
  if (histOpen.value) loadHistory(histPage.value);
}

function openHist(key) {
  histTab.value = key;
  histOpen.value = true;
  loadHistory(1);
}

function onHistTab() {
  loadHistory(1);
}

function openHistRow(row) {
  viewTarget.id = row.id;
  viewOpen.value = true;
}

async function loadHistory(targetPage) {
  const want = Math.max(1, num(targetPage || histPage.value) || 1);
  histPage.value = want;
  histLoading.value = true;
  histError.value = '';
  try {
    const data = await callService(API.history, {
      uid: operatorId.value,
      state: histTab.value,
      kw: filters.kw,
      page: want,
      perPage: histPerPage.value
    });
    histRows.value = rowsOf(data);
    histTotal.value = num(data && data.total);
  } catch (e) {
    histRows.value = [];
    histTotal.value = 0;
    histError.value = e.message || '已初审清单加载失败';
  } finally {
    histLoading.value = false;
  }
}

function openPass() {
  if (!canDecide.value) return
  verifyChecked.value = false;
  passOpen.value = true;
  keepDraft();
}

function openReturn() {
  if (!canDecide.value) return
  returnItems.value = [];
  returnNote.value = '';
  returnDeadline.value = '';
  returnOpen.value = true;
  keepDraft();
}

async function decide(action) {
  if (!currentId.value || deciding.value) return
  if (action === 'return' && !canSubmitReturn.value) {
    ElMessage.warning('至少勾 1 项补正内容，且补正要求不少于 10 字');
    return
  }
  const text = action === 'pass' ? (opinion.value || '').trim() : returnPreview.value;
  deciding.value = true;
  try {
    const data = await callService(API.decide, {
      uid: operatorId.value,
      id: currentId.value,
      action,
      opinion: text
    });
    const affected = affectedOf(data);
    if (affected !== 1) {
      ElMessage.warning('该申请已被处理，已刷新');
      await reloadAll();
      return
    }
    ElMessage.success(action === 'pass' ? '已转财务核定' : '已退回，等待学生补交');
    delete drafts[currentId.value];
    passOpen.value = false;
    returnOpen.value = false;
    const anchor = queueIndex.value;
    await Promise.all([loadCounts(), loadDist(), loadHistory(histPage.value)]);
    await loadQueue(queuePage.value);
    const next = queue.value[anchor] || queue.value[anchor - 1] || queue.value[0];
    if (next) await selectCard(next.id);
  } catch (e) {
    ElMessage.error(e.message || '提交失败，请重试');
  } finally {
    deciding.value = false;
  }
}

function openView() {
  if (!currentId.value) return
  viewTarget.id = currentId.value;
  viewOpen.value = true;
}

async function reloadAll() {
  loading.value = true;
  try {
    await Promise.all([loadOperator(), loadCounts(), loadDist()]);
    await loadQueue(queuePage.value);
    if (histOpen.value) await loadHistory(histPage.value);
  } finally {
    loading.value = false;
  }
}

onMounted(async () => {
  await loadOperator();
  await Promise.all([loadCounts(), loadDist()]);
  await loadQueue(1);
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_image = resolveComponent("el-image");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("button", {
            class: normalizeClass(["smga-chip", { 'is-on': queueTab.value === 'wait' }]),
            onClick: _cache[0] || (_cache[0] = $event => (pickChip('wait')))
          }, [
            _cache[33] || (_cache[33] = createElementVNode("span", { class: "smga-chip__label" }, "待初审", -1)),
            createElementVNode("b", _hoisted_5, toDisplayString(fmtInt(stats.wait)), 1),
            _cache[34] || (_cache[34] = createElementVNode("span", { class: "smga-chip__sub" }, "排除本人申请", -1))
          ], 2),
          createElementVNode("button", {
            class: "smga-chip smga-chip--warn",
            onClick: _cache[1] || (_cache[1] = $event => (pickChip('return')))
          }, [
            _cache[35] || (_cache[35] = createElementVNode("span", { class: "smga-chip__label" }, "退回待补", -1)),
            createElementVNode("b", _hoisted_6, toDisplayString(fmtInt(stats.ret)), 1),
            _cache[36] || (_cache[36] = createElementVNode("span", { class: "smga-chip__sub" }, "已写补正要求", -1))
          ]),
          createElementVNode("button", {
            class: "smga-chip smga-chip--info",
            onClick: _cache[2] || (_cache[2] = $event => (pickChip('finance')))
          }, [
            _cache[37] || (_cache[37] = createElementVNode("span", { class: "smga-chip__label" }, "核定中", -1)),
            createElementVNode("b", _hoisted_7, toDisplayString(fmtInt(stats.finance)), 1),
            _cache[38] || (_cache[38] = createElementVNode("span", { class: "smga-chip__sub" }, "已转财务", -1))
          ]),
          createElementVNode("button", {
            class: "smga-chip smga-chip--ok",
            onClick: _cache[3] || (_cache[3] = $event => (pickChip('done')))
          }, [
            _cache[39] || (_cache[39] = createElementVNode("span", { class: "smga-chip__label" }, "已出结果", -1)),
            createElementVNode("b", _hoisted_8, toDisplayString(fmtInt(stats.done)), 1),
            _cache[40] || (_cache[40] = createElementVNode("span", { class: "smga-chip__sub" }, "通过 + 核定退回", -1))
          ]),
          createElementVNode("div", _hoisted_9, [
            _cache[41] || (_cache[41] = createElementVNode("span", { class: "smga-chip__label" }, "待审金额", -1)),
            createElementVNode("b", _hoisted_10, toDisplayString(fmtMoney(stats.amount)), 1),
            _cache[42] || (_cache[42] = createElementVNode("span", { class: "smga-chip__sub" }, "当前待初审合计（元）", -1))
          ])
        ]),
        createElementVNode("div", _hoisted_11, [
          createVNode(_component_el_input, {
            modelValue: filters.kw,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filters.kw) = $event)),
            placeholder: "申请编号 / 申请人",
            clearable: "",
            size: "default",
            class: "smga-tools__kw",
            "prefix-icon": unref(Search),
            onInput: onKeyword
          }, null, 8, ["modelValue", "prefix-icon"]),
          createElementVNode("span", _hoisted_12, "数据截至 " + toDisplayString(loadedAt.value), 1),
          createVNode(_component_el_button, {
            icon: unref(Refresh),
            loading: loading.value,
            onClick: reloadAll
          }, {
            default: withCtx(() => [...(_cache[43] || (_cache[43] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["icon", "loading"])
        ])
      ]),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("button", {
          class: "smga-strip__arrow",
          disabled: !canPrev.value,
          title: "上一单（↑）",
          onClick: _cache[5] || (_cache[5] = $event => (stepCard(-1)))
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(ArrowLeft))
            ]),
            _: 1
          })
        ], 8, _hoisted_14),
        createElementVNode("div", _hoisted_15, [
          createElementVNode("b", null, toDisplayString(queueTotal.value ? queueIndex.value + 1 : 0), 1),
          createTextVNode(" / " + toDisplayString(fmtInt(queueTotal.value)) + " 单 ", 1)
        ]),
        (queueLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_16, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "smga-card smga-card--skeleton"
                })
              }), 64))
            ]))
          : (queueError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(queueError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  icon: unref(Refresh),
                  onClick: _cache[6] || (_cache[6] = $event => (loadQueue(1)))
                }, {
                  default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon"])
              ]))
            : (!queue.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  _cache[46] || (_cache[46] = createElementVNode("span", { class: "smga-strip__empty-main" }, "当前没有待初审的申请", -1)),
                  _cache[47] || (_cache[47] = createElementVNode("span", { class: "smga-strip__empty-sub" }, "新的绿色通道申请提交后会出现在这里", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    icon: unref(Refresh),
                    onClick: reloadAll
                  }, {
                    default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_19, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(queue.value, (card) => {
                    return (openBlock(), createElementBlock("article", {
                      key: card.id,
                      class: normalizeClass(["smga-card", { 'is-on': card.id === currentId.value }]),
                      "data-queue-id": card.id,
                      onClick: $event => (selectCard(card.id))
                    }, [
                      createElementVNode("span", {
                        class: normalizeClass(["smga-card__bar", 'is-' + waitTone(card.wait_days)])
                      }, null, 2),
                      createElementVNode("div", _hoisted_21, [
                        createElementVNode("b", _hoisted_22, toDisplayString(card.apply_no || '—'), 1),
                        (Number(card.file_cnt) < 1)
                          ? (openBlock(), createElementBlock("span", _hoisted_23, "未上传"))
                          : createCommentVNode("", true)
                      ]),
                      createElementVNode("div", _hoisted_24, [
                        createElementVNode("span", null, toDisplayString(card.applicant_name || '未知申请人'), 1),
                        _cache[48] || (_cache[48] = createElementVNode("i", null, "·", -1)),
                        createElementVNode("span", null, toDisplayString(card.apply_type_name || '未分类'), 1)
                      ]),
                      createElementVNode("div", _hoisted_25, [
                        createElementVNode("b", null, toDisplayString(fmtMoney(card.apply_amount)), 1),
                        _cache[49] || (_cache[49] = createElementVNode("i", null, "元", -1)),
                        createElementVNode("span", {
                          class: normalizeClass(["smga-card__wait", 'is-' + waitTone(card.wait_days)])
                        }, "等 " + toDisplayString(fmtInt(card.wait_days)) + " 天", 3)
                      ])
                    ], 10, _hoisted_20))
                  }), 128))
                ])),
        createElementVNode("button", {
          class: "smga-strip__arrow",
          disabled: !canNext.value,
          title: "下一单（↓）",
          onClick: _cache[7] || (_cache[7] = $event => (stepCard(1)))
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(ArrowRight))
            ]),
            _: 1
          })
        ], 8, _hoisted_26),
        createVNode(_component_el_pagination, {
          "current-page": queuePage.value,
          "onUpdate:currentPage": _cache[8] || (_cache[8] = $event => ((queuePage).value = $event)),
          class: "smga-strip__pager",
          small: "",
          background: "",
          layout: "prev, pager, next",
          "page-size": queuePerPage.value,
          total: queueTotal.value,
          onCurrentChange: loadQueue
        }, null, 8, ["current-page", "page-size", "total"])
      ])
    ]),
    createElementVNode("section", _hoisted_27, [
      createElementVNode("div", _hoisted_28, [
        createElementVNode("header", _hoisted_29, [
          createElementVNode("span", _hoisted_30, toDisplayString(compare.apply_no || '—'), 1),
          createElementVNode("span", _hoisted_31, toDisplayString(compare.applicant_name || '未选中申请'), 1),
          _cache[51] || (_cache[51] = createElementVNode("span", { class: "smga-main__hint" }, "左右成对读：左申报、右证明材料；不一致行浅红底", -1)),
          createVNode(_component_el_button, {
            size: "small",
            text: "",
            icon: unref(View),
            disabled: !currentId.value,
            onClick: openView
          }, {
            default: withCtx(() => [...(_cache[50] || (_cache[50] = [
              createTextVNode("查看申请记录", -1)
            ]))]),
            _: 1
          }, 8, ["icon", "disabled"])
        ]),
        (compareLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_32, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "smga-skeleton__row"
                })
              }), 64))
            ]))
          : (compareError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_33, [
                createVNode(_component_el_icon, { class: "smga-error__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(compareError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  icon: unref(Refresh),
                  onClick: _cache[9] || (_cache[9] = $event => (loadCompare(currentId.value)))
                }, {
                  default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon"])
              ]))
            : (!currentId.value)
              ? (openBlock(), createBlock(_component_el_empty, {
                  key: 2,
                  class: "smga-empty",
                  description: "选一条待初审申请开始对照"
                }, {
                  default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                    createElementVNode("span", { class: "smga-empty__sub" }, "从上方队列条点一张卡，左右两侧会同时载入这一单的申报与证明材料", -1)
                  ]))]),
                  _: 1
                }))
              : (openBlock(), createElementBlock("div", _hoisted_34, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(pairs.value, (pair, idx) => {
                    return (openBlock(), createElementBlock("div", {
                      key: pair.key,
                      class: normalizeClass(["smga-pair", ['is-' + pair.tone, { 'is-flash': flashKey.value === pair.key }]]),
                      "data-pair": pair.key
                    }, [
                      createElementVNode("div", _hoisted_36, toDisplayString(idx + 1), 1),
                      createElementVNode("div", _hoisted_37, [
                        createElementVNode("span", _hoisted_38, toDisplayString(pair.label) + "（申报）", 1),
                        createElementVNode("p", {
                          class: "smga-pair__value",
                          title: pair.a
                        }, toDisplayString(pair.a), 9, _hoisted_39)
                      ]),
                      createElementVNode("div", _hoisted_40, [
                        (pair.tone === 'ok')
                          ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                              default: withCtx(() => [
                                createVNode(unref(CircleCheck))
                              ]),
                              _: 1
                            }))
                          : (pair.tone === 'danger')
                            ? (openBlock(), createBlock(_component_el_icon, { key: 1 }, {
                                default: withCtx(() => [
                                  createVNode(unref(CircleClose))
                                ]),
                                _: 1
                              }))
                            : (openBlock(), createBlock(_component_el_icon, { key: 2 }, {
                                default: withCtx(() => [
                                  createVNode(unref(Warning))
                                ]),
                                _: 1
                              }))
                      ]),
                      createElementVNode("div", _hoisted_41, [
                        createElementVNode("span", _hoisted_42, toDisplayString(pair.label) + "（证明）", 1),
                        createElementVNode("p", {
                          class: "smga-pair__value",
                          title: pair.b
                        }, toDisplayString(pair.b), 9, _hoisted_43),
                        (pair.diff)
                          ? (openBlock(), createElementBlock("span", _hoisted_44, toDisplayString(pair.diff), 1))
                          : createCommentVNode("", true)
                      ])
                    ], 10, _hoisted_35))
                  }), 128)),
                  createElementVNode("div", _hoisted_45, [
                    _cache[55] || (_cache[55] = createElementVNode("span", { class: "smga-mark__title" }, "人工标记（只存本页，不写申请单）", -1)),
                    createVNode(_component_el_select, {
                      modelValue: markForm.item,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((markForm.item) = $event)),
                      size: "small",
                      class: "smga-mark__item",
                      placeholder: "核对位"
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(MARK_ITEMS, (opt) => {
                          return createVNode(_component_el_option, {
                            key: opt.value,
                            label: opt.label,
                            value: opt.value
                          }, null, 8, ["label", "value"])
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    createVNode(_component_el_select, {
                      modelValue: markForm.type,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((markForm.type) = $event)),
                      size: "small",
                      class: "smga-mark__type",
                      placeholder: "标记类型"
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(MARK_TYPES, (opt) => {
                          return createVNode(_component_el_option, {
                            key: opt.value,
                            label: opt.label,
                            value: opt.value
                          }, null, 8, ["label", "value"])
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    createVNode(_component_el_input, {
                      modelValue: markForm.note,
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((markForm.note) = $event)),
                      size: "small",
                      class: "smga-mark__note",
                      placeholder: "说明（≥4 字）",
                      maxlength: "60"
                    }, null, 8, ["modelValue"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !canMark.value,
                      onClick: addMark
                    }, {
                      default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                        createTextVNode("记入差异", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createElementVNode("span", _hoisted_46, toDisplayString(marks.value.length) + " 条人工标记", 1)
                  ])
                ])),
        createElementVNode("div", _hoisted_47, [
          createElementVNode("header", _hoisted_48, [
            _cache[59] || (_cache[59] = createElementVNode("b", null, "差异表", -1)),
            createElementVNode("span", _hoisted_49, [
              _cache[56] || (_cache[56] = createTextVNode("不符项 ", -1)),
              createElementVNode("b", null, toDisplayString(visibleDiffRows.value.length), 1),
              _cache[57] || (_cache[57] = createTextVNode(" 条", -1))
            ]),
            createVNode(_component_el_checkbox, {
              modelValue: onlyManual.value,
              "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((onlyManual).value = $event)),
              size: "small",
              disabled: !marks.value.length
            }, {
              default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                createTextVNode("只看人工标记", -1)
              ]))]),
              _: 1
            }, 8, ["modelValue", "disabled"]),
            _cache[60] || (_cache[60] = createElementVNode("span", { class: "smga-diff__hint" }, "按严重度排序，点「定位」跳到对照行", -1))
          ]),
          (diffLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_50, "差异判定中…"))
            : (diffError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_51, [
                  createElementVNode("span", null, toDisplayString(diffError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    icon: unref(Refresh),
                    onClick: _cache[14] || (_cache[14] = $event => (loadDiff(currentId.value)))
                  }, {
                    default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"])
                ]))
              : (!visibleDiffRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_52, [...(_cache[62] || (_cache[62] = [
                    createElementVNode("span", null, "系统判定无差异", -1),
                    createElementVNode("span", { class: "smga-diff__sub" }, "可人工标记「不符 / 不清晰」后记入差异", -1)
                  ]))]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: visibleDiffRows.value,
                    size: "small",
                    class: "smga-table",
                    "row-class-name": diffRowClass,
                    onRowClick: locate
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "diff_type",
                        label: "差异类型",
                        width: "104"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["smga-dot", 'is-' + severityTone(row.severity)])
                          }, null, 2),
                          createElementVNode("span", {
                            class: normalizeClass(row.auto ? 'smga-diff__auto' : 'smga-diff__manual')
                          }, toDisplayString(row.diff_type), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "side_a",
                        label: "申请侧",
                        "min-width": "150",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "side_b",
                        label: "证明侧",
                        "min-width": "150",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "severity",
                        label: "严重度",
                        width: "76"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(severityText(row.severity)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "evidence",
                        label: "证据位置",
                        width: "112",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "操作",
                        width: "72",
                        align: "center"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            type: "primary",
                            onClick: withModifiers($event => (locate(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                              createTextVNode("定位", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ])
      ]),
      createElementVNode("aside", _hoisted_53, [
        createElementVNode("div", _hoisted_54, [
          _cache[64] || (_cache[64] = createElementVNode("b", null, "初审意见", -1)),
          createElementVNode("span", {
            class: normalizeClass(["smga-rail__status", 'is-' + toneOf(compare.status_name)])
          }, toDisplayString(compare.status_name || '—'), 3)
        ]),
        createElementVNode("div", _hoisted_55, [
          createElementVNode("div", _hoisted_56, [
            _cache[65] || (_cache[65] = createElementVNode("span", null, "申请编号", -1)),
            createElementVNode("b", null, toDisplayString(compare.apply_no || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_57, [
            _cache[66] || (_cache[66] = createElementVNode("span", null, "申请人", -1)),
            createElementVNode("b", null, toDisplayString(compare.applicant_name || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_58, [
            _cache[67] || (_cache[67] = createElementVNode("span", null, "申请类型", -1)),
            createElementVNode("b", null, toDisplayString(compare.apply_type_name || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_59, [
            _cache[68] || (_cache[68] = createElementVNode("span", null, "申请金额", -1)),
            createElementVNode("b", null, toDisplayString(fmtMoney(compare.apply_amount)) + " 元", 1)
          ]),
          createElementVNode("div", _hoisted_60, [
            _cache[69] || (_cache[69] = createElementVNode("span", null, "申请时间", -1)),
            createElementVNode("b", null, toDisplayString(compare.apply_time || '—'), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_61, [
          createElementVNode("span", _hoisted_62, "一致 " + toDisplayString(pairOkCount.value) + " 项", 1),
          createElementVNode("span", _hoisted_63, "差异 " + toDisplayString(diffRows.value.length) + " 项", 1),
          createElementVNode("span", _hoisted_64, "人工 " + toDisplayString(marks.value.length) + " 条", 1)
        ]),
        createElementVNode("div", _hoisted_65, [
          _cache[70] || (_cache[70] = createTextVNode(" 意见（≥10 字） ", -1)),
          createElementVNode("span", _hoisted_66, toDisplayString(opinionLen.value) + "/300", 1)
        ]),
        createVNode(_component_el_input, {
          modelValue: opinion.value,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((opinion).value = $event)),
          type: "textarea",
          rows: 4,
          maxlength: "300",
          resize: "none",
          placeholder: "写清申报与证明的核对结论；退回时写清要补什么、何时前补交",
          disabled: !currentId.value
        }, null, 8, ["modelValue", "disabled"]),
        createElementVNode("div", _hoisted_67, [
          (openBlock(), createElementBlock(Fragment, null, renderList(QUICK_OPINIONS, (q) => {
            return createElementVNode("button", {
              key: q,
              class: "smga-rail__q",
              type: "button",
              disabled: !currentId.value,
              onClick: $event => (applyQuick(q))
            }, toDisplayString(q), 9, _hoisted_68)
          }), 64))
        ]),
        createElementVNode("div", _hoisted_69, [
          createElementVNode("div", _hoisted_70, [
            createVNode(_component_el_button, {
              type: "primary",
              class: "smga-rail__pass",
              disabled: !canDecide.value,
              onClick: openPass
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleCheck))
                  ]),
                  _: 1
                }),
                _cache[71] || (_cache[71] = createTextVNode(" 通过转核定 ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              class: "smga-rail__return",
              disabled: !canDecide.value,
              onClick: openReturn
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                _cache[72] || (_cache[72] = createTextVNode(" 退回补正 ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          (!canDecide.value)
            ? (openBlock(), createElementBlock("p", _hoisted_71, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Lock))
                  ]),
                  _: 1
                }),
                createTextVNode(" " + toDisplayString(guardTip.value), 1)
              ]))
            : (openBlock(), createElementBlock("p", _hoisted_72, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleCheck))
                  ]),
                  _: 1
                }),
                _cache[73] || (_cache[73] = createTextVNode(" 通过→财务核定中；退回→待提交并写入补正要求 ", -1))
              ]))
        ]),
        (compare.counselor_opinion)
          ? (openBlock(), createElementBlock("div", _hoisted_73, [
              _cache[74] || (_cache[74] = createElementVNode("span", null, "已有初审意见", -1)),
              createElementVNode("p", null, toDisplayString(compare.counselor_opinion), 1)
            ]))
          : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("section", _hoisted_74, [
      createElementVNode("div", _hoisted_75, [
        _cache[77] || (_cache[77] = createElementVNode("b", { class: "smga-hist__title" }, "已初审", -1)),
        createElementVNode("div", _hoisted_76, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(distList.value, (d) => {
            return (openBlock(), createElementBlock("button", {
              key: d.key,
              class: normalizeClass(["smga-dist", 'is-' + d.tone]),
              onClick: $event => (openHist(d.key))
            }, [
              createElementVNode("span", null, toDisplayString(d.name), 1),
              createElementVNode("b", null, toDisplayString(fmtInt(d.cnt)), 1)
            ], 10, _hoisted_77))
          }), 128)),
          createElementVNode("span", _hoisted_78, [
            _cache[75] || (_cache[75] = createTextVNode("合计 ", -1)),
            createElementVNode("b", null, toDisplayString(fmtInt(stats.hist)), 1),
            _cache[76] || (_cache[76] = createTextVNode(" 条", -1))
          ])
        ]),
        createVNode(_component_el_button, {
          size: "small",
          text: "",
          icon: histOpen.value ? unref(ArrowDown) : unref(ArrowUp),
          onClick: toggleHist
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(histOpen.value ? '收起清单' : '展开清单'), 1)
          ]),
          _: 1
        }, 8, ["icon"])
      ]),
      withDirectives(createElementVNode("div", _hoisted_79, [
        createElementVNode("div", _hoisted_80, [
          createVNode(_component_el_tabs, {
            modelValue: histTab.value,
            "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((histTab).value = $event)),
            class: "smga-tabs",
            onTabChange: onHistTab
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(HIST_TABS, (tab) => {
                return createVNode(_component_el_tab_pane, {
                  key: tab.key,
                  name: tab.key
                }, {
                  label: withCtx(() => [
                    createElementVNode("span", _hoisted_81, [
                      createTextVNode(toDisplayString(tab.name), 1),
                      createElementVNode("i", null, toDisplayString(fmtInt(tabCount(tab.key))), 1)
                    ])
                  ]),
                  _: 2
                }, 1032, ["name"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[78] || (_cache[78] = createElementVNode("span", { class: "smga-hist__tip" }, "只读回看：初审结论与意见摘要", -1))
        ]),
        (histLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_82, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "smga-skeleton__row"
                })
              }), 64))
            ]))
          : (histError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_83, [
                createVNode(_component_el_icon, { class: "smga-error__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(histError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  icon: unref(Refresh),
                  onClick: _cache[17] || (_cache[17] = $event => (loadHistory(histPage.value)))
                }, {
                  default: withCtx(() => [...(_cache[79] || (_cache[79] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon"])
              ]))
            : (!histRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_84, [
                  _cache[81] || (_cache[81] = createElementVNode("span", null, "该状态还没有已初审记录", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    icon: unref(Refresh),
                    onClick: _cache[18] || (_cache[18] = $event => (loadHistory(1)))
                  }, {
                    default: withCtx(() => [...(_cache[80] || (_cache[80] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"])
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createVNode(_component_el_table, {
                    data: histRows.value,
                    size: "small",
                    class: "smga-table",
                    onRowClick: openHistRow
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "apply_no",
                        label: "申请编号",
                        width: "150",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "applicant_name",
                        label: "申请人",
                        width: "96"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "apply_type_name",
                        label: "申请类型",
                        width: "104"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "apply_amount",
                        label: "金额",
                        width: "92",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtMoney(row.apply_amount)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "conclusion",
                        label: "初审结论",
                        width: "116"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            type: row.conclusion === '初级通过' ? 'success' : row.conclusion === '退回补正' ? 'warning' : 'info'
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.conclusion), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "opinion",
                        label: "意见摘要",
                        "min-width": "220",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "update_time",
                        label: "初审时间",
                        width: "138"
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  createElementVNode("div", _hoisted_85, [
                    createVNode(_component_el_pagination, {
                      "current-page": histPage.value,
                      "onUpdate:currentPage": _cache[19] || (_cache[19] = $event => ((histPage).value = $event)),
                      small: "",
                      background: "",
                      layout: "total, prev, pager, next",
                      "page-size": histPerPage.value,
                      total: histTotal.value,
                      onCurrentChange: loadHistory
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ], 64))
      ], 512), [
        [vShow, histOpen.value]
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: passOpen.value,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((passOpen).value = $event)),
      title: "通过并转财务核定",
      width: "560px",
      "append-to-body": "",
      class: "smga-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[22] || (_cache[22] = $event => (passOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[83] || (_cache[83] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          disabled: !verifyChecked.value || opinionLen.value < 10,
          loading: deciding.value,
          onClick: _cache[23] || (_cache[23] = $event => (decide('pass')))
        }, {
          default: withCtx(() => [...(_cache[84] || (_cache[84] = [
            createTextVNode(" 确认通过 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_86, [
          createElementVNode("p", _hoisted_87, "确认把 " + toDisplayString(compare.apply_no) + "（" + toDisplayString(compare.applicant_name) + "）的初审结论写为「通过」并转财务核定。", 1),
          createElementVNode("div", _hoisted_88, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(diffRows.value, (row) => {
              return (openBlock(), createElementBlock("div", {
                key: row.seq,
                class: "smga-modal__diff"
              }, [
                createElementVNode("span", {
                  class: normalizeClass(["smga-dot", 'is-' + severityTone(row.severity)])
                }, null, 2),
                createElementVNode("b", null, toDisplayString(row.diff_type), 1),
                createElementVNode("span", null, toDisplayString(row.evidence), 1)
              ]))
            }), 128)),
            (!diffRows.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_89, "系统判定无差异，可人工标记后补充说明"))
              : createCommentVNode("", true)
          ]),
          createVNode(_component_el_input, {
            modelValue: opinion.value,
            "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((opinion).value = $event)),
            type: "textarea",
            rows: 3,
            maxlength: "300",
            resize: "none",
            class: "smga-modal__ta"
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_checkbox, {
            modelValue: verifyChecked.value,
            "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((verifyChecked).value = $event)),
            class: "smga-modal__check"
          }, {
            default: withCtx(() => [...(_cache[82] || (_cache[82] = [
              createTextVNode("已逐项核实上述差异，同意通过", -1)
            ]))]),
            _: 1
          }, 8, ["modelValue"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: returnOpen.value,
      "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((returnOpen).value = $event)),
      title: "退回并写补正要求",
      width: "640px",
      "append-to-body": "",
      class: "smga-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[28] || (_cache[28] = $event => (returnOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[89] || (_cache[89] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          disabled: !canSubmitReturn.value,
          loading: deciding.value,
          onClick: _cache[29] || (_cache[29] = $event => (decide('return')))
        }, {
          default: withCtx(() => [...(_cache[90] || (_cache[90] = [
            createTextVNode("确认退回", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_90, [
          _cache[85] || (_cache[85] = createElementVNode("p", { class: "smga-modal__lead" }, "退回后该申请回到「待提交」，学生按下方要求补交后重提，不需要重填整单。", -1)),
          _cache[86] || (_cache[86] = createElementVNode("div", { class: "smga-modal__label" }, "需要补交的内容（至少 1 项）", -1)),
          createVNode(_component_el_checkbox_group, {
            modelValue: returnItems.value,
            "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((returnItems).value = $event)),
            class: "smga-modal__items"
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(RETURN_ITEMS, (opt) => {
                return createVNode(_component_el_checkbox, {
                  key: opt,
                  label: opt,
                  value: opt
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(opt), 1)
                  ]),
                  _: 2
                }, 1032, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[87] || (_cache[87] = createElementVNode("div", { class: "smga-modal__label" }, "补正要求（≥10 字）", -1)),
          createVNode(_component_el_input, {
            modelValue: returnNote.value,
            "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((returnNote).value = $event)),
            type: "textarea",
            rows: 3,
            maxlength: "200",
            resize: "none",
            placeholder: "逐条写清要补什么、怎么补，学生会逐字看到"
          }, null, 8, ["modelValue"]),
          _cache[88] || (_cache[88] = createElementVNode("div", { class: "smga-modal__label" }, "补交期限", -1)),
          createVNode(_component_el_date_picker, {
            modelValue: returnDeadline.value,
            "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((returnDeadline).value = $event)),
            type: "date",
            "value-format": "YYYY-MM-DD",
            placeholder: "选择日期",
            class: "smga-modal__date"
          }, null, 8, ["modelValue"]),
          createElementVNode("p", _hoisted_91, "将写入意见：" + toDisplayString(returnPreview.value), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: viewOpen.value,
      "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((viewOpen).value = $event)),
      title: "申请记录",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smga-dialog"
    }, {
      default: withCtx(() => [
        _cache[91] || (_cache[91] = createElementVNode("p", { class: "smga-modal__lead" }, "只读查看该申请的完整填报记录；关闭后保留当前待审队列位置与差异核对进度，如需修改请由学生在「我的绿色通道申请」侧办理。", -1)),
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "smga-view__desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "申请编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.apply_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "申请人" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.applicant_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "申请类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.apply_type_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "申请金额" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fmtMoney(compare.apply_amount)) + " 元", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.status_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "申请时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(compare.apply_time || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_92, [
          (viewOpen.value && viewTarget.id)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formPath.value,
                mode: "view",
                id: viewTarget.id
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: proofOpen.value,
      "onUpdate:modelValue": _cache[32] || (_cache[32] = $event => ((proofOpen).value = $event)),
      title: "证明材料",
      width: "720px",
      "append-to-body": "",
      class: "smga-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_93, [
          (compare.file_cnt)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("p", _hoisted_94, toDisplayString(compare.file_names) + " · 上传于 " + toDisplayString(compare.upload_time || '—'), 1),
                createElementVNode("div", _hoisted_95, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(proofNames.value, (name, idx) => {
                    return (openBlock(), createBlock(_component_el_image, {
                      key: idx,
                      class: "smga-proof__img",
                      src: name,
                      "preview-src-list": proofNames.value,
                      fit: "cover"
                    }, {
                      error: withCtx(() => [
                        createElementVNode("div", _hoisted_96, toDisplayString(name), 1)
                      ]),
                      _: 2
                    }, 1032, ["src", "preview-src-list"]))
                  }), 128))
                ])
              ], 64))
            : (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "未上传证明材料"
              }, {
                default: withCtx(() => [...(_cache[92] || (_cache[92] = [
                  createElementVNode("span", { class: "smga-proof__sub" }, "该申请未上传任何证明文件；可在右侧「退回补正」中要求补传", -1)
                ]))]),
                _: 1
              }))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0403c848"]]);

export { Page, Page as default };
