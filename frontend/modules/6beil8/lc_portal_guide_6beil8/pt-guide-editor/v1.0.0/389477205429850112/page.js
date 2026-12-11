const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withKeys, withModifiers, unref, createTextVNode, toDisplayString, createCommentVNode, normalizeClass, normalizeStyle  } = window.__HC_VUE__ || {};
const draggable = window.vuedraggable || window.draggable;

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pge",
  "data-page-archetype": "A3"
};
const _hoisted_2 = {
  class: "pge-col pge-col--left",
  "aria-label": "栏目筛选与栏目卡"
};
const _hoisted_3 = { class: "pge-head pge-head--left" };
const _hoisted_4 = { class: "pge-filter" };
const _hoisted_5 = { class: "pge-head__meta" };
const _hoisted_6 = {
  key: 0,
  class: "pge-head__time"
};
const _hoisted_7 = { class: "pge-body" };
const _hoisted_8 = {
  key: 0,
  class: "pge-skeleton"
};
const _hoisted_9 = {
  key: 1,
  class: "pge-state is-error"
};
const _hoisted_10 = {
  key: 2,
  class: "pge-state is-empty"
};
const _hoisted_11 = {
  key: 3,
  class: "pge-cards"
};
const _hoisted_12 = ["aria-selected", "title", "onClick", "onKeydown"];
const _hoisted_13 = { class: "pge-card__main" };
const _hoisted_14 = { class: "pge-card__name" };
const _hoisted_15 = { class: "pge-card__no" };
const _hoisted_16 = { class: "pge-card__tags" };
const _hoisted_17 = { class: "pge-card__count" };
const _hoisted_18 = { class: "pge-card__range" };
const _hoisted_19 = { class: "pge-foot" };
const _hoisted_20 = {
  class: "pge-col pge-col--right",
  "aria-label": "条款与专题编排"
};
const _hoisted_21 = { class: "pge-head pge-head--right" };
const _hoisted_22 = { class: "pge-head__row" };
const _hoisted_23 = ["title"];
const _hoisted_24 = {
  key: 1,
  class: "pge-head__no"
};
const _hoisted_25 = { class: "pge-head__me" };
const _hoisted_26 = { class: "pge-body pge-body--right" };
const _hoisted_27 = {
  key: 0,
  class: "pge-state is-empty"
};
const _hoisted_28 = { class: "pge-toolbar" };
const _hoisted_29 = { class: "pge-toolbar__count" };
const _hoisted_30 = { class: "pge-toolbar__hint" };
const _hoisted_31 = {
  key: 0,
  class: "pge-skeleton"
};
const _hoisted_32 = {
  key: 1,
  class: "pge-state is-error"
};
const _hoisted_33 = {
  key: 2,
  class: "pge-state is-empty"
};
const _hoisted_34 = {
  class: "pge-clause__handle",
  title: "拖拽调整顺序",
  "aria-label": "拖拽调整顺序"
};
const _hoisted_35 = ["title"];
const _hoisted_36 = { class: "pge-clause__main" };
const _hoisted_37 = { class: "pge-clause__line" };
const _hoisted_38 = { class: "pge-clause__foot" };
const _hoisted_39 = { class: "pge-clause__switch" };
const _hoisted_40 = { class: "pge-clause__switch" };
const _hoisted_41 = {
  key: 0,
  class: "pge-clause__err"
};
const _hoisted_42 = { class: "pge-foot pge-foot--right" };
const _hoisted_43 = { class: "pge-toolbar" };
const _hoisted_44 = { class: "pge-toolbar__count" };
const _hoisted_45 = {
  key: 0,
  class: "pge-skeleton"
};
const _hoisted_46 = {
  key: 1,
  class: "pge-state is-error"
};
const _hoisted_47 = {
  key: 2,
  class: "pge-state is-empty"
};
const _hoisted_48 = { class: "pge-topics" };
const _hoisted_49 = {
  key: 0,
  class: "pge-topic is-new"
};
const _hoisted_50 = { class: "pge-topic__head" };
const _hoisted_51 = { class: "pge-topic__grid" };
const _hoisted_52 = { class: "pge-topic__field" };
const _hoisted_53 = { class: "pge-topic__field" };
const _hoisted_54 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_55 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_56 = { class: "pge-topic__ro" };
const _hoisted_57 = { class: "pge-topic__head" };
const _hoisted_58 = { class: "pge-topic__no" };
const _hoisted_59 = { class: "pge-topic__grid" };
const _hoisted_60 = { class: "pge-topic__field" };
const _hoisted_61 = { class: "pge-topic__field" };
const _hoisted_62 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_63 = { class: "pge-topic__field pge-topic__field--wide" };
const _hoisted_64 = { class: "pge-topic__ro" };
const _hoisted_65 = { class: "pge-foot pge-foot--right" };
const _hoisted_66 = { class: "pge-preview__body" };
const _hoisted_67 = { class: "pge-preview__label" };
const _hoisted_68 = {
  key: 0,
  class: "pge-preview__line is-empty"
};

// --- Browser Console & Prototype Safeguards ---
const BIND = '/lowCode/data/relations/bind';
const UNBIND = '/lowCode/data/relations/unbind';
const SEC_TABLE = 'lc_portal_section_6beil8';
const TOPIC_TABLE = 'lc_course_topic_6beil8';
const COURSE_TABLE = 'lc_course_6beil8';
const PER_SECTION = 8;
const PER_CLAUSE = 10;
const PER_TOPIC = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search, Refresh, Rank, View, Plus, CircleClose, Lock  } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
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
  sections: '/api/lc/data-service/svc_pt_guide_editor_sections',
  options: '/api/lc/data-service/svc_pt_guide_editor_options',
  clauses: '/api/lc/data-service/svc_pt_guide_editor_clauses',
  clauseSave: '/api/lc/data-service/svc_pt_guide_editor_clause_save',
  guestFlag: '/api/lc/data-service/svc_pt_guide_editor_guest_flag',
  reorder: '/api/lc/data-service/svc_pt_guide_editor_reorder',
  publish: '/api/lc/data-service/svc_pt_guide_editor_publish',
  topics: '/api/lc/data-service/svc_pt_guide_editor_topics',
  topicSave: '/api/lc/data-service/svc_pt_guide_editor_topic_save'
};
const TONE = {
  success: '#2E9E5B',
  warning: '#D98A1F',
  muted: '#5B6B82'};
const STATUS_TONE = {
  草稿: TONE.muted,
  已发布: TONE.success,
  已上架: TONE.success,
  已下架: TONE.warning
};

const filters = reactive({ sectionType: '', visibleScope: '', keyword: '' });
const options = reactive({ sectionType: [], visibleScope: [], openBatch: [], college: [], course: [] });
const me = reactive({ id: '', nickName: '' });

const sections = ref([]);
const sectionTotal = ref(0);
const sectionPage = ref(1);
const current = ref(null);
const dataTime = ref('');

const tab = ref('clause');
const clauses = ref([]);
const clauseTotal = ref(0);
const clausePage = ref(1);
const topics = ref([]);
const topicTotal = ref(0);
const topicPage = ref(1);
const newTopic = ref(null);
const selectedIds = ref([]);
const batchGuest = ref('1');
const reorderBusy = ref(false);
const orderBefore = ref([]);

const loading = reactive({ sections: false, clauses: false, topics: false });
const errors = reactive({ sections: '', clauses: '', topics: '' });
const saving = reactive({ batch: false });
const preview = reactive({ open: false, kind: 'clause', title: '', statusText: '', guestText: '', lines: [] });

let seq1 = 0;
let seq2 = 0;
let seq3 = 0;
let keywordTimer = null;

function statusColor(name) {
  return STATUS_TONE[name] || TONE.muted
}
function tagStyle(color) {
  return { color: color, borderColor: color + '55', background: color + '12' }
}
function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function callService(url, payload) {
  return request({ url: url, method: 'post', data: payload || {} }).then((res) => {
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
    return res.data
  })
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

const allSelected = computed(() => clauses.value.length > 0 && selectedIds.value.length === clauses.value.length);
const someSelected = computed(() => selectedIds.value.length > 0 && selectedIds.value.length < clauses.value.length);

async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const list = rowsOf(data);
    const pick = (kind) =>
      list
        .filter((x) => x && x.kind === kind)
        .map((x) => ({ value: String(x.value), label: x.label, extra: x.extra || '' }));
    options.sectionType = pick('sectionType');
    options.visibleScope = pick('visibleScope');
    options.openBatch = pick('openBatch');
    options.college = pick('college');
    options.course = pick('course');
  } catch (e) {
    ElMessage.error('筛选项读取失败：' + (e.message || '未知错误'));
  }
}

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const payload = (res && res.data) || res || {};
    const user = payload.user || (payload.data && payload.data.user) || (res && res.user) || {};
    me.id = String(user.id || user.userId || '');
    me.nickName = user.nickName || user.nick_name || user.userName || '管理员';
  } catch (e) {
    me.nickName = '管理员';
  }
}

async function loadSections(keepId, page, quiet) {
  const mine = ++seq1;
  loading.sections = true;
  errors.sections = '';
  const target = page || sectionPage.value;
  try {
    const data = await callService(API.sections, {
      sectionType: filters.sectionType,
      visibleScope: filters.visibleScope,
      keyword: filters.keyword,
      page: target,
      perPage: PER_SECTION
    });
    if (mine !== seq1) return
    sectionPage.value = target;
    sections.value = rowsOf(data).map((r) => Object.assign({}, r, { id: String(r.id) }));
    sectionTotal.value = totalOf(data);
    dataTime.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
    if (!sections.value.length) {
      current.value = null;
      clearRight();
      return
    }
    const want = keepId || (current.value && current.value.id);
    const hit = sections.value.find((r) => r.id === String(want)) || sections.value[0];
    if (quiet) {
      current.value = hit;
      return
    }
    await selectSection(hit);
  } catch (e) {
    if (mine !== seq1) return
    sections.value = [];
    errors.sections = e.message || '栏目读取失败';
  } finally {
    if (mine === seq1) loading.sections = false;
  }
}

function clearRight() {
  clauses.value = [];
  clauseTotal.value = 0;
  topics.value = [];
  topicTotal.value = 0;
  selectedIds.value = [];
  newTopic.value = null;
}

async function selectSection(row) {
  if (!row) return
  current.value = row;
  selectedIds.value = [];
  newTopic.value = null;
  clausePage.value = 1;
  topicPage.value = 1;
  await Promise.all([loadClauses(1), loadTopics(1)]);
}

function normalizeClause(r) {
  return Object.assign({}, r, {
    id: String(r.id),
    clause_no: num(r.clause_no),
    clause_title: String(r.clause_title == null ? '' : r.clause_title),
    clause_content: String(r.clause_content == null ? '' : r.clause_content),
    faq_flag: String(r.faq_flag == null ? '0' : r.faq_flag),
    visible_guest: String(r.visible_guest == null ? '0' : r.visible_guest),
    invalidTitle: false,
    invalidContent: false,
    saving: false
  })
}

async function loadClauses(page) {
  if (!current.value) return
  const mine = ++seq2;
  const secId = current.value.id;
  loading.clauses = true;
  errors.clauses = '';
  const target = page || clausePage.value;
  try {
    const data = await callService(API.clauses, { sectionId: secId, page: target, perPage: PER_CLAUSE });
    if (mine !== seq2 || !current.value || current.value.id !== secId) return
    clausePage.value = target;
    clauses.value = rowsOf(data).map(normalizeClause);
    clauseTotal.value = totalOf(data);
    orderBefore.value = clauses.value.map((r) => r.id);
    selectedIds.value = selectedIds.value.filter((id) => clauses.value.some((r) => r.id === id));
  } catch (e) {
    if (mine !== seq2) return
    clauses.value = [];
    errors.clauses = e.message || '条款读取失败';
  } finally {
    if (mine === seq2) loading.clauses = false;
  }
}

function normalizeTopic(r) {
  const ids = String(r.course_ids == null ? '' : r.course_ids)
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
  return Object.assign({}, r, {
    id: String(r.id),
    topic_name: String(r.topic_name == null ? '' : r.topic_name),
    apply_college: String(r.apply_college == null ? '' : r.apply_college),
    open_batch: String(r.open_batch == null ? '' : r.open_batch),
    topic_intro: String(r.topic_intro == null ? '' : r.topic_intro),
    courseIds: ids,
    originCourseIds: ids.slice(),
    invalidName: false,
    saving: false
  })
}

async function loadTopics(page) {
  if (!current.value) return
  const mine = ++seq3;
  const secId = current.value.id;
  loading.topics = true;
  errors.topics = '';
  const target = page || topicPage.value;
  try {
    const data = await callService(API.topics, { sectionId: secId, page: target, perPage: PER_TOPIC });
    if (mine !== seq3 || !current.value || current.value.id !== secId) return
    topicPage.value = target;
    topics.value = rowsOf(data).map(normalizeTopic);
    topicTotal.value = totalOf(data);
  } catch (e) {
    if (mine !== seq3) return
    topics.value = [];
    errors.topics = e.message || '专题读取失败';
  } finally {
    if (mine === seq3) loading.topics = false;
  }
}

function onFilter() {
  sectionPage.value = 1;
  current.value = null;
  clearRight();
  loadSections('', 1);
}
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    keywordTimer = null;
    onFilter();
  }, 300);
}
function clearFilters() {
  filters.sectionType = '';
  filters.visibleScope = '';
  filters.keyword = '';
  onFilter();
}
function refreshAll() {
  loadOptions();
  loadSections(current.value && current.value.id, sectionPage.value);
}
function onSectionPage(page) {
  sectionPage.value = page;
  loadSections('', page);
}
function onClausePage(page) {
  clausePage.value = page;
  selectedIds.value = [];
  loadClauses(page);
}
function onTopicPage(page) {
  topicPage.value = page;
  loadTopics(page);
}
function onTab() {
  if (tab.value === 'clause' && !clauses.value.length) loadClauses(1);
  if (tab.value === 'topic' && !topics.value.length) loadTopics(1);
}

function toggleSelect(row) {
  const idx = selectedIds.value.indexOf(row.id);
  if (idx >= 0) selectedIds.value.splice(idx, 1);
  else selectedIds.value.push(row.id);
}
function toggleAll(checked) {
  selectedIds.value = checked ? clauses.value.map((r) => r.id) : [];
}

async function reloadCurrentCard() {
  if (!current.value) return
  await loadSections(current.value.id, sectionPage.value, true);
}

async function saveClause(row) {
  row.invalidTitle = !String(row.clause_title || '').trim();
  row.invalidContent = !String(row.clause_content || '').trim();
  if (row.invalidTitle || row.invalidContent) {
    ElMessage.warning('标题必填、正文不能为空，已标红阻断');
    return
  }
  row.saving = true;
  try {
    const data = await callService(API.clauseSave, {
      id: row.id,
      clauseTitle: String(row.clause_title).trim(),
      clauseContent: String(row.clause_content),
      faqFlag: row.faq_flag,
      visibleGuest: row.visible_guest
    });
    if (num(data) === 0) ElMessage.warning('条款未更新（可能已被改动），已重新读取');
    else ElMessage.success('条款已保存');
    await loadClauses(clausePage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '保存失败，未写入');
  } finally {
    row.saving = false;
  }
}

async function toggleGuest(row) {
  const value = row.visible_guest;
  try {
    const data = await callService(API.guestFlag, { ids: row.id, visibleGuest: value });
    if (num(data) === 0) ElMessage.warning('游客可见未变更（可能已是该值）');
    else ElMessage.success(value === '1' ? '已设为对游客展示' : '已取消对游客展示');
    await reloadCurrentCard();
  } catch (e) {
    row.visible_guest = value === '1' ? '0' : '1';
    ElMessage.error(e.message || '游客可见保存失败，开关已回弹');
  }
}

async function batchSetGuest() {
  if (!selectedIds.value.length) return
  try {
    const data = await callService(API.guestFlag, { ids: selectedIds.value.join(','), visibleGuest: batchGuest.value });
    if (num(data) === 0) ElMessage.warning('所选条款游客可见已是该值');
    else ElMessage.success('已更新 ' + selectedIds.value.length + ' 条条款的游客可见');
    await loadClauses(clausePage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '批量设置失败');
  }
}

async function doPublish(ids) {
  if (!ids.length) return
  const sectionName = current.value ? current.value.section_name : '';
  const guestText = batchGuest.value === '1' ? '对游客展示' : '不对游客展示';
  try {
    await ElMessageBox.confirm(
      '将发布「' + sectionName + '」下 ' + ids.length + ' 条条款，并' + guestText + '。发布后游客端按此口径可见。',
      '批量发布确认',
      { confirmButtonText: '确认发布', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  saving.batch = true;
  try {
    const data = await callService(API.publish, { ids: ids.join(','), visibleGuest: batchGuest.value });
    if (num(data) === 0) ElMessage.warning('所选项已是已发布状态，未变更');
    else ElMessage.success('已发布 ' + ids.length + ' 条条款');
    selectedIds.value = [];
    await loadClauses(clausePage.value);
    await loadTopics(topicPage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '发布失败，未写入');
  } finally {
    saving.batch = false;
  }
}

function batchPublish() {
  doPublish(selectedIds.value.slice());
}
function publishOne(row) {
  doPublish([row.id]);
}

async function submitOrder(pageIds) {
  if (!current.value) return
  const secId = current.value.id;
  const snapshot = orderBefore.value.slice();
  if (JSON.stringify(pageIds) === JSON.stringify(snapshot)) {
    return
  }
  reorderBusy.value = true;
  try {
    const all = await callService(API.clauses, { sectionId: secId, page: 1, perPage: 500 });
    const allIds = rowsOf(all).map((r) => String(r.id));
    let startIdx = -1;
    if (snapshot.length) startIdx = allIds.indexOf(snapshot[0]);
    let next = allIds.slice();
    if (startIdx >= 0 && pageIds.length) {
      next.splice(startIdx, pageIds.length, ...pageIds);
    } else if (pageIds.length) {
      next = pageIds.slice();
    }
    const data = await callService(API.reorder, { sectionId: secId, ids: next.join(',') });
    if (num(data) === 0) throw new Error('顺序未保存（条数与栏目不匹配），已恢复')
    ElMessage.success('顺序已保存，序号按 1..n 重排');
    orderBefore.value = pageIds.slice();
    await loadClauses(clausePage.value);
  } catch (e) {
    const byId = new Map(clauses.value.map((r) => [r.id, r]));
    clauses.value = snapshot.map((id) => byId.get(id)).filter(Boolean);
    ElMessage.error((e.message || '顺序保存失败') + '，已整栏回滚');
  } finally {
    reorderBusy.value = false;
  }
}

function onDragEnd() {
  if (!current.value || reorderBusy.value) return
  const pageIds = clauses.value.map((r) => r.id);
  submitOrder(pageIds);
}

function studyText(topic) {
  const ids = (topic && topic.courseIds) || [];
  const hits = options.course.filter((o) => ids.indexOf(o.value) >= 0);
  if (!hits.length) return '未选择课程，暂无学习要求'
  return hits.map((o) => o.label + '：' + (o.extra || '未配置学习要求')).join('；')
}

function addTopic() {
  if (!current.value) return
  newTopic.value = {
    id: '',
    topic_no: '',
    topic_name: '',
    apply_college: options.college.length ? options.college[0].value : '',
    open_batch: options.openBatch.length ? options.openBatch[0].value : '',
    topic_intro: '',
    courseIds: [],
    originCourseIds: [],
    topic_status_name: '草稿',
    status_key: 'draft',
    invalidName: false,
    saving: false
  };
}

async function bindRelation(mainId, fieldName, relateTable, relateIds) {
  const res = await request({
    url: BIND,
    method: 'post',
    data: {
      mainTable: TOPIC_TABLE,
      mainId: mainId,
      fieldName: fieldName,
      relateTable: relateTable,
      relateIds: relateIds
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '关系绑定失败')
}
async function unbindRelation(mainId, fieldName, relateTable, relateIds) {
  const res = await request({
    url: UNBIND,
    method: 'post',
    data: {
      mainTable: TOPIC_TABLE,
      mainId: mainId,
      fieldName: fieldName,
      relateTable: relateTable,
      relateIds: relateIds
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '关系解绑失败')
}

async function syncCourses(topicId, row) {
  const origin = row.originCourseIds || [];
  const next = row.courseIds || [];
  const removed = origin.filter((id) => next.indexOf(id) < 0);
  const added = next.filter((id) => origin.indexOf(id) < 0);
  if (removed.length) await unbindRelation(topicId, 'courses', COURSE_TABLE, removed);
  if (added.length) await bindRelation(topicId, 'courses', COURSE_TABLE, added);
  row.originCourseIds = next.slice();
}

async function locateNewTopic(name) {
  const data = await callService(API.topics, { page: 1, perPage: 200 });
  const list = rowsOf(data).filter((r) => String(r.topic_name || '') === name);
  if (!list.length) return ''
  list.sort((a, b) => String(b.create_time || '').localeCompare(String(a.create_time || '')));
  return String(list[0].id)
}

async function saveTopic(row) {
  if (!current.value) return
  row.invalidName = !String(row.topic_name || '').trim();
  if (row.invalidName) {
    ElMessage.warning('专题名称必填，已标红阻断');
    return
  }
  const isNew = !row.id;
  row.saving = true;
  try {
    const data = await callService(API.topicSave, {
      id: row.id || '',
      topicName: String(row.topic_name).trim(),
      applyCollege: row.apply_college || '',
      openBatch: row.open_batch || '',
      topicIntro: row.topic_intro || ''
    });
    if (num(data) === 0) throw new Error('专题未写入（名称为空或记录不存在）')
    if (isNew) {
      const newId = await locateNewTopic(String(row.topic_name).trim());
      if (!newId) throw new Error('专题已创建，但未定位到新记录，请刷新后重试')
      await bindRelation(newId, 'section_ref', SEC_TABLE, [current.value.id]);
      if (row.courseIds.length) await bindRelation(newId, 'courses', COURSE_TABLE, row.courseIds);
      newTopic.value = null;
    } else {
      await syncCourses(row.id, row);
    }
    ElMessage.success('专题已保存（状态草稿）；上架请在迎新门户管理台办理');
    await loadTopics(topicPage.value);
    await reloadCurrentCard();
  } catch (e) {
    ElMessage.error(e.message || '专题保存失败');
  } finally {
    row.saving = false;
  }
}

function previewClause(row) {
  const content = String(row.clause_content || '').trim();
  preview.open = true;
  preview.kind = 'clause';
  preview.title = '条款预览 · 第 ' + row.clause_no + ' 条';
  preview.statusText = row.clause_status_name || '草稿';
  preview.guestText = row.visible_guest === '1' ? '是' : '否';
  preview.lines = content ? [String(row.clause_title || ''), content] : [];
}

function previewTopic(row) {
  preview.open = true;
  preview.kind = 'topic';
  preview.title = '专题预览 · ' + (row.topic_no || '新专题');
  preview.statusText = row.topic_status_name || '草稿';
  preview.guestText = row.status_key === 'online' ? '已上架栏目可见' : '未上架';
  preview.lines = [
    '专题名称：' + (row.topic_name || '—'),
    '适用学院：' + (collegeLabel(row.apply_college) || '—'),
    '开放批次：' + (row.open_batch || '—'),
    '陈列课程：' + (courseText(row) || '—'),
    '学习要求：' + studyText(row),
    '专题说明：' + (row.topic_intro || '—')
  ];
}

function collegeLabel(value) {
  const hit = options.college.find((o) => o.value === String(value));
  return hit ? hit.label : ''
}
function courseText(row) {
  const ids = (row && row.courseIds) || [];
  const hits = options.course.filter((o) => ids.indexOf(o.value) >= 0);
  return hits.map((o) => o.label).join('、')
}

onMounted(async () => {
  loadMe();
  await loadOptions();
  await loadSections('', 1);
});

onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("aside", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createVNode(_component_el_select, {
            modelValue: filters.sectionType,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.sectionType) = $event)),
            size: "small",
            clearable: "",
            placeholder: "栏目类型",
            class: "pge-filter__sel",
            onChange: onFilter
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(options.sectionType, (o) => {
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
            modelValue: filters.visibleScope,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.visibleScope) = $event)),
            size: "small",
            clearable: "",
            placeholder: "可见范围",
            class: "pge-filter__sel",
            onChange: onFilter
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(options.visibleScope, (o) => {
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
            size: "small",
            clearable: "",
            placeholder: "栏目名称 / 编号",
            class: "pge-filter__kw",
            "prefix-icon": unref(Search),
            onInput: onKeyword,
            onKeydown: withKeys(withModifiers(onFilter, ["prevent"]), ["enter"])
          }, null, 8, ["modelValue", "prefix-icon", "onKeydown"]),
          createVNode(_component_el_button, {
            size: "small",
            loading: loading.sections,
            icon: unref(Refresh),
            onClick: refreshAll
          }, {
            default: withCtx(() => [...(_cache[20] || (_cache[20] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading", "icon"])
        ]),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("span", null, [
            _cache[21] || (_cache[21] = createTextVNode("共 ", -1)),
            createElementVNode("b", null, toDisplayString(sectionTotal.value), 1),
            _cache[22] || (_cache[22] = createTextVNode(" 个栏目", -1))
          ]),
          (dataTime.value)
            ? (openBlock(), createElementBlock("span", _hoisted_6, "数据截止 " + toDisplayString(dataTime.value), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        (loading.sections)
          ? (openBlock(), createElementBlock("div", _hoisted_8, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "pge-skeleton__row"
                })
              }), 64)),
              _cache[23] || (_cache[23] = createElementVNode("span", { class: "pge-skeleton__tip" }, "加载中…", -1))
            ]))
          : (errors.sections)
            ? (openBlock(), createElementBlock("p", _hoisted_9, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(errors.sections), 1),
                createVNode(_component_el_button, {
                  link: "",
                  size: "small",
                  onClick: _cache[3] || (_cache[3] = $event => (loadSections()))
                }, {
                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!sections.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_10, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Lock))
                    ]),
                    _: 1
                  }),
                  _cache[26] || (_cache[26] = createElementVNode("span", null, "该筛选下没有栏目", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    size: "small",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_11, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(sections.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["pge-card", { 'is-active': current.value && current.value.id === row.id }]),
                      "aria-selected": current.value && current.value.id === row.id ? 'true' : 'false',
                      title: row.section_name,
                      onClick: $event => (selectSection(row)),
                      onKeydown: withKeys(withModifiers($event => (selectSection(row)), ["prevent"]), ["enter"])
                    }, [
                      createElementVNode("span", {
                        class: "pge-card__bar",
                        style: normalizeStyle({ background: statusColor(row.section_status_name) })
                      }, null, 4),
                      createElementVNode("span", _hoisted_13, [
                        createElementVNode("span", _hoisted_14, toDisplayString(row.section_name), 1),
                        createElementVNode("span", _hoisted_15, toDisplayString(row.section_no), 1),
                        createElementVNode("span", _hoisted_16, [
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle('#1B5FA8'))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.section_type_name || '未分类'), 1)
                            ]),
                            _: 2
                          }, 1032, ["style"]),
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle('#5B6B82'))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.visible_scope_name || '范围未定'), 1)
                            ]),
                            _: 2
                          }, 1032, ["style"]),
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle(statusColor(row.section_status_name)))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.section_status_name || '状态未定'), 1)
                            ]),
                            _: 2
                          }, 1032, ["style"])
                        ]),
                        createElementVNode("span", _hoisted_17, [
                          _cache[27] || (_cache[27] = createTextVNode(" 条款 ", -1)),
                          createElementVNode("b", null, toDisplayString(row.guide_pub), 1),
                          createTextVNode(" / " + toDisplayString(row.guide_all) + " ", 1),
                          createElementVNode("em", _hoisted_18, "排序 " + toDisplayString(row.sort_no), 1)
                        ])
                      ])
                    ], 42, _hoisted_12))
                  }), 128))
                ]))
      ]),
      createElementVNode("div", _hoisted_19, [
        createVNode(_component_el_pagination, {
          small: "",
          layout: "total, prev, pager, next",
          total: sectionTotal.value,
          "page-size": PER_SECTION,
          "current-page": sectionPage.value,
          onCurrentChange: onSectionPage
        }, null, 8, ["total", "current-page"])
      ])
    ]),
    createElementVNode("section", _hoisted_20, [
      createElementVNode("div", _hoisted_21, [
        createElementVNode("div", _hoisted_22, [
          createElementVNode("span", {
            class: "pge-head__title",
            title: current.value ? current.value.section_name : ''
          }, toDisplayString(current.value ? current.value.section_name : '从左侧选择栏目'), 9, _hoisted_23),
          (current.value)
            ? (openBlock(), createBlock(_component_el_tag, {
                key: 0,
                size: "small",
                effect: "plain",
                style: normalizeStyle(tagStyle(statusColor(current.value.section_status_name)))
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(current.value.section_status_name), 1)
                ]),
                _: 1
              }, 8, ["style"]))
            : createCommentVNode("", true),
          (current.value)
            ? (openBlock(), createElementBlock("span", _hoisted_24, toDisplayString(current.value.section_no), 1))
            : createCommentVNode("", true),
          _cache[28] || (_cache[28] = createElementVNode("span", { class: "pge-head__spacer" }, null, -1)),
          createElementVNode("span", _hoisted_25, "编排人 " + toDisplayString(me.nickName || '—'), 1)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: tab.value,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((tab).value = $event)),
          class: "pge-tabs",
          onTabChange: onTab
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              name: "clause",
              label: '条款编排(' + clauseTotal.value + ')'
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              name: "topic",
              label: '专题陈列(' + topicTotal.value + ')'
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_26, [
        (!current.value)
          ? (openBlock(), createElementBlock("p", _hoisted_27, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Lock))
                ]),
                _: 1
              }),
              _cache[29] || (_cache[29] = createElementVNode("span", null, "在左侧选一个栏目后开始编排", -1))
            ]))
          : (tab.value === 'clause')
            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_28, [
                  createVNode(_component_el_checkbox, {
                    "model-value": allSelected.value,
                    indeterminate: someSelected.value,
                    disabled: !clauses.value.length,
                    onChange: toggleAll
                  }, {
                    default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                      createTextVNode(" 全选本页 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["model-value", "indeterminate", "disabled"]),
                  createElementVNode("span", _hoisted_29, [
                    _cache[31] || (_cache[31] = createTextVNode("已选 ", -1)),
                    createElementVNode("b", null, toDisplayString(selectedIds.value.length), 1),
                    _cache[32] || (_cache[32] = createTextVNode(" 条", -1))
                  ]),
                  createVNode(_component_el_select, {
                    modelValue: batchGuest.value,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((batchGuest).value = $event)),
                    size: "small",
                    class: "pge-toolbar__guest",
                    disabled: !selectedIds.value.length
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "对游客展示",
                        value: "1"
                      }),
                      createVNode(_component_el_option, {
                        label: "不对游客展示",
                        value: "0"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    disabled: !selectedIds.value.length,
                    onClick: batchSetGuest
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("批量设置游客可见", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    loading: saving.batch,
                    disabled: !selectedIds.value.length,
                    onClick: batchPublish
                  }, {
                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                      createTextVNode(" 批量发布 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading", "disabled"]),
                  _cache[36] || (_cache[36] = createElementVNode("span", { class: "pge-toolbar__spacer" }, null, -1)),
                  createElementVNode("span", _hoisted_30, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Rank))
                      ]),
                      _: 1
                    }),
                    _cache[35] || (_cache[35] = createTextVNode("拖动左侧手柄调整顺序，释放即按新序重编号 1..n ", -1))
                  ])
                ]),
                (loading.clauses)
                  ? (openBlock(), createElementBlock("div", _hoisted_31, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                        return createElementVNode("div", {
                          key: n,
                          class: "pge-skeleton__row"
                        })
                      }), 64)),
                      _cache[37] || (_cache[37] = createElementVNode("span", { class: "pge-skeleton__tip" }, "加载中…", -1))
                    ]))
                  : (errors.clauses)
                    ? (openBlock(), createElementBlock("p", _hoisted_32, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", null, toDisplayString(errors.clauses), 1),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: _cache[6] || (_cache[6] = $event => (loadClauses(clausePage.value)))
                        }, {
                          default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!clauses.value.length)
                      ? (openBlock(), createElementBlock("p", _hoisted_33, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Lock))
                            ]),
                            _: 1
                          }),
                          _cache[40] || (_cache[40] = createElementVNode("span", null, "该栏目还没有条款", -1)),
                          createVNode(_component_el_button, {
                            link: "",
                            size: "small",
                            onClick: _cache[7] || (_cache[7] = $event => (loadClauses(1)))
                          }, {
                            default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createBlock(unref(draggable), {
                          key: 3,
                          modelValue: clauses.value,
                          "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((clauses).value = $event)),
                          "item-key": "id",
                          handle: ".pge-clause__handle",
                          animation: 160,
                          "ghost-class": "is-ghost",
                          class: normalizeClass(["pge-clauses", { 'is-busy': reorderBusy.value }]),
                          onEnd: onDragEnd
                        }, {
                          item: withCtx(({ element: row }) => [
                            createElementVNode("div", {
                              class: normalizeClass(["pge-clause", { 'is-published': row.status_key === 'published', 'is-invalid': row.invalidTitle || row.invalidContent }])
                            }, [
                              createElementVNode("span", _hoisted_34, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Rank))
                                  ]),
                                  _: 1
                                })
                              ]),
                              createElementVNode("span", {
                                class: "pge-clause__no",
                                title: '序号 ' + row.clause_no
                              }, toDisplayString(row.clause_no), 9, _hoisted_35),
                              createElementVNode("div", _hoisted_36, [
                                createElementVNode("div", _hoisted_37, [
                                  createVNode(_component_el_checkbox, {
                                    class: "pge-clause__check",
                                    "model-value": selectedIds.value.includes(row.id),
                                    onChange: $event => (toggleSelect(row))
                                  }, null, 8, ["model-value", "onChange"]),
                                  createVNode(_component_el_input, {
                                    modelValue: row.clause_title,
                                    "onUpdate:modelValue": $event => ((row.clause_title) = $event),
                                    size: "small",
                                    class: normalizeClass(["pge-clause__title", { 'is-error': row.invalidTitle }]),
                                    maxlength: "120",
                                    placeholder: "条款标题（必填）",
                                    onInput: $event => (row.invalidTitle = false)
                                  }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "onInput"]),
                                  createVNode(_component_el_tag, {
                                    size: "small",
                                    effect: "plain",
                                    style: normalizeStyle(tagStyle(row.faq_flag === '1' ? '#D98A1F' : '#5B6B82'))
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(row.faq_flag === '1' ? '常见问题' : '普通条款'), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["style"]),
                                  createVNode(_component_el_tag, {
                                    size: "small",
                                    effect: "plain",
                                    style: normalizeStyle(tagStyle(statusColor(row.clause_status_name)))
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(row.clause_status_name), 1)
                                    ]),
                                    _: 2
                                  }, 1032, ["style"])
                                ]),
                                createVNode(_component_el_input, {
                                  modelValue: row.clause_content,
                                  "onUpdate:modelValue": $event => ((row.clause_content) = $event),
                                  type: "textarea",
                                  autosize: { minRows: 2, maxRows: 5 },
                                  class: normalizeClass(["pge-clause__body", { 'is-error': row.invalidContent }]),
                                  maxlength: "2000",
                                  placeholder: "条款正文（必填，游客端按此展示）",
                                  onInput: $event => (row.invalidContent = false)
                                }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "onInput"]),
                                createElementVNode("div", _hoisted_38, [
                                  createElementVNode("label", _hoisted_39, [
                                    _cache[41] || (_cache[41] = createElementVNode("span", null, "常见问题", -1)),
                                    createVNode(_component_el_switch, {
                                      modelValue: row.faq_flag,
                                      "onUpdate:modelValue": $event => ((row.faq_flag) = $event),
                                      "active-value": "1",
                                      "inactive-value": "0",
                                      size: "small"
                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                  ]),
                                  createElementVNode("label", _hoisted_40, [
                                    _cache[42] || (_cache[42] = createElementVNode("span", null, "对游客展示", -1)),
                                    createVNode(_component_el_switch, {
                                      modelValue: row.visible_guest,
                                      "onUpdate:modelValue": $event => ((row.visible_guest) = $event),
                                      "active-value": "1",
                                      "inactive-value": "0",
                                      size: "small",
                                      onChange: $event => (toggleGuest(row))
                                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                  ]),
                                  (row.invalidTitle || row.invalidContent)
                                    ? (openBlock(), createElementBlock("span", _hoisted_41, [
                                        createVNode(_component_el_icon, null, {
                                          default: withCtx(() => [
                                            createVNode(unref(CircleClose))
                                          ]),
                                          _: 1
                                        }),
                                        createTextVNode(toDisplayString(row.invalidTitle ? '标题必填' : '正文不能为空'), 1)
                                      ]))
                                    : createCommentVNode("", true),
                                  _cache[46] || (_cache[46] = createElementVNode("span", { class: "pge-clause__spacer" }, null, -1)),
                                  createVNode(_component_el_button, {
                                    link: "",
                                    size: "small",
                                    onClick: $event => (previewClause(row))
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_icon, null, {
                                        default: withCtx(() => [
                                          createVNode(unref(View))
                                        ]),
                                        _: 1
                                      }),
                                      _cache[43] || (_cache[43] = createTextVNode("预览 ", -1))
                                    ]),
                                    _: 1
                                  }, 8, ["onClick"]),
                                  (row.status_key !== 'published')
                                    ? (openBlock(), createBlock(_component_el_button, {
                                        key: 1,
                                        size: "small",
                                        type: "primary",
                                        plain: "",
                                        disabled: saving.batch,
                                        onClick: $event => (publishOne(row))
                                      }, {
                                        default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                          createTextVNode(" 发布 ", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["disabled", "onClick"]))
                                    : createCommentVNode("", true),
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    type: "primary",
                                    loading: row.saving,
                                    onClick: $event => (saveClause(row))
                                  }, {
                                    default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                      createTextVNode("保存", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["loading", "onClick"])
                                ])
                              ])
                            ], 2)
                          ]),
                          _: 1
                        }, 8, ["modelValue", "class"])),
                createElementVNode("div", _hoisted_42, [
                  createElementVNode("span", { class: "pge-foot__tip" }, "每页 " + toDisplayString(PER_CLAUSE) + " 条 · 按序号升序"),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "total, prev, pager, next",
                    total: clauseTotal.value,
                    "page-size": PER_CLAUSE,
                    "current-page": clausePage.value,
                    onCurrentChange: onClausePage
                  }, null, 8, ["total", "current-page"])
                ])
              ], 64))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("span", _hoisted_44, [
                    _cache[47] || (_cache[47] = createTextVNode("该栏目专题 ", -1)),
                    createElementVNode("b", null, toDisplayString(topicTotal.value), 1),
                    _cache[48] || (_cache[48] = createTextVNode(" 个", -1))
                  ]),
                  _cache[50] || (_cache[50] = createElementVNode("span", { class: "pge-toolbar__hint" }, "学习要求只读取自课程；保存后状态为草稿，上架请在迎新门户管理台办理", -1)),
                  _cache[51] || (_cache[51] = createElementVNode("span", { class: "pge-toolbar__spacer" }, null, -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    icon: unref(Plus),
                    disabled: !!newTopic.value,
                    onClick: addTopic
                  }, {
                    default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                      createTextVNode("新增专题", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon", "disabled"])
                ]),
                (loading.topics)
                  ? (openBlock(), createElementBlock("div", _hoisted_45, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                        return createElementVNode("div", {
                          key: n,
                          class: "pge-skeleton__row"
                        })
                      }), 64)),
                      _cache[52] || (_cache[52] = createElementVNode("span", { class: "pge-skeleton__tip" }, "加载中…", -1))
                    ]))
                  : (errors.topics)
                    ? (openBlock(), createElementBlock("p", _hoisted_46, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(CircleClose))
                          ]),
                          _: 1
                        }),
                        createElementVNode("span", null, toDisplayString(errors.topics), 1),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: _cache[9] || (_cache[9] = $event => (loadTopics(topicPage.value)))
                        }, {
                          default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!topics.value.length && !newTopic.value)
                      ? (openBlock(), createElementBlock("p", _hoisted_47, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Lock))
                            ]),
                            _: 1
                          }),
                          _cache[55] || (_cache[55] = createElementVNode("span", null, "该栏目还没有专题", -1)),
                          createVNode(_component_el_button, {
                            link: "",
                            size: "small",
                            onClick: addTopic
                          }, {
                            default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                              createTextVNode("新增专题", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : createCommentVNode("", true),
                createElementVNode("div", _hoisted_48, [
                  (newTopic.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_49, [
                        createElementVNode("header", _hoisted_50, [
                          _cache[59] || (_cache[59] = createElementVNode("span", { class: "pge-topic__no" }, "新专题", -1)),
                          createVNode(_component_el_input, {
                            modelValue: newTopic.value.topic_name,
                            "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((newTopic.value.topic_name) = $event)),
                            size: "small",
                            class: normalizeClass(["pge-topic__name", { 'is-error': newTopic.value.invalidName }]),
                            placeholder: "专题名称（必填）",
                            maxlength: "80",
                            onInput: _cache[11] || (_cache[11] = $event => (newTopic.value.invalidName = false))
                          }, null, 8, ["modelValue", "class"]),
                          createVNode(_component_el_tag, {
                            size: "small",
                            effect: "plain",
                            style: normalizeStyle(tagStyle('#5B6B82'))
                          }, {
                            default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                              createTextVNode("草稿", -1)
                            ]))]),
                            _: 1
                          }, 8, ["style"]),
                          _cache[60] || (_cache[60] = createElementVNode("span", { class: "pge-topic__spacer" }, null, -1)),
                          createVNode(_component_el_button, {
                            link: "",
                            size: "small",
                            onClick: _cache[12] || (_cache[12] = $event => (newTopic.value = null))
                          }, {
                            default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            loading: newTopic.value.saving,
                            onClick: _cache[13] || (_cache[13] = $event => (saveTopic(newTopic.value)))
                          }, {
                            default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                              createTextVNode("保存", -1)
                            ]))]),
                            _: 1
                          }, 8, ["loading"])
                        ]),
                        createElementVNode("div", _hoisted_51, [
                          createElementVNode("label", _hoisted_52, [
                            _cache[61] || (_cache[61] = createElementVNode("span", null, "适用学院", -1)),
                            createVNode(_component_el_select, {
                              modelValue: newTopic.value.apply_college,
                              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((newTopic.value.apply_college) = $event)),
                              size: "small",
                              filterable: "",
                              placeholder: "选择学院"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(options.college, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("label", _hoisted_53, [
                            _cache[62] || (_cache[62] = createElementVNode("span", null, "开放批次", -1)),
                            createVNode(_component_el_select, {
                              modelValue: newTopic.value.open_batch,
                              "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((newTopic.value.open_batch) = $event)),
                              size: "small",
                              filterable: "",
                              "allow-create": "",
                              "default-first-option": "",
                              placeholder: "选择或输入批次"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(options.openBatch, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("label", _hoisted_54, [
                            _cache[63] || (_cache[63] = createElementVNode("span", null, "陈列课程（只列已上架）", -1)),
                            createVNode(_component_el_select, {
                              modelValue: newTopic.value.courseIds,
                              "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((newTopic.value.courseIds) = $event)),
                              size: "small",
                              multiple: "",
                              "collapse-tags": "",
                              filterable: "",
                              placeholder: "选择已上架课程"
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(options.course, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          createElementVNode("div", _hoisted_55, [
                            _cache[64] || (_cache[64] = createElementVNode("span", null, "学习要求（只读，取自课程）", -1)),
                            createElementVNode("p", _hoisted_56, toDisplayString(studyText(newTopic.value)), 1)
                          ])
                        ]),
                        createVNode(_component_el_input, {
                          modelValue: newTopic.value.topic_intro,
                          "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((newTopic.value.topic_intro) = $event)),
                          type: "textarea",
                          autosize: { minRows: 2, maxRows: 4 },
                          maxlength: "500",
                          "show-word-limit": "",
                          placeholder: "专题说明（写入 M17 topic_intro）"
                        }, null, 8, ["modelValue"])
                      ]))
                    : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(topics.value, (t) => {
                    return (openBlock(), createElementBlock("div", {
                      key: t.id,
                      class: "pge-topic"
                    }, [
                      createElementVNode("header", _hoisted_57, [
                        createElementVNode("span", _hoisted_58, toDisplayString(t.topic_no), 1),
                        createVNode(_component_el_input, {
                          modelValue: t.topic_name,
                          "onUpdate:modelValue": $event => ((t.topic_name) = $event),
                          size: "small",
                          class: normalizeClass(["pge-topic__name", { 'is-error': t.invalidName }]),
                          placeholder: "专题名称（必填）",
                          maxlength: "80",
                          onInput: $event => (t.invalidName = false)
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "onInput"]),
                        createVNode(_component_el_tag, {
                          size: "small",
                          effect: "plain",
                          style: normalizeStyle(tagStyle(statusColor(t.topic_status_name)))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(t.topic_status_name), 1)
                          ]),
                          _: 2
                        }, 1032, ["style"]),
                        _cache[67] || (_cache[67] = createElementVNode("span", { class: "pge-topic__spacer" }, null, -1)),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: $event => (previewTopic(t))
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(View))
                              ]),
                              _: 1
                            }),
                            _cache[65] || (_cache[65] = createTextVNode("预览 ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"]),
                        createVNode(_component_el_button, {
                          size: "small",
                          type: "primary",
                          loading: t.saving,
                          onClick: $event => (saveTopic(t))
                        }, {
                          default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                            createTextVNode("保存", -1)
                          ]))]),
                          _: 1
                        }, 8, ["loading", "onClick"])
                      ]),
                      createElementVNode("div", _hoisted_59, [
                        createElementVNode("label", _hoisted_60, [
                          _cache[68] || (_cache[68] = createElementVNode("span", null, "适用学院", -1)),
                          createVNode(_component_el_select, {
                            modelValue: t.apply_college,
                            "onUpdate:modelValue": $event => ((t.apply_college) = $event),
                            size: "small",
                            filterable: "",
                            placeholder: "选择学院"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(options.college, (o) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: o.value,
                                  label: o.label,
                                  value: o.value
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createElementVNode("label", _hoisted_61, [
                          _cache[69] || (_cache[69] = createElementVNode("span", null, "开放批次", -1)),
                          createVNode(_component_el_select, {
                            modelValue: t.open_batch,
                            "onUpdate:modelValue": $event => ((t.open_batch) = $event),
                            size: "small",
                            filterable: "",
                            "allow-create": "",
                            "default-first-option": "",
                            placeholder: "选择或输入批次"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(options.openBatch, (o) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: o.value,
                                  label: o.label,
                                  value: o.value
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createElementVNode("label", _hoisted_62, [
                          _cache[70] || (_cache[70] = createElementVNode("span", null, "陈列课程（只列已上架）", -1)),
                          createVNode(_component_el_select, {
                            modelValue: t.courseIds,
                            "onUpdate:modelValue": $event => ((t.courseIds) = $event),
                            size: "small",
                            multiple: "",
                            "collapse-tags": "",
                            filterable: "",
                            placeholder: "选择已上架课程"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(options.course, (o) => {
                                return (openBlock(), createBlock(_component_el_option, {
                                  key: o.value,
                                  label: o.label,
                                  value: o.value
                                }, null, 8, ["label", "value"]))
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        createElementVNode("div", _hoisted_63, [
                          _cache[71] || (_cache[71] = createElementVNode("span", null, "学习要求（只读，取自课程）", -1)),
                          createElementVNode("p", _hoisted_64, toDisplayString(studyText(t)), 1)
                        ])
                      ]),
                      createVNode(_component_el_input, {
                        modelValue: t.topic_intro,
                        "onUpdate:modelValue": $event => ((t.topic_intro) = $event),
                        type: "textarea",
                        autosize: { minRows: 2, maxRows: 4 },
                        maxlength: "500",
                        "show-word-limit": "",
                        placeholder: "专题说明（写入 M17 topic_intro）"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_65, [
                  createElementVNode("span", { class: "pge-foot__tip" }, "每页 " + toDisplayString(PER_TOPIC) + " 条 · 按专题编号升序"),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "total, prev, pager, next",
                    total: topicTotal.value,
                    "page-size": PER_TOPIC,
                    "current-page": topicPage.value,
                    onCurrentChange: onTopicPage
                  }, null, 8, ["total", "current-page"])
                ])
              ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: preview.open,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((preview.open) = $event)),
      title: preview.title,
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[18] || (_cache[18] = $event => (preview.open = false))
        }, {
          default: withCtx(() => [...(_cache[72] || (_cache[72] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "pge-preview"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "对象类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(preview.kind === 'clause' ? '条款' : '专题'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(preview.statusText), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "对游客展示" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(preview.guestText), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属栏目" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(current.value ? current.value.section_name : '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_66, [
          createElementVNode("p", _hoisted_67, toDisplayString(preview.kind === 'clause' ? '游客端正文' : '专题说明与陈列课程'), 1),
          (openBlock(true), createElementBlock(Fragment, null, renderList(preview.lines, (line, i) => {
            return (openBlock(), createElementBlock("p", {
              key: i,
              class: "pge-preview__line"
            }, toDisplayString(line), 1))
          }), 128)),
          (!preview.lines.length)
            ? (openBlock(), createElementBlock("p", _hoisted_68, "暂无内容，请先填写后再预览"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c6aa293d"]]);

export { Page, Page as default };
