const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, Fragment, renderList, withKeys, normalizeClass, createVNode, withCtx, createCommentVNode, normalizeStyle, withDirectives, createBlock, unref, withModifiers, vShow, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bcd",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "bcd-head" };
const _hoisted_3 = { class: "bcd-head__id" };
const _hoisted_4 = { class: "bcd-head__sub" };
const _hoisted_5 = { class: "bcd-head__time" };
const _hoisted_6 = { class: "bcd-kpis" };
const _hoisted_7 = ["onClick", "onKeydown"];
const _hoisted_8 = { class: "bcd-kpi__label" };
const _hoisted_9 = { class: "bcd-kpi__value" };
const _hoisted_10 = { class: "bcd-kpi__hint" };
const _hoisted_11 = { class: "bcd-head__ops" };
const _hoisted_12 = { class: "bcd-tabs" };
const _hoisted_13 = { class: "bcd-tab" };
const _hoisted_14 = { class: "bcd-tab__n" };
const _hoisted_15 = {
  key: 0,
  class: "bcd-tab__badge"
};
const _hoisted_16 = { class: "bcd-tab" };
const _hoisted_17 = { class: "bcd-tab__n" };
const _hoisted_18 = {
  key: 0,
  class: "bcd-tab__badge bcd-tab__badge--warn"
};
const _hoisted_19 = {
  key: 0,
  class: "bcd-types",
  role: "group",
  "aria-label": "问题类型分布"
};
const _hoisted_20 = { class: "bcd-types__bar" };
const _hoisted_21 = ["title"];
const _hoisted_22 = ["onClick"];
const _hoisted_23 = { class: "bcd-body" };
const _hoisted_24 = {
  class: "bcd-pane",
  "aria-label": "咨询会话"
};
const _hoisted_25 = { class: "bcd-col bcd-col--queue" };
const _hoisted_26 = { class: "bcd-col__head" };
const _hoisted_27 = { class: "bcd-col__meta" };
const _hoisted_28 = { class: "bcd-filters" };
const _hoisted_29 = { class: "bcd-filters__kw" };
const _hoisted_30 = {
  key: 0,
  class: "bcd-sk"
};
const _hoisted_31 = {
  key: 1,
  class: "bcd-state"
};
const _hoisted_32 = { class: "bcd-state__sub" };
const _hoisted_33 = {
  key: 2,
  class: "bcd-state"
};
const _hoisted_34 = {
  key: 3,
  class: "bcd-list"
};
const _hoisted_35 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_36 = { class: "bcd-card__top" };
const _hoisted_37 = ["title"];
const _hoisted_38 = { class: "bcd-card__no" };
const _hoisted_39 = { class: "bcd-card__tags" };
const _hoisted_40 = { class: "bcd-tag bcd-tag--plain" };
const _hoisted_41 = {
  key: 0,
  class: "bcd-tag bcd-tag--danger"
};
const _hoisted_42 = { class: "bcd-card__foot" };
const _hoisted_43 = {
  key: 0,
  class: "bcd-card__owner"
};
const _hoisted_44 = { class: "bcd-col__foot" };
const _hoisted_45 = { class: "bcd-col bcd-col--session" };
const _hoisted_46 = { class: "bcd-col__head" };
const _hoisted_47 = {
  key: 0,
  class: "bcd-col__meta"
};
const _hoisted_48 = { class: "bcd-col__body bcd-col__body--session" };
const _hoisted_49 = {
  key: 0,
  class: "bcd-state"
};
const _hoisted_50 = {
  key: 0,
  class: "bcd-sk"
};
const _hoisted_51 = {
  key: 1,
  class: "bcd-state"
};
const _hoisted_52 = { class: "bcd-state__sub" };
const _hoisted_53 = { class: "bcd-ask" };
const _hoisted_54 = { class: "bcd-ask__head" };
const _hoisted_55 = { class: "bcd-tag bcd-tag--plain" };
const _hoisted_56 = { class: "bcd-ask__who" };
const _hoisted_57 = { class: "bcd-ask__time" };
const _hoisted_58 = { class: "bcd-ask__sat" };
const _hoisted_59 = {
  key: 1,
  class: "bcd-ask__muted"
};
const _hoisted_60 = { class: "bcd-ask__title" };
const _hoisted_61 = {
  key: 0,
  class: "bcd-event"
};
const _hoisted_62 = {
  key: 1,
  class: "bcd-event bcd-event--ok"
};
const _hoisted_63 = {
  key: 2,
  class: "bcd-empty-reply"
};
const _hoisted_64 = {
  key: 3,
  class: "bcd-thread"
};
const _hoisted_65 = { class: "bcd-bubble__meta" };
const _hoisted_66 = { class: "bcd-bubble__who" };
const _hoisted_67 = { class: "bcd-tag bcd-tag--plain" };
const _hoisted_68 = { class: "bcd-bubble__time" };
const _hoisted_69 = {
  key: 0,
  class: "bcd-tag bcd-tag--ok"
};
const _hoisted_70 = { class: "bcd-bubble__no" };
const _hoisted_71 = { class: "bcd-bubble__text" };
const _hoisted_72 = { class: "bcd-bubble__meta" };
const _hoisted_73 = { class: "bcd-bubble__who" };
const _hoisted_74 = { class: "bcd-bubble__text" };
const _hoisted_75 = { class: "bcd-composer" };
const _hoisted_76 = {
  key: 0,
  class: "bcd-composer__closed"
};
const _hoisted_77 = { class: "bcd-composer__quick" };
const _hoisted_78 = ["onClick"];
const _hoisted_79 = { class: "bcd-composer__row" };
const _hoisted_80 = { class: "bcd-composer__count" };
const _hoisted_81 = { class: "bcd-composer__ops" };
const _hoisted_82 = {
  class: "bcd-pane",
  "aria-label": "异常受理"
};
const _hoisted_83 = { class: "bcd-col bcd-col--queue" };
const _hoisted_84 = { class: "bcd-col__head" };
const _hoisted_85 = { class: "bcd-col__meta" };
const _hoisted_86 = { class: "bcd-filters" };
const _hoisted_87 = { class: "bcd-filters__kw" };
const _hoisted_88 = {
  key: 0,
  class: "bcd-sk"
};
const _hoisted_89 = {
  key: 1,
  class: "bcd-state"
};
const _hoisted_90 = { class: "bcd-state__sub" };
const _hoisted_91 = {
  key: 2,
  class: "bcd-state"
};
const _hoisted_92 = {
  key: 3,
  class: "bcd-list"
};
const _hoisted_93 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_94 = { class: "bcd-card__top" };
const _hoisted_95 = ["title"];
const _hoisted_96 = { class: "bcd-card__no" };
const _hoisted_97 = { class: "bcd-card__tags" };
const _hoisted_98 = {
  key: 0,
  class: "bcd-tag bcd-tag--plain"
};
const _hoisted_99 = {
  key: 1,
  class: "bcd-tag bcd-tag--muted"
};
const _hoisted_100 = { class: "bcd-card__foot" };
const _hoisted_101 = { class: "bcd-card__ellipsis" };
const _hoisted_102 = { class: "bcd-col__foot" };
const _hoisted_103 = { class: "bcd-col bcd-col--detail" };
const _hoisted_104 = { class: "bcd-col__head" };
const _hoisted_105 = {
  key: 0,
  class: "bcd-col__meta"
};
const _hoisted_106 = { class: "bcd-col__body" };
const _hoisted_107 = {
  key: 0,
  class: "bcd-state"
};
const _hoisted_108 = {
  key: 1,
  class: "bcd-sk"
};
const _hoisted_109 = {
  key: 2,
  class: "bcd-state"
};
const _hoisted_110 = { class: "bcd-state__sub" };
const _hoisted_111 = { class: "bcd-abhead" };
const _hoisted_112 = { class: "bcd-abhead__main" };
const _hoisted_113 = { class: "bcd-tag bcd-tag--plain" };
const _hoisted_114 = { class: "bcd-abhead__stage" };
const _hoisted_115 = { class: "bcd-abhead__meta" };
const _hoisted_116 = {
  key: 1,
  class: "bcd-abhead__muted"
};
const _hoisted_117 = { class: "bcd-abdesc" };
const _hoisted_118 = { class: "bcd-photo" };
const _hoisted_119 = { class: "bcd-photo__ph" };
const _hoisted_120 = {
  key: 1,
  class: "bcd-photo__ph"
};
const _hoisted_121 = {
  class: "bcd-types",
  role: "group",
  "aria-label": "异常类型分布"
};
const _hoisted_122 = ["onClick"];
const _hoisted_123 = { class: "bcd-panel" };
const _hoisted_124 = { class: "bcd-panel__head" };
const _hoisted_125 = { class: "bcd-panel__meta" };
const _hoisted_126 = { class: "bcd-desc" };
const _hoisted_127 = { class: "bcd-desc__row" };
const _hoisted_128 = { class: "bcd-desc__row" };
const _hoisted_129 = { class: "bcd-desc__row" };
const _hoisted_130 = { class: "bcd-dialog__hint" };
const _hoisted_131 = { class: "bcd-dialog__hint" };
const _hoisted_132 = { class: "bcd-dialog__hint" };
const _hoisted_133 = { class: "bcd-form" };
const _hoisted_134 = { class: "bcd-form__row" };
const _hoisted_135 = { class: "bcd-form__value" };
const _hoisted_136 = { class: "bcd-form__row" };
const _hoisted_137 = { class: "bcd-form" };
const _hoisted_138 = { class: "bcd-form__row" };
const _hoisted_139 = { class: "bcd-form__value" };
const _hoisted_140 = { class: "bcd-form__row bcd-form__row--col" };
const _hoisted_141 = { class: "bcd-form" };
const _hoisted_142 = { class: "bcd-form__row" };
const _hoisted_143 = { class: "bcd-form__value" };
const _hoisted_144 = { class: "bcd-form__row bcd-form__row--col" };
const _hoisted_145 = { class: "bcd-form__row" };
const PER_PAGE = 8;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search, Warning  } = window.ElementPlusIconsVue || {};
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
  queue: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_queue',
  session: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_session',
  stats: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_stats',
  options: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_options',
  reply: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_reply',
  assign: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_assign',
  archive: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_archive',
  abnormalQueue: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_abnormal_queue',
  abnormalDetail: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_abnormal_detail',
  abnormalHandle: '/api/lc/data-service/lc_consult_6beil8_bd_consult_desk_abnormal_handle'
};
const quickPhrases = [
  '报到流程与时间窗口见迎新指南第 2 章，按录取通知书上的批次到校即可。',
  '材料清单：录取通知书、身份证、准考证、学籍档案、党团关系材料。',
  '绿色通道可在报到现场提交申请，材料不全可先登记后补交。'
];

const typeColors = ['#1B5FA8', '#2E7BC4', '#7FB6E8', '#D98A1F', '#2E9E5B', '#5B6B82'];

const activeTab = ref('consult');
const updatedAt = ref('');
const statsLoading = ref(false);
const kpi = reactive({
  pending_consult: 0,
  answered_unclosed: 0,
  pending_abnormal: 0,
  doing_abnormal: 0,
  tab_consult: 0,
  tab_abnormal: 0,
  type_rows: ''
});
const options = reactive({ qtype: [], status: [], reply_type: [], abnormal_type: [], handle_status: [], user: [] });
const operatorId = ref('');

// ---------- consult queue ----------
const consults = ref([]);
const queueLoading = ref(false);
const queueError = ref('');
const queuePage = ref(1);
const queueTotal = ref(0);
const filters = reactive({ qtype: '', status: '', keyword: '', mine: false });
let queueSeq = 0;
let keywordTimer = null;

// ---------- consult session ----------
const current = ref(null);
const session = reactive({
  consult_no: '',
  consult_title: '',
  ask_content: '',
  asker_name: '',
  ask_time: '',
  question_type_name: '',
  consult_status_name: '',
  satisfaction: '',
  answer_user_name: '',
  answer_time: ''
});
const replies = ref([]);
const sessionLoading = ref(false);
const sessionError = ref('');
const askClamped = ref(true);
const pendingReplies = ref([]);
let sessionSeq = 0;

const replyContent = ref('');
const replyType = ref('');
const sending = ref(false);

// ---------- abnormal ----------
const abnormals = ref([]);
const abLoading = ref(false);
const abError = ref('');
const abPage = ref(1);
const abTotal = ref(0);
const abFilters = reactive({ status: '', atype: '', keyword: '' });
const currentAb = ref(null);
const abDetail = reactive({
  id: '',
  abnormal_no: '',
  abnormal_type_name: '',
  happen_stage: '',
  abnormal_desc: '',
  reporter_name: '',
  report_time: '',
  handle_status_name: '',
  handler_name: '',
  handle_result: '',
  attachment: '',
  revisit_time: '',
  report_id: '',
  report_no: '',
  type_rows: ''
});
const abDetailLoading = ref(false);
const abDetailError = ref('');
let abQueueSeq = 0;
let abDetailSeq = 0;
let abKeywordTimer = null;

// ---------- dialogs ----------
const consultFormOpen = ref(false);
const consultFormMode = ref('view');
const consultFormId = ref('');
const consultFormTitle = ref('查看咨询单');
const consultFormPath = ref('/dynamic/lc_consult_6beil8/form');

const abFormOpen = ref(false);
const abFormId = ref('');
const abFormPath = ref('/dynamic/lc_report_abnormal_6beil8/form');

const reportFormOpen = ref(false);
const reportFormId = ref('');
const reportFormPath = ref('/dynamic/lc_report_6beil8/form');

const assignOpen = ref(false);
const assignee = ref('');
const assigning = ref(false);

const archiveOpen = ref(false);
const archiveRemark = ref('');
const archiving = ref(false);

const closeOpen = ref(false);
const closeResult = ref('');
const closeRevisit = ref('');
const closing = ref(false);
const accepting = ref(false);

// ---------- computed ----------
const num = (v) => Number(v) || 0;
const typeRows = computed(() => parsePairs(kpi.type_rows, kpi.tab_consult));
const abTypeRows = computed(() => parsePairs(abDetail.type_rows, abTotal.value));
const consultClosed = computed(() => !current.value || current.value.consult_status_name === '已关闭');
const canSend = computed(() => !!current.value && !sending.value && !consultClosed.value && replyContent.value.trim().length > 0);
const askLong = computed(() => (session.ask_content || '').length > 160);
const queuePillText = computed(() => {
  const n = num(kpi.pending_consult);
  return n ? '待答复 ' + n : '无待答复'
});
const queueTone = computed(() => (num(kpi.pending_consult) ? 'warn' : 'ok'));
const abQueuePill = computed(() => {
  const n = num(kpi.pending_abnormal);
  return n ? '待受理 ' + n : '无待受理'
});
const abQueueTone = computed(() => (num(kpi.pending_abnormal) ? 'danger' : 'ok'));
const kpiCards = computed(() => [
  { key: 'pending_consult', label: '待答复咨询', value: num(kpi.pending_consult), hint: '点此筛待答复', tone: 'warn' },
  { key: 'answered_unclosed', label: '已答复待归档', value: num(kpi.answered_unclosed), hint: '尚未关闭', tone: 'info' },
  { key: 'pending_abnormal', label: '待受理异常', value: num(kpi.pending_abnormal), hint: '异常页签', tone: 'danger' },
  { key: 'doing_abnormal', label: '处理中异常', value: num(kpi.doing_abnormal), hint: '待办结', tone: 'ok' }
]);

function parsePairs(raw, base) {
  if (!raw) return []
  const rows = String(raw)
    .split('|')
    .map((seg) => {
      const idx = seg.lastIndexOf(':');
      if (idx < 0) return null
      const name = seg.slice(0, idx);
      const count = Number(seg.slice(idx + 1)) || 0;
      return name ? { name, count, pct: 0 } : null
    })
    .filter(Boolean);
  const total = base || rows.reduce((s, r) => s + r.count, 0);
  rows.forEach((r) => {
    r.pct = total ? Math.max(4, Math.round((r.count / total) * 100)) : 0;
  });
  return rows
}
function typeIdOf(label, kind) {
  const list = kind === 'abnormal_type' ? options.abnormal_type : options.qtype;
  const hit = list.find((o) => o.label === label);
  return hit ? hit.value : ''
}
function statusIdOf(label) {
  const hit = options.status.find((o) => o.label === label);
  return hit ? hit.value : ''
}
function handleStatusIdOf(label) {
  const hit = options.handle_status.find((o) => o.label === label);
  return hit ? hit.value : ''
}
function replyTypeIdOf(label) {
  const hit = options.reply_type.find((o) => o.label === label);
  return hit ? hit.value : ''
}

function toneOfConsult(row) {
  const name = (row && row.consult_status_name) || '';
  if (name === '待答复') return 'warn'
  if (name === '已答复') return 'info'
  if (name === '已关闭') return 'ok'
  return 'muted'
}
function toneOfAbnormal(row) {
  const name = (row && row.handle_status_name) || '';
  if (name === '待受理') return 'danger'
  if (name === '处理中') return 'info'
  if (name === '已办结') return 'ok'
  return 'muted'
}
function fmtNow() {
  return new Date().toLocaleTimeString('zh-CN', { hour12: false })
}
function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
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
async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

// ---------- loaders ----------
async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const user = (res && (res.user || (res.data && res.data.user))) || null;
    operatorId.value = user && user.id ? String(user.id) : '';
  } catch (e) {
    operatorId.value = '';
  }
}
async function loadStats() {
  statsLoading.value = true;
  try {
    const data = await callService(API.stats, {});
    const row = rowsOf(data)[0] || {};
    Object.keys(kpi).forEach((k) => {
      if (k === 'type_rows') return
      kpi[k] = num(row[k]);
    });
    kpi.type_rows = row.type_rows || '';
  } catch (e) {
    ElMessage.error('指标加载失败：' + (e.message || ''));
  } finally {
    statsLoading.value = false;
  }
}
async function loadOptions() {
  try {
    const data = await callService(API.options, { page: 1, perPage: 200 });
    const rows = rowsOf(data);
    options.qtype = rows.filter((r) => r.kind === 'qtype');
    options.status = rows.filter((r) => r.kind === 'status');
    options.reply_type = rows.filter((r) => r.kind === 'reply_type');
    options.abnormal_type = rows.filter((r) => r.kind === 'abnormal_type');
    options.handle_status = rows.filter((r) => r.kind === 'handle_status');
    options.user = rows.filter((r) => r.kind === 'user');
  } catch (e) {
    ElMessage.error('筛选项加载失败：' + (e.message || ''));
  }
}
async function reloadQueue() {
  const seq = ++queueSeq;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const data = await callService(API.queue, {
      qtype: filters.qtype || '',
      status: filters.status || '',
      keyword: filters.keyword || '',
      mine: filters.mine ? operatorId.value || '1' : '',
      page: queuePage.value,
      perPage: PER_PAGE
    });
    if (seq !== queueSeq) return
    consults.value = rowsOf(data);
    queueTotal.value = totalOf(data);
    updatedAt.value = fmtNow();
    if (!consults.value.length) {
      current.value = null;
      session.consult_title = '';
      replies.value = [];
      return
    }
    const keep = consults.value.find((r) => current.value && r.id === current.value.id);
    if (!keep) {
      selectConsult(consults.value[0]);
    } else {
      current.value = keep;
    }
  } catch (e) {
    if (seq !== queueSeq) return
    queueError.value = e.message || '未知错误';
    consults.value = [];
    queueTotal.value = 0;
  } finally {
    if (seq === queueSeq) queueLoading.value = false;
  }
}
function onQueuePage(p) {
  queuePage.value = p;
  reloadQueue();
}
function onKeyword() {
  clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    queuePage.value = 1;
    reloadQueue();
  }, 300);
}

function selectConsult(row) {
  current.value = row;
  replyContent.value = '';
  replyType.value = '';
  pendingReplies.value = [];
  loadSession();
}
function stepRow(step) {
  if (!consults.value.length) return
  const idx = consults.value.findIndex((r) => current.value && r.id === current.value.id);
  const next = Math.min(consults.value.length - 1, Math.max(0, idx + step));
  if (next === idx) return
  selectConsult(consults.value[next]);
  nextTick(() => {
    const el = queueBody.value && queueBody.value.querySelector('.bcd-card.is-active');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  });
}
const queueBody = ref(null);

async function loadSession() {
  if (!current.value) return
  const seq = ++sessionSeq;
  const id = String(current.value.id);
  sessionLoading.value = true;
  sessionError.value = '';
  try {
    const data = await callService(API.session, { id, page: 1, perPage: 50 });
    if (seq !== sessionSeq) return
    const rows = rowsOf(data);
    const head = rows[0] || {};
    session.consult_no = head.consult_no || current.value.consult_no;
    session.consult_title = head.consult_title || '';
    session.ask_content = head.ask_content || '';
    session.asker_name = head.asker_name || '未登记';
    session.ask_time = head.ask_time || '';
    session.consult_status_name = head.consult_status_name || current.value.consult_status_name;
    session.satisfaction = head.satisfaction || '';
    session.answer_user_name = head.answer_user_name || '';
    session.answer_time = head.answer_time || '';
    session.question_type_name = current.value.question_type_name || '';
    replies.value = rows.filter((r) => r.reply_id).map((r) => ({ ...r }));
    askClamped.value = true;
    if (!replyType.value) replyType.value = replyTypeIdOf(replies.value.length ? '追问答复' : '首次答复');
    if (current.value) {
      current.value.consult_status_name = session.consult_status_name;
      current.value.answer_user_name = session.answer_user_name;
    }
  } catch (e) {
    if (seq !== sessionSeq) return
    sessionError.value = e.message || '未知错误';
  } finally {
    if (seq === sessionSeq) sessionLoading.value = false;
  }
}

function fillPhrase(text) {
  replyContent.value = replyContent.value ? replyContent.value + '\n' + text : text;
}
function clearFilters() {
  filters.qtype = '';
  filters.status = '';
  filters.keyword = '';
  filters.mine = false;
  queuePage.value = 1;
  reloadQueue();
}
function toggleType(t) {
  const id = typeIdOf(t.name);
  filters.qtype = filters.qtype === id ? '' : id;
  queuePage.value = 1;
  reloadQueue();
}
function focusKpi(k) {
  if (k.key === 'pending_consult') {
    activeTab.value = 'consult';
    filters.status = statusIdOf('待答复');
    queuePage.value = 1;
    reloadQueue();
    return
  }
  if (k.key === 'answered_unclosed') {
    activeTab.value = 'consult';
    filters.status = statusIdOf('已答复');
    queuePage.value = 1;
    reloadQueue();
    return
  }
  if (k.key === 'pending_abnormal') {
    activeTab.value = 'abnormal';
    abFilters.status = handleStatusIdOf('待受理');
    abPage.value = 1;
    reloadAbnormal();
    return
  }
  activeTab.value = 'abnormal';
  abFilters.status = handleStatusIdOf('处理中');
  abPage.value = 1;
  reloadAbnormal();
}

async function sendReply() {
  if (!canSend.value) return
  const content = replyContent.value.trim();
  const consultId = String(current.value.id);
  const temp = { content, user: operatorId.value ? '我' : '当前答复人' };
  sending.value = true;
  pendingReplies.value.push(temp);
  try {
    const affected = await callService(API.reply, {
      consultId,
      content,
      replyType: replyType.value || replyTypeIdOf('首次答复'),
      operator: operatorId.value || '1'
    });
    if (!affected) {
      throw new Error('答复未写入（咨询可能已关闭），请刷新后重试')
    }
    replyContent.value = '';
    pendingReplies.value = [];
    ElMessage.success('答复已提交，咨询转「已答复」');
    await Promise.all([loadSession(), reloadQueue(), loadStats()]);
  } catch (e) {
    pendingReplies.value = [];
    ElMessage.error('答复失败：' + (e.message || ''));
  } finally {
    sending.value = false;
  }
}

function openAssign() {
  if (!current.value) return
  assignee.value = '';
  assignOpen.value = true;
}
async function confirmAssign() {
  if (!current.value || !assignee.value) return
  assigning.value = true;
  try {
    const affected = await callService(API.assign, {
      consultId: String(current.value.id),
      assignee: String(assignee.value),
      operator: operatorId.value || '1'
    });
    if (!affected) throw new Error('派单未生效（咨询可能已关闭或受理人无效）')
    assignOpen.value = false;
    ElMessage.success('已派单，受理人可在「我的待办」查看');
    await Promise.all([loadSession(), reloadQueue(), loadStats()]);
  } catch (e) {
    ElMessage.error('派单失败：' + (e.message || ''));
  } finally {
    assigning.value = false;
  }
}

function openArchive() {
  if (!current.value) return
  archiveRemark.value = '';
  archiveOpen.value = true;
}
async function confirmArchive() {
  if (!current.value) return
  archiving.value = true;
  try {
    const affected = await callService(API.archive, {
      consultId: String(current.value.id),
      remark: archiveRemark.value.trim(),
      operator: operatorId.value || '1'
    });
    if (!affected) throw new Error('归档未生效（该单可能已关闭）')
    archiveOpen.value = false;
    ElMessage.success('已归档关闭该咨询');
    await Promise.all([loadSession(), reloadQueue(), loadStats()]);
  } catch (e) {
    ElMessage.error('归档失败：' + (e.message || ''));
  } finally {
    archiving.value = false;
  }
}

// ---------- abnormal ----------
async function reloadAbnormal() {
  const seq = ++abQueueSeq;
  abLoading.value = true;
  abError.value = '';
  try {
    const data = await callService(API.abnormalQueue, {
      status: abFilters.status || '',
      atype: abFilters.atype || '',
      keyword: abFilters.keyword || '',
      page: abPage.value,
      perPage: PER_PAGE
    });
    if (seq !== abQueueSeq) return
    abnormals.value = rowsOf(data);
    abTotal.value = totalOf(data);
    if (!abnormals.value.length) {
      currentAb.value = null;
      return
    }
    const keep = abnormals.value.find((r) => currentAb.value && r.id === currentAb.value.id);
    if (!keep) {
      selectAbnormal(abnormals.value[0]);
    } else {
      currentAb.value = keep;
    }
  } catch (e) {
    if (seq !== abQueueSeq) return
    abError.value = e.message || '未知错误';
    abnormals.value = [];
    abTotal.value = 0;
  } finally {
    if (seq === abQueueSeq) abLoading.value = false;
  }
}
function onAbPage(p) {
  abPage.value = p;
  reloadAbnormal();
}
function onAbKeyword() {
  clearTimeout(abKeywordTimer);
  abKeywordTimer = setTimeout(() => {
    abPage.value = 1;
    reloadAbnormal();
  }, 300);
}
function selectAbnormal(row) {
  currentAb.value = row;
  loadAbnormalDetail();
}
function stepAb(step) {
  if (!abnormals.value.length) return
  const idx = abnormals.value.findIndex((r) => currentAb.value && r.id === currentAb.value.id);
  const next = Math.min(abnormals.value.length - 1, Math.max(0, idx + step));
  if (next === idx) return
  selectAbnormal(abnormals.value[next]);
}
async function loadAbnormalDetail() {
  if (!currentAb.value) return
  const seq = ++abDetailSeq;
  const id = String(currentAb.value.id);
  abDetailLoading.value = true;
  abDetailError.value = '';
  try {
    const data = await callService(API.abnormalDetail, { id, page: 1, perPage: 5 });
    if (seq !== abDetailSeq) return
    const row = rowsOf(data)[0] || {};
    Object.keys(abDetail).forEach((k) => {
      if (k === 'type_rows') return
      abDetail[k] = row[k] || '';
    });
    abDetail.type_rows = row.type_rows || '';
    if (currentAb.value) {
      currentAb.value.handle_status_name = abDetail.handle_status_name || currentAb.value.handle_status_name;
    }
  } catch (e) {
    if (seq !== abDetailSeq) return
    abDetailError.value = e.message || '未知错误';
  } finally {
    if (seq === abDetailSeq) abDetailLoading.value = false;
  }
}
function clearAbFilters() {
  abFilters.status = '';
  abFilters.atype = '';
  abFilters.keyword = '';
  abPage.value = 1;
  reloadAbnormal();
}
function toggleAbType(t) {
  const id = typeIdOf(t.name, 'abnormal_type');
  abFilters.atype = abFilters.atype === id ? '' : id;
  abPage.value = 1;
  reloadAbnormal();
}
async function acceptAbnormal() {
  if (!abDetail.id) return
  try {
    await ElMessageBox.confirm(
      '受理后该异常进入「处理中」，受理人记为当前登录人。是否受理 ' + abDetail.abnormal_no + '？',
      '受理异常',
      { type: 'warning', confirmButtonText: '受理', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  accepting.value = true;
  try {
    const affected = await callService(API.abnormalHandle, {
      id: abDetail.id,
      toStatus: '处理中',
      operator: operatorId.value || '1',
      result: '',
      revisit: ''
    });
    if (!affected) throw new Error('受理未生效（该单状态已变化）')
    ElMessage.success('已受理，请现场核查后办结');
    await Promise.all([loadAbnormalDetail(), reloadAbnormal(), loadStats()]);
  } catch (e) {
    ElMessage.error('受理失败：' + (e.message || ''));
  } finally {
    accepting.value = false;
  }
}
function openClose() {
  closeResult.value = abDetail.handle_result || '';
  closeRevisit.value = '';
  closeOpen.value = true;
}
async function confirmClose() {
  if (!abDetail.id || !closeResult.value.trim()) return
  closing.value = true;
  try {
    const affected = await callService(API.abnormalHandle, {
      id: abDetail.id,
      toStatus: '已办结',
      operator: operatorId.value || '1',
      result: closeResult.value.trim(),
      revisit: closeRevisit.value || ''
    });
    if (!affected) throw new Error('办结未生效（该单可能已办结）')
    closeOpen.value = false;
    ElMessage.success('已办结，回访时间已登记');
    await Promise.all([loadAbnormalDetail(), reloadAbnormal(), loadStats()]);
  } catch (e) {
    ElMessage.error('办结失败：' + (e.message || ''));
  } finally {
    closing.value = false;
  }
}

// ---------- generated-page modals ----------
function openConsultForm(mode) {
  if (!current.value) return
  consultFormMode.value = mode;
  consultFormTitle.value = mode === 'edit' ? '修改咨询单' : '查看咨询单';
  consultFormId.value = String(current.value.id);
  consultFormPath.value = resolvePath('/dynamic/lc_consult_6beil8/form');
  consultFormOpen.value = true;
}
function onConsultFormSuccess() {
  consultFormOpen.value = false;
  loadSession();
  reloadQueue();
  loadStats();
}
function openAbnormalForm() {
  if (!currentAb.value) return
  abFormId.value = String(currentAb.value.id);
  abFormPath.value = resolvePath('/dynamic/lc_report_abnormal_6beil8/form');
  abFormOpen.value = true;
}
function onAbFormSuccess() {
  abFormOpen.value = false;
  loadAbnormalDetail();
  reloadAbnormal();
}
function openReportForm() {
  if (!abDetail.report_id) return
  reportFormId.value = String(abDetail.report_id);
  reportFormPath.value = resolvePath('/dynamic/lc_report_6beil8/form');
  reportFormOpen.value = true;
}
function onSwitchMode(mode) {
  if (mode) consultFormMode.value = mode;
}

async function reloadAll() {
  await Promise.all([loadStats(), reloadQueue(), activeTab.value === 'abnormal' ? reloadAbnormal() : Promise.resolve()]);
}
watch(activeTab, (name) => {
  if (name === 'abnormal' && !abnormals.value.length) {
    reloadAbnormal();
  }
});

onMounted(async () => {
  await Promise.all([loadOperator(), loadOptions()]);
  await loadStats();
  await reloadQueue();
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_image = resolveComponent("el-image");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_date_picker = resolveComponent("el-date-picker");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[36] || (_cache[36] = createElementVNode("div", { class: "bcd-head__title" }, "迎新咨询客服台", -1)),
        createElementVNode("div", _hoisted_4, [
          _cache[34] || (_cache[34] = createTextVNode(" 学工处迎新管理员 · 咨询答复与异常受理双页签值守 ", -1)),
          _cache[35] || (_cache[35] = createElementVNode("span", { class: "bcd-head__dot" }, "·", -1)),
          createElementVNode("span", _hoisted_5, "数据更新 " + toDisplayString(updatedAt.value || '—'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_6, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
          return (openBlock(), createElementBlock("div", {
            key: k.key,
            class: normalizeClass(["bcd-kpi", 'bcd-kpi--' + k.tone]),
            role: "button",
            tabindex: "0",
            onClick: $event => (focusKpi(k)),
            onKeydown: withKeys($event => (focusKpi(k)), ["enter"])
          }, [
            createElementVNode("span", _hoisted_8, toDisplayString(k.label), 1),
            createElementVNode("span", _hoisted_9, toDisplayString(k.value), 1),
            createElementVNode("span", _hoisted_10, toDisplayString(k.hint), 1),
            _cache[37] || (_cache[37] = createElementVNode("i", {
              class: "bcd-kpi__bar",
              "aria-hidden": "true"
            }, null, -1))
          ], 42, _hoisted_7))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_11, [
        createVNode(_component_el_button, {
          size: "default",
          loading: statsLoading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[38] || (_cache[38] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_12, [
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeTab).value = $event)),
        class: "bcd-tabs__inner"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, { name: "consult" }, {
            label: withCtx(() => [
              createElementVNode("span", _hoisted_13, [
                _cache[39] || (_cache[39] = createTextVNode(" 咨询会话 ", -1)),
                createElementVNode("span", _hoisted_14, toDisplayString(num(kpi.tab_consult)), 1),
                (num(kpi.pending_consult))
                  ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(num(kpi.pending_consult)), 1))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, { name: "abnormal" }, {
            label: withCtx(() => [
              createElementVNode("span", _hoisted_16, [
                _cache[40] || (_cache[40] = createTextVNode(" 异常受理 ", -1)),
                createElementVNode("span", _hoisted_17, toDisplayString(num(kpi.tab_abnormal)), 1),
                (num(kpi.pending_abnormal))
                  ? (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(num(kpi.pending_abnormal)), 1))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"]),
      (typeRows.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_19, [
            _cache[41] || (_cache[41] = createElementVNode("span", { class: "bcd-types__label" }, "问题类型", -1)),
            createElementVNode("span", _hoisted_20, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(typeRows.value, (t, i) => {
                return (openBlock(), createElementBlock("i", {
                  key: t.name,
                  class: "bcd-types__seg",
                  style: normalizeStyle({ width: t.pct + '%', background: typeColors[i % typeColors.length] }),
                  title: t.name + ' ' + t.count + ' 条'
                }, null, 12, _hoisted_21))
              }), 128))
            ]),
            (openBlock(true), createElementBlock(Fragment, null, renderList(typeRows.value, (t, i) => {
              return (openBlock(), createElementBlock("button", {
                key: 'lb' + t.name,
                type: "button",
                class: normalizeClass(["bcd-types__chip", { 'is-on': filters.qtype && filters.qtype === typeIdOf(t.name) }]),
                onClick: $event => (toggleType(t))
              }, [
                createElementVNode("i", {
                  class: "bcd-types__dot",
                  style: normalizeStyle({ background: typeColors[i % typeColors.length] })
                }, null, 4),
                createTextVNode(" " + toDisplayString(t.name) + " " + toDisplayString(t.count), 1)
              ], 10, _hoisted_22))
            }), 128))
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("main", _hoisted_23, [
      withDirectives(createElementVNode("section", _hoisted_24, [
        createElementVNode("aside", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            _cache[42] || (_cache[42] = createElementVNode("span", { class: "bcd-col__title" }, "待办队列", -1)),
            createElementVNode("span", _hoisted_27, toDisplayString(queueTotal.value) + " 条 · 每页 8 条", 1),
            _cache[43] || (_cache[43] = createElementVNode("span", { class: "bcd-col__grow" }, null, -1)),
            createElementVNode("span", {
              class: normalizeClass(["bcd-col__pill", 'is-' + queueTone.value])
            }, toDisplayString(queuePillText.value), 3)
          ]),
          createElementVNode("div", _hoisted_28, [
            createVNode(_component_el_select, {
              modelValue: filters.status,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.status) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部状态",
              class: "bcd-filters__sel",
              onChange: reloadQueue
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.status, (o) => {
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
              modelValue: filters.qtype,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.qtype) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部类型",
              class: "bcd-filters__sel",
              onChange: reloadQueue
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.qtype, (o) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: o.value,
                    label: o.label,
                    value: o.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_switch, {
              modelValue: filters.mine,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.mine) = $event)),
              size: "small",
              "active-text": "我的待办",
              onChange: reloadQueue
            }, null, 8, ["modelValue"]),
            createElementVNode("div", _hoisted_29, [
              createVNode(_component_el_input, {
                modelValue: filters.keyword,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filters.keyword) = $event)),
                size: "small",
                clearable: "",
                placeholder: "单号 / 主题关键字",
                onInput: onKeyword,
                onKeydown: withKeys(reloadQueue, ["enter"])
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
            ])
          ]),
          createElementVNode("div", {
            ref_key: "queueBody",
            ref: queueBody,
            class: "bcd-col__body",
            tabindex: "0",
            onKeydown: [
              _cache[5] || (_cache[5] = withKeys(withModifiers($event => (stepRow(-1)), ["prevent"]), ["up"])),
              _cache[6] || (_cache[6] = withKeys(withModifiers($event => (stepRow(1)), ["prevent"]), ["down"]))
            ]
          }, [
            (queueLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_30, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                    return createElementVNode("div", {
                      key: 'qsk' + n,
                      class: "bcd-sk__row"
                    })
                  }), 64))
                ]))
              : (queueError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_31, [
                    createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Warning))
                      ]),
                      _: 1
                    }),
                    _cache[45] || (_cache[45] = createElementVNode("p", { class: "bcd-state__main" }, "队列加载失败", -1)),
                    createElementVNode("p", _hoisted_32, toDisplayString(queueError.value), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: reloadQueue
                    }, {
                      default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!consults.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_33, [
                      createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(Warning))
                        ]),
                        _: 1
                      }),
                      _cache[47] || (_cache[47] = createElementVNode("p", { class: "bcd-state__main" }, "当前筛选下没有咨询", -1)),
                      _cache[48] || (_cache[48] = createElementVNode("p", { class: "bcd-state__sub" }, "换一个问题类型或状态，或清除筛选看全部", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: clearFilters
                      }, {
                        default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock("ul", _hoisted_34, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(consults.value, (row) => {
                        return (openBlock(), createElementBlock("li", {
                          key: row.id,
                          class: normalizeClass(["bcd-card", ['bcd-card--' + toneOfConsult(row), { 'is-active': current.value && current.value.id === row.id }]]),
                          role: "option",
                          "aria-selected": current.value && current.value.id === row.id ? 'true' : 'false',
                          tabindex: "0",
                          onClick: $event => (selectConsult(row)),
                          onKeydown: withKeys($event => (selectConsult(row)), ["enter"])
                        }, [
                          createElementVNode("div", _hoisted_36, [
                            createElementVNode("span", {
                              class: "bcd-card__title",
                              title: row.consult_title
                            }, toDisplayString(row.consult_title || '未填写主题'), 9, _hoisted_37),
                            createElementVNode("span", _hoisted_38, toDisplayString(row.consult_no), 1)
                          ]),
                          createElementVNode("div", _hoisted_39, [
                            createElementVNode("span", {
                              class: normalizeClass(["bcd-tag", 'bcd-tag--' + toneOfConsult(row)])
                            }, toDisplayString(row.consult_status_name), 3),
                            createElementVNode("span", _hoisted_40, toDisplayString(row.question_type_name), 1),
                            (row.assigned_flag && row.consult_status_name === '待答复')
                              ? (openBlock(), createElementBlock("span", _hoisted_41, "已派单"))
                              : createCommentVNode("", true)
                          ]),
                          createElementVNode("div", _hoisted_42, [
                            createElementVNode("span", null, toDisplayString(row.ask_time || '—'), 1),
                            _cache[49] || (_cache[49] = createElementVNode("span", { class: "bcd-card__dot" }, "·", -1)),
                            createElementVNode("span", null, toDisplayString(row.reply_count) + " 条回复", 1),
                            _cache[50] || (_cache[50] = createElementVNode("span", { class: "bcd-card__grow" }, null, -1)),
                            (row.answer_user_name)
                              ? (openBlock(), createElementBlock("span", _hoisted_43, toDisplayString(row.answer_user_name), 1))
                              : createCommentVNode("", true)
                          ])
                        ], 42, _hoisted_35))
                      }), 128))
                    ]))
          ], 544),
          createElementVNode("div", _hoisted_44, [
            createVNode(_component_el_pagination, {
              "current-page": queuePage.value,
              "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((queuePage).value = $event)),
              "page-size": PER_PAGE,
              total: queueTotal.value,
              layout: "total, prev, pager, next",
              small: "",
              background: "",
              onCurrentChange: onQueuePage
            }, null, 8, ["current-page", "total"])
          ])
        ]),
        createElementVNode("section", _hoisted_45, [
          createElementVNode("div", _hoisted_46, [
            _cache[54] || (_cache[54] = createElementVNode("span", { class: "bcd-col__title" }, "会话流", -1)),
            (current.value)
              ? (openBlock(), createElementBlock("span", _hoisted_47, toDisplayString(current.value.consult_no), 1))
              : createCommentVNode("", true),
            (current.value)
              ? (openBlock(), createElementBlock("span", {
                  key: 1,
                  class: normalizeClass(["bcd-tag", 'bcd-tag--' + toneOfConsult(current.value)])
                }, toDisplayString(current.value.consult_status_name), 3))
              : createCommentVNode("", true),
            _cache[55] || (_cache[55] = createElementVNode("span", { class: "bcd-col__grow" }, null, -1)),
            (current.value)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 2,
                  size: "small",
                  disabled: !current.value,
                  onClick: _cache[8] || (_cache[8] = $event => (openConsultForm('view')))
                }, {
                  default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                    createTextVNode("查看", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]))
              : createCommentVNode("", true),
            (current.value)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 3,
                  size: "small",
                  disabled: !current.value,
                  onClick: _cache[9] || (_cache[9] = $event => (openConsultForm('edit')))
                }, {
                  default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                    createTextVNode("编辑", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]))
              : createCommentVNode("", true),
            (current.value)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 4,
                  size: "small",
                  disabled: sessionLoading.value,
                  onClick: loadSession
                }, {
                  default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                    createTextVNode("刷新会话", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_48, [
            (!current.value)
              ? (openBlock(), createElementBlock("div", _hoisted_49, [
                  createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[56] || (_cache[56] = createElementVNode("p", { class: "bcd-state__main" }, "请选择左侧一条咨询", -1)),
                  _cache[57] || (_cache[57] = createElementVNode("p", { class: "bcd-state__sub" }, "选中后这里显示问题正文、历次答复与办理动作", -1))
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  (sessionLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_50, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                          return createElementVNode("div", {
                            key: 'ssk' + n,
                            class: "bcd-sk__row bcd-sk__row--tall"
                          })
                        }), 64))
                      ]))
                    : (sessionError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_51, [
                          createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                            default: withCtx(() => [
                              createVNode(unref(Warning))
                            ]),
                            _: 1
                          }),
                          _cache[59] || (_cache[59] = createElementVNode("p", { class: "bcd-state__main" }, "会话加载失败", -1)),
                          createElementVNode("p", _hoisted_52, toDisplayString(sessionError.value), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: loadSession
                          }, {
                            default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                          createElementVNode("article", _hoisted_53, [
                            createElementVNode("div", _hoisted_54, [
                              createElementVNode("span", _hoisted_55, toDisplayString(session.question_type_name || '未分类'), 1),
                              createElementVNode("span", _hoisted_56, toDisplayString(session.asker_name || '未登记'), 1),
                              _cache[61] || (_cache[61] = createElementVNode("span", { class: "bcd-ask__dot" }, "·", -1)),
                              createElementVNode("span", _hoisted_57, toDisplayString(session.ask_time || '—'), 1),
                              _cache[62] || (_cache[62] = createElementVNode("span", { class: "bcd-ask__grow" }, null, -1)),
                              createElementVNode("span", _hoisted_58, [
                                _cache[60] || (_cache[60] = createTextVNode(" 满意度 ", -1)),
                                (num(session.satisfaction))
                                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(5, (n) => {
                                      return createElementVNode("b", {
                                        key: 'st' + n,
                                        class: normalizeClass({ 'is-on': n <= num(session.satisfaction) })
                                      }, "★", 2)
                                    }), 64))
                                  : (openBlock(), createElementBlock("span", _hoisted_59, "未评价"))
                              ])
                            ]),
                            createElementVNode("h3", _hoisted_60, toDisplayString(session.consult_title || '未填写主题'), 1),
                            createElementVNode("p", {
                              class: normalizeClass(["bcd-ask__body", { 'is-clamp': askClamped.value }])
                            }, toDisplayString(session.ask_content || '未填写问题内容'), 3),
                            (askLong.value)
                              ? (openBlock(), createElementBlock("button", {
                                  key: 0,
                                  type: "button",
                                  class: "bcd-ask__more",
                                  onClick: _cache[10] || (_cache[10] = $event => (askClamped.value = !askClamped.value))
                                }, toDisplayString(askClamped.value ? '展开全文' : '收起'), 1))
                              : createCommentVNode("", true)
                          ]),
                          (session.answer_user_name && current.value.consult_status_name === '待答复')
                            ? (openBlock(), createElementBlock("div", _hoisted_61, [
                                _cache[63] || (_cache[63] = createElementVNode("span", { class: "bcd-event__dot" }, null, -1)),
                                createTextVNode(" 已派单给 " + toDisplayString(session.answer_user_name) + " · " + toDisplayString(session.answer_time || '—') + " · 等待答复 ", 1)
                              ]))
                            : createCommentVNode("", true),
                          (session.consult_status_name === '已关闭')
                            ? (openBlock(), createElementBlock("div", _hoisted_62, [
                                _cache[64] || (_cache[64] = createElementVNode("span", { class: "bcd-event__dot" }, null, -1)),
                                createTextVNode(" 已归档关闭 · " + toDisplayString(session.answer_time || '—'), 1)
                              ]))
                            : createCommentVNode("", true),
                          (!replies.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_63, " 尚无答复 · 在下方回复框直接答复，发送后自动转「已答复」 "))
                            : (openBlock(), createElementBlock("div", _hoisted_64, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(replies.value, (r, idx) => {
                                  return (openBlock(), createElementBlock("div", {
                                    key: r.reply_id || 'r' + idx,
                                    class: normalizeClass(["bcd-bubble", { 'is-archived': r.is_archived === '1' }])
                                  }, [
                                    createElementVNode("div", _hoisted_65, [
                                      createElementVNode("span", _hoisted_66, toDisplayString(r.reply_user_name || '未登记'), 1),
                                      createElementVNode("span", _hoisted_67, toDisplayString(r.reply_type_name || '答复'), 1),
                                      createElementVNode("span", _hoisted_68, toDisplayString(r.reply_time || '—'), 1),
                                      (r.is_archived === '1')
                                        ? (openBlock(), createElementBlock("span", _hoisted_69, "已归档"))
                                        : createCommentVNode("", true),
                                      _cache[65] || (_cache[65] = createElementVNode("span", { class: "bcd-bubble__grow" }, null, -1)),
                                      createElementVNode("span", _hoisted_70, "#" + toDisplayString(r.reply_no), 1)
                                    ]),
                                    createElementVNode("p", _hoisted_71, toDisplayString(r.reply_content || '（空答复）'), 1)
                                  ], 2))
                                }), 128)),
                                (openBlock(true), createElementBlock(Fragment, null, renderList(pendingReplies.value, (p, pi) => {
                                  return (openBlock(), createElementBlock("div", {
                                    key: 'pd' + pi,
                                    class: "bcd-bubble bcd-bubble--pending"
                                  }, [
                                    createElementVNode("div", _hoisted_72, [
                                      createElementVNode("span", _hoisted_73, toDisplayString(p.user), 1),
                                      _cache[66] || (_cache[66] = createElementVNode("span", { class: "bcd-bubble__time" }, "发送中…", -1))
                                    ]),
                                    createElementVNode("p", _hoisted_74, toDisplayString(p.content), 1)
                                  ]))
                                }), 128))
                              ]))
                        ], 64))
                ], 64))
          ]),
          createElementVNode("div", _hoisted_75, [
            (consultClosed.value)
              ? (openBlock(), createElementBlock("div", _hoisted_76, "该咨询已关闭，如需继续请新生重新提问；此处不再接受答复。"))
              : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createElementVNode("div", _hoisted_77, [
                    _cache[67] || (_cache[67] = createElementVNode("span", { class: "bcd-composer__qlabel" }, "常用口径", -1)),
                    (openBlock(), createElementBlock(Fragment, null, renderList(quickPhrases, (q) => {
                      return createElementVNode("button", {
                        key: q,
                        type: "button",
                        class: "bcd-chip",
                        onClick: $event => (fillPhrase(q))
                      }, toDisplayString(q), 9, _hoisted_78)
                    }), 64))
                  ]),
                  createElementVNode("div", _hoisted_79, [
                    createVNode(_component_el_select, {
                      modelValue: replyType.value,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((replyType).value = $event)),
                      size: "small",
                      class: "bcd-composer__sel",
                      placeholder: "回复类型"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(options.reply_type, (o) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: o.value,
                            label: o.label,
                            value: o.value
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    createElementVNode("span", _hoisted_80, toDisplayString(replyContent.value.length) + "/2000", 1)
                  ]),
                  createVNode(_component_el_input, {
                    modelValue: replyContent.value,
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((replyContent).value = $event)),
                    type: "textarea",
                    rows: 3,
                    maxlength: "2000",
                    "show-word-limit": "",
                    resize: "none",
                    placeholder: "就地答复新生，Ctrl+Enter 发送",
                    onKeydown: withKeys(withModifiers(sendReply, ["ctrl","prevent"]), ["enter"])
                  }, null, 8, ["modelValue", "onKeydown"]),
                  createElementVNode("div", _hoisted_81, [
                    createVNode(_component_el_button, {
                      size: "small",
                      disabled: !replyContent.value.trim(),
                      onClick: _cache[13] || (_cache[13] = $event => (replyContent.value = ''))
                    }, {
                      default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                        createTextVNode("清空", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: openAssign,
                      disabled: !current.value
                    }, {
                      default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                        createTextVNode("派单", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: openArchive,
                      disabled: !current.value || !replies.value.length
                    }, {
                      default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                        createTextVNode("归档并关闭", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled"]),
                    _cache[72] || (_cache[72] = createElementVNode("span", { class: "bcd-composer__grow" }, null, -1)),
                    createVNode(_component_el_button, {
                      type: "primary",
                      size: "small",
                      loading: sending.value,
                      disabled: !canSend.value,
                      onClick: sendReply
                    }, {
                      default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                        createTextVNode("发送并转已答复", -1)
                      ]))]),
                      _: 1
                    }, 8, ["loading", "disabled"])
                  ])
                ], 64))
          ])
        ])
      ], 512), [
        [vShow, activeTab.value === 'consult']
      ]),
      withDirectives(createElementVNode("section", _hoisted_82, [
        createElementVNode("aside", _hoisted_83, [
          createElementVNode("div", _hoisted_84, [
            _cache[73] || (_cache[73] = createElementVNode("span", { class: "bcd-col__title" }, "异常队列", -1)),
            createElementVNode("span", _hoisted_85, toDisplayString(abTotal.value) + " 条 · 每页 8 条", 1),
            _cache[74] || (_cache[74] = createElementVNode("span", { class: "bcd-col__grow" }, null, -1)),
            createElementVNode("span", {
              class: normalizeClass(["bcd-col__pill", 'is-' + abQueueTone.value])
            }, toDisplayString(abQueuePill.value), 3)
          ]),
          createElementVNode("div", _hoisted_86, [
            createVNode(_component_el_select, {
              modelValue: abFilters.status,
              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((abFilters.status) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部状态",
              class: "bcd-filters__sel",
              onChange: reloadAbnormal
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.handle_status, (o) => {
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
              modelValue: abFilters.atype,
              "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((abFilters.atype) = $event)),
              size: "small",
              clearable: "",
              placeholder: "全部类型",
              class: "bcd-filters__sel",
              onChange: reloadAbnormal
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.abnormal_type, (o) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: o.value,
                    label: o.label,
                    value: o.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createElementVNode("div", _hoisted_87, [
              createVNode(_component_el_input, {
                modelValue: abFilters.keyword,
                "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((abFilters.keyword) = $event)),
                size: "small",
                clearable: "",
                placeholder: "编号 / 报到单 / 新生",
                onInput: onAbKeyword,
                onKeydown: withKeys(reloadAbnormal, ["enter"])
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
            ])
          ]),
          createElementVNode("div", {
            class: "bcd-col__body",
            tabindex: "0",
            onKeydown: [
              _cache[17] || (_cache[17] = withKeys(withModifiers($event => (stepAb(-1)), ["prevent"]), ["up"])),
              _cache[18] || (_cache[18] = withKeys(withModifiers($event => (stepAb(1)), ["prevent"]), ["down"]))
            ]
          }, [
            (abLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_88, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                    return createElementVNode("div", {
                      key: 'ask' + n,
                      class: "bcd-sk__row"
                    })
                  }), 64))
                ]))
              : (abError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_89, [
                    createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Warning))
                      ]),
                      _: 1
                    }),
                    _cache[76] || (_cache[76] = createElementVNode("p", { class: "bcd-state__main" }, "异常队列加载失败", -1)),
                    createElementVNode("p", _hoisted_90, toDisplayString(abError.value), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: reloadAbnormal
                    }, {
                      default: withCtx(() => [...(_cache[75] || (_cache[75] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!abnormals.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_91, [
                      createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(Warning))
                        ]),
                        _: 1
                      }),
                      _cache[78] || (_cache[78] = createElementVNode("p", { class: "bcd-state__main" }, "当前筛选下没有异常反馈", -1)),
                      _cache[79] || (_cache[79] = createElementVNode("p", { class: "bcd-state__sub" }, "换个处理状态或清除筛选", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: clearAbFilters
                      }, {
                        default: withCtx(() => [...(_cache[77] || (_cache[77] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock("ul", _hoisted_92, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(abnormals.value, (row) => {
                        return (openBlock(), createElementBlock("li", {
                          key: row.id,
                          class: normalizeClass(["bcd-card bcd-card--ab", ['bcd-card--' + toneOfAbnormal(row), { 'is-active': currentAb.value && currentAb.value.id === row.id }]]),
                          role: "option",
                          "aria-selected": currentAb.value && currentAb.value.id === row.id ? 'true' : 'false',
                          tabindex: "0",
                          onClick: $event => (selectAbnormal(row)),
                          onKeydown: withKeys($event => (selectAbnormal(row)), ["enter"])
                        }, [
                          createElementVNode("div", _hoisted_94, [
                            createElementVNode("span", {
                              class: "bcd-card__title",
                              title: row.abnormal_type_name
                            }, toDisplayString(row.abnormal_type_name || '未分类异常'), 9, _hoisted_95),
                            createElementVNode("span", _hoisted_96, toDisplayString(row.abnormal_no), 1)
                          ]),
                          createElementVNode("div", _hoisted_97, [
                            createElementVNode("span", {
                              class: normalizeClass(["bcd-tag", 'bcd-tag--' + toneOfAbnormal(row)])
                            }, toDisplayString(row.handle_status_name), 3),
                            (row.report_no)
                              ? (openBlock(), createElementBlock("span", _hoisted_98, toDisplayString(row.report_no), 1))
                              : (openBlock(), createElementBlock("span", _hoisted_99, "未关联报到单"))
                          ]),
                          createElementVNode("div", _hoisted_100, [
                            createElementVNode("span", null, toDisplayString(row.report_time || '—'), 1),
                            _cache[80] || (_cache[80] = createElementVNode("span", { class: "bcd-card__dot" }, "·", -1)),
                            createElementVNode("span", _hoisted_101, toDisplayString(row.student_name || '未知新生'), 1)
                          ])
                        ], 42, _hoisted_93))
                      }), 128))
                    ]))
          ], 32),
          createElementVNode("div", _hoisted_102, [
            createVNode(_component_el_pagination, {
              "current-page": abPage.value,
              "onUpdate:currentPage": _cache[19] || (_cache[19] = $event => ((abPage).value = $event)),
              "page-size": PER_PAGE,
              total: abTotal.value,
              layout: "total, prev, pager, next",
              small: "",
              background: "",
              onCurrentChange: onAbPage
            }, null, 8, ["current-page", "total"])
          ])
        ]),
        createElementVNode("section", _hoisted_103, [
          createElementVNode("div", _hoisted_104, [
            _cache[83] || (_cache[83] = createElementVNode("span", { class: "bcd-col__title" }, "异常详情", -1)),
            (currentAb.value)
              ? (openBlock(), createElementBlock("span", _hoisted_105, toDisplayString(currentAb.value.abnormal_no), 1))
              : createCommentVNode("", true),
            (currentAb.value)
              ? (openBlock(), createElementBlock("span", {
                  key: 1,
                  class: normalizeClass(["bcd-tag", 'bcd-tag--' + toneOfAbnormal(currentAb.value)])
                }, toDisplayString(currentAb.value.handle_status_name), 3))
              : createCommentVNode("", true),
            _cache[84] || (_cache[84] = createElementVNode("span", { class: "bcd-col__grow" }, null, -1)),
            (currentAb.value)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 2,
                  size: "small",
                  onClick: openAbnormalForm
                }, {
                  default: withCtx(() => [...(_cache[81] || (_cache[81] = [
                    createTextVNode("查看反馈", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true),
            (currentAb.value)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 3,
                  size: "small",
                  disabled: abDetailLoading.value,
                  onClick: loadAbnormalDetail
                }, {
                  default: withCtx(() => [...(_cache[82] || (_cache[82] = [
                    createTextVNode("刷新", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_106, [
            (!currentAb.value)
              ? (openBlock(), createElementBlock("div", _hoisted_107, [
                  createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[85] || (_cache[85] = createElementVNode("p", { class: "bcd-state__main" }, "请选择左侧一条异常反馈", -1)),
                  _cache[86] || (_cache[86] = createElementVNode("p", { class: "bcd-state__sub" }, "选中后可受理、办结并登记回访时间", -1))
                ]))
              : (abDetailLoading.value)
                ? (openBlock(), createElementBlock("div", _hoisted_108, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                      return createElementVNode("div", {
                        key: 'adsk' + n,
                        class: "bcd-sk__row bcd-sk__row--tall"
                      })
                    }), 64))
                  ]))
                : (abDetailError.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_109, [
                      createVNode(_component_el_icon, { class: "bcd-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(Warning))
                        ]),
                        _: 1
                      }),
                      _cache[88] || (_cache[88] = createElementVNode("p", { class: "bcd-state__main" }, "异常详情加载失败", -1)),
                      createElementVNode("p", _hoisted_110, toDisplayString(abDetailError.value), 1),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: loadAbnormalDetail
                      }, {
                        default: withCtx(() => [...(_cache[87] || (_cache[87] = [
                          createTextVNode("重试", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                      createElementVNode("div", _hoisted_111, [
                        createElementVNode("div", _hoisted_112, [
                          createElementVNode("span", _hoisted_113, toDisplayString(abDetail.abnormal_type_name || '未分类'), 1),
                          createElementVNode("span", _hoisted_114, "发生环节：" + toDisplayString(abDetail.happen_stage || '未填写'), 1)
                        ]),
                        createElementVNode("div", _hoisted_115, [
                          createElementVNode("span", null, "反馈人 " + toDisplayString(abDetail.reporter_name || '未登记'), 1),
                          _cache[89] || (_cache[89] = createElementVNode("span", { class: "bcd-abhead__dot" }, "·", -1)),
                          createElementVNode("span", null, toDisplayString(abDetail.report_time || '—'), 1),
                          _cache[90] || (_cache[90] = createElementVNode("span", { class: "bcd-abhead__grow" }, null, -1)),
                          (abDetail.report_id)
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "bcd-link",
                                onClick: openReportForm
                              }, "关联报到单 " + toDisplayString(abDetail.report_no || ''), 1))
                            : (openBlock(), createElementBlock("span", _hoisted_116, "未关联报到单"))
                        ])
                      ]),
                      createElementVNode("p", _hoisted_117, toDisplayString(abDetail.abnormal_desc || '未填写异常描述'), 1),
                      createElementVNode("div", _hoisted_118, [
                        _cache[91] || (_cache[91] = createElementVNode("div", { class: "bcd-photo__label" }, "现场照片", -1)),
                        (abDetail.attachment)
                          ? (openBlock(), createBlock(_component_el_image, {
                              key: 0,
                              class: "bcd-photo__img",
                              src: abDetail.attachment,
                              "preview-src-list": [abDetail.attachment],
                              fit: "cover",
                              "preview-teleported": ""
                            }, {
                              error: withCtx(() => [
                                createElementVNode("div", _hoisted_119, "照片不可预览 · " + toDisplayString(abDetail.attachment), 1)
                              ]),
                              _: 1
                            }, 8, ["src", "preview-src-list"]))
                          : (openBlock(), createElementBlock("div", _hoisted_120, "未上传现场照片"))
                      ]),
                      createElementVNode("div", _hoisted_121, [
                        _cache[92] || (_cache[92] = createElementVNode("span", { class: "bcd-types__label" }, "同类分布", -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(abTypeRows.value, (t, i) => {
                          return (openBlock(), createElementBlock("button", {
                            key: 'ab' + t.name,
                            type: "button",
                            class: normalizeClass(["bcd-types__chip", { 'is-on': abFilters.atype && abFilters.atype === typeIdOf(t.name, 'abnormal_type') }]),
                            onClick: $event => (toggleAbType(t))
                          }, [
                            createElementVNode("i", {
                              class: "bcd-types__dot",
                              style: normalizeStyle({ background: typeColors[i % typeColors.length] })
                            }, null, 4),
                            createTextVNode(" " + toDisplayString(t.name) + " " + toDisplayString(t.count), 1)
                          ], 10, _hoisted_122))
                        }), 128))
                      ]),
                      createElementVNode("section", _hoisted_123, [
                        createElementVNode("header", _hoisted_124, [
                          _cache[95] || (_cache[95] = createElementVNode("span", { class: "bcd-panel__title" }, "处置与回访", -1)),
                          createElementVNode("span", _hoisted_125, toDisplayString(abDetail.handle_status_name), 1),
                          _cache[96] || (_cache[96] = createElementVNode("span", { class: "bcd-panel__grow" }, null, -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            disabled: abDetail.handle_status_name !== '待受理',
                            loading: accepting.value,
                            onClick: acceptAbnormal
                          }, {
                            default: withCtx(() => [...(_cache[93] || (_cache[93] = [
                              createTextVNode("受理", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled", "loading"]),
                          createVNode(_component_el_button, {
                            size: "small",
                            disabled: abDetail.handle_status_name !== '处理中',
                            onClick: openClose
                          }, {
                            default: withCtx(() => [...(_cache[94] || (_cache[94] = [
                              createTextVNode("办结", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"])
                        ]),
                        createElementVNode("dl", _hoisted_126, [
                          createElementVNode("div", _hoisted_127, [
                            _cache[97] || (_cache[97] = createElementVNode("dt", null, "受理人", -1)),
                            createElementVNode("dd", null, toDisplayString(abDetail.handler_name || '未受理'), 1)
                          ]),
                          createElementVNode("div", _hoisted_128, [
                            _cache[98] || (_cache[98] = createElementVNode("dt", null, "处理结论", -1)),
                            createElementVNode("dd", null, toDisplayString(abDetail.handle_result || '—'), 1)
                          ]),
                          createElementVNode("div", _hoisted_129, [
                            _cache[99] || (_cache[99] = createElementVNode("dt", null, "回访时间", -1)),
                            createElementVNode("dd", null, toDisplayString(abDetail.revisit_time || '—'), 1)
                          ])
                        ])
                      ])
                    ], 64))
          ])
        ])
      ], 512), [
        [vShow, activeTab.value === 'abnormal']
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: consultFormOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((consultFormOpen).value = $event)),
      title: consultFormTitle.value,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bcd-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_130, toDisplayString(consultFormTitle.value) + " · 记录 " + toDisplayString(consultFormId.value) + " · 保存后返回本页刷新队列与会话", 1),
        (consultFormOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: consultFormPath.value,
              mode: consultFormMode.value,
              id: consultFormId.value,
              onSuccess: onConsultFormSuccess,
              onSwitchMode: onSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: abFormOpen.value,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((abFormOpen).value = $event)),
      title: "查看异常反馈",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bcd-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_131, "异常反馈 " + toDisplayString(abFormId.value) + " · 处置动作在本页，改字段请到生成表单页", 1),
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: "",
          class: "bcd-desc-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "反馈编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.abnormal_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "异常类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.abnormal_type_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "处理状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.handle_status_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "受理人" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.handler_name || '未受理'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "关联报到单",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.report_no || '未关联'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (abFormOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: abFormPath.value,
              mode: "view",
              id: abFormId.value,
              onSuccess: onAbFormSuccess
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: reportFormOpen.value,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((reportFormOpen).value = $event)),
      title: "查看报到单",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bcd-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_132, "关联报到单 " + toDisplayString(reportFormId.value) + " · 只读回看，不修改报到单", 1),
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: "",
          class: "bcd-desc-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "报到单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.report_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "新生姓名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.student_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "来源异常" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.abnormal_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "异常类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(abDetail.abnormal_type_name || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (reportFormOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: reportFormPath.value,
              mode: "view",
              id: reportFormId.value,
              onSuccess: _cache[22] || (_cache[22] = $event => (reportFormOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: assignOpen.value,
      "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((assignOpen).value = $event)),
      title: "派单给受理人",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bcd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[25] || (_cache[25] = $event => (assignOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[103] || (_cache[103] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: assigning.value,
          disabled: !assignee.value,
          onClick: confirmAssign
        }, {
          default: withCtx(() => [...(_cache[104] || (_cache[104] = [
            createTextVNode("确认派单", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_133, [
          createElementVNode("div", _hoisted_134, [
            _cache[100] || (_cache[100] = createElementVNode("span", { class: "bcd-form__label" }, "咨询单", -1)),
            createElementVNode("span", _hoisted_135, toDisplayString(current.value ? current.value.consult_no + ' · ' + current.value.consult_title : '—'), 1)
          ]),
          createElementVNode("div", _hoisted_136, [
            _cache[101] || (_cache[101] = createElementVNode("span", { class: "bcd-form__label" }, "受理人", -1)),
            createVNode(_component_el_select, {
              modelValue: assignee.value,
              "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((assignee).value = $event)),
              size: "small",
              placeholder: "选择辅导员 / 宿管员",
              class: "bcd-form__control"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.user, (u) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: u.value,
                    label: u.label,
                    value: u.value
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _cache[102] || (_cache[102] = createElementVNode("p", { class: "bcd-form__tip" }, "派单只写受理人并派生「已派单」标记，咨询状态仍为「待答复」；被派人可在「我的待办」筛到该单。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: archiveOpen.value,
      "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((archiveOpen).value = $event)),
      title: "归档并关闭咨询",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bcd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[28] || (_cache[28] = $event => (archiveOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[108] || (_cache[108] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: archiving.value,
          onClick: confirmArchive
        }, {
          default: withCtx(() => [...(_cache[109] || (_cache[109] = [
            createTextVNode("确认归档关闭", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_137, [
          createElementVNode("div", _hoisted_138, [
            _cache[105] || (_cache[105] = createElementVNode("span", { class: "bcd-form__label" }, "咨询单", -1)),
            createElementVNode("span", _hoisted_139, toDisplayString(current.value ? current.value.consult_no : '—'), 1)
          ]),
          createElementVNode("div", _hoisted_140, [
            _cache[106] || (_cache[106] = createElementVNode("span", { class: "bcd-form__label" }, "归档说明", -1)),
            createVNode(_component_el_input, {
              modelValue: archiveRemark.value,
              "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((archiveRemark).value = $event)),
              type: "textarea",
              rows: 3,
              maxlength: "200",
              "show-word-limit": "",
              placeholder: "如：已按迎新指南答复，新生确认无追问"
            }, null, 8, ["modelValue"])
          ]),
          _cache[107] || (_cache[107] = createElementVNode("p", { class: "bcd-form__tip" }, "归档会把该单全部回复置为已归档，并补一条「归档说明」回复，咨询状态转「已关闭」，不可再答复。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: closeOpen.value,
      "onUpdate:modelValue": _cache[33] || (_cache[33] = $event => ((closeOpen).value = $event)),
      title: "办结异常并登记回访",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bcd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[32] || (_cache[32] = $event => (closeOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[113] || (_cache[113] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: closing.value,
          disabled: !closeResult.value.trim(),
          onClick: confirmClose
        }, {
          default: withCtx(() => [...(_cache[114] || (_cache[114] = [
            createTextVNode("确认办结", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_141, [
          createElementVNode("div", _hoisted_142, [
            _cache[110] || (_cache[110] = createElementVNode("span", { class: "bcd-form__label" }, "异常编号", -1)),
            createElementVNode("span", _hoisted_143, toDisplayString(abDetail.abnormal_no || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_144, [
            _cache[111] || (_cache[111] = createElementVNode("span", { class: "bcd-form__label" }, "处理结论", -1)),
            createVNode(_component_el_input, {
              modelValue: closeResult.value,
              "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((closeResult).value = $event)),
              type: "textarea",
              rows: 3,
              maxlength: "300",
              "show-word-limit": "",
              placeholder: "写清处置结果与依据，办结必填"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_145, [
            _cache[112] || (_cache[112] = createElementVNode("span", { class: "bcd-form__label" }, "回访时间", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: closeRevisit.value,
              "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((closeRevisit).value = $event)),
              type: "datetime",
              size: "small",
              placeholder: "选择回访时间",
              format: "YYYY-MM-DD HH:mm",
              "value-format": "YYYY-MM-DD HH:mm:ss",
              class: "bcd-form__control"
            }, null, 8, ["modelValue"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4b778240"]]);

export { Page, Page as default };
