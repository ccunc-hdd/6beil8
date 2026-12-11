const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, createBlock, Fragment, renderList, normalizeClass, withKeys, withModifiers, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "atd",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "atd-grid" };
const _hoisted_3 = { class: "atd-col atd-col--left" };
const _hoisted_4 = { class: "atd-col__head atd-head" };
const _hoisted_5 = { class: "atd-head__main" };
const _hoisted_6 = { class: "atd-head__meta" };
const _hoisted_7 = { class: "atd-col__body" };
const _hoisted_8 = { class: "atd-sec" };
const _hoisted_9 = {
  key: 0,
  class: "atd-state atd-state--sm"
};
const _hoisted_10 = {
  key: 1,
  class: "atd-state atd-state--sm atd-state--error"
};
const _hoisted_11 = { class: "atd-sec" };
const _hoisted_12 = { class: "atd-chips" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "atd-sec atd-sec--list" };
const _hoisted_15 = { class: "atd-sec__label" };
const _hoisted_16 = { class: "atd-sec__hint" };
const _hoisted_17 = {
  key: 0,
  class: "atd-list"
};
const _hoisted_18 = {
  key: 1,
  class: "atd-state atd-state--error"
};
const _hoisted_19 = {
  key: 2,
  class: "atd-state"
};
const _hoisted_20 = {
  key: 3,
  class: "atd-list"
};
const _hoisted_21 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_22 = { class: "atd-card__top" };
const _hoisted_23 = { class: "atd-card__no" };
const _hoisted_24 = ["title"];
const _hoisted_25 = { class: "atd-card__foot" };
const _hoisted_26 = { class: "atd-card__time" };
const _hoisted_27 = { class: "atd-col__foot" };
const _hoisted_28 = { class: "atd-col atd-col--right" };
const _hoisted_29 = { class: "atd-col__head atd-op" };
const _hoisted_30 = {
  key: 0,
  class: "atd-op__title"
};
const _hoisted_31 = ["title"];
const _hoisted_32 = { class: "atd-op__no" };
const _hoisted_33 = {
  key: 0,
  class: "atd-op__dirty"
};
const _hoisted_34 = {
  key: 1,
  class: "atd-op__saved"
};
const _hoisted_35 = {
  key: 1,
  class: "atd-op__title atd-op__title--empty"
};
const _hoisted_36 = { class: "atd-op__actions" };
const _hoisted_37 = { class: "atd-col__body atd-right" };
const _hoisted_38 = { class: "atd-panel" };
const _hoisted_39 = { class: "atd-panel__head" };
const _hoisted_40 = {
  key: 0,
  class: "atd-state atd-state--panel"
};
const _hoisted_41 = { class: "atd-form__grid" };
const _hoisted_42 = {
  key: 0,
  class: "atd-fi__err"
};
const _hoisted_43 = {
  key: 0,
  class: "atd-fi__err"
};
const _hoisted_44 = { class: "atd-panel" };
const _hoisted_45 = { class: "atd-panel__head" };
const _hoisted_46 = { class: "atd-trial__bar" };
const _hoisted_47 = { class: "atd-trial__obj" };
const _hoisted_48 = {
  key: 0,
  class: "atd-trial__hint"
};
const _hoisted_49 = {
  key: 1,
  class: "atd-trial__stale"
};
const _hoisted_50 = {
  key: 0,
  class: "atd-state atd-state--panel"
};
const _hoisted_51 = {
  key: 1,
  class: "atd-state atd-state--panel atd-state--error"
};
const _hoisted_52 = {
  key: 2,
  class: "atd-state atd-state--panel"
};
const _hoisted_53 = { class: "atd-totals" };
const _hoisted_54 = { class: "atd-trial__foot" };
const _hoisted_55 = { class: "atd-panel" };
const _hoisted_56 = { class: "atd-panel__head" };
const _hoisted_57 = {
  key: 0,
  class: "atd-state atd-state--panel"
};
const _hoisted_58 = { class: "atd-tl__row" };
const _hoisted_59 = { class: "atd-tl__what" };
const _hoisted_60 = { class: "atd-tl__who" };
const _hoisted_61 = { class: "atd-dw" };
const _hoisted_62 = { class: "atd-dw__head" };
const _hoisted_63 = { class: "atd-dw__no" };
const _hoisted_64 = {
  key: 0,
  class: "atd-fi__err"
};
const _hoisted_65 = {
  key: 0,
  class: "atd-fi__err"
};
const _hoisted_66 = {
  key: 0,
  class: "atd-fi__err"
};
const _hoisted_67 = {
  key: 0,
  class: "atd-fi__err"
};
const _hoisted_68 = {
  key: 0,
  class: "atd-fi__err"
};
const _hoisted_69 = { class: "atd-dw__foot" };
const _hoisted_70 = { class: "atd-tl__row" };
const _hoisted_71 = { class: "atd-tl__what" };
const _hoisted_72 = { class: "atd-tl__who" };
const TABLE = 'lc_stat_topic_6beil8';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { CircleClose, Clock, DataAnalysis, InfoFilled, Plus, Refresh, Warning  } = window.ElementPlusIconsVue || {};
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


const SAVE_API = '/lowCode/data/' + TABLE;
const API = {
  tree: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_tree',
  list: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_list',
  options: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_options',
  trialReport: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_trial_report',
  trialStudy: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_trial_study',
  trialBed: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_trial_bed',
  nextNo: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_next_no',
  now: '/api/lc/data-service/lc_stat_topic_6beil8_an_topic_desk_now'
};

const perPage = ref(10);
const page = ref(1);
const total = ref(0);
const objectId = ref('');
const statusId = ref('');
const refreshing = ref(false);

const treeRows = ref([]);
const treeLoading = ref(false);
const treeError = ref('');

const listRows = ref([]);
const listLoading = ref(false);
const listError = ref('');

const options = reactive({ objects: [], windows: [], statuses: [] });
const current = ref(null);
const editable = ref(true);
const saving = ref(false);
const toggling = ref(false);
const showIndexError = ref(false);

const form = reactive({
  stat_object: '',
  time_window: '',
  stat_dimension: '',
  stat_index: '',
  changeNote: ''
});
const saved = reactive({ fp: '', snapshot: {} });

const trialRows = ref([]);
const trialKind = ref('');
const trialLoading = ref(false);
const trialError = ref('');
const trialHint = ref('');
const trialEmptyText = ref('无结果行');
const trialObjectName = ref('');

const drawerOpen = ref(false);
const creating = ref(false);
const showNewError = ref(false);
const newForm = reactive({
  topic_no: '',
  topic_name: '',
  stat_object: '',
  time_window: '',
  stat_dimension: '',
  stat_index: ''
});

const notesOpen = ref(false);
const operator = ref('');

let seqList = 0;
let seqTrial = 0;
let seqTree = 0;

function num(v) {
  return v === null || v === undefined || v === '' ? null : Number(v)
}

function fmt(v) {
  const n = num(v);
  if (n === null || Number.isNaN(n)) return '—'
  return Number.isInteger(n) ? n.toLocaleString('zh-CN') : n.toFixed(2)
}

function fmtPct(v) {
  const n = num(v);
  return n === null || Number.isNaN(n) ? '—' : Number(n).toFixed(2) + '%'
}

function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function totalOf(data, rows) {
  if (data && typeof data === 'object' && !Array.isArray(data) && data.total != null) return Number(data.total)
  return rows.length
}

async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

async function callApi(url, method, data) {
  const res = await request({ url: url, method: method, data: data || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '接口调用失败')
  return res.data
}

function errText(err) {
  return (err && err.message) || '请求失败'
}

function statusTone(name) {
  if (name === '已启用') return 'enabled'
  if (name === '已停用') return 'stopped'
  return 'draft'
}

function cardTone(row) {
  return 'atd-card--' + statusTone(row.status_name)
}

const serverNow = ref('');

async function syncNow() {
  try {
    const rows = rowsOf(await callService(API.now, {}));
    serverNow.value = rows.length ? String(rows[0].now_text || '') : '';
  } catch (e) {
    serverNow.value = '';
  }
  if (!serverNow.value) {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    serverNow.value = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) +
      ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  return serverNow.value
}

function nowMinute() {
  return String(serverNow.value || '').slice(0, 16)
}

function statusIdByName(name) {
  const hit = options.statuses.find((s) => s.name === name);
  return hit ? hit.id : ''
}

/* ---------------- 计数：对象 × 状态矩阵 ---------------- */

const enabledTotal = computed(() => {
  return treeRows.value
    .filter((r) => r.status_name === '已启用')
    .reduce((a, r) => a + num(r.n), 0)
});

const treeData = computed(() => {
  const map = new Map();
  treeRows.value.forEach((r) => {
    if (!map.has(r.object_id)) {
      map.set(r.object_id, {
        id: r.object_id,
        label: r.object_name,
        n: 0,
        enabled: 0,
        sort: num(r.object_sort) || 0
      });
    }
    const node = map.get(r.object_id);
    node.n += num(r.n);
    if (r.status_name === '已启用') node.enabled += num(r.n);
  });
  const children = Array.from(map.values())
    .sort((a, b) => a.sort - b.sort)
    .map((n) => ({ ...n, label: n.label + '（' + n.n + ' · 启用 ' + n.enabled + '）' }));
  return [{ id: '', label: '全部主题', n: treeRows.value.reduce((a, r) => a + num(r.n), 0), children }]
});

const statusChips = computed(() => {
  const list = options.statuses.map((s) => ({
    id: s.id,
    name: s.name,
    tone: statusTone(s.name),
    n: 0
  }));
  const byId = new Map(list.map((c) => [c.id, c]));
  treeRows.value.forEach((r) => {
    if (objectId.value && r.object_id !== objectId.value) return
    const chip = byId.get(r.status_id);
    if (chip) chip.n += num(r.n);
  });
  list.unshift({
    id: '',
    name: '全部',
    tone: 'all',
    n: treeRows.value
      .filter((r) => !objectId.value || r.object_id === objectId.value)
      .reduce((a, r) => a + num(r.n), 0)
  });
  return list
});

/* ---------------- 左栏取数 ---------------- */

async function loadTree() {
  const my = ++seqTree;
  treeLoading.value = true;
  treeError.value = '';
  try {
    const rows = rowsOf(await callService(API.tree, {}));
    if (my !== seqTree) return
    treeRows.value = rows;
  } catch (e) {
    if (my !== seqTree) return
    treeError.value = '对象计数加载失败：' + errText(e);
  } finally {
    if (my === seqTree) treeLoading.value = false;
  }
}

function selectFirst(rows) {
  if (!rows.length) {
    current.value = null;
    trialRows.value = [];
    return
  }
  const keep = current.value ? rows.find((r) => r.id === current.value.id) : null;
  applyTopic(keep || rows[0]);
}

function applyTopic(row) {
  current.value = row;
  form.stat_object = row.stat_object || '';
  form.time_window = row.time_window || '';
  form.stat_dimension = row.stat_dimension || '';
  form.stat_index = row.stat_index || '';
  form.changeNote = '';
  saved.fp = fingerprintOf(row);
  saved.snapshot = {
    stat_object: row.stat_object || '',
    time_window: row.time_window || '',
    stat_dimension: row.stat_dimension || '',
    stat_index: row.stat_index || ''
  };
  showIndexError.value = false;
  if (row.status_name === '已停用') {
    trialRows.value = [];
    trialKind.value = '';
    trialHint.value = '主题未启用';
    trialEmptyText.value = '主题已停用：启用后才可试算结果行';
  } else {
    runTrial();
  }
}

async function loadList(opts) {
  const keepId = opts && opts.keepId ? opts.keepId : '';
  const my = ++seqList;
  listLoading.value = true;
  listError.value = '';
  try {
    const data = await callService(API.list, {
      objectId: objectId.value || '',
      statusId: statusId.value || '',
      page: page.value,
      perPage: perPage.value
    });
    if (my !== seqList) return
    const rows = rowsOf(data);
    listRows.value = rows;
    total.value = totalOf(data, rows);
    if (keepId) {
      const hit = rows.find((r) => r.id === keepId);
      if (hit) {
        applyTopic(hit);
        return
      }
    }
    selectFirst(rows);
  } catch (e) {
    if (my !== seqList) return
    listError.value = '主题列表加载失败：' + errText(e);
  } finally {
    if (my === seqList) listLoading.value = false;
  }
}

async function pickObject(id) {
  if (!(await guardDirty())) return
  objectId.value = id || '';
  page.value = 1;
  await loadList();
}

function onNodeClick(node) {
  if (node && node.id === objectId.value) return
  pickObject(node ? node.id : '');
}

async function pickStatus(id) {
  if (!(await guardDirty())) return
  statusId.value = id || '';
  page.value = 1;
  await loadList();
}

async function onPage(p) {
  if (!(await guardDirty())) return
  page.value = p;
  await loadList();
}

async function clearFilter() {
  objectId.value = '';
  statusId.value = '';
  page.value = 1;
  await loadList();
}

async function onCard(row) {
  if (current.value && current.value.id === row.id) return
  if (!(await guardDirty())) return
  applyTopic(row);
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await Promise.all([loadTree(), loadList({ keepId: current.value ? current.value.id : '' })]);
    ElMessage.success('已刷新主题、计数与当前选中卡');
  } finally {
    refreshing.value = false;
  }
}

async function guardDirty() {
  if (!dirty.value) return true
  try {
    await ElMessageBox.confirm(
      '当前主题有未保存的口径修改，切走后将丢弃这些修改。',
      '有未保存修改',
      { type: 'warning', confirmButtonText: '仍然切走', cancelButtonText: '取消' }
    );
    return true
  } catch (e) {
    return false
  }
}

/* ---------------- 右栏：编辑与保存 ---------------- */

function fingerprintOf(src) {
  return [src.stat_object || '', src.time_window || '', (src.stat_dimension || '').trim(), (src.stat_index || '').trim()].join('|')
}

const dirty = computed(() => {
  if (!current.value) return false
  return fingerprintOf(form) !== saved.fp || !!form.changeNote.trim()
});

const canSave = computed(() => {
  return !!form.stat_dimension.trim() && !!form.stat_index.trim() && !saving.value
});

const trialStale = computed(() => dirty.value && trialRows.value.length > 0);

function resetForm() {
  if (!current.value) return
  form.stat_object = saved.snapshot.stat_object;
  form.time_window = saved.snapshot.time_window;
  form.stat_dimension = saved.snapshot.stat_dimension;
  form.stat_index = saved.snapshot.stat_index;
  form.changeNote = '';
  showIndexError.value = false;
}

function changedLabels() {
  const out = [];
  if (form.stat_object !== saved.snapshot.stat_object) out.push('统计对象');
  if (form.time_window !== saved.snapshot.time_window) out.push('时间窗');
  if (form.stat_dimension.trim() !== (saved.snapshot.stat_dimension || '').trim()) out.push('统计维度');
  if (form.stat_index.trim() !== (saved.snapshot.stat_index || '').trim()) out.push('指标口径');
  return out
}

function rowBody(src) {
  const body = {
    topic_no: src.topic_no,
    topic_name: src.topic_name,
    stat_object: src.stat_object || '',
    time_window: src.time_window || '',
    stat_dimension: (src.stat_dimension || '').trim(),
    stat_index: (src.stat_index || '').trim(),
    topic_status: src.topic_status,
    change_note: src.change_note || ''
  };
  if (src.effect_time) body.effect_time = src.effect_time;
  return body
}

function appendNote(oldNote, what) {
  const line = nowMinute() + '｜' + what + '｜' + (operator.value || '当前登录人');
  const base = (oldNote || '').trim();
  return base ? base + '\n' + line : line
}

async function saveCaliber() {
  if (!current.value || saving.value) return
  if (!form.stat_dimension.trim() || !form.stat_index.trim()) {
    showIndexError.value = true;
    ElMessage.warning('统计维度与指标口径为必填，补齐后再保存');
    return
  }
  const fp = fingerprintOf(form);
  if (fp === saved.fp && !form.changeNote.trim()) {
    ElMessage.info('口径未改动，无需保存');
    return
  }
  const labels = changedLabels();
  const what = labels.length ? '保存口径：修改 ' + labels.join('、') : '保存口径：更新变更说明';
  saving.value = true;
  await syncNow();
  try {
    const body = rowBody(current.value);
    body.stat_object = form.stat_object;
    body.time_window = form.time_window;
    body.stat_dimension = form.stat_dimension.trim();
    body.stat_index = form.stat_index.trim();
    body.change_note = appendNote(current.value.change_note, what);
    await callApi(SAVE_API + '/' + current.value.id, 'put', body);
    saved.fp = fp;
    saved.snapshot = {
      stat_object: form.stat_object,
      time_window: form.time_window,
      stat_dimension: form.stat_dimension.trim(),
      stat_index: form.stat_index.trim()
    };
    form.changeNote = '';
    await loadTree();
    await loadList({ keepId: current.value.id });
    ElMessage.success('口径已保存，留痕已追加');
  } catch (e) {
    ElMessage.error('保存失败：' + errText(e));
  } finally {
    saving.value = false;
  }
}

async function toggleStatus(target) {
  if (!current.value || toggling.value) return
  const isEnable = target === '已启用';
  if (isEnable && (!form.stat_dimension.trim() || !form.stat_index.trim())) {
    showIndexError.value = true;
    ElMessage.warning('统计维度与指标口径为必填，补齐后再启用');
    return
  }
  try {
    await ElMessageBox.confirm(
      isEnable
        ? '确认启用「' + current.value.topic_name + '」？生效时间取提交时刻，启用后试算应能取到结果行。'
        : '确认停用「' + current.value.topic_name + '」？停用后试算只提示「主题未启用」，主题仍可在本页编辑。',
      isEnable ? '启用确认' : '停用确认',
      { type: 'warning', confirmButtonText: isEnable ? '启用' : '停用', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  const sid = statusIdByName(target);
  if (!sid) {
    ElMessage.error('状态字典缺失，无法变更状态');
    return
  }
  toggling.value = true;
  await syncNow();
  try {
    const what = isEnable ? '启用主题' : '停用主题';
    const body = rowBody(current.value);
    body.topic_status = sid;
    body.effect_time = serverNow.value;
    body.change_note = appendNote(current.value.change_note, what);
    await callApi(SAVE_API + '/' + current.value.id, 'put', body);
    await loadTree();
    await loadList({ keepId: current.value.id });
    ElMessage.success(isEnable ? '已启用，可点试算验证结果行' : '已停用，试算将提示「主题未启用」');
  } catch (e) {
    ElMessage.error('状态变更失败：' + errText(e));
  } finally {
    toggling.value = false;
  }
}

/* ---------------- 试算 ---------------- */

function objectNameOf(id) {
  const hit = options.objects.find((o) => o.id === id);
  return hit ? hit.name : ''
}

function trialKindOf(objectName) {
  if (objectName === '报到单') return 'report'
  if (objectName === '入学教育课程') return 'study'
  if (objectName === '宿舍床位') return 'bed'
  return ''
}

async function runTrial() {
  if (!current.value || trialLoading.value) return
  const name = objectNameOf(form.stat_object);
  trialObjectName.value = name || '未设对象';
  trialError.value = '';
  trialHint.value = '';
  if (current.value.status_name === '已停用') {
    trialRows.value = [];
    trialKind.value = '';
    trialHint.value = '主题未启用';
    trialEmptyText.value = '主题已停用：启用后才可试算结果行';
    ElMessage.info('主题未启用：启用后再试算');
    return
  }
  const kind = trialKindOf(name);
  if (!kind) {
    trialRows.value = [];
    trialKind.value = '';
    trialHint.value = '无结果行';
    trialEmptyText.value = '「' + (name || '未设对象') + '」对象没有统计结果表，按主题统计对象判定为无结果行';
    return
  }
  const my = ++seqTrial;
  trialLoading.value = true;
  trialKind.value = kind;
  try {
    const url = kind === 'report' ? API.trialReport : kind === 'study' ? API.trialStudy : API.trialBed;
    const rows = rowsOf(await callService(url, { topicId: current.value.id }));
    if (my !== seqTrial) return
    trialRows.value = rows.slice(0, 20);
    trialHint.value = rows.length > 20 ? '仅显示前 20 条' : '';
    trialEmptyText.value = '无结果行';
  } catch (e) {
    if (my !== seqTrial) return
    trialRows.value = [];
    trialError.value = '试算加载失败：' + errText(e);
  } finally {
    if (my === seqTrial) trialLoading.value = false;
  }
}

const trialTotals = computed(() => {
  const rows = trialRows.value;
  const sum = (k) => rows.reduce((a, r) => a + (num(r[k]) || 0), 0);
  if (trialKind.value === 'report') {
    const t = sum('report_total');
    const d = sum('report_done');
    return [
      { k: 'total', label: 'Σ应报到', value: fmt(t) },
      { k: 'done', label: 'Σ已报到', value: fmt(d) },
      { k: 'rate', label: '报到率', value: t ? fmtPct((d * 100) / t) : '—' },
      { k: 'delay', label: 'Σ缓报', value: fmt(sum('delay_count')) },
      { k: 'quit', label: 'Σ退档', value: fmt(sum('quit_count')) }
    ]
  }
  if (trialKind.value === 'study') {
    const n = rows.length;
    const avg = (k) => (n ? sum(k) / n : 0);
    return [
      { k: 'study', label: 'Σ学习人数', value: fmt(sum('study_total')) },
      { k: 'un', label: 'Σ未学习', value: fmt(sum('unstudy_count')) },
      { k: 'ch', label: '平均章节完成率', value: n ? fmtPct(avg('chapter_done_rate')) : '—' },
      { k: 'fin', label: '平均结业率', value: n ? fmtPct(avg('finish_rate')) : '—' }
    ]
  }
  const total = sum('bed_total');
  return [
    { k: 'bt', label: 'Σ床位总数', value: fmt(total) },
    { k: 'bu', label: 'Σ已入住', value: fmt(sum('bed_used')) },
    { k: 'ba', label: 'Σ已分配', value: fmt(sum('bed_alloc')) },
    { k: 'bi', label: 'Σ空闲', value: fmt(sum('bed_idle')) },
    { k: 'br', label: 'Σ维修', value: fmt(sum('bed_repair')) }
  ]
});

/* ---------------- 留痕 ---------------- */

function parseNotes(text) {
  const raw = String(text || '').trim();
  if (!raw) return []
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('｜');
      if (parts.length >= 3) {
        return { time: parts[0], what: parts[1], who: parts[2] }
      }
      return { time: '', what: line, who: '历史说明' }
    })
}

function orderedNotes(text) {
  return parseNotes(text).reverse()
}

const noteCount = computed(() => (current.value ? parseNotes(current.value.change_note).length : 0));
const recentNotes = computed(() => (current.value ? orderedNotes(current.value.change_note).slice(0, 5) : []));
const allNotes = computed(() => (current.value ? orderedNotes(current.value.change_note) : []));

function openNotes() {
  if (!noteCount.value) return
  notesOpen.value = true;
}

/* ---------------- 字典 / 新建 ---------------- */

async function loadOptions() {
  const rows = rowsOf(await callService(API.options, {}));
  const byKind = { object: [], window: [], status: [] };
  rows.forEach((r) => {
    const box = byKind[r.kind];
    if (box) box.push({ id: r.id, name: r.name, sort: num(r.sort_no) || 0 });
  });
  options.objects = byKind.object.sort((a, b) => a.sort - b.sort);
  options.windows = byKind.window.sort((a, b) => a.sort - b.sort);
  options.statuses = byKind.status.sort((a, b) => a.sort - b.sort);
}

async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    operator.value = user.nickName || user.nick_name || user.userName || '';
  } catch (e) {
    operator.value = '';
  }
}

async function openCreate() {
  newForm.topic_no = '';
  newForm.topic_name = '';
  newForm.stat_object = objectId.value || '';
  newForm.time_window = '';
  newForm.stat_dimension = '';
  newForm.stat_index = '';
  showNewError.value = false;
  drawerOpen.value = true;
  try {
    const rows = rowsOf(await callService(API.nextNo, {}));
    newForm.topic_no = rows.length ? rows[0].topic_no : '';
  } catch (e) {
    newForm.topic_no = '';
    ElMessage.warning('取号服务不可用，可稍后重试：' + errText(e));
  }
}

function newValid() {
  return !!newForm.topic_name.trim() && !!newForm.stat_object && !!newForm.time_window &&
    !!newForm.stat_dimension.trim() && !!newForm.stat_index.trim()
}

async function submitCreate() {
  if (creating.value) return
  if (!newValid()) {
    showNewError.value = true;
    ElMessage.warning('主题名称、对象、时间窗、维度与指标口径均为必填');
    return
  }
  if (!newForm.topic_no) {
    ElMessage.warning('主题编号尚未取到，请关闭抽屉重开取号');
    return
  }
  creating.value = true;
  await syncNow();
  const draft = statusIdByName('草稿');
  try {
    const body = {
      topic_no: newForm.topic_no,
      topic_name: newForm.topic_name.trim(),
      stat_object: newForm.stat_object,
      time_window: newForm.time_window,
      stat_dimension: newForm.stat_dimension.trim(),
      stat_index: newForm.stat_index.trim(),
      topic_status: draft,
      effect_time: serverNow.value,
      change_note: nowMinute() + '｜新建主题（暂存草稿）｜' + (operator.value || '当前登录人')
    };
    const id = await callApi(SAVE_API, 'post', body);
    drawerOpen.value = false;
    ElMessage.success('已新建草稿主题 ' + newForm.topic_no);
    objectId.value = newForm.stat_object;
    statusId.value = draft || '';
    page.value = 1;
    await loadTree();
    await loadList({ keepId: id ? String(id) : '' });
  } catch (e) {
    ElMessage.error('新建失败：' + errText(e));
  } finally {
    creating.value = false;
  }
}

/* ---------------- 键盘 ---------------- */

function onKeydown(e) {
  const key = String(e.key || '').toLowerCase();
  if ((e.ctrlKey || e.metaKey) && key === 's') {
    e.preventDefault();
    saveCaliber();
  } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runTrial();
  }
}

onMounted(async () => {
  window.addEventListener('keydown', onKeydown);
  try {
    await Promise.all([loadOptions(), loadOperator()]);
  } catch (e) {
    ElMessage.error('字典加载失败：' + errText(e));
  }
  await loadTree();
  await loadList();
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tree = resolveComponent("el-tree");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("aside", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("div", _hoisted_5, [
            _cache[19] || (_cache[19] = createElementVNode("span", { class: "atd-head__title" }, "统计主题", -1)),
            createElementVNode("span", _hoisted_6, toDisplayString(total.value) + " 个 · " + toDisplayString(enabledTotal.value) + " 个已启用", 1)
          ]),
          createVNode(_component_el_button, {
            class: "atd-btn atd-btn--ghost atd-btn--sm",
            loading: refreshing.value,
            disabled: refreshing.value,
            title: "刷新主题、计数与当前选中卡",
            onClick: refreshAll
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Refresh))
                ]),
                _: 1
              }),
              _cache[20] || (_cache[20] = createElementVNode("span", null, "刷新", -1))
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("div", _hoisted_8, [
            _cache[23] || (_cache[23] = createElementVNode("div", { class: "atd-sec__label" }, "统计对象", -1)),
            (treeLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_9, [...(_cache[21] || (_cache[21] = [
                  createElementVNode("span", { class: "atd-spinner" }, null, -1),
                  createElementVNode("span", null, "对象加载中…", -1)
                ]))]))
              : (treeError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_10, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(treeError.value), 1),
                    createVNode(_component_el_button, {
                      class: "atd-link",
                      link: "",
                      onClick: loadTree
                    }, {
                      default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createBlock(_component_el_tree, {
                    key: 2,
                    class: "atd-tree",
                    data: treeData.value,
                    "node-key": "id",
                    props: { label: 'label', children: 'children' },
                    "default-expand-all": "",
                    "highlight-current": "",
                    "current-node-key": objectId.value,
                    "expand-on-click-node": false,
                    onNodeClick: onNodeClick
                  }, null, 8, ["data", "current-node-key"]))
          ]),
          createElementVNode("div", _hoisted_11, [
            _cache[25] || (_cache[25] = createElementVNode("div", { class: "atd-sec__label" }, "主题状态", -1)),
            createElementVNode("div", _hoisted_12, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(statusChips.value, (c) => {
                return (openBlock(), createElementBlock("button", {
                  key: 'st-' + c.id,
                  class: normalizeClass(["atd-chip", { 'is-active': c.id === statusId.value, ['is-' + c.tone]: true }]),
                  type: "button",
                  onClick: $event => (pickStatus(c.id))
                }, [
                  _cache[24] || (_cache[24] = createElementVNode("i", { class: "atd-chip__dot" }, null, -1)),
                  createTextVNode(toDisplayString(c.name), 1),
                  createElementVNode("b", null, toDisplayString(c.n), 1)
                ], 10, _hoisted_13))
              }), 128))
            ])
          ]),
          createElementVNode("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              _cache[26] || (_cache[26] = createTextVNode(" 主题卡 ", -1)),
              createElementVNode("span", _hoisted_16, "按状态优先、编号升序 · 每页 " + toDisplayString(perPage.value) + " 条", 1)
            ]),
            (listLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("div", {
                      key: 'sk-' + n,
                      class: "atd-card atd-card--skeleton"
                    }, [...(_cache[27] || (_cache[27] = [
                      createElementVNode("span", { class: "atd-sk atd-sk--line" }, null, -1),
                      createElementVNode("span", { class: "atd-sk atd-sk--line atd-sk--short" }, null, -1)
                    ]))])
                  }), 64))
                ]))
              : (listError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(listError.value), 1),
                    createVNode(_component_el_button, {
                      class: "atd-link",
                      link: "",
                      onClick: _cache[0] || (_cache[0] = $event => (loadList()))
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!listRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_19, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(InfoFilled))
                        ]),
                        _: 1
                      }),
                      _cache[30] || (_cache[30] = createElementVNode("span", null, "该筛选下没有主题", -1)),
                      createVNode(_component_el_button, {
                        class: "atd-link",
                        link: "",
                        onClick: clearFilter
                      }, {
                        default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_20, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(listRows.value, (row) => {
                        return (openBlock(), createElementBlock("div", {
                          key: row.id,
                          class: normalizeClass(["atd-card", [cardTone(row), { 'is-active': current.value && current.value.id === row.id }]]),
                          role: "button",
                          tabindex: "0",
                          "aria-selected": current.value && current.value.id === row.id ? 'true' : 'false',
                          onClick: $event => (onCard(row)),
                          onKeydown: [
                            withKeys(withModifiers($event => (onCard(row)), ["prevent"]), ["enter"]),
                            withKeys(withModifiers($event => (onCard(row)), ["prevent"]), ["space"])
                          ]
                        }, [
                          createElementVNode("div", _hoisted_22, [
                            createElementVNode("span", _hoisted_23, toDisplayString(row.topic_no), 1),
                            createElementVNode("span", {
                              class: normalizeClass(["atd-tag", 'atd-tag--' + statusTone(row.status_name)])
                            }, [
                              _cache[31] || (_cache[31] = createElementVNode("i", { class: "atd-tag__dot" }, null, -1)),
                              createTextVNode(toDisplayString(row.status_name || '未设状态'), 1)
                            ], 2)
                          ]),
                          createElementVNode("div", {
                            class: "atd-card__name",
                            title: row.topic_name
                          }, toDisplayString(row.topic_name), 9, _hoisted_24),
                          createElementVNode("div", _hoisted_25, [
                            createElementVNode("span", null, toDisplayString(row.object_name || '未设对象'), 1),
                            _cache[32] || (_cache[32] = createElementVNode("span", { class: "atd-card__sep" }, "·", -1)),
                            createElementVNode("span", null, toDisplayString(row.window_name || '未设时间窗'), 1),
                            createElementVNode("span", _hoisted_26, toDisplayString(row.effect_time || '—'), 1)
                          ])
                        ], 42, _hoisted_21))
                      }), 128))
                    ]))
          ])
        ]),
        createElementVNode("div", _hoisted_27, [
          createVNode(_component_el_pagination, {
            class: "atd-pager",
            small: "",
            background: "",
            layout: "prev, pager, next",
            total: total.value,
            "page-size": perPage.value,
            "current-page": page.value,
            disabled: listLoading.value,
            onCurrentChange: onPage
          }, null, 8, ["total", "page-size", "current-page", "disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_28, [
        createElementVNode("div", _hoisted_29, [
          (current.value)
            ? (openBlock(), createElementBlock("div", _hoisted_30, [
                createElementVNode("span", {
                  class: "atd-op__name",
                  title: current.value.topic_name
                }, toDisplayString(current.value.topic_name), 9, _hoisted_31),
                createElementVNode("span", _hoisted_32, toDisplayString(current.value.topic_no), 1),
                createElementVNode("span", {
                  class: normalizeClass(["atd-tag", 'atd-tag--' + statusTone(current.value.status_name)])
                }, [
                  _cache[33] || (_cache[33] = createElementVNode("i", { class: "atd-tag__dot" }, null, -1)),
                  createTextVNode(toDisplayString(current.value.status_name), 1)
                ], 2),
                (dirty.value)
                  ? (openBlock(), createElementBlock("span", _hoisted_33, [...(_cache[34] || (_cache[34] = [
                      createElementVNode("i", null, null, -1),
                      createTextVNode("未保存", -1)
                    ]))]))
                  : (openBlock(), createElementBlock("span", _hoisted_34, "已同步"))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_35, "未选择主题")),
          createElementVNode("div", _hoisted_36, [
            createVNode(_component_el_button, {
              class: "atd-btn atd-btn--ghost atd-btn--sm",
              disabled: !current.value,
              onClick: openCreate
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Plus))
                  ]),
                  _: 1
                }),
                _cache[35] || (_cache[35] = createElementVNode("span", null, "新建主题", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              class: normalizeClass(["atd-btn atd-btn--sm", dirty.value ? 'atd-btn--primary' : 'atd-btn--ghost']),
              loading: saving.value,
              disabled: !current.value || saving.value || !canSave.value,
              title: "保存口径（Ctrl+S）",
              onClick: saveCaliber
            }, {
              default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                createTextVNode(" 保存口径 ", -1)
              ]))]),
              _: 1
            }, 8, ["class", "loading", "disabled"]),
            (current.value && current.value.status_name === '已启用')
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  class: "atd-btn atd-btn--ghost atd-btn--sm",
                  loading: toggling.value,
                  disabled: toggling.value,
                  onClick: _cache[1] || (_cache[1] = $event => (toggleStatus('已停用')))
                }, {
                  default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                    createTextVNode(" 停用 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading", "disabled"]))
              : (openBlock(), createBlock(_component_el_button, {
                  key: 1,
                  class: "atd-btn atd-btn--save atd-btn--sm",
                  loading: toggling.value,
                  disabled: !current.value || toggling.value,
                  onClick: _cache[2] || (_cache[2] = $event => (toggleStatus('已启用')))
                }, {
                  default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                    createTextVNode(" 启用 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["loading", "disabled"]))
          ])
        ]),
        createElementVNode("div", _hoisted_37, [
          createElementVNode("section", _hoisted_38, [
            createElementVNode("div", _hoisted_39, [
              _cache[40] || (_cache[40] = createElementVNode("span", { class: "atd-panel__title" }, "口径定义", -1)),
              _cache[41] || (_cache[41] = createElementVNode("span", { class: "atd-panel__sub" }, "就地编辑：对象、时间窗、维度、指标口径与变更说明；两项必填", -1)),
              (current.value && dirty.value)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    class: "atd-link",
                    link: "",
                    onClick: resetForm
                  }, {
                    default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                      createTextVNode("回滚", -1)
                    ]))]),
                    _: 1
                  }))
                : createCommentVNode("", true)
            ]),
            (!current.value)
              ? (openBlock(), createElementBlock("div", _hoisted_40, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(InfoFilled))
                    ]),
                    _: 1
                  }),
                  _cache[42] || (_cache[42] = createElementVNode("span", null, "未选择主题，先从左栏选一张主题卡", -1))
                ]))
              : (openBlock(), createBlock(_component_el_form, {
                  key: 1,
                  class: "atd-form",
                  "label-position": "top",
                  model: form,
                  onSubmit: _cache[8] || (_cache[8] = withModifiers(() => {}, ["prevent"]))
                }, {
                  default: withCtx(() => [
                    createElementVNode("div", _hoisted_41, [
                      createVNode(_component_el_form_item, {
                        label: "统计对象",
                        class: "atd-fi"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: form.stat_object,
                            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.stat_object) = $event)),
                            class: "atd-in",
                            disabled: !editable.value,
                            placeholder: "选择统计对象"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(options.objects, (o) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: o.id,
                                  label: o.name,
                                  value: o.id
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "disabled"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, {
                        label: "统计时间窗",
                        class: "atd-fi"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: form.time_window,
                            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.time_window) = $event)),
                            class: "atd-in",
                            disabled: !editable.value,
                            placeholder: "选择时间窗"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(options.windows, (w) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: w.id,
                                  label: w.name,
                                  value: w.id
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "disabled"])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_form_item, {
                        label: "统计维度",
                        class: normalizeClass(["atd-fi", { 'is-invalid': showIndexError.value && !form.stat_dimension.trim() }])
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: form.stat_dimension,
                            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.stat_dimension) = $event)),
                            class: "atd-in",
                            disabled: !editable.value,
                            maxlength: "100",
                            placeholder: "如 学院 / 专业 / 批次"
                          }, null, 8, ["modelValue", "disabled"]),
                          (showIndexError.value && !form.stat_dimension.trim())
                            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(CircleClose))
                                  ]),
                                  _: 1
                                }),
                                _cache[43] || (_cache[43] = createTextVNode("必填：统计维度不能为空 ", -1))
                              ]))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["class"]),
                      createVNode(_component_el_form_item, {
                        label: "变更说明",
                        class: "atd-fi"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_input, {
                            modelValue: form.changeNote,
                            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.changeNote) = $event)),
                            class: "atd-in",
                            disabled: !editable.value,
                            maxlength: "120",
                            placeholder: "本次修改点（写入留痕）"
                          }, null, 8, ["modelValue", "disabled"])
                        ]),
                        _: 1
                      })
                    ]),
                    createVNode(_component_el_form_item, {
                      label: "指标口径",
                      class: normalizeClass(["atd-fi atd-fi--full", { 'is-invalid': showIndexError.value && !form.stat_index.trim() }])
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.stat_index,
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.stat_index) = $event)),
                          class: "atd-in",
                          type: "textarea",
                          rows: 3,
                          disabled: !editable.value,
                          maxlength: "500",
                          "show-word-limit": "",
                          placeholder: "如 已报到数 ÷ 应报到数 × 100%，保留两位小数"
                        }, null, 8, ["modelValue", "disabled"]),
                        (showIndexError.value && !form.stat_index.trim())
                          ? (openBlock(), createElementBlock("div", _hoisted_43, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(CircleClose))
                                ]),
                                _: 1
                              }),
                              _cache[44] || (_cache[44] = createTextVNode("必填：指标口径不能为空 ", -1))
                            ]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    }, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["model"]))
          ]),
          createElementVNode("section", _hoisted_44, [
            createElementVNode("div", _hoisted_45, [
              _cache[46] || (_cache[46] = createElementVNode("span", { class: "atd-panel__title" }, "口径试算", -1)),
              _cache[47] || (_cache[47] = createElementVNode("span", { class: "atd-panel__sub" }, " 按当前口径取该主题结果行（前 20 条）与合计 · 只读不写结果表 ", -1)),
              createVNode(_component_el_button, {
                class: "atd-btn atd-btn--ghost atd-btn--xs",
                loading: trialLoading.value,
                disabled: !current.value || trialLoading.value,
                onClick: runTrial
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(DataAnalysis))
                    ]),
                    _: 1
                  }),
                  _cache[45] || (_cache[45] = createElementVNode("span", null, "试算", -1))
                ]),
                _: 1
              }, 8, ["loading", "disabled"])
            ]),
            createElementVNode("div", _hoisted_46, [
              createElementVNode("span", _hoisted_47, toDisplayString(trialObjectName.value || '未设对象'), 1),
              (trialHint.value)
                ? (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(trialHint.value), 1))
                : createCommentVNode("", true),
              (trialStale.value && current.value)
                ? (openBlock(), createElementBlock("span", _hoisted_49, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Warning))
                      ]),
                      _: 1
                    }),
                    _cache[48] || (_cache[48] = createTextVNode("口径已改，试算结果待刷新 ", -1))
                  ]))
                : createCommentVNode("", true)
            ]),
            (trialLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_50, [...(_cache[49] || (_cache[49] = [
                  createElementVNode("span", { class: "atd-spinner" }, null, -1),
                  createElementVNode("span", null, "试算加载中…", -1)
                ]))]))
              : (trialError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_51, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(trialError.value), 1),
                    createVNode(_component_el_button, {
                      class: "atd-link",
                      link: "",
                      onClick: runTrial
                    }, {
                      default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!trialRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_52, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(InfoFilled))
                        ]),
                        _: 1
                      }),
                      createElementVNode("span", null, toDisplayString(trialEmptyText.value), 1)
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                      createElementVNode("div", _hoisted_53, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(trialTotals.value, (t) => {
                          return (openBlock(), createElementBlock("span", {
                            key: t.k,
                            class: "atd-total"
                          }, [
                            createElementVNode("i", null, toDisplayString(t.label), 1),
                            createElementVNode("b", null, toDisplayString(t.value), 1)
                          ]))
                        }), 128))
                      ]),
                      createVNode(_component_el_table, {
                        class: "atd-table",
                        data: trialRows.value,
                        size: "small",
                        border: "",
                        "max-height": 236,
                        "empty-text": "无结果行"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            prop: "stat_no",
                            label: "统计编号",
                            "min-width": "132",
                            "show-overflow-tooltip": ""
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "stat_batch",
                            label: "批次",
                            "min-width": "128",
                            "show-overflow-tooltip": ""
                          }),
                          (trialKind.value === 'report')
                            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                createVNode(_component_el_table_column, {
                                  prop: "college_label",
                                  label: "学院",
                                  "min-width": "104",
                                  "show-overflow-tooltip": ""
                                }),
                                createVNode(_component_el_table_column, {
                                  prop: "report_total",
                                  label: "应报到",
                                  width: "88",
                                  align: "right"
                                }),
                                createVNode(_component_el_table_column, {
                                  prop: "report_done",
                                  label: "已报到",
                                  width: "88",
                                  align: "right"
                                }),
                                createVNode(_component_el_table_column, {
                                  prop: "report_rate",
                                  label: "报到率",
                                  width: "88",
                                  align: "right"
                                }, {
                                  default: withCtx(({ row }) => [
                                    createTextVNode(toDisplayString(fmtPct(row.report_rate)), 1)
                                  ]),
                                  _: 1
                                }),
                                createVNode(_component_el_table_column, {
                                  prop: "delay_count",
                                  label: "缓报",
                                  width: "72",
                                  align: "right"
                                }),
                                createVNode(_component_el_table_column, {
                                  prop: "quit_count",
                                  label: "退档",
                                  width: "72",
                                  align: "right"
                                })
                              ], 64))
                            : (trialKind.value === 'study')
                              ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                  createVNode(_component_el_table_column, {
                                    prop: "course_name",
                                    label: "课程",
                                    "min-width": "150",
                                    "show-overflow-tooltip": ""
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "study_total",
                                    label: "学习人数",
                                    width: "96",
                                    align: "right"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "chapter_done_rate",
                                    label: "章节完成率",
                                    width: "104",
                                    align: "right"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createTextVNode(toDisplayString(fmtPct(row.chapter_done_rate)), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "quiz_pass_rate",
                                    label: "测验通过率",
                                    width: "104",
                                    align: "right"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createTextVNode(toDisplayString(fmtPct(row.quiz_pass_rate)), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "finish_rate",
                                    label: "结业率",
                                    width: "88",
                                    align: "right"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createTextVNode(toDisplayString(fmtPct(row.finish_rate)), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "unstudy_count",
                                    label: "未学习",
                                    width: "84",
                                    align: "right"
                                  })
                                ], 64))
                              : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                                  createVNode(_component_el_table_column, {
                                    prop: "campus_label",
                                    label: "校区",
                                    "min-width": "96",
                                    "show-overflow-tooltip": ""
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "bed_total",
                                    label: "床位总数",
                                    width: "96",
                                    align: "right"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "bed_alloc",
                                    label: "已分配",
                                    width: "88",
                                    align: "right"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "bed_used",
                                    label: "已入住",
                                    width: "88",
                                    align: "right"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "bed_idle",
                                    label: "空闲",
                                    width: "80",
                                    align: "right"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "bed_repair",
                                    label: "维修",
                                    width: "80",
                                    align: "right"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "use_rate",
                                    label: "使用率",
                                    width: "86",
                                    align: "right"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createTextVNode(toDisplayString(fmtPct(row.use_rate)), 1)
                                    ]),
                                    _: 1
                                  })
                                ], 64))
                        ]),
                        _: 1
                      }, 8, ["data"]),
                      createElementVNode("div", _hoisted_54, "共 " + toDisplayString(trialRows.value.length) + " 行 · 合计与结果表同源，只读不写结果表", 1)
                    ], 64))
          ]),
          createElementVNode("section", _hoisted_55, [
            createElementVNode("div", _hoisted_56, [
              _cache[51] || (_cache[51] = createElementVNode("span", { class: "atd-panel__title" }, "变更留痕", -1)),
              _cache[52] || (_cache[52] = createElementVNode("span", { class: "atd-panel__sub" }, "最近 5 条，倒序 · 追加写 change_note，历史不丢", -1)),
              createVNode(_component_el_button, {
                class: "atd-link",
                link: "",
                disabled: !noteCount.value,
                onClick: openNotes
              }, {
                default: withCtx(() => [
                  createTextVNode("全部 " + toDisplayString(noteCount.value) + " 条", 1)
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            (!noteCount.value)
              ? (openBlock(), createElementBlock("div", _hoisted_57, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Clock))
                    ]),
                    _: 1
                  }),
                  _cache[53] || (_cache[53] = createElementVNode("span", null, "暂无变更留痕", -1))
                ]))
              : (openBlock(), createBlock(_component_el_timeline, {
                  key: 1,
                  class: "atd-tl"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(recentNotes.value, (n, i) => {
                      return (openBlock(), createBlock(_component_el_timeline_item, {
                        key: 'n-' + i,
                        timestamp: n.time || '',
                        placement: "top",
                        type: i === 0 ? 'primary' : '',
                        hollow: i !== 0
                      }, {
                        default: withCtx(() => [
                          createElementVNode("div", _hoisted_58, [
                            createElementVNode("span", _hoisted_59, toDisplayString(n.what), 1),
                            createElementVNode("span", _hoisted_60, toDisplayString(n.who || '历史说明'), 1)
                          ])
                        ]),
                        _: 2
                      }, 1032, ["timestamp", "type", "hollow"]))
                    }), 128))
                  ]),
                  _: 1
                }))
          ])
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((drawerOpen).value = $event)),
      class: "atd-drawer",
      direction: "rtl",
      size: "420px",
      "with-header": false,
      "close-on-click-modal": false
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_61, [
          createElementVNode("div", _hoisted_62, [
            _cache[54] || (_cache[54] = createElementVNode("span", { class: "atd-dw__title" }, "新建统计主题", -1)),
            createElementVNode("span", _hoisted_63, toDisplayString(newForm.topic_no || '取号中…'), 1)
          ]),
          _cache[62] || (_cache[62] = createElementVNode("div", { class: "atd-dw__hint" }, "暂存为「草稿」，保存后左栏即现该卡并可选中；编号自动生成且全表唯一。", -1)),
          createVNode(_component_el_form, {
            class: "atd-form",
            "label-position": "top",
            model: newForm,
            onSubmit: _cache[14] || (_cache[14] = withModifiers(() => {}, ["prevent"]))
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "主题名称",
                class: normalizeClass({ 'is-invalid': showNewError.value && !newForm.topic_name.trim() })
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: newForm.topic_name,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((newForm.topic_name) = $event)),
                    maxlength: "100",
                    placeholder: "如 学院报到进度周统计口径"
                  }, null, 8, ["modelValue"]),
                  (showNewError.value && !newForm.topic_name.trim())
                    ? (openBlock(), createElementBlock("div", _hoisted_64, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        _cache[55] || (_cache[55] = createTextVNode("必填：主题名称不能为空 ", -1))
                      ]))
                    : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["class"]),
              createVNode(_component_el_form_item, {
                label: "统计对象",
                class: normalizeClass({ 'is-invalid': showNewError.value && !newForm.stat_object })
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: newForm.stat_object,
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((newForm.stat_object) = $event)),
                    placeholder: "选择统计对象"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(options.objects, (o) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: o.id,
                          label: o.name,
                          value: o.id
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  (showNewError.value && !newForm.stat_object)
                    ? (openBlock(), createElementBlock("div", _hoisted_65, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        _cache[56] || (_cache[56] = createTextVNode("必填：统计对象不能为空 ", -1))
                      ]))
                    : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["class"]),
              createVNode(_component_el_form_item, {
                label: "统计时间窗",
                class: normalizeClass({ 'is-invalid': showNewError.value && !newForm.time_window })
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: newForm.time_window,
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((newForm.time_window) = $event)),
                    placeholder: "选择时间窗"
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(options.windows, (w) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: w.id,
                          label: w.name,
                          value: w.id
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  (showNewError.value && !newForm.time_window)
                    ? (openBlock(), createElementBlock("div", _hoisted_66, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        _cache[57] || (_cache[57] = createTextVNode("必填：统计时间窗不能为空 ", -1))
                      ]))
                    : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["class"]),
              createVNode(_component_el_form_item, {
                label: "统计维度",
                class: normalizeClass({ 'is-invalid': showNewError.value && !newForm.stat_dimension.trim() })
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: newForm.stat_dimension,
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((newForm.stat_dimension) = $event)),
                    maxlength: "100",
                    placeholder: "如 学院 / 批次"
                  }, null, 8, ["modelValue"]),
                  (showNewError.value && !newForm.stat_dimension.trim())
                    ? (openBlock(), createElementBlock("div", _hoisted_67, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        _cache[58] || (_cache[58] = createTextVNode("必填：统计维度不能为空 ", -1))
                      ]))
                    : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["class"]),
              createVNode(_component_el_form_item, {
                label: "指标口径",
                class: normalizeClass({ 'is-invalid': showNewError.value && !newForm.stat_index.trim() })
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: newForm.stat_index,
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((newForm.stat_index) = $event)),
                    type: "textarea",
                    rows: 3,
                    maxlength: "500",
                    "show-word-limit": "",
                    placeholder: "如 已报到数 ÷ 应报到数 × 100%，保留两位小数"
                  }, null, 8, ["modelValue"]),
                  (showNewError.value && !newForm.stat_index.trim())
                    ? (openBlock(), createElementBlock("div", _hoisted_68, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        _cache[59] || (_cache[59] = createTextVNode("必填：指标口径不能为空 ", -1))
                      ]))
                    : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["class"])
            ]),
            _: 1
          }, 8, ["model"]),
          createElementVNode("div", _hoisted_69, [
            createVNode(_component_el_button, {
              class: "atd-btn atd-btn--ghost",
              disabled: creating.value,
              onClick: _cache[15] || (_cache[15] = $event => (drawerOpen.value = false))
            }, {
              default: withCtx(() => [...(_cache[60] || (_cache[60] = [
                createTextVNode("取消", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              class: "atd-btn atd-btn--primary",
              loading: creating.value,
              onClick: submitCreate
            }, {
              default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                createTextVNode("暂存为草稿", -1)
              ]))]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: notesOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((notesOpen).value = $event)),
      title: "全部变更留痕",
      width: "560px",
      class: "atd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "atd-btn atd-btn--ghost",
          onClick: _cache[17] || (_cache[17] = $event => (notesOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[63] || (_cache[63] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_timeline, { class: "atd-tl atd-tl--all" }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(allNotes.value, (n, i) => {
              return (openBlock(), createBlock(_component_el_timeline_item, {
                key: 'an-' + i,
                timestamp: n.time || '',
                placement: "top",
                hollow: i !== 0
              }, {
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_70, [
                    createElementVNode("span", _hoisted_71, toDisplayString(n.what), 1),
                    createElementVNode("span", _hoisted_72, toDisplayString(n.who || '历史说明'), 1)
                  ])
                ]),
                _: 2
              }, 1032, ["timestamp", "hollow"]))
            }), 128))
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e1b5a9b2"]]);

export { Page, Page as default };
