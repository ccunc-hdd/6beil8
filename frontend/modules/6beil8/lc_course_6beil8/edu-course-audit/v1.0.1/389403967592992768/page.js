const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, withKeys, createTextVNode, normalizeClass, withModifiers, createCommentVNode, normalizeStyle, createStaticVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "eca",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "eca-body" };
const _hoisted_3 = {
  class: "eca-col eca-col--queue",
  "aria-label": "待审课程队列"
};
const _hoisted_4 = { class: "eca-head" };
const _hoisted_5 = { class: "eca-head__title" };
const _hoisted_6 = { class: "eca-head__badge" };
const _hoisted_7 = { class: "eca-filter" };
const _hoisted_8 = { class: "eca-toolbar" };
const _hoisted_9 = { class: "eca-toolbar__time" };
const _hoisted_10 = { class: "eca-stats" };
const _hoisted_11 = { class: "eca-stat" };
const _hoisted_12 = { class: "eca-stat is-ok" };
const _hoisted_13 = { class: "eca-stat is-risk" };
const _hoisted_14 = { class: "eca-batch" };
const _hoisted_15 = { class: "eca-batch__n" };
const _hoisted_16 = {
  key: 0,
  class: "eca-skeleton"
};
const _hoisted_17 = {
  key: 1,
  class: "eca-state is-error"
};
const _hoisted_18 = {
  key: 2,
  class: "eca-state is-empty"
};
const _hoisted_19 = ["aria-selected", "onClick"];
const _hoisted_20 = { class: "eca-card__top" };
const _hoisted_21 = { class: "eca-card__name" };
const _hoisted_22 = { class: "eca-card__meta" };
const _hoisted_23 = { class: "eca-card__no" };
const _hoisted_24 = { class: "eca-card__foot" };
const _hoisted_25 = { class: "eca-card__hour" };
const _hoisted_26 = { class: "eca-card__quiz" };
const _hoisted_27 = {
  key: 0,
  class: "eca-card__risk"
};
const _hoisted_28 = {
  key: 1,
  class: "eca-card__ok"
};
const _hoisted_29 = { class: "eca-card__waitline" };
const _hoisted_30 = {
  key: 0,
  class: "eca-pager"
};
const _hoisted_31 = {
  key: 1,
  class: "eca-batchres"
};
const _hoisted_32 = { class: "eca-batchres__title" };
const _hoisted_33 = { class: "eca-batchres__no" };
const _hoisted_34 = { class: "eca-batchres__msg" };
const _hoisted_35 = {
  class: "eca-col eca-col--check",
  "aria-label": "课程与章节题目检查"
};
const _hoisted_36 = { class: "eca-head" };
const _hoisted_37 = { class: "eca-head__title" };
const _hoisted_38 = {
  key: 0,
  class: "eca-head__badge is-plain"
};
const _hoisted_39 = { class: "eca-head__right" };
const _hoisted_40 = {
  key: 0,
  class: "eca-head__time"
};
const _hoisted_41 = {
  key: 0,
  class: "eca-state is-empty eca-state--fill"
};
const _hoisted_42 = { class: "eca-course" };
const _hoisted_43 = { class: "eca-course__top" };
const _hoisted_44 = { class: "eca-course__name" };
const _hoisted_45 = { class: "eca-course__meta" };
const _hoisted_46 = { class: "eca-meta" };
const _hoisted_47 = { class: "eca-meta" };
const _hoisted_48 = { class: "eca-meta" };
const _hoisted_49 = { class: "eca-course__reqtext" };
const _hoisted_50 = { class: "eca-check" };
const _hoisted_51 = { class: "eca-check__bar" };
const _hoisted_52 = { class: "eca-check__sum" };
const _hoisted_53 = {
  key: 0,
  class: "eca-skeleton"
};
const _hoisted_54 = {
  key: 1,
  class: "eca-state is-error"
};
const _hoisted_55 = {
  key: 2,
  class: "eca-state is-empty"
};
const _hoisted_56 = ["onClick"];
const _hoisted_57 = { class: "eca-chapter__no" };
const _hoisted_58 = { class: "eca-chapter__mid" };
const _hoisted_59 = { class: "eca-chapter__title" };
const _hoisted_60 = { class: "eca-chapter__sub" };
const _hoisted_61 = { class: "eca-chapter__fold" };
const _hoisted_62 = {
  key: 0,
  class: "eca-evidence"
};
const _hoisted_63 = { class: "eca-evidence__text" };
const _hoisted_64 = {
  key: 0,
  class: "eca-state is-loading"
};
const _hoisted_65 = {
  key: 1,
  class: "eca-state is-error"
};
const _hoisted_66 = {
  key: 2,
  class: "eca-state is-empty"
};
const _hoisted_67 = {
  key: 4,
  class: "eca-pager"
};
const _hoisted_68 = {
  class: "eca-col eca-col--act",
  "aria-label": "审核动作"
};
const _hoisted_69 = {
  key: 0,
  class: "eca-state is-empty eca-state--fill"
};
const _hoisted_70 = { class: "eca-risk__title" };
const _hoisted_71 = {
  key: 0,
  class: "eca-risk__list"
};
const _hoisted_72 = {
  key: 1,
  class: "eca-risk__sub"
};
const _hoisted_73 = { class: "eca-acts" };
const _hoisted_74 = { class: "eca-timeline" };
const _hoisted_75 = { class: "eca-dlg__course" };
const _hoisted_76 = { class: "eca-form-tip" };
const _hoisted_77 = { class: "eca-form-id" };
const QUEUE_PER = 8;
const CHECK_PER = 10;
const formTable = 'lc_course_6beil8';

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
  queue: '/api/lc/data-service/lc_course_6beil8_edu_course_audit_queue',
  stats: '/api/lc/data-service/lc_course_6beil8_edu_course_audit_stats',
  check: '/api/lc/data-service/lc_course_6beil8_edu_course_audit_check',
  quizzes: '/api/lc/data-service/lc_course_6beil8_edu_course_audit_quizzes',
  options: '/api/lc/data-service/lc_course_6beil8_edu_course_audit_options',
  approve: '/api/lc/data-service/lc_course_6beil8_edu_course_audit_approve',
  reject: '/api/lc/data-service/lc_course_6beil8_edu_course_audit_reject'
};

const TONE = {
  success: '#2E9E5B',
  muted: '#5B6B82',
  disabled: '#B9C4D4'
};

const appId = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = typeof window !== 'undefined' && window.location.pathname.match(/^\/app\/([^/]+)\//);
  return hit ? hit[1] : ''
})();

const stats = reactive({
  pending_total: 0,
  ready_total: 0,
  risk_total: 0,
  chapter_total: 0,
  quiz_total: 0,
  avg_pass_score: 0,
  data_time: ''
});
const options = reactive({ courseType: [], applyCollege: [] });
const filters = reactive({ courseType: '', applyCollege: '', keyword: '' });

const queueRows = ref([]);
const queueTotal = ref(0);
const queuePage = ref(1);
const queueLoading = ref(false);
const queueError = ref('');
const refreshing = ref(false);

const current = ref(null);
const checkRows = ref([]);
const checkTotal = ref(0);
const checkPage = ref(1);
const checkLoading = ref(false);
const checkError = ref('');
const expandedIds = ref([]);
const quizzes = reactive({});

const selectedIds = ref([]);
const batching = ref(false);
const batchResults = ref([]);
const approveBusy = ref(false);
const rejecting = ref(false);
const rejectOpen = ref(false);
const rejectReason = ref('');
const rejectTarget = ref(null);
const auditLog = ref([]);

const formOpen = ref(false);
const formMode = ref('view');
const formId = ref('');
const formTitle = computed(() => (formMode.value === 'view' ? '课程详情（只读）' : '课程编辑'));
const formTip = computed(() => (formId.value ? '只读预览，关闭后返回审核台，不影响当前选中。' : '未选择课程。'));
const formPath = computed(() => {
  const base = '/dynamic/' + formTable + '/form';
  return appId ? '/app/' + appId + base : base
});

let seq = 0;

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function fmtHour(value) {
  const n = num(value);
  return n ? (Math.round(n * 10) / 10).toString() : '0'
}
function waitText(minutes) {
  const m = num(minutes);
  if (m < 60) return m + ' 分钟'
  if (m < 1440) return Math.floor(m / 60) + ' 小时 ' + (m % 60) + ' 分'
  return Math.floor(m / 1440) + ' 天 ' + Math.floor((m % 1440) / 60) + ' 小时'
}
function nowText() {
  const d = new Date();
  const p = (v) => (v < 10 ? '0' + v : '' + v);
  return p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}
function auditUser() {
  try {
    return sessionStorage.getItem('nickName') || sessionStorage.getItem('userName') || '当前登录人'
  } catch (e) {
    return '当前登录人'
  }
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
async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

function chapterStatusStyle(name) {
  const color = name === '已发布' ? TONE.success : name === '草稿' ? TONE.muted : TONE.disabled;
  return { color: color, borderColor: color + '55', background: color + '12' }
}

const typeOptions = computed(() => options.courseType || []);
const collegeOptions = computed(() => options.applyCollege || []);
const readyIds = computed(() => queueRows.value.filter((r) => num(r.has_risk) === 0).map((r) => r.id));
const allReadySelected = computed(
  () => readyIds.value.length > 0 && selectedIds.value.length === readyIds.value.length
);
const partialSelected = computed(
  () => selectedIds.value.length > 0 && selectedIds.value.length < readyIds.value.length
);
const batchOkCount = computed(() => batchResults.value.filter((r) => r.ok).length);

const checkQuizTotal = computed(() => checkRows.value.reduce((sum, r) => sum + num(r.quiz_count), 0));
const missingCount = computed(() => checkRows.value.filter((r) => num(r.quiz_missing) === 1).length);
const riskItems = computed(() => {
  const items = [];
  if (!current.value) return items
  if (!checkRows.value.length) items.push('该课程没有任何章节');
  if (num(current.value.pass_score) <= 0) items.push('结业分值缺失（需大于 0）');
  if (!current.value.study_require) items.push('学习要求为空');
  checkRows.value
    .filter((r) => num(r.quiz_missing) === 1)
    .forEach((r) => items.push('第 ' + r.chapter_no + ' 章没有题目'));
  return items
});
const canApprove = computed(
  () => !!current.value && !checkLoading.value && checkRows.value.length > 0 && riskItems.value.length === 0
);
const reasonLen = computed(() => (rejectReason.value || '').trim().length);
const logsOfCurrent = computed(() => {
  if (!current.value) return []
  return auditLog.value.filter((log) => log.id === current.value.id)
});

function quizState(chapterId) {
  const hit = quizzes[chapterId];
  return hit || { loading: false, error: '', rows: [] }
}
function isOpen(chapterId) {
  return expandedIds.value.indexOf(chapterId) >= 0
}

async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const rows = rowsOf(data);
    options.courseType = rows.filter((r) => r.kind === 'courseType');
    options.applyCollege = rows.filter((r) => r.kind === 'applyCollege');
  } catch (e) {
    options.courseType = [];
    options.applyCollege = [];
  }
}

async function loadStats() {
  try {
    const data = await callService(API.stats, {});
    const row = rowsOf(data)[0] || {};
    stats.pending_total = num(row.pending_total);
    stats.ready_total = num(row.ready_total);
    stats.risk_total = num(row.risk_total);
    stats.chapter_total = num(row.chapter_total);
    stats.quiz_total = num(row.quiz_total);
    stats.avg_pass_score = num(row.avg_pass_score);
    stats.data_time = row.data_time || '';
  } catch (e) {
    stats.data_time = '';
  }
}

async function loadQueue(reset) {
  if (reset) queuePage.value = 1;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const payload = { page: queuePage.value, perPage: QUEUE_PER };
    if (filters.courseType) payload.courseType = filters.courseType;
    if (filters.applyCollege) payload.applyCollege = filters.applyCollege;
    if (filters.keyword) payload.keyword = filters.keyword;
    const data = await callService(API.queue, payload);
    queueRows.value = rowsOf(data);
    queueTotal.value = totalOf(data);
    selectedIds.value = [];
    if (!queueRows.value.length) {
      current.value = null;
      checkRows.value = [];
      checkTotal.value = 0;
      return
    }
    const still = queueRows.value.filter((r) => current.value && r.id === current.value.id)[0];
    if (still) {
      current.value = still;
      await loadCheck();
    } else {
      await selectCourse(queueRows.value[0]);
    }
  } catch (e) {
    queueError.value = '待审队列加载失败：' + (e.message || '服务异常');
    queueRows.value = [];
    queueTotal.value = 0;
    current.value = null;
    checkRows.value = [];
  } finally {
    queueLoading.value = false;
  }
}

async function selectCourse(row) {
  if (!row) return
  current.value = row;
  expandedIds.value = [];
  checkPage.value = 1;
  await loadCheck();
}

async function loadCheck() {
  if (!current.value) return
  const token = ++seq;
  checkLoading.value = true;
  checkError.value = '';
  try {
    const data = await callService(API.check, {
      courseKey: current.value.id,
      page: checkPage.value,
      perPage: CHECK_PER
    });
    if (token !== seq) return
    checkRows.value = rowsOf(data);
    checkTotal.value = totalOf(data);
  } catch (e) {
    if (token !== seq) return
    checkError.value = '检查清单加载失败：' + (e.message || '服务异常');
    checkRows.value = [];
    checkTotal.value = 0;
  } finally {
    if (token === seq) checkLoading.value = false;
  }
}

async function toggleChapter(chapter) {
  const id = chapter.id;
  const idx = expandedIds.value.indexOf(id);
  if (idx >= 0) {
    expandedIds.value = expandedIds.value.filter((x) => x !== id);
    return
  }
  expandedIds.value = expandedIds.value.concat([id]);
  if (!quizzes[id] || (!quizzes[id].rows.length && !quizzes[id].loading)) {
    await loadQuizzes(chapter);
  }
}

async function loadQuizzes(chapter) {
  if (!current.value) return
  const id = chapter.id;
  quizzes[id] = { loading: true, error: '', rows: [] };
  try {
    const data = await callService(API.quizzes, {
      courseKey: current.value.id,
      chapterKey: chapter.chapter_no,
      page: 1,
      perPage: CHECK_PER
    });
    quizzes[id] = { loading: false, error: '', rows: rowsOf(data) };
  } catch (e) {
    quizzes[id] = { loading: false, error: '题目加载失败：' + (e.message || '服务异常'), rows: [] };
  }
}

function onFilter() {
  loadQueue(true);
}
function clearFilters() {
  filters.courseType = '';
  filters.applyCollege = '';
  filters.keyword = '';
  loadQueue(true);
}
function onQueuePage(page) {
  queuePage.value = page;
  loadQueue(false);
}
function onCheckPage(page) {
  checkPage.value = page;
  loadCheck();
}
function onQueueKey(event) {
  if (!queueRows.value.length) return
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
  if (!step) return
  event.preventDefault();
  const index = queueRows.value.findIndex((r) => current.value && r.id === current.value.id);
  const next = Math.min(queueRows.value.length - 1, Math.max(0, index + step));
  selectCourse(queueRows.value[next]);
}

function toggleSelect(row) {
  if (num(row.has_risk) === 1) return
  const hit = selectedIds.value.indexOf(row.id);
  if (hit >= 0) selectedIds.value = selectedIds.value.filter((id) => id !== row.id);
  else selectedIds.value = selectedIds.value.concat([row.id]);
}
function onSelectAll(checked) {
  selectedIds.value = checked ? readyIds.value.slice() : [];
}

function logAction(row, ok, text) {
  auditLog.value.unshift({ id: row.id, at: nowText(), ok: ok, text: text });
}

async function approveOne(row) {
  const data = await callService(API.approve, { id: row.id });
  return num(data)
}

async function doApprove() {
  if (!canApprove.value) {
    ElMessage.warning('检查项未齐备，不能放行');
    return
  }
  const course = current.value;
  try {
    await ElMessageBox.confirm(
      '确认通过《' + course.course_name + '》并立即上架？上架后新生即可学习。',
      '通过并上架',
      { type: 'warning', confirmButtonText: '确认上架', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  approveBusy.value = true;
  try {
    const affected = await approveOne(course);
    if (affected > 0) {
      logAction(course, true, '通过并上架（审核人：' + auditUser() + '）');
      ElMessage.success('已上架，课程移出待审队列');
      await reloadAll(false);
    } else {
      logAction(course, false, '放行未生效：已不在待审队列或缺项未补齐');
      ElMessage.warning('放行未生效：该课程已不在待审队列，或缺项未补齐');
      await reloadAll(true);
    }
  } catch (e) {
    ElMessage.error('放行失败：' + (e.message || '服务异常'));
  } finally {
    approveBusy.value = false;
  }
}

function openReject() {
  if (!current.value) return
  rejectTarget.value = current.value;
  rejectReason.value = '';
  rejectOpen.value = true;
}

async function submitReject() {
  if (!rejectTarget.value) return
  if (reasonLen.value < 10) {
    ElMessage.warning('退回原因至少 10 字');
    return
  }
  const course = rejectTarget.value;
  try {
    await ElMessageBox.confirm(
      '确认退回《' + course.course_name + '》？原因将带时间戳记入学习要求末尾。',
      '退回确认',
      { type: 'warning', confirmButtonText: '确认退回', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  rejecting.value = true;
  try {
    const affected = await callService(API.reject, {
      id: course.id,
      reason: rejectReason.value.trim(),
      auditUser: auditUser()
    });
    if (num(affected) > 0) {
      logAction(course, true, '退回：' + rejectReason.value.trim());
      rejectOpen.value = false;
      ElMessage.success('已退回，课程回到草稿');
      await reloadAll(true);
    } else {
      ElMessage.warning('退回未生效：该课程已不在待审队列，或原因不足 10 字');
      await reloadAll(true);
    }
  } catch (e) {
    ElMessage.error('退回失败：' + (e.message || '服务异常'));
  } finally {
    rejecting.value = false;
  }
}

async function batchApprove() {
  const ids = selectedIds.value.slice();
  if (!ids.length) return
  const rows = queueRows.value.filter((r) => ids.indexOf(r.id) >= 0 && num(r.has_risk) === 0);
  try {
    await ElMessageBox.confirm(
      '确认批量放行 ' + rows.length + ' 门无缺项课程？将逐门调用放行服务，失败的课程不影响其余。',
      '批量放行',
      { type: 'warning', confirmButtonText: '确认放行', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  batching.value = true;
  batchResults.value = [];
  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    try {
      const affected = await approveOne(row);
      const ok = affected > 0;
      batchResults.value = batchResults.value.concat([
        { no: row.course_no, ok: ok, msg: ok ? '已上架' : '未生效（已不在待审或缺项未补齐）' }
      ]);
      logAction(row, ok, ok ? '批量放行成功' : '批量放行未生效');
    } catch (e) {
      batchResults.value = batchResults.value.concat([
        { no: row.course_no, ok: false, msg: '服务失败：' + (e.message || '异常') }
      ]);
    }
  }
  selectedIds.value = [];
  batching.value = false;
  ElMessage.success('批量放行完成：' + batchOkCount.value + ' / ' + rows.length + ' 门成功');
  await reloadAll(true);
}

function openDetail() {
  if (!current.value) return
  formId.value = current.value.id;
  formMode.value = 'view';
  formOpen.value = true;
}
function onFormSuccess() {
  formOpen.value = false;
  reloadAll(false);
}

async function reloadAll(withStats) {
  refreshing.value = true;
  try {
    if (withStats) await loadStats();
    await loadQueue(false);
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  await loadOptions();
  await loadStats();
  await loadQueue(true);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("aside", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("div", _hoisted_5, [
            _cache[11] || (_cache[11] = createElementVNode("span", { class: "eca-head__name" }, "待审队列", -1)),
            createElementVNode("span", _hoisted_6, toDisplayString(stats.pending_total || 0), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_7, [
          createVNode(_component_el_select, {
            modelValue: filters.courseType,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.courseType) = $event)),
            class: "eca-filter__row",
            size: "small",
            clearable: "",
            placeholder: "全部课程类型",
            onChange: onFilter
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.value,
                  label: opt.label + '（' + opt.cnt + '）',
                  value: opt.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: filters.applyCollege,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.applyCollege) = $event)),
            class: "eca-filter__row",
            size: "small",
            clearable: "",
            placeholder: "全部适用学院",
            onChange: onFilter
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(collegeOptions.value, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.value,
                  label: opt.label + '（' + opt.cnt + '）',
                  value: opt.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.keyword) = $event)),
            class: "eca-filter__row",
            size: "small",
            clearable: "",
            placeholder: "课程名称 / 编号",
            onKeyup: withKeys(onFilter, ["enter"]),
            onClear: onFilter
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("span", _hoisted_9, [
            _cache[12] || (_cache[12] = createTextVNode("数据截至 ", -1)),
            createElementVNode("b", null, toDisplayString(stats.data_time || '—'), 1)
          ]),
          createVNode(_component_el_button, {
            link: "",
            size: "small",
            loading: refreshing.value,
            onClick: _cache[3] || (_cache[3] = $event => (reloadAll(true)))
          }, {
            default: withCtx(() => [...(_cache[13] || (_cache[13] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading"])
        ]),
        createElementVNode("div", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            createElementVNode("b", null, toDisplayString(stats.pending_total || 0), 1),
            _cache[14] || (_cache[14] = createElementVNode("span", null, "待审", -1))
          ]),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("b", null, toDisplayString(stats.ready_total || 0), 1),
            _cache[15] || (_cache[15] = createElementVNode("span", null, "可放行", -1))
          ]),
          createElementVNode("div", _hoisted_13, [
            createElementVNode("b", null, toDisplayString(stats.risk_total || 0), 1),
            _cache[16] || (_cache[16] = createElementVNode("span", null, "有缺项", -1))
          ])
        ]),
        createElementVNode("div", _hoisted_14, [
          createVNode(_component_el_checkbox, {
            "model-value": allReadySelected.value,
            indeterminate: partialSelected.value,
            disabled: !readyIds.value.length,
            onChange: onSelectAll
          }, {
            default: withCtx(() => [...(_cache[17] || (_cache[17] = [
              createTextVNode(" 全选可放行 ", -1)
            ]))]),
            _: 1
          }, 8, ["model-value", "indeterminate", "disabled"]),
          createElementVNode("span", _hoisted_15, "已选 " + toDisplayString(selectedIds.value.length) + " 门", 1),
          createVNode(_component_el_button, {
            size: "small",
            type: "primary",
            disabled: !selectedIds.value.length || batching.value,
            loading: batching.value,
            onClick: batchApprove
          }, {
            default: withCtx(() => [
              createTextVNode(" 批量放行（" + toDisplayString(selectedIds.value.length) + "） ", 1)
            ]),
            _: 1
          }, 8, ["disabled", "loading"])
        ]),
        createElementVNode("div", {
          class: "eca-list",
          tabindex: "0",
          onKeydown: onQueueKey
        }, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "eca-skeleton__row"
                  })
                }), 64))
              ]))
            : (queueError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  createElementVNode("span", null, toDisplayString(queueError.value), 1),
                  createVNode(_component_el_button, {
                    link: "",
                    size: "small",
                    onClick: _cache[4] || (_cache[4] = $event => (loadQueue(false)))
                  }, {
                    default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                      createTextVNode("重试 retry", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!queueRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    _cache[20] || (_cache[20] = createElementVNode("span", null, "当前筛选没有待审课程", -1)),
                    createVNode(_component_el_button, {
                      link: "",
                      size: "small",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(queueRows.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.id,
                      class: normalizeClass(["eca-card", { 'is-active': current.value && current.value.id === row.id, 'is-risk': num(row.has_risk) === 1 }]),
                      "aria-selected": current.value && current.value.id === row.id ? 'true' : 'false',
                      onClick: $event => (selectCourse(row))
                    }, [
                      createElementVNode("div", _hoisted_20, [
                        createVNode(_component_el_checkbox, {
                          "model-value": selectedIds.value.indexOf(row.id) >= 0,
                          disabled: num(row.has_risk) === 1,
                          onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"])),
                          onChange: $event => (toggleSelect(row))
                        }, null, 8, ["model-value", "disabled", "onChange"]),
                        createElementVNode("span", _hoisted_21, toDisplayString(row.course_name), 1)
                      ]),
                      createElementVNode("div", _hoisted_22, [
                        createElementVNode("span", _hoisted_23, toDisplayString(row.course_no), 1),
                        _cache[21] || (_cache[21] = createElementVNode("span", { class: "eca-card__dot" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(row.course_type_name || '未分类'), 1),
                        _cache[22] || (_cache[22] = createElementVNode("span", { class: "eca-card__dot" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(row.apply_college_name || '未设学院'), 1)
                      ]),
                      createElementVNode("div", _hoisted_24, [
                        createElementVNode("span", _hoisted_25, toDisplayString(fmtHour(row.credit_hour)) + "学时 · 结业 " + toDisplayString(num(row.pass_score)) + " 分", 1),
                        createElementVNode("span", _hoisted_26, toDisplayString(num(row.chapter_count)) + " 章 / " + toDisplayString(num(row.quiz_count)) + " 题", 1),
                        (num(row.has_risk) === 1)
                          ? (openBlock(), createElementBlock("span", _hoisted_27, "缺项 " + toDisplayString(num(row.missing_quiz_count)), 1))
                          : (openBlock(), createElementBlock("span", _hoisted_28, "齐备"))
                      ]),
                      createElementVNode("div", _hoisted_29, [
                        createElementVNode("span", {
                          class: normalizeClass(["eca-card__wait", { 'is-slow': num(row.wait_minutes) > 1440 }])
                        }, " 已等 " + toDisplayString(waitText(row.wait_minutes)), 3)
                      ])
                    ], 10, _hoisted_19))
                  }), 128))
        ], 32),
        (queueTotal.value > QUEUE_PER)
          ? (openBlock(), createElementBlock("div", _hoisted_30, [
              createVNode(_component_el_pagination, {
                small: "",
                layout: "prev, pager, next",
                "page-size": QUEUE_PER,
                "current-page": queuePage.value,
                total: queueTotal.value,
                onCurrentChange: onQueuePage
              }, null, 8, ["current-page", "total"])
            ]))
          : createCommentVNode("", true),
        (batchResults.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_31, [
              createElementVNode("div", _hoisted_32, "批量放行结果（" + toDisplayString(batchOkCount.value) + " 成功 / " + toDisplayString(batchResults.value.length) + " 门）", 1),
              (openBlock(true), createElementBlock(Fragment, null, renderList(batchResults.value, (res) => {
                return (openBlock(), createElementBlock("div", {
                  key: res.no,
                  class: normalizeClass(["eca-batchres__row", { 'is-ok': res.ok }])
                }, [
                  createElementVNode("span", _hoisted_33, toDisplayString(res.no), 1),
                  createElementVNode("span", _hoisted_34, toDisplayString(res.msg), 1)
                ], 2))
              }), 128)),
              createVNode(_component_el_button, {
                link: "",
                size: "small",
                onClick: _cache[6] || (_cache[6] = $event => (batchResults.value = []))
              }, {
                default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                  createTextVNode("收起", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("main", _hoisted_35, [
        createElementVNode("div", _hoisted_36, [
          createElementVNode("div", _hoisted_37, [
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "eca-head__name" }, "课程与章节题目检查", -1)),
            (current.value)
              ? (openBlock(), createElementBlock("span", _hoisted_38, toDisplayString(checkTotal.value) + " 章", 1))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_39, [
            (current.value)
              ? (openBlock(), createElementBlock("span", _hoisted_40, toDisplayString(current.value.course_no), 1))
              : createCommentVNode("", true)
          ])
        ]),
        (!current.value)
          ? (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[25] || (_cache[25] = [
              createElementVNode("span", null, "从左侧选择待审课程后查看检查清单", -1)
            ]))]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", _hoisted_42, [
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("h2", _hoisted_44, toDisplayString(current.value.course_name), 1),
                  createVNode(_component_el_tag, {
                    size: "small",
                    effect: "plain"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.course_type_name || '未分类'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_tag, {
                    size: "small",
                    effect: "plain",
                    type: "info"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(current.value.apply_college_name || '未设学院'), 1)
                    ]),
                    _: 1
                  }),
                  createElementVNode("span", {
                    class: normalizeClass(["eca-course__flag", riskItems.value.length ? 'is-risk' : 'is-ok'])
                  }, toDisplayString(riskItems.value.length ? riskItems.value.length + ' 项待补' : '检查项齐备'), 3)
                ]),
                createElementVNode("div", _hoisted_45, [
                  createElementVNode("div", _hoisted_46, [
                    _cache[26] || (_cache[26] = createElementVNode("span", null, "学时", -1)),
                    createElementVNode("b", null, toDisplayString(fmtHour(current.value.credit_hour)), 1)
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(["eca-meta", { 'is-danger': num(current.value.pass_score) <= 0 }])
                  }, [
                    _cache[27] || (_cache[27] = createElementVNode("span", null, "结业分值", -1)),
                    createElementVNode("b", null, toDisplayString(num(current.value.pass_score)) + " 分", 1)
                  ], 2),
                  createElementVNode("div", _hoisted_47, [
                    _cache[28] || (_cache[28] = createElementVNode("span", null, "章节 / 题目", -1)),
                    createElementVNode("b", null, toDisplayString(num(current.value.chapter_count)) + " / " + toDisplayString(num(current.value.quiz_count)), 1)
                  ]),
                  createElementVNode("div", _hoisted_48, [
                    _cache[29] || (_cache[29] = createElementVNode("span", null, "进入待审", -1)),
                    createElementVNode("b", null, toDisplayString(current.value.submit_time || '—'), 1)
                  ])
                ]),
                createElementVNode("div", {
                  class: normalizeClass(["eca-course__req", { 'is-danger': !current.value.study_require }])
                }, [
                  _cache[30] || (_cache[30] = createElementVNode("span", { class: "eca-course__reqlabel" }, "学习要求", -1)),
                  createElementVNode("span", _hoisted_49, toDisplayString(current.value.study_require || '（未填写）'), 1)
                ], 2)
              ]),
              createElementVNode("div", _hoisted_50, [
                createElementVNode("div", _hoisted_51, [
                  _cache[31] || (_cache[31] = createElementVNode("span", null, "章节检查清单", -1)),
                  createElementVNode("span", _hoisted_52, " 共 " + toDisplayString(checkTotal.value) + " 章 · 题目 " + toDisplayString(checkQuizTotal.value) + " 题 · 缺题 " + toDisplayString(missingCount.value) + " 章 ", 1)
                ]),
                (checkLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_53, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                        return createElementVNode("div", {
                          key: i,
                          class: "eca-skeleton__row"
                        })
                      }), 64))
                    ]))
                  : (checkError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_54, [
                        createElementVNode("span", null, toDisplayString(checkError.value), 1),
                        createVNode(_component_el_button, {
                          link: "",
                          size: "small",
                          onClick: loadCheck
                        }, {
                          default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                            createTextVNode("重试 retry", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!checkRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_55, [...(_cache[33] || (_cache[33] = [
                          createElementVNode("span", null, "该课程还没有章节，回课程章节编排台补齐后再审", -1)
                        ]))]))
                      : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(checkRows.value, (ch) => {
                          return (openBlock(), createElementBlock("div", {
                            key: ch.id,
                            class: normalizeClass(["eca-chapter", { 'is-missing': num(ch.quiz_missing) === 1, 'is-open': isOpen(ch.id) }])
                          }, [
                            createElementVNode("div", {
                              class: "eca-chapter__main",
                              onClick: $event => (toggleChapter(ch))
                            }, [
                              createElementVNode("span", _hoisted_57, toDisplayString(ch.chapter_no), 1),
                              createElementVNode("div", _hoisted_58, [
                                createElementVNode("div", _hoisted_59, toDisplayString(ch.chapter_title), 1),
                                createElementVNode("div", _hoisted_60, toDisplayString(ch.media_type_name || '未设材料') + " · " + toDisplayString(num(ch.duration_min)) + " 分钟 ", 1)
                              ]),
                              createElementVNode("span", {
                                class: normalizeClass(["eca-chapter__quiz", { 'is-missing': num(ch.quiz_count) === 0 }])
                              }, toDisplayString(num(ch.quiz_count)) + " 题 ", 3),
                              createVNode(_component_el_tag, {
                                size: "small",
                                effect: "plain",
                                style: normalizeStyle(chapterStatusStyle(ch.chapter_status_name))
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(ch.chapter_status_name || '未设状态'), 1)
                                ]),
                                _: 2
                              }, 1032, ["style"]),
                              createElementVNode("span", _hoisted_61, toDisplayString(isOpen(ch.id) ? '收起' : '展开'), 1)
                            ], 8, _hoisted_56),
                            (isOpen(ch.id))
                              ? (openBlock(), createElementBlock("div", _hoisted_62, [
                                  _cache[36] || (_cache[36] = createElementVNode("div", { class: "eca-evidence__label" }, "章节正文（只读）", -1)),
                                  createElementVNode("p", _hoisted_63, toDisplayString(ch.chapter_content || '（暂无正文）'), 1),
                                  _cache[37] || (_cache[37] = createElementVNode("div", { class: "eca-evidence__label" }, "题目明细（只读）", -1)),
                                  (quizState(ch.id).loading)
                                    ? (openBlock(), createElementBlock("div", _hoisted_64, "题目加载中…"))
                                    : (quizState(ch.id).error)
                                      ? (openBlock(), createElementBlock("div", _hoisted_65, [
                                          createElementVNode("span", null, toDisplayString(quizState(ch.id).error), 1),
                                          createVNode(_component_el_button, {
                                            link: "",
                                            size: "small",
                                            onClick: $event => (loadQuizzes(ch))
                                          }, {
                                            default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                                              createTextVNode("重试 retry", -1)
                                            ]))]),
                                            _: 1
                                          }, 8, ["onClick"])
                                        ]))
                                      : (!quizState(ch.id).rows.length)
                                        ? (openBlock(), createElementBlock("div", _hoisted_66, [...(_cache[35] || (_cache[35] = [
                                            createElementVNode("span", null, "该章还没有题目（缺题，不可放行）", -1)
                                          ]))]))
                                        : (openBlock(), createBlock(_component_el_table, {
                                            key: 3,
                                            data: quizState(ch.id).rows,
                                            size: "small",
                                            class: "eca-quiztable"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(_component_el_table_column, {
                                                prop: "quiz_no",
                                                label: "题号",
                                                width: "64"
                                              }),
                                              createVNode(_component_el_table_column, {
                                                prop: "quiz_title",
                                                label: "题干",
                                                "min-width": "220",
                                                "show-overflow-tooltip": ""
                                              }),
                                              createVNode(_component_el_table_column, {
                                                prop: "quiz_type_name",
                                                label: "题型",
                                                width: "72"
                                              }),
                                              createVNode(_component_el_table_column, {
                                                prop: "right_answer",
                                                label: "答案",
                                                width: "80"
                                              }),
                                              createVNode(_component_el_table_column, {
                                                prop: "pass_score",
                                                label: "通过分",
                                                width: "76"
                                              })
                                            ]),
                                            _: 1
                                          }, 8, ["data"]))
                                ]))
                              : createCommentVNode("", true)
                          ], 2))
                        }), 128)),
                (checkTotal.value > CHECK_PER)
                  ? (openBlock(), createElementBlock("div", _hoisted_67, [
                      createVNode(_component_el_pagination, {
                        small: "",
                        layout: "prev, pager, next",
                        "page-size": CHECK_PER,
                        "current-page": checkPage.value,
                        total: checkTotal.value,
                        onCurrentChange: onCheckPage
                      }, null, 8, ["current-page", "total"])
                    ]))
                  : createCommentVNode("", true)
              ])
            ], 64))
      ]),
      createElementVNode("section", _hoisted_68, [
        _cache[45] || (_cache[45] = createStaticVNode("<div class=\"eca-head\" data-v-d5eb73e3><div class=\"eca-head__title\" data-v-d5eb73e3><span class=\"eca-head__name\" data-v-d5eb73e3>审核动作</span></div><div class=\"eca-head__right\" data-v-d5eb73e3><span class=\"eca-head__time\" data-v-d5eb73e3>处置留痕随库</span></div></div>", 1)),
        (!current.value)
          ? (openBlock(), createElementBlock("div", _hoisted_69, [...(_cache[38] || (_cache[38] = [
              createElementVNode("span", null, "从左侧选择待审课程后处置", -1)
            ]))]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", {
                class: normalizeClass(["eca-risk", riskItems.value.length ? 'is-risk' : 'is-ok'])
              }, [
                createElementVNode("div", _hoisted_70, toDisplayString(riskItems.value.length ? '检查项未齐备（' + riskItems.value.length + ' 项）' : '检查项齐备，可放行'), 1),
                (riskItems.value.length)
                  ? (openBlock(), createElementBlock("ul", _hoisted_71, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(riskItems.value, (item, idx) => {
                        return (openBlock(), createElementBlock("li", { key: idx }, toDisplayString(item), 1))
                      }), 128))
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_72, " 章节 " + toDisplayString(checkTotal.value) + " 章、题目 " + toDisplayString(checkQuizTotal.value) + " 题、结业分值 " + toDisplayString(num(current.value.pass_score)) + " 分、学习要求已填 ", 1))
              ], 2),
              createElementVNode("div", _hoisted_73, [
                createVNode(_component_el_button, {
                  type: "primary",
                  class: "eca-acts__main",
                  disabled: !canApprove.value || approveBusy.value,
                  loading: approveBusy.value,
                  onClick: doApprove
                }, {
                  default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                    createTextVNode(" 通过并上架 ", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "loading"]),
                createVNode(_component_el_button, {
                  class: "eca-acts__sub",
                  disabled: approveBusy.value,
                  onClick: openReject
                }, {
                  default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                    createTextVNode(" 退回（原因填写） ", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_el_button, {
                  link: "",
                  class: "eca-acts__link",
                  onClick: openDetail
                }, {
                  default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                    createTextVNode("查看完整课程", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _cache[44] || (_cache[44] = createElementVNode("div", { class: "eca-acts__hint" }, " 放行写「上架状态=已上架 + 上架时间」；退回写「上架状态=草稿」，原因带时间戳追加到学习要求末尾。 ", -1)),
              createElementVNode("div", _hoisted_74, [
                _cache[43] || (_cache[43] = createElementVNode("div", { class: "eca-timeline__label" }, "处置留痕", -1)),
                createVNode(_component_el_timeline, null, {
                  default: withCtx(() => [
                    createVNode(_component_el_timeline_item, {
                      timestamp: current.value.submit_time || '—',
                      color: "#D98A1F"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" 进入待审队列（" + toDisplayString(current.value.course_no) + "） ", 1)
                      ]),
                      _: 1
                    }, 8, ["timestamp"]),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(logsOfCurrent.value, (log, idx) => {
                      return (openBlock(), createBlock(_component_el_timeline_item, {
                        key: idx,
                        timestamp: log.at,
                        color: log.ok ? '#2E9E5B' : '#C24B4B'
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(log.text), 1)
                        ]),
                        _: 2
                      }, 1032, ["timestamp", "color"]))
                    }), 128)),
                    createVNode(_component_el_timeline_item, {
                      timestamp: current.value.publish_time || '未上架',
                      color: "#1B5FA8"
                    }, {
                      default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                        createTextVNode(" 上架时间 ", -1)
                      ]))]),
                      _: 1
                    }, 8, ["timestamp"])
                  ]),
                  _: 1
                })
              ])
            ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: rejectOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((rejectOpen).value = $event)),
      title: "退回（原因填写）",
      width: "520px",
      "close-on-click-modal": false,
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", {
          class: normalizeClass(["eca-dlg__count", { 'is-danger': reasonLen.value < 10 }])
        }, " 已填 " + toDisplayString(reasonLen.value) + " 字（至少 10 字） ", 3),
        createVNode(_component_el_button, {
          onClick: _cache[8] || (_cache[8] = $event => (rejectOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "danger",
          disabled: reasonLen.value < 10 || rejecting.value,
          loading: rejecting.value,
          onClick: submitReject
        }, {
          default: withCtx(() => [...(_cache[48] || (_cache[48] = [
            createTextVNode(" 提交退回 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-position": "top",
          class: "eca-dlg"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "课程" }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_75, toDisplayString(rejectTarget.value ? rejectTarget.value.course_name : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "退回原因（至少 10 字，将记入学习要求末尾）" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: rejectReason.value,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((rejectReason).value = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "写清缺什么、要补什么，例如：第 3 章没有题目，请补齐至少 1 题后再提交审核"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "提交后" }, {
              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                createElementVNode("div", { class: "eca-dlg__tip" }, " 上架状态回「草稿」，原因带时间戳与审核人追加到《学习要求》末尾；不足 10 字不写库。 ", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_76, [
          createTextVNode(toDisplayString(formTip.value), 1),
          createElementVNode("span", _hoisted_77, toDisplayString(formId.value ? '记录 id：' + formId.value : '未选择课程'), 1)
        ]),
        createVNode(_component_dynamic_renderer, {
          path: formPath.value,
          mode: formMode.value,
          id: formId.value,
          onSuccess: onFormSuccess
        }, null, 8, ["path", "mode", "id"])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d5eb73e3"]]);

export { Page, Page as default };
