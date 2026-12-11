const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, Fragment, renderList, normalizeClass, createBlock, resolveDynamicComponent, normalizeStyle, createCommentVNode, Transition, withDirectives, vShow, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "smf-head" };
const _hoisted_2 = { class: "smf-head__title" };
const _hoisted_3 = { class: "smf-head__ops" };
const _hoisted_4 = { class: "smf-clock" };
const _hoisted_5 = {
  class: "smf-kpis",
  "aria-label": "我的反馈状态概览"
};
const _hoisted_6 = ["title", "onClick"];
const _hoisted_7 = { class: "smf-kpi__icon" };
const _hoisted_8 = { class: "smf-kpi__num" };
const _hoisted_9 = { class: "smf-kpi__label" };
const _hoisted_10 = { class: "smf-kpi__sub" };
const _hoisted_11 = {
  key: 0,
  class: "smf-metrics",
  "aria-label": "反馈口径"
};
const _hoisted_12 = { class: "smf-metrics__bars" };
const _hoisted_13 = ["title", "onClick"];
const _hoisted_14 = { class: "smf-mbar__name" };
const _hoisted_15 = { class: "smf-mbar__track" };
const _hoisted_16 = { class: "smf-mbar__num" };
const _hoisted_17 = { class: "smf-metrics__nums" };
const _hoisted_18 = { class: "smf-mnum" };
const _hoisted_19 = { class: "smf-mnum__val" };
const _hoisted_20 = { class: "smf-mnum" };
const _hoisted_21 = { class: "smf-mnum__val" };
const _hoisted_22 = {
  class: "smf-picker",
  "aria-label": "反馈记录切换"
};
const _hoisted_23 = { class: "smf-picker__filters" };
const _hoisted_24 = {
  class: "smf-chips",
  role: "group",
  "aria-label": "按状态筛选"
};
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "smf-picker__right" };
const _hoisted_27 = { class: "smf-picker__count" };
const _hoisted_28 = {
  class: "smf-picker__list",
  role: "listbox",
  "aria-label": "反馈记录"
};
const _hoisted_29 = ["aria-selected", "title", "onClick"];
const _hoisted_30 = { class: "smf-pill__no" };
const _hoisted_31 = { class: "smf-pill__type" };
const _hoisted_32 = { class: "smf-pill__tag" };
const _hoisted_33 = { class: "smf-pill__time" };
const _hoisted_34 = {
  key: 0,
  class: "smf-pill__none"
};
const _hoisted_35 = { class: "smf-picker__pager" };
const _hoisted_36 = {
  class: "smf-main",
  "aria-label": "我的反馈时间轴"
};
const _hoisted_37 = {
  key: 0,
  class: "smf-skel"
};
const _hoisted_38 = {
  key: 1,
  class: "smf-state smf-state--error"
};
const _hoisted_39 = { class: "smf-state__sub" };
const _hoisted_40 = {
  key: 2,
  class: "smf-state smf-state--error"
};
const _hoisted_41 = { class: "smf-state__sub" };
const _hoisted_42 = {
  key: 3,
  class: "smf-state smf-state--empty"
};
const _hoisted_43 = { class: "smf-state__main" };
const _hoisted_44 = { class: "smf-state__sub" };
const _hoisted_45 = { class: "smf-state__ops" };
const _hoisted_46 = {
  class: "smf-summary",
  "aria-label": "当前反馈摘要"
};
const _hoisted_47 = { class: "smf-summary__main" };
const _hoisted_48 = { class: "smf-summary__line" };
const _hoisted_49 = { class: "smf-summary__no" };
const _hoisted_50 = { class: "smf-summary__type" };
const _hoisted_51 = {
  key: 0,
  class: "smf-summary__stage"
};
const _hoisted_52 = { class: "smf-summary__desc" };
const _hoisted_53 = { class: "smf-summary__side" };
const _hoisted_54 = { class: "smf-summary__cell" };
const _hoisted_55 = { class: "smf-summary__cell" };
const _hoisted_56 = { class: "smf-summary__cell" };
const _hoisted_57 = { class: "smf-summary__ops" };
const _hoisted_58 = { class: "smf-tlbar" };
const _hoisted_59 = {
  id: "smf-tl",
  class: "smf-tl",
  "aria-label": "阶段时间轴"
};
const _hoisted_60 = ["id"];
const _hoisted_61 = { class: "smf-node__rail" };
const _hoisted_62 = ["aria-label", "onClick"];
const _hoisted_63 = {
  key: 0,
  class: "smf-node__line"
};
const _hoisted_64 = { class: "smf-node__body" };
const _hoisted_65 = { class: "smf-node__headrow" };
const _hoisted_66 = ["aria-expanded", "onClick"];
const _hoisted_67 = { class: "smf-node__name" };
const _hoisted_68 = { class: "smf-node__time" };
const _hoisted_69 = {
  key: 0,
  class: "smf-node__badge"
};
const _hoisted_70 = { class: "smf-node__panel" };
const _hoisted_71 = { class: "smf-block" };
const _hoisted_72 = { class: "smf-text" };
const _hoisted_73 = {
  key: 0,
  class: "smf-supps"
};
const _hoisted_74 = { class: "smf-supps__time" };
const _hoisted_75 = { class: "smf-supps__text" };
const _hoisted_76 = {
  key: 1,
  class: "smf-supps smf-supps--pending"
};
const _hoisted_77 = { class: "smf-supps__text" };
const _hoisted_78 = {
  key: 2,
  class: "smf-photos"
};
const _hoisted_79 = { class: "smf-photo__err" };
const _hoisted_80 = {
  key: 3,
  class: "smf-empty-inline"
};
const _hoisted_81 = { class: "smf-hintline" };
const _hoisted_82 = {
  key: 2,
  class: "smf-block"
};
const _hoisted_83 = {
  key: 0,
  class: "smf-text"
};
const _hoisted_84 = {
  key: 1,
  class: "smf-empty-inline"
};
const _hoisted_85 = { class: "smf-hintline" };
const _hoisted_86 = {
  key: 3,
  class: "smf-block"
};
const _hoisted_87 = { class: "smf-text" };
const _hoisted_88 = {
  key: 4,
  class: "smf-block"
};
const _hoisted_89 = {
  key: 0,
  class: "smf-text"
};
const _hoisted_90 = {
  key: 1,
  class: "smf-empty-inline"
};
const _hoisted_91 = { class: "smf-closebar" };
const _hoisted_92 = { class: "smf-closebar__meta" };
const _hoisted_93 = {
  key: 6,
  class: "smf-supp"
};
const _hoisted_94 = { class: "smf-supp__ops" };
const _hoisted_95 = { class: "smf-supp__tip" };
const _hoisted_96 = { class: "smf-dialog__hint" };
const _hoisted_97 = { class: "smf-dialog__hint" };
const perPage = 6;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { ArrowDown,
  ArrowRight,
  ChatLineSquare,
  CircleCheck,
  DocumentCopy,
  Loading,
  Picture,
  Plus,
  Refresh,
  Search,
  Tickets,
  View,
  Warning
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
  feedbacks: '/api/lc/data-service/lc_report_abnormal_6beil8_st_my_feedback_feedbacks',
  stats: '/api/lc/data-service/lc_report_abnormal_6beil8_st_my_feedback_stats',
  timeline: '/api/lc/data-service/lc_report_abnormal_6beil8_st_my_feedback_timeline',
  options: '/api/lc/data-service/lc_report_abnormal_6beil8_st_my_feedback_options',
  supplement: '/api/lc/data-service/lc_report_abnormal_6beil8_st_my_feedback_supplement'
};

const SPECIAL_TYPES = ['缓报需求', '退档申请'];

const operatorId = ref('');
const operatorName = ref('');
const updatedAt = ref('');

const page = ref(1);
const total = ref(0);
const rows = ref([]);
const listLoading = ref(false);
const listError = ref('');
let rowsSeq = 0;
let keywordTimer = null;

const filters = reactive({ status: '', atype: '', keyword: '' });

const stats = reactive({ total: 0, pending: 0, doing: 0, closed: 0, revisited: 0, avg_days: 0, type_rows: '', stage_rows: '' });

const typeOptions = ref([]);
const statusOptions = ref([]);

const selectedId = ref('');
const detail = ref({});
const detailLoading = ref(false);
const detailError = ref('');
let detailSeq = 0;

const nodeOpen = reactive({});
const foldStore = {};
const onlyCurrent = ref(true);
const focusIndex = ref(0);

const suppContent = ref('');
const suppSubmitting = ref(false);
const optimistic = ref([]);

const createOpen = ref(false);
const viewOpen = ref(false);
const reviewOpen = ref(false);
const reviewCtx = ref({});

const kpiCards = computed(() => [
  { key: 'total', label: '反馈总数', value: stats.total, status: '', tone: 'plain', icon: Tickets, sub: '本人在报到季的全部反馈', hint: '显示全部反馈' },
  { key: 'pending', label: '待受理', value: stats.pending, status: statusId('待受理'), tone: 'warn', icon: Warning, sub: '等待学工处受理', hint: '只看待受理' },
  { key: 'doing', label: '处理中', value: stats.doing, status: statusId('处理中'), tone: 'info', icon: Loading, sub: '已受理、现场处置中', hint: '只看处理中' },
  { key: 'closed', label: '已办结', value: stats.closed, status: statusId('已办结'), tone: 'ok', icon: CircleCheck, sub: '已出结论、可回访', hint: '只看已办结' }
]);

const typeBars = computed(() => {
  const list = parsePairs(stats.type_rows);
  const max = list.reduce((m, x) => Math.max(m, x.count), 0) || 1;
  return list.map((x) => ({
    name: x.name,
    count: x.count,
    value: typeId(x.name),
    pct: Math.round((x.count / (max)) * 100)
  }))
});

const avgDaysText = computed(() => {
  if (!stats.closed) return '—'
  const v = Number(stats.avg_days);
  return Number.isFinite(v) ? v.toFixed(1) : '—'
});

const summaryLine = computed(() => {
  const d = detail.value || {};
  const brief = String(d.abnormal_desc || '').split('【补充')[0].trim();
  return brief || '未填写异常描述'
});

const descParts = computed(() => {
  const text = String((detail.value || {}).abnormal_desc || '');
  const idx = text.indexOf('【补充');
  if (idx < 0) return { main: text.trim(), supplements: [] }
  const main = text.slice(0, idx).trim();
  const marks = [];
  const re = /【补充\s*([^】]*)】/g;
  let m = re.exec(text);
  while (m) {
    marks.push({ time: m[1], start: m.index, end: re.lastIndex });
    m = re.exec(text);
  }
  const supplements = marks.map((mk, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].start : text.length;
    return { time: mk.time, text: text.slice(mk.end, end).trim() }
  });
  return { main, supplements }
});

const photos = computed(() => {
  const raw = String((detail.value || {}).attachment || '');
  return raw ? raw.split(',').map((s) => s.trim()).filter(Boolean) : []
});

const suppDisabled = computed(() => {
  const d = detail.value || {};
  return !d.id || d.handle_status_name === '已办结'
});

const suppTip = computed(() => {
  if (!detail.value.id) return '先选择一条反馈'
  if (detail.value.handle_status_name === '已办结') return '已办结，不能补充'
  return '补充内容带时间追加，受理人可见'
});

const emptyMain = computed(() => {
  if (filters.status || filters.atype || filters.keyword) return '本筛选没有反馈'
  return '还没有反馈记录'
});

const emptySub = computed(() => {
  if (filters.status || filters.atype || filters.keyword) return '换个状态或关键词试试，也可以直接清除筛选'
  return '报到过程中遇到报到码、证件、床位、缓报、退档或系统操作问题，都可以在这里提交反馈'
});

const nodes = computed(() => buildNodes(detail.value));

const formPath = computed(() => resolvePath('/dynamic/lc_report_abnormal_6beil8/form'));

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

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}

function parsePairs(text) {
  return String(text || '')
    .split(';')
    .map((seg) => {
      const i = seg.lastIndexOf(':');
      if (i <= 0) return null
      return { name: seg.slice(0, i).trim(), count: num(seg.slice(i + 1)) }
    })
    .filter((x) => x && x.name)
}

function fmtNow() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}

function toneOf(name) {
  if (name === '待受理') return 'warn'
  if (name === '处理中') return 'info'
  if (name === '已办结') return 'ok'
  return 'plain'
}

function statusId(name) {
  const hit = statusOptions.value.find((s) => s.label === name);
  return hit ? hit.value : ''
}

function typeId(name) {
  const hit = typeOptions.value.find((t) => t.label === name);
  return hit ? hit.value : ''
}

async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

function buildNodes(row) {
  if (!row || !row.id) return []
  const status = row.handle_status_name || '待受理';
  const closed = status === '已办结';
  const doing = status === '处理中';
  const special = SPECIAL_TYPES.indexOf(row.abnormal_type_name) >= 0;
  const list = [
    {
      key: 'submit',
      title: '提交反馈',
      state: 'done',
      tone: 'ok',
      tag: '已提交',
      time: row.report_time,
      summary: '反馈已提交并进入受理队列'
    },
    {
      key: 'accept',
      title: '受理派单',
      state: closed || doing ? 'done' : 'current',
      tone: closed || doing ? 'ok' : 'warn',
      tag: closed || doing ? '已受理' : '待受理',
      time: '',
      summary: closed || doing ? '受理人：' + (row.handler_name || '未指派') : '等待学工处受理'
    },
    {
      key: 'handle',
      title: '现场处置',
      state: closed ? 'done' : doing ? 'current' : 'todo',
      tone: closed ? 'ok' : doing ? 'info' : 'plain',
      tag: closed ? '已处置' : doing ? '处理中' : '未开始',
      time: '',
      summary: row.handle_result ? String(row.handle_result).slice(0, 40) : '待受理人填写处置结论'
    }
  ];
  if (special) {
    list.push({
      key: 'approve',
      title: row.abnormal_type_name === '退档申请' ? '退档审批' : '缓报审批',
      state: closed ? 'done' : doing ? 'current' : 'todo',
      tone: closed ? 'ok' : doing ? 'info' : 'plain',
      tag: closed ? '已核定' : doing ? '核定中' : '待核定',
      time: '',
      summary: '随' + (row.abnormal_type_name === '退档申请' ? '退档' : '缓报') + '一并核定'
    });
  }
  list.push({
    key: 'close',
    title: '办结',
    state: closed ? 'done' : 'todo',
    tone: closed ? 'ok' : 'plain',
    tag: closed ? '已办结' : '待办结',
    time: '',
    summary: closed ? '处置结论已出具' : '前置阶段完成后办结'
  });
  if (closed) {
    list.push({
      key: 'revisit',
      title: '回访',
      state: row.revisit_time ? 'done' : 'todo',
      tone: row.revisit_time ? 'ok' : 'plain',
      tag: row.revisit_time ? '已回访' : '待回访',
      time: row.revisit_time || '',
      summary: row.revisit_time ? '受理人已完成回访' : '等待受理人回访'
    });
  }
  return list
}

function isOpen(node) {
  if (!node) return false
  if (node.state === 'current') return true
  if (Object.prototype.hasOwnProperty.call(nodeOpen, node.key)) return !!nodeOpen[node.key]
  if (node.state === 'done') return !onlyCurrent.value
  return false
}

function toggleNode(node, index) {
  if (!node) return
  focusIndex.value = index;
  if (node.state === 'current') {
    jumpTo(index);
    return
  }
  nodeOpen[node.key] = !isOpen(node);
}

function jumpTo(index) {
  focusIndex.value = index;
  const node = nodes.value[index];
  if (!node) return
  nextTick(() => {
    const el = document.getElementById('smf-node-' + node.key);
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
}

function onOnlyCurrentChange() {
  Object.keys(nodeOpen).forEach((k) => delete nodeOpen[k]);
}

function snapshotFold() {
  const snap = {};
  Object.keys(nodeOpen).forEach((k) => {
    snap[k] = nodeOpen[k];
  });
  return snap
}

function restoreFold(id) {
  Object.keys(nodeOpen).forEach((k) => delete nodeOpen[k]);
  const snap = foldStore[id];
  if (snap) Object.keys(snap).forEach((k) => { nodeOpen[k] = snap[k]; });
}

async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const user = (res && (res.user || (res.data && res.data.user))) || null;
    operatorId.value = user && user.id ? String(user.id) : '';
    operatorName.value = (user && (user.nickName || user.nick_name || user.userName)) || '';
  } catch (e) {
    operatorId.value = '';
    operatorName.value = '';
  }
}

async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const list = rowsOf(data);
    typeOptions.value = list.filter((x) => x.kind === 'atype');
    statusOptions.value = list.filter((x) => x.kind === 'status');
  } catch (e) {
    typeOptions.value = [];
    statusOptions.value = [];
  }
}

async function loadStats() {
  if (!operatorId.value) return
  try {
    const data = await callService(API.stats, { reporter: operatorId.value });
    const row = rowsOf(data)[0] || {};
    stats.total = num(row.total);
    stats.pending = num(row.pending);
    stats.doing = num(row.doing);
    stats.closed = num(row.closed);
    stats.revisited = num(row.revisited);
    stats.avg_days = num(row.avg_days);
    stats.type_rows = row.type_rows || '';
    stats.stage_rows = row.stage_rows || '';
  } catch (e) {
    stats.total = 0;
    stats.pending = 0;
    stats.doing = 0;
    stats.closed = 0;
    stats.revisited = 0;
    stats.avg_days = 0;
    stats.type_rows = '';
    stats.stage_rows = '';
  }
}

async function loadRows(keepSelection) {
  if (!operatorId.value) {
    rows.value = [];
    total.value = 0;
    listLoading.value = false;
    listError.value = '未识别登录人，请重新登录';
    return
  }
  const seq = ++rowsSeq;
  listLoading.value = true;
  listError.value = '';
  try {
    const data = await callService(API.feedbacks, {
      reporter: operatorId.value,
      status: filters.status,
      atype: filters.atype,
      keyword: filters.keyword.trim(),
      page: page.value,
      perPage: perPage
    });
    if (seq !== rowsSeq) return
    rows.value = rowsOf(data);
    total.value = totalOf(data);
    updatedAt.value = fmtNow();
    const keep = keepSelection && rows.value.some((r) => r.id === selectedId.value);
    if (!keep) {
      if (rows.value.length) {
        await selectRow(rows.value[0], false);
      } else {
        selectedId.value = '';
        detail.value = {};
      }
    }
  } catch (e) {
    if (seq !== rowsSeq) return
    rows.value = [];
    total.value = 0;
    listError.value = e.message || '反馈记录加载失败';
  } finally {
    if (seq === rowsSeq) listLoading.value = false;
  }
}

async function loadDetail(id) {
  if (!id || !operatorId.value) return
  const seq = ++detailSeq;
  detailLoading.value = true;
  detailError.value = '';
  try {
    const data = await callService(API.timeline, { id: id, reporter: operatorId.value });
    if (seq !== detailSeq) return
    const row = rowsOf(data)[0];
    if (!row) {
      detail.value = {};
      detailError.value = '该反馈不存在或无权查看';
    } else {
      detail.value = row;
      focusIndex.value = Math.max(0, buildNodes(row).findIndex((n) => n.state === 'current'));
    }
  } catch (e) {
    if (seq !== detailSeq) return
    detailError.value = e.message || '反馈时间轴加载失败';
  } finally {
    if (seq === detailSeq) detailLoading.value = false;
  }
}

async function selectRow(row, remember) {
  if (!row || !row.id) return
  if (remember !== false && selectedId.value) foldStore[selectedId.value] = snapshotFold();
  selectedId.value = row.id;
  optimistic.value = [];
  suppContent.value = '';
  restoreFold(row.id);
  await loadDetail(row.id);
}

async function reloadDetail() {
  if (!selectedId.value) {
    await loadRows(false);
    return
  }
  await loadDetail(selectedId.value);
}

async function refreshAll() {
  await Promise.all([loadStats(), loadRows(true)]);
  if (selectedId.value) await loadDetail(selectedId.value);
}

function onFilterChange() {
  page.value = 1;
  loadRows(false);
}

function onKeywordInput() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    page.value = 1;
    loadRows(false);
  }, 300);
}

function setStatus(value) {
  filters.status = filters.status === value ? '' : value;
  onFilterChange();
}

function toggleStatus(label) {
  const id = statusId(label);
  if (!id) return
  filters.status = filters.status === id ? '' : id;
  onFilterChange();
}

function toggleType(bar) {
  if (!bar.value) return
  filters.atype = filters.atype === bar.value ? '' : bar.value;
  onFilterChange();
}

function clearFilters() {
  filters.status = '';
  filters.atype = '';
  filters.keyword = '';
  page.value = 1;
  loadRows(false);
}

function onPageChange(p) {
  page.value = p;
  loadRows(false);
  nextTick(() => {
    const main = document.getElementById('smf-tl');
    if (main && main.scrollIntoView) main.scrollIntoView({ block: 'start' });
  });
}

async function submitSupplement() {
  const content = suppContent.value.trim();
  if (!content || suppDisabled.value || suppSubmitting.value) return
  try {
    await ElMessageBox.confirm(
      '补充内容会带当前时间追加到反馈描述，受理人与辅导员可见。确认提交？',
      '提交补充',
      { type: 'warning', confirmButtonText: '确认提交', cancelButtonText: '再改改' }
    );
  } catch (e) {
    return
  }
  const id = detail.value.id;
  suppSubmitting.value = true;
  optimistic.value = [content];
  try {
    const data = await callService(API.supplement, {
      id: id,
      reporter: operatorId.value,
      content: content
    });
    const affected = typeof data === 'number' ? data : num(data && data.affected);
    if (!affected) {
      optimistic.value = [];
      ElMessage.warning('未写入：该反馈可能已办结或无权限');
    } else {
      suppContent.value = '';
      ElMessage.success('补充已提交');
    }
    await Promise.all([loadDetail(id), loadRows(true), loadStats()]);
  } catch (e) {
    optimistic.value = [];
    ElMessage.error(e.message || '补充提交失败');
  } finally {
    suppSubmitting.value = false;
    optimistic.value = [];
  }
}

function openCreate() {
  createOpen.value = true;
}

async function onCreateSuccess() {
  createOpen.value = false;
  page.value = 1;
  await loadStats();
  await loadRows(false);
}

function openView() {
  if (!detail.value.id) return
  viewOpen.value = true;
}

function openReview() {
  reviewCtx.value = Object.assign({}, detail.value);
  reviewOpen.value = true;
}

async function copyNo(text) {
  const value = String(text || '');
  if (!value) return
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      ElMessage.success('编号已复制：' + value);
      return
    }
  } catch (e) {
    /* 落到提示兜底 */
  }
  ElMessage.info('复制失败，请手动选择编号：' + value);
}

function onKeydown(ev) {
  const key = ev.key;
  if (key === 'Escape') {
    createOpen.value = false;
    viewOpen.value = false;
    reviewOpen.value = false;
    return
  }
  if (createOpen.value || viewOpen.value || reviewOpen.value) return
  const list = rows.value;
  if (!list.length) return
  const idx = list.findIndex((r) => r.id === selectedId.value);
  if (key === 'ArrowRight' || key === 'ArrowLeft') {
    ev.preventDefault();
    const next = key === 'ArrowRight' ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
    selectRow(list[next]);
    return
  }
  if (key === 'ArrowUp' || key === 'ArrowDown') {
    ev.preventDefault();
    const nodesList = nodes.value;
    if (!nodesList.length) return
    const step = key === 'ArrowDown' ? 1 : -1;
    const nextIndex = Math.min(nodesList.length - 1, Math.max(0, focusIndex.value + step));
    jumpTo(nextIndex);
    return
  }
  if (key === 'Enter') {
    const node = nodes.value[focusIndex.value];
    if (node) {
      ev.preventDefault();
      toggleNode(node, focusIndex.value);
    }
  }
}

onMounted(async () => {
  await loadOperator();
  if (!operatorId.value) {
    detailError.value = '未识别登录人，请重新登录';
    return
  }
  await Promise.all([loadOptions(), loadStats()]);
  await loadRows(false);
});

onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_image = resolveComponent("el-image");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", {
    class: "smf",
    "data-page-archetype": "A9",
    tabindex: "0",
    onKeydown: onKeydown
  }, [
    createElementVNode("header", _hoisted_1, [
      createElementVNode("div", _hoisted_2, [
        _cache[13] || (_cache[13] = createElementVNode("h1", null, "我的反馈", -1)),
        createElementVNode("p", null, " 只显示本人（" + toDisplayString(operatorName.value || '当前登录人') + "）提交的报到异常反馈；时间轴按阶段回看， 当前节点可补充说明，办结后可去评价。 ", 1)
      ]),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "smf-btn smf-btn--ghost",
          loading: listLoading.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[14] || (_cache[14] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          class: "smf-btn smf-btn--main",
          type: "primary",
          onClick: openCreate
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Plus))
              ]),
              _: 1
            }),
            _cache[15] || (_cache[15] = createTextVNode("新建反馈 ", -1))
          ]),
          _: 1
        })
      ])
    ]),
    createElementVNode("section", _hoisted_5, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
        return (openBlock(), createElementBlock("button", {
          key: k.key,
          type: "button",
          class: normalizeClass(["smf-kpi", ['smf-kpi--' + k.tone, { 'is-active': k.status && filters.status === k.status }]]),
          title: k.hint,
          onClick: $event => (toggleStatus(k.label))
        }, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "smf-kpi__bar" }, null, -1)),
          createElementVNode("span", _hoisted_7, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(k.icon)))
              ]),
              _: 2
            }, 1024)
          ]),
          createElementVNode("span", _hoisted_8, toDisplayString(k.value), 1),
          createElementVNode("span", _hoisted_9, toDisplayString(k.label), 1),
          createElementVNode("span", _hoisted_10, toDisplayString(k.sub), 1)
        ], 10, _hoisted_6))
      }), 128))
    ]),
    (stats.total > 0)
      ? (openBlock(), createElementBlock("section", _hoisted_11, [
          createElementVNode("div", _hoisted_12, [
            _cache[17] || (_cache[17] = createElementVNode("span", { class: "smf-metrics__cap" }, "我的异常类型", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(typeBars.value, (b) => {
              return (openBlock(), createElementBlock("button", {
                key: b.name,
                type: "button",
                class: normalizeClass(["smf-mbar", { 'is-on': filters.atype === b.value }]),
                title: b.name + '：' + b.count + ' 条，占 ' + b.pct + '%',
                onClick: $event => (toggleType(b))
              }, [
                createElementVNode("span", _hoisted_14, toDisplayString(b.name), 1),
                createElementVNode("span", _hoisted_15, [
                  createElementVNode("span", {
                    class: "smf-mbar__fill",
                    style: normalizeStyle({ width: b.pct + '%' })
                  }, null, 4)
                ]),
                createElementVNode("span", _hoisted_16, toDisplayString(b.count), 1)
              ], 10, _hoisted_13))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_17, [
            createElementVNode("div", _hoisted_18, [
              createElementVNode("span", _hoisted_19, toDisplayString(avgDaysText.value), 1),
              _cache[18] || (_cache[18] = createElementVNode("span", { class: "smf-mnum__label" }, "平均回访间隔（天）", -1))
            ]),
            createElementVNode("div", _hoisted_20, [
              createElementVNode("span", _hoisted_21, toDisplayString(stats.revisited), 1),
              _cache[19] || (_cache[19] = createElementVNode("span", { class: "smf-mnum__label" }, "已回访", -1))
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_22, [
      createElementVNode("div", _hoisted_23, [
        createElementVNode("div", _hoisted_24, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["smf-chip", { 'is-on': filters.status === '' }]),
            onClick: _cache[0] || (_cache[0] = $event => (setStatus('')))
          }, "全部", 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(statusOptions.value, (s) => {
            return (openBlock(), createElementBlock("button", {
              key: s.value,
              type: "button",
              class: normalizeClass(["smf-chip", ['smf-chip--' + toneOf(s.label), { 'is-on': filters.status === s.value }]]),
              onClick: $event => (setStatus(s.value))
            }, toDisplayString(s.label), 11, _hoisted_25))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_26, [
          createVNode(_component_el_select, {
            modelValue: filters.atype,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.atype) = $event)),
            class: "smf-select",
            size: "small",
            placeholder: "全部异常类型",
            clearable: "",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (t) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: t.value,
                  label: t.label,
                  value: t.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.keyword) = $event)),
            class: "smf-search",
            size: "small",
            placeholder: "搜编号 / 描述",
            clearable: "",
            onInput: onKeywordInput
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
          createElementVNode("span", _hoisted_27, [
            _cache[20] || (_cache[20] = createTextVNode("共 ", -1)),
            createElementVNode("b", null, toDisplayString(total.value), 1),
            _cache[21] || (_cache[21] = createTextVNode(" 条", -1))
          ]),
          createVNode(_component_el_button, {
            class: "smf-btn smf-btn--text",
            size: "small",
            onClick: clearFilters
          }, {
            default: withCtx(() => [...(_cache[22] || (_cache[22] = [
              createTextVNode("清除筛选", -1)
            ]))]),
            _: 1
          })
        ])
      ]),
      createElementVNode("div", _hoisted_28, [
        (listLoading.value && !rows.value.length)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(4, (n) => {
              return createElementVNode("span", {
                key: n,
                class: "smf-pill smf-pill--skel"
              })
            }), 64))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
                return (openBlock(), createElementBlock("button", {
                  key: row.id,
                  type: "button",
                  role: "option",
                  class: normalizeClass(["smf-pill", ['smf-pill--' + toneOf(row.handle_status_name), { 'is-on': row.id === selectedId.value }]]),
                  "aria-selected": row.id === selectedId.value ? 'true' : 'false',
                  title: row.abnormal_no + ' · ' + row.abnormal_type_name,
                  onClick: $event => (selectRow(row))
                }, [
                  createElementVNode("span", _hoisted_30, toDisplayString(row.abnormal_no), 1),
                  createElementVNode("span", _hoisted_31, toDisplayString(row.abnormal_type_name), 1),
                  createElementVNode("span", _hoisted_32, toDisplayString(row.handle_status_name), 1),
                  createElementVNode("span", _hoisted_33, toDisplayString(row.report_time), 1)
                ], 10, _hoisted_29))
              }), 128)),
              (!rows.value.length)
                ? (openBlock(), createElementBlock("span", _hoisted_34, "本筛选没有反馈"))
                : createCommentVNode("", true)
            ], 64))
      ]),
      createElementVNode("div", _hoisted_35, [
        createVNode(_component_el_pagination, {
          layout: "total, prev, pager, next",
          total: total.value,
          "page-size": perPage,
          "current-page": page.value,
          small: "",
          background: "",
          onCurrentChange: onPageChange
        }, null, 8, ["total", "current-page"])
      ])
    ]),
    createElementVNode("main", _hoisted_36, [
      (detailLoading.value && !detail.value.id)
        ? (openBlock(), createElementBlock("div", _hoisted_37, [
            _cache[24] || (_cache[24] = createElementVNode("div", { class: "smf-skel__head" }, [
              createElementVNode("span", { class: "smf-skel__line smf-skel__line--title" })
            ], -1)),
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
              return createElementVNode("div", {
                key: n,
                class: "smf-skel__node"
              }, [...(_cache[23] || (_cache[23] = [
                createElementVNode("span", { class: "smf-skel__dot" }, null, -1),
                createElementVNode("span", { class: "smf-skel__line" }, null, -1)
              ]))])
            }), 64))
          ]))
        : (listError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_38, [
              createVNode(_component_el_icon, { class: "smf-state__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(Warning))
                ]),
                _: 1
              }),
              _cache[26] || (_cache[26] = createElementVNode("p", { class: "smf-state__main" }, "反馈记录加载失败", -1)),
              createElementVNode("p", _hoisted_39, toDisplayString(listError.value), 1),
              createVNode(_component_el_button, {
                class: "smf-btn smf-btn--main",
                size: "small",
                onClick: refreshAll
              }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (detailError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                createVNode(_component_el_icon, { class: "smf-state__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[28] || (_cache[28] = createElementVNode("p", { class: "smf-state__main" }, "反馈时间轴加载失败", -1)),
                createElementVNode("p", _hoisted_41, toDisplayString(detailError.value), 1),
                createVNode(_component_el_button, {
                  class: "smf-btn smf-btn--main",
                  size: "small",
                  onClick: reloadDetail
                }, {
                  default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!rows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_42, [
                  createVNode(_component_el_icon, { class: "smf-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(ChatLineSquare))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", _hoisted_43, toDisplayString(emptyMain.value), 1),
                  createElementVNode("p", _hoisted_44, toDisplayString(emptySub.value), 1),
                  createElementVNode("div", _hoisted_45, [
                    createVNode(_component_el_button, {
                      class: "smf-btn smf-btn--main",
                      size: "small",
                      onClick: openCreate
                    }, {
                      default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                        createTextVNode("新建反馈", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      class: "smf-btn smf-btn--ghost",
                      size: "small",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 4 }, [
                  createElementVNode("section", _hoisted_46, [
                    createElementVNode("div", _hoisted_47, [
                      createElementVNode("div", _hoisted_48, [
                        createElementVNode("span", _hoisted_49, toDisplayString(detail.value.abnormal_no || '—'), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["smf-tag", 'smf-tag--' + toneOf(detail.value.handle_status_name)])
                        }, toDisplayString(detail.value.handle_status_name || '待受理'), 3),
                        createElementVNode("span", _hoisted_50, toDisplayString(detail.value.abnormal_type_name || '未分类'), 1),
                        (detail.value.happen_stage_name)
                          ? (openBlock(), createElementBlock("span", _hoisted_51, "发生环节：" + toDisplayString(detail.value.happen_stage_name), 1))
                          : createCommentVNode("", true)
                      ]),
                      createElementVNode("p", _hoisted_52, toDisplayString(summaryLine.value), 1)
                    ]),
                    createElementVNode("div", _hoisted_53, [
                      createElementVNode("div", _hoisted_54, [
                        createElementVNode("b", null, toDisplayString(detail.value.report_time || '—'), 1),
                        _cache[31] || (_cache[31] = createElementVNode("span", null, "提交时间", -1))
                      ]),
                      createElementVNode("div", _hoisted_55, [
                        createElementVNode("b", null, toDisplayString(detail.value.handler_name || '未指派'), 1),
                        _cache[32] || (_cache[32] = createElementVNode("span", null, "受理人", -1))
                      ]),
                      createElementVNode("div", _hoisted_56, [
                        createElementVNode("b", null, toDisplayString(detail.value.days_open || 0) + " 天", 1),
                        _cache[33] || (_cache[33] = createElementVNode("span", null, "已历时", -1))
                      ]),
                      createElementVNode("div", _hoisted_57, [
                        createVNode(_component_el_button, {
                          class: "smf-btn smf-btn--text",
                          size: "small",
                          onClick: _cache[3] || (_cache[3] = $event => (copyNo(detail.value.abnormal_no)))
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(DocumentCopy))
                              ]),
                              _: 1
                            }),
                            _cache[34] || (_cache[34] = createTextVNode("复制编号 ", -1))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_button, {
                          class: "smf-btn smf-btn--ghost",
                          size: "small",
                          onClick: openView
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(View))
                              ]),
                              _: 1
                            }),
                            _cache[35] || (_cache[35] = createTextVNode("查看反馈单 ", -1))
                          ]),
                          _: 1
                        })
                      ])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_58, [
                    _cache[36] || (_cache[36] = createElementVNode("span", { class: "smf-tlbar__title" }, "处置进度", -1)),
                    _cache[37] || (_cache[37] = createElementVNode("span", { class: "smf-tlbar__hint" }, "已完成阶段默认折叠，当前阶段常展开；点节点头可展开回看", -1)),
                    createVNode(_component_el_switch, {
                      modelValue: onlyCurrent.value,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((onlyCurrent).value = $event)),
                      class: "smf-tlbar__switch",
                      size: "small",
                      "active-text": "只看当前",
                      onChange: onOnlyCurrentChange
                    }, null, 8, ["modelValue"])
                  ]),
                  createElementVNode("section", _hoisted_59, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(nodes.value, (n, i) => {
                      return (openBlock(), createElementBlock("article", {
                        id: 'smf-node-' + n.key,
                        key: n.key,
                        class: normalizeClass(["smf-node", ['is-' + n.state, { 'is-open': isOpen(n), 'is-focus': focusIndex.value === i }]])
                      }, [
                        createElementVNode("div", _hoisted_61, [
                          createElementVNode("button", {
                            type: "button",
                            class: normalizeClass(["smf-node__dot", 'dot--' + n.tone]),
                            "aria-label": '跳到阶段 ' + n.title,
                            onClick: $event => (jumpTo(i))
                          }, null, 10, _hoisted_62),
                          (i < nodes.value.length - 1)
                            ? (openBlock(), createElementBlock("span", _hoisted_63))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", _hoisted_64, [
                          createElementVNode("div", _hoisted_65, [
                            createElementVNode("button", {
                              type: "button",
                              class: "smf-node__head",
                              "aria-expanded": isOpen(n) ? 'true' : 'false',
                              onClick: $event => (toggleNode(n, i))
                            }, [
                              createElementVNode("span", _hoisted_67, toDisplayString(n.title), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["smf-tag", 'smf-tag--' + n.tone])
                              }, toDisplayString(n.tag), 3),
                              createElementVNode("span", _hoisted_68, toDisplayString(n.time || '时间未登记'), 1),
                              (n.state === 'current')
                                ? (openBlock(), createElementBlock("span", _hoisted_69, "当前步骤"))
                                : createCommentVNode("", true),
                              createVNode(_component_el_icon, { class: "smf-node__chev" }, {
                                default: withCtx(() => [
                                  (isOpen(n))
                                    ? (openBlock(), createBlock(unref(ArrowDown), { key: 0 }))
                                    : (openBlock(), createBlock(unref(ArrowRight), { key: 1 }))
                                ]),
                                _: 2
                              }, 1024)
                            ], 8, _hoisted_66),
                            (n.key === 'close' && detail.value.handle_status_name === '已办结')
                              ? (openBlock(), createElementBlock("button", {
                                  key: 0,
                                  type: "button",
                                  class: "smf-node__eval",
                                  onClick: openReview
                                }, "去评价"))
                              : createCommentVNode("", true)
                          ]),
                          createVNode(Transition, { name: "smf-fold" }, {
                            default: withCtx(() => [
                              withDirectives(createElementVNode("div", _hoisted_70, [
                                (n.key === 'submit')
                                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                      createVNode(_component_el_descriptions, {
                                        column: 2,
                                        size: "small",
                                        border: "",
                                        class: "smf-desc"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_descriptions_item, { label: "异常类型" }, {
                                            default: withCtx(() => [
                                              createTextVNode(toDisplayString(detail.value.abnormal_type_name || '未分类'), 1)
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_el_descriptions_item, { label: "发生环节" }, {
                                            default: withCtx(() => [
                                              createTextVNode(toDisplayString(detail.value.happen_stage_name || '未登记'), 1)
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_el_descriptions_item, { label: "提交时间" }, {
                                            default: withCtx(() => [
                                              createTextVNode(toDisplayString(detail.value.report_time || '时间未登记'), 1)
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_el_descriptions_item, { label: "现场照片" }, {
                                            default: withCtx(() => [
                                              createTextVNode(toDisplayString(photos.value.length) + " 张", 1)
                                            ]),
                                            _: 1
                                          })
                                        ]),
                                        _: 1
                                      }),
                                      createElementVNode("div", _hoisted_71, [
                                        _cache[40] || (_cache[40] = createElementVNode("h4", null, "异常描述", -1)),
                                        createElementVNode("p", _hoisted_72, toDisplayString(descParts.value.main || '未填写描述'), 1),
                                        (descParts.value.supplements.length)
                                          ? (openBlock(), createElementBlock("ul", _hoisted_73, [
                                              (openBlock(true), createElementBlock(Fragment, null, renderList(descParts.value.supplements, (s, si) => {
                                                return (openBlock(), createElementBlock("li", {
                                                  key: 's' + si
                                                }, [
                                                  createElementVNode("span", _hoisted_74, "补充 " + toDisplayString(s.time), 1),
                                                  createElementVNode("span", _hoisted_75, toDisplayString(s.text), 1)
                                                ]))
                                              }), 128))
                                            ]))
                                          : createCommentVNode("", true),
                                        (optimistic.value.length)
                                          ? (openBlock(), createElementBlock("ul", _hoisted_76, [
                                              (openBlock(true), createElementBlock(Fragment, null, renderList(optimistic.value, (s, oi) => {
                                                return (openBlock(), createElementBlock("li", {
                                                  key: 'o' + oi
                                                }, [
                                                  _cache[38] || (_cache[38] = createElementVNode("span", { class: "smf-supps__time" }, "补充 · 发送中", -1)),
                                                  createElementVNode("span", _hoisted_77, toDisplayString(s), 1)
                                                ]))
                                              }), 128))
                                            ]))
                                          : createCommentVNode("", true),
                                        (photos.value.length)
                                          ? (openBlock(), createElementBlock("div", _hoisted_78, [
                                              (openBlock(true), createElementBlock(Fragment, null, renderList(photos.value, (p, pi) => {
                                                return (openBlock(), createBlock(_component_el_image, {
                                                  key: 'p' + pi,
                                                  class: "smf-photo",
                                                  src: p,
                                                  "preview-src-list": photos.value,
                                                  "initial-index": pi,
                                                  fit: "cover"
                                                }, {
                                                  error: withCtx(() => [
                                                    createElementVNode("span", _hoisted_79, [
                                                      createVNode(_component_el_icon, null, {
                                                        default: withCtx(() => [
                                                          createVNode(unref(Picture))
                                                        ]),
                                                        _: 1
                                                      }),
                                                      _cache[39] || (_cache[39] = createTextVNode("照片不可预览", -1))
                                                    ])
                                                  ]),
                                                  _: 1
                                                }, 8, ["src", "preview-src-list", "initial-index"]))
                                              }), 128))
                                            ]))
                                          : (openBlock(), createElementBlock("p", _hoisted_80, "未上传现场照片"))
                                      ])
                                    ], 64))
                                  : (n.key === 'accept')
                                    ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                        createVNode(_component_el_descriptions, {
                                          column: 2,
                                          size: "small",
                                          border: "",
                                          class: "smf-desc"
                                        }, {
                                          default: withCtx(() => [
                                            createVNode(_component_el_descriptions_item, { label: "受理人" }, {
                                              default: withCtx(() => [
                                                createTextVNode(toDisplayString(detail.value.handler_name || '未指派'), 1)
                                              ]),
                                              _: 1
                                            }),
                                            createVNode(_component_el_descriptions_item, { label: "受理状态" }, {
                                              default: withCtx(() => [
                                                createTextVNode(toDisplayString(n.state === 'done' ? '已受理' : '待受理'), 1)
                                              ]),
                                              _: 2
                                            }, 1024)
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createElementVNode("p", _hoisted_81, toDisplayString(n.state === 'done' ? '受理时间由学工处记录，本页不回填时刻。' : '等待学工处受理；受理后本节点变为已完成。'), 1)
                                      ], 64))
                                    : (n.key === 'handle')
                                      ? (openBlock(), createElementBlock("div", _hoisted_82, [
                                          _cache[41] || (_cache[41] = createElementVNode("h4", null, "处置结论", -1)),
                                          (detail.value.handle_result)
                                            ? (openBlock(), createElementBlock("p", _hoisted_83, toDisplayString(detail.value.handle_result), 1))
                                            : (openBlock(), createElementBlock("p", _hoisted_84, "待受理人填写处置结论")),
                                          createElementVNode("p", _hoisted_85, "受理人：" + toDisplayString(detail.value.handler_name || '未指派') + " · 原始描述见「提交反馈」节点", 1)
                                        ]))
                                      : (n.key === 'approve')
                                        ? (openBlock(), createElementBlock("div", _hoisted_86, [
                                            createElementVNode("h4", null, toDisplayString(n.title), 1),
                                            createElementVNode("p", _hoisted_87, " 该反馈类型为「" + toDisplayString(detail.value.abnormal_type_name) + "」，需随" + toDisplayString(detail.value.abnormal_type_name === '退档申请' ? '退档' : '缓报') + "一并核定； 当前状态：" + toDisplayString(n.state === 'done' ? '已核定' : '待核定') + "。 ", 1),
                                            _cache[42] || (_cache[42] = createElementVNode("p", { class: "smf-hintline" }, "审批结论体现在办结节点的处置结论中，本页不重复展示。", -1))
                                          ]))
                                        : (n.key === 'close')
                                          ? (openBlock(), createElementBlock("div", _hoisted_88, [
                                              _cache[44] || (_cache[44] = createElementVNode("h4", null, "处置结论", -1)),
                                              (detail.value.handle_result)
                                                ? (openBlock(), createElementBlock("p", _hoisted_89, toDisplayString(detail.value.handle_result), 1))
                                                : (openBlock(), createElementBlock("p", _hoisted_90, "待受理人填写处置结论")),
                                              createElementVNode("div", _hoisted_91, [
                                                createElementVNode("span", _hoisted_92, "受理人：" + toDisplayString(detail.value.handler_name || '未指派'), 1),
                                                (detail.value.handle_status_name === '已办结')
                                                  ? (openBlock(), createBlock(_component_el_button, {
                                                      key: 0,
                                                      class: "smf-btn smf-btn--ok",
                                                      size: "small",
                                                      onClick: openReview
                                                    }, {
                                                      default: withCtx(() => [
                                                        createVNode(_component_el_icon, null, {
                                                          default: withCtx(() => [
                                                            createVNode(unref(CircleCheck))
                                                          ]),
                                                          _: 1
                                                        }),
                                                        _cache[43] || (_cache[43] = createTextVNode("去评价 ", -1))
                                                      ]),
                                                      _: 1
                                                    }))
                                                  : createCommentVNode("", true)
                                              ])
                                            ]))
                                          : (n.key === 'revisit')
                                            ? (openBlock(), createElementBlock(Fragment, { key: 5 }, [
                                                createVNode(_component_el_descriptions, {
                                                  column: 2,
                                                  size: "small",
                                                  border: "",
                                                  class: "smf-desc"
                                                }, {
                                                  default: withCtx(() => [
                                                    createVNode(_component_el_descriptions_item, { label: "回访时间" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode(toDisplayString(detail.value.revisit_time || '待回访'), 1)
                                                      ]),
                                                      _: 1
                                                    }),
                                                    createVNode(_component_el_descriptions_item, { label: "回访人" }, {
                                                      default: withCtx(() => [
                                                        createTextVNode(toDisplayString(detail.value.handler_name || '未指派'), 1)
                                                      ]),
                                                      _: 1
                                                    })
                                                  ]),
                                                  _: 1
                                                }),
                                                _cache[45] || (_cache[45] = createElementVNode("p", { class: "smf-hintline" }, "回访由受理人在办结后完成；回访记录只读。", -1))
                                              ], 64))
                                            : createCommentVNode("", true),
                                (n.state === 'current')
                                  ? (openBlock(), createElementBlock("div", _hoisted_93, [
                                      _cache[48] || (_cache[48] = createElementVNode("h4", { class: "smf-supp__cap" }, "补充说明", -1)),
                                      createVNode(_component_el_input, {
                                        modelValue: suppContent.value,
                                        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((suppContent).value = $event)),
                                        type: "textarea",
                                        rows: 3,
                                        maxlength: "300",
                                        "show-word-limit": "",
                                        placeholder: "补充现场情况、照片说明或时间诉求（≤300 字），提交后带时间追加到反馈描述",
                                        disabled: suppDisabled.value
                                      }, null, 8, ["modelValue", "disabled"]),
                                      createElementVNode("div", _hoisted_94, [
                                        createElementVNode("span", _hoisted_95, toDisplayString(suppTip.value), 1),
                                        createVNode(_component_el_button, {
                                          class: "smf-btn smf-btn--main",
                                          size: "small",
                                          loading: suppSubmitting.value,
                                          disabled: suppDisabled.value || !suppContent.value.trim(),
                                          onClick: submitSupplement
                                        }, {
                                          default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                            createTextVNode("提交补充", -1)
                                          ]))]),
                                          _: 1
                                        }, 8, ["loading", "disabled"]),
                                        createVNode(_component_el_button, {
                                          class: "smf-btn smf-btn--text",
                                          size: "small",
                                          disabled: suppSubmitting.value,
                                          onClick: _cache[6] || (_cache[6] = $event => (suppContent.value = ''))
                                        }, {
                                          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                                            createTextVNode("清空", -1)
                                          ]))]),
                                          _: 1
                                        }, 8, ["disabled"])
                                      ])
                                    ]))
                                  : createCommentVNode("", true)
                              ], 512), [
                                [vShow, isOpen(n)]
                              ])
                            ]),
                            _: 2
                          }, 1024)
                        ])
                      ], 10, _hoisted_60))
                    }), 128))
                  ])
                ], 64))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: createOpen.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((createOpen).value = $event)),
      title: "新建反馈",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smf-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_96, " 提交后回到本页并刷新记录条；异常类型为六类之一，异常描述必填，可附现场照片。 当前登录人：" + toDisplayString(operatorName.value || operatorId.value || '未识别') + "（反馈人请选择本人）。 ", 1),
        (createOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: "add",
              onSuccess: onCreateSuccess
            }, null, 8, ["path"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: viewOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((viewOpen).value = $event)),
      title: "查看反馈单",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smf-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_97, " 记录 " + toDisplayString(detail.value.abnormal_no || '—') + " · 只读回看；补充说明与评价入口在本页时间轴上操作。 ", 1),
        (viewOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: "view",
              id: detail.value.id,
              onSuccess: _cache[8] || (_cache[8] = $event => (viewOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: reviewOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((reviewOpen).value = $event)),
      title: "去评价",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smf-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "smf-btn smf-btn--ghost",
          size: "small",
          onClick: _cache[10] || (_cache[10] = $event => (reviewOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[49] || (_cache[49] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "smf-btn smf-btn--main",
          size: "small",
          onClick: _cache[11] || (_cache[11] = $event => (copyNo(reviewCtx.value.abnormal_no)))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(DocumentCopy))
              ]),
              _: 1
            }),
            _cache[50] || (_cache[50] = createTextVNode("复制编号 ", -1))
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          size: "small",
          border: "",
          class: "smf-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "反馈编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(reviewCtx.value.abnormal_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "异常类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(reviewCtx.value.abnormal_type_name || '未分类'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "处置结论" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(reviewCtx.value.handle_result || '暂未填写结论'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "回访时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(reviewCtx.value.revisit_time || '待回访'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[51] || (_cache[51] = createElementVNode("p", { class: "smf-review__note" }, " 报到服务评价由新生服务端「我的评价」承载（本应用该页尚未开发）。请复制反馈编号，在「我的评价」新建评价时填入备注， 本页不写评价表、也不代建评价单。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 32))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b8dc3cd4"]]);

export { Page, Page as default };
