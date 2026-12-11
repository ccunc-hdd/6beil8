const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, normalizeClass, createTextVNode, toDisplayString, withKeys, withModifiers, normalizeStyle, unref, createCommentVNode  } = window.__HC_VUE__ || {};
const draggable = window.vuedraggable || window.draggable;

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ece",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "ece-grid" };
const _hoisted_3 = { class: "ece-col ece-col--course" };
const _hoisted_4 = { class: "ece-col__head ece-col__head--tool" };
const _hoisted_5 = { class: "ece-tool__row" };
const _hoisted_6 = { class: "ece-chips" };
const _hoisted_7 = ["aria-pressed", "onClick"];
const _hoisted_8 = { class: "ece-chip__n" };
const _hoisted_9 = { class: "ece-tool__ops" };
const _hoisted_10 = { class: "ece-tool__meta" };
const _hoisted_11 = { class: "ece-updated" };
const _hoisted_12 = {
  key: 0,
  class: "ece-skeleton",
  "aria-busy": "true"
};
const _hoisted_13 = {
  key: 1,
  class: "ece-state is-error"
};
const _hoisted_14 = { class: "ece-state__sub" };
const _hoisted_15 = {
  key: 2,
  class: "ece-state is-empty"
};
const _hoisted_16 = { class: "ece-state__ops" };
const _hoisted_17 = {
  key: 3,
  class: "ece-cards",
  role: "listbox",
  "aria-label": "课程列表"
};
const _hoisted_18 = ["aria-selected", "onClick"];
const _hoisted_19 = { class: "ece-card__t" };
const _hoisted_20 = ["title"];
const _hoisted_21 = { class: "ece-card__s" };
const _hoisted_22 = { class: "ece-card__m" };
const _hoisted_23 = { class: "ece-mini" };
const _hoisted_24 = { class: "ece-mini" };
const _hoisted_25 = { class: "ece-mini" };
const _hoisted_26 = { class: "ece-card__ops" };
const _hoisted_27 = ["onClick"];
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "ece-col__foot" };
const _hoisted_30 = { class: "ece-col ece-col--chapter" };
const _hoisted_31 = { class: "ece-col__head" };
const _hoisted_32 = { class: "ece-col__title" };
const _hoisted_33 = ["title"];
const _hoisted_34 = { class: "ece-col__sub" };
const _hoisted_35 = { class: "ece-col__ops" };
const _hoisted_36 = {
  key: 0,
  class: "ece-dirty"
};
const _hoisted_37 = { class: "ece-col__body" };
const _hoisted_38 = {
  key: 0,
  class: "ece-skeleton",
  "aria-busy": "true"
};
const _hoisted_39 = {
  key: 1,
  class: "ece-state is-error"
};
const _hoisted_40 = { class: "ece-state__sub" };
const _hoisted_41 = {
  key: 2,
  class: "ece-state is-empty"
};
const _hoisted_42 = { class: "ece-state__ops" };
const _hoisted_43 = ["aria-selected", "onClick"];
const _hoisted_44 = { class: "ece-ord" };
const _hoisted_45 = { class: "ece-card__main" };
const _hoisted_46 = { class: "ece-card__t" };
const _hoisted_47 = ["title"];
const _hoisted_48 = { class: "ece-card__s" };
const _hoisted_49 = { class: "ece-card__m" };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = { class: "ece-col__foot" };
const _hoisted_52 = { class: "ece-col ece-col--quiz" };
const _hoisted_53 = { class: "ece-col__head" };
const _hoisted_54 = { class: "ece-col__title" };
const _hoisted_55 = ["title"];
const _hoisted_56 = { class: "ece-col__ops" };
const _hoisted_57 = { class: "ece-col__body ece-quiz-body" };
const _hoisted_58 = {
  key: 0,
  class: "ece-skeleton",
  "aria-busy": "true"
};
const _hoisted_59 = {
  key: 1,
  class: "ece-state is-error"
};
const _hoisted_60 = { class: "ece-state__sub" };
const _hoisted_61 = {
  key: 2,
  class: "ece-state is-empty"
};
const _hoisted_62 = {
  key: 3,
  class: "ece-state is-empty"
};
const _hoisted_63 = { class: "ece-state__sub" };
const _hoisted_64 = { class: "ece-state__ops" };
const _hoisted_65 = ["title"];
const _hoisted_66 = { class: "ece-quiz__meta" };
const _hoisted_67 = ["onClick"];
const _hoisted_68 = ["title"];
const _hoisted_69 = { class: "ece-quiz__score" };
const _hoisted_70 = { class: "ece-col__foot ece-col__foot--quiz" };
const _hoisted_71 = { class: "ece-foot__hint" };
const _hoisted_72 = { class: "ece-dialog__hint" };
const COURSE_PER = 12;
const CHAPTER_PER = 10;
const QUIZ_PER = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Warning  } = window.ElementPlusIconsVue || {};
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
  courses: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_courses',
  stats: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_stats',
  chapters: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_chapters',
  quizzes: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_quizzes',
  options: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_options',
  reorder: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_reorder',
  quizSave: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_quiz_save',
  submitAudit: '/api/lc/data-service/lc_course_6beil8_edu_course_editor_submit_audit'
};

const JUDGE_OPTIONS = [
  { key: '正确', text: '正确' },
  { key: '错误', text: '错误' }
];
const CHOICE_POOL = ['校史校规', '安全与防诈骗', '心理健康', '入学适应'];
const STATUS_TONE = {
  草稿: '#5B6B82',
  待审核: '#D98A1F',
  已上架: '#2E9E5B',
  已下架: '#C24B4B',
  已发布: '#2E9E5B',
  进行中: '#1B5FA8'
};
const STATUS_KEY = { 草稿: 'draft', 待审核: 'pending', 已上架: 'online', 已下架: 'offline' };

const appId = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__
  const hit = typeof window !== 'undefined' && window.location.pathname.match(/^\/app\/([^/]+)\//);
  return hit ? hit[1] : ''
})();

const options = reactive({ courseType: [], shelfStatus: [], chapterStatus: [], quizType: [] });
const stats = reactive({ total: 0, draft: 0, pending: 0, online: 0, offline: 0, chapter_total: 0, quiz_total: 0 });
const updatedAt = ref('');
const filters = reactive({ courseType: '', shelfStatus: '', keyword: '' });

const courses = ref([]);
const courseTotal = ref(0);
const coursePage = ref(1);
const coursePerPage = COURSE_PER;
const courseLoading = ref(false);
const courseError = ref('');
const selectedCourse = ref(null);

const chapters = ref([]);
const chapterTotal = ref(0);
const chapterPage = ref(1);
const chapterPerPage = CHAPTER_PER;
const chapterLoading = ref(false);
const chapterError = ref('');
const selectedChapter = ref(null);
const chapterDirty = ref(false);
const savingOrder = ref(false);

const quizzes = ref([]);
const quizTotal = ref(0);
const quizPage = ref(1);
const quizPerPage = QUIZ_PER;
const quizLoading = ref(false);
const quizError = ref('');
const submitting = ref(false);

const formOpen = ref(false);
const formMode = ref('view');
const formId = ref('');
const formTable = ref('lc_course_6beil8');
const formTitle = ref('课程');

let seq2 = 0;
let seq3 = 0;
let keywordTimer = null;

const statusChips = computed(() => {
  const chips = [{ key: '', label: '全部', count: num(stats.total) }];
  for (const item of options.shelfStatus) {
    const key = STATUS_KEY[item.label] || '';
    chips.push({ key: item.value, label: item.label, count: key ? num(stats[key]) : 0 });
  }
  return chips
});
const canSubmit = computed(() => {
  return !!selectedCourse.value
    && selectedCourse.value.shelf_status_name === '草稿'
    && !submitting.value
});
const formPath = computed(() => {
  const path = '/dynamic/' + formTable.value + '/form';
  return appId ? '/app/' + appId + path : path
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function nowText() {
  const d = new Date();
  const pad = (v) => (v < 10 ? '0' + v : '' + v);
  return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}
function statusStyle(name) {
  const color = STATUS_TONE[name] || '#5B6B82';
  return { color, borderColor: color, background: color + '1A' }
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
  if (data && typeof data.total !== 'undefined') return num(data.total)
  return rowsOf(data).length
}

function loadOptions() {
  const kinds = ['courseType', 'shelfStatus', 'chapterStatus', 'quizType'];
  return Promise.all(kinds.map(async (kind) => {
    try {
      const data = await callService(API.options, { kind });
      options[kind] = Array.isArray(data) ? data : [];
    } catch (e) {
      options[kind] = [];
    }
  }))
}

async function loadStats() {
  try {
    const data = await callService(API.stats, {});
    const row = rowsOf(data)[0] || {};
    Object.keys(stats).forEach((key) => { stats[key] = num(row[key]); });
    updatedAt.value = nowText();
  } catch (e) {
    updatedAt.value = nowText();
  }
}

async function loadCourses(keep) {
  courseLoading.value = true;
  courseError.value = '';
  try {
    const data = await callService(API.courses, {
      page: coursePage.value,
      perPage: coursePerPage,
      keyword: filters.keyword,
      courseType: filters.courseType,
      shelfStatus: filters.shelfStatus
    });
    courses.value = rowsOf(data);
    courseTotal.value = totalOf(data);
    updatedAt.value = nowText();
    const stillThere = !!selectedCourse.value
      && courses.value.some((row) => String(row.id) === String(selectedCourse.value.id));
    if (!keep || !stillThere) {
      if (courses.value.length) selectCourse(courses.value[0]);
      else resetDownstream();
    }
  } catch (e) {
    courseError.value = e.message || '课程加载失败';
  } finally {
    courseLoading.value = false;
  }
}

function resetDownstream() {
  seq2 += 1;
  seq3 += 1;
  selectedCourse.value = null;
  chapters.value = [];
  chapterTotal.value = 0;
  selectedChapter.value = null;
  quizzes.value = [];
  quizTotal.value = 0;
  chapterDirty.value = false;
}

function selectCourse(row) {
  if (!row) return
  if (selectedCourse.value && String(selectedCourse.value.id) === String(row.id) && chapters.value.length) return
  selectedCourse.value = row;
  seq2 += 1;
  seq3 += 1;
  chapters.value = [];
  chapterTotal.value = 0;
  selectedChapter.value = null;
  quizzes.value = [];
  quizTotal.value = 0;
  chapterDirty.value = false;
  loadChapters();
}

async function loadChapters(keepId) {
  const token = ++seq2;
  if (!selectedCourse.value) return
  chapterLoading.value = true;
  chapterError.value = '';
  const target = keepId || '';
  try {
    const data = await callService(API.chapters, {
      courseId: selectedCourse.value.id,
      page: chapterPage.value,
      perPage: chapterPerPage
    });
    if (token !== seq2) return
    chapters.value = rowsOf(data);
    chapterTotal.value = totalOf(data);
    chapterDirty.value = false;
    const keepRow = target ? chapters.value.find((row) => String(row.id) === String(target)) : null;
    if (keepRow) selectChapter(keepRow);
    else if (chapters.value.length) selectChapter(chapters.value[0]);
    else resetQuizPane();
  } catch (e) {
    if (token === seq2) chapterError.value = e.message || '章节加载失败';
  } finally {
    if (token === seq2) chapterLoading.value = false;
  }
}

function resetQuizPane() {
  seq3 += 1;
  selectedChapter.value = null;
  quizzes.value = [];
  quizTotal.value = 0;
}

function selectChapter(row) {
  if (!row) return
  selectedChapter.value = row;
  seq3 += 1;
  quizzes.value = [];
  quizTotal.value = 0;
  loadQuizzes();
}

async function loadQuizzes() {
  const token = ++seq3;
  if (!selectedCourse.value || !selectedChapter.value) return
  quizLoading.value = true;
  quizError.value = '';
  try {
    const data = await callService(API.quizzes, {
      courseId: selectedCourse.value.id,
      chapterNo: selectedChapter.value.chapter_no,
      page: quizPage.value,
      perPage: quizPerPage
    });
    if (token !== seq3) return
    quizzes.value = rowsOf(data).map(decorateQuiz);
    quizTotal.value = totalOf(data);
  } catch (e) {
    if (token === seq3) quizError.value = e.message || '测验加载失败';
  } finally {
    if (token === seq3) quizLoading.value = false;
  }
}

function optionsOf(row) {
  try {
    const parsed = JSON.parse(row.options_json || '[]');
    return Array.isArray(parsed) ? parsed : []
  } catch (e) {
    return []
  }
}
function optText(row) {
  const list = optionsOf(row);
  if (!list.length) return '—'
  return list.map((item) => (item.key || '') + '. ' + (item.text || '')).join(' / ')
}
function decorateQuiz(row) {
  return {
    ...row,
    __dirty: false,
    __saving: false,
    __optText: optText(row)
  }
}
function markDirty(row) {
  row.__dirty = true;
}

function onQuizTypeChange(row) {
  if (row.quiz_type === '判断') {
    row.options_json = JSON.stringify(JUDGE_OPTIONS);
    row.right_answer = '正确';
  } else {
    const list = optionsOf(row);
    if (list.length !== 4) {
      row.options_json = JSON.stringify(CHOICE_POOL.map((text, i) => ({ key: 'ABCD'[i], text })));
    }
    row.right_answer = row.quiz_type === '多选' ? 'AB' : 'A';
  }
  row.__optText = optText(row);
  row.__dirty = true;
}

function validateQuiz(row) {
  const type = row.quiz_type;
  const list = optionsOf(row);
  if (!type) return '请先选择题型'
  if (type === '判断') {
    if (list.length !== 2) return '判断题选项必须是「正确/错误」两项'
    if (!['正确', '错误'].includes(row.right_answer)) return '判断题正确答案只能是「正确」或「错误」'
    return ''
  }
  if (list.length !== 4) return '单选/多选题必须是 4 个选项'
  const keys = list.map((item) => String(item.key || '').toUpperCase());
  if (keys.some((key) => !/^[A-D]$/.test(key)) || new Set(keys).size !== 4) {
    return '选项 key 必须是 A~D 且不重复'
  }
  const answer = String(row.right_answer || '').toUpperCase();
  if (type === '单选') {
    if (!/^[A-D]$/.test(answer)) return '单选题答案只能是一个字母 A~D'
  } else {
    if (!/^[A-D]{2,3}$/.test(answer)) return '多选题答案是 2~3 个字母，如 ABC'
    if (new Set(answer.split('')).size !== answer.length) return '多选题答案字母不能重复'
  }
  if (answer.split('').some((ch) => !keys.includes(ch))) return '答案字母必须都在选项中'
  return ''
}

async function saveQuiz(row) {
  const invalid = validateQuiz(row);
  if (invalid) {
    ElMessage.warning(invalid);
    return
  }
  row.__saving = true;
  try {
    const list = optionsOf(row);
    const answer = row.quiz_type === '判断'
      ? row.right_answer
      : String(row.right_answer || '').toUpperCase();
    await callService(API.quizSave, {
      id: row.id,
      courseId: selectedCourse.value.id,
      quizType: row.quiz_type,
      rightAnswer: answer,
      optionsJson: JSON.stringify(list),
      passScore: row.pass_score
    });
    row.right_answer = answer;
    row.__optText = optText(row);
    row.__dirty = false;
    ElMessage.success('第 ' + row.quiz_no + ' 题口径已保存');
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '服务异常'));
  } finally {
    row.__saving = false;
  }
}

function quizRowClass({ row }) {
  return row.__dirty ? 'is-editing' : ''
}

function onDragEnd() {
  chapterDirty.value = true;
}

async function saveOrder() {
  if (!selectedCourse.value || !chapters.value.length) return
  try {
    await ElMessageBox.confirm(
      '将按当前顺序重排《' + selectedCourse.value.course_name + '》的 ' + chapters.value.length + ' 章，写回章序后需重新核对章节顺序。',
      '保存章序',
      { confirmButtonText: '确认保存', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  savingOrder.value = true;
  const keepId = selectedChapter.value ? selectedChapter.value.id : '';
  try {
    const ids = chapters.value.map((row) => row.id);
    await callService(API.reorder, { courseId: selectedCourse.value.id, orderIds: ids.join(',') });
    chapterDirty.value = false;
    ElMessage.success('章序已保存');
    await loadChapters(keepId);
    await loadStats();
  } catch (e) {
    ElMessage.error('章序保存失败：' + (e.message || '服务异常'));
  } finally {
    savingOrder.value = false;
  }
}

async function submitAudit() {
  if (!selectedCourse.value) return
  if (selectedCourse.value.shelf_status_name !== '草稿') {
    ElMessage.warning('仅草稿课程可提交审核');
    return
  }
  if (!chapters.value.length) {
    ElMessage.warning('该课程还没有章节，先编排章节再提交');
    return
  }
  const missing = chapters.value.filter((row) => num(row.quiz_count) === 0);
  if (missing.length) {
    const target = missing[0];
    ElMessage.warning('第 ' + target.chapter_no + ' 章「' + target.chapter_title + '」还没有测验题，补齐后再提交');
    selectChapter(target);
    return
  }
  try {
    await ElMessageBox.confirm(
      '将把《' + selectedCourse.value.course_name + '》提交审核：共 ' + chapters.value.length + ' 章且每章都有题，提交后进入待审核。',
      '提交审核',
      { confirmButtonText: '确认提交', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  submitting.value = true;
  try {
    const affected = await callService(API.submitAudit, { id: selectedCourse.value.id });
    if (num(affected) > 0) ElMessage.success('已提交审核');
    else ElMessage.warning('状态已变化，已刷新，请核对章节与题目后再提交');
    await Promise.all([loadStats(), loadCourses(false)]);
  } catch (e) {
    ElMessage.error('提交失败：' + (e.message || '服务异常'));
  } finally {
    submitting.value = false;
  }
}

function pickStatus(key) {
  filters.shelfStatus = key;
  coursePage.value = 1;
  loadCourses(false);
}
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    coursePage.value = 1;
    loadCourses(false);
  }, 300);
}
function clearFilters() {
  filters.courseType = '';
  filters.shelfStatus = '';
  filters.keyword = '';
  coursePage.value = 1;
  loadCourses(false);
}
function reloadCourses() {
  coursePage.value = 1;
  loadCourses(false);
}
function moveCourse(step) {
  if (!courses.value.length) return
  const at = courses.value.findIndex((row) => selectedCourse.value && row.id === selectedCourse.value.id);
  const next = Math.min(Math.max(at + step, 0), courses.value.length - 1);
  if (next === at) return
  selectCourse(courses.value[next]);
}

function openCourseForm(mode, row) {
  const target = row || selectedCourse.value;
  if (mode !== 'add' && !target) return
  formTable.value = 'lc_course_6beil8';
  formMode.value = mode;
  formId.value = mode === 'add' ? '' : target.id;
  formTitle.value = mode === 'add' ? '新增课程' : (mode === 'edit' ? '修改课程' : '查看课程');
  formOpen.value = true;
}
function openChapterForm(row) {
  if (!row) return
  formTable.value = 'lc_course_chapter_6beil8';
  formMode.value = 'edit';
  formId.value = row.id;
  formTitle.value = '编辑章节';
  formOpen.value = true;
}
function openQuizView(row) {
  if (!row) return
  formTable.value = 'lc_course_quiz_6beil8';
  formMode.value = 'view';
  formId.value = row.id;
  formTitle.value = '题目明细';
  formOpen.value = true;
}
function onFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}
async function onFormSuccess() {
  formOpen.value = false;
  ElMessage.success('已保存');
  await Promise.all([loadStats(), loadCourses(true)]);
  await loadChapters(selectedChapter.value ? selectedChapter.value.id : '');
}

async function refreshAll() {
  await loadStats();
  await loadCourses(false);
}

onMounted(async () => {
  await loadOptions();
  await loadStats();
  await loadCourses(false);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_table = resolveComponent("el-table");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("section", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("div", _hoisted_5, [
            createVNode(_component_el_select, {
              modelValue: filters.courseType,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.courseType) = $event)),
              class: "ece-sel",
              size: "small",
              placeholder: "全部课程类型",
              clearable: "",
              onChange: reloadCourses
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(options.courseType, (o) => {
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
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.keyword) = $event)),
              class: "ece-kw",
              size: "small",
              placeholder: "课程名称/编号",
              clearable: "",
              onInput: onKeyword
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_6, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(statusChips.value, (chip) => {
              return (openBlock(), createElementBlock("button", {
                key: chip.key || 'all',
                type: "button",
                class: normalizeClass(["ece-chip", { 'is-on': filters.shelfStatus === chip.key }]),
                "aria-pressed": filters.shelfStatus === chip.key,
                onClick: $event => (pickStatus(chip.key))
              }, [
                createTextVNode(toDisplayString(chip.label), 1),
                createElementVNode("em", _hoisted_8, toDisplayString(chip.count), 1)
              ], 10, _hoisted_7))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_9, [
            createVNode(_component_el_button, {
              type: "primary",
              size: "small",
              onClick: _cache[2] || (_cache[2] = $event => (openCourseForm('add')))
            }, {
              default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                createTextVNode("新增课程", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !canSubmit.value,
              loading: submitting.value,
              onClick: submitAudit
            }, {
              default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                createTextVNode("提交审核", -1)
              ]))]),
              _: 1
            }, 8, ["disabled", "loading"]),
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              onClick: refreshAll
            }, {
              default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                createTextVNode("刷新", -1)
              ]))]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_10, [
            createElementVNode("span", null, "共 " + toDisplayString(num(stats.total)) + " 门 · 章节 " + toDisplayString(num(stats.chapter_total)) + " · 题 " + toDisplayString(num(stats.quiz_total)), 1),
            createElementVNode("span", _hoisted_11, "更新 " + toDisplayString(updatedAt.value || '—'), 1)
          ])
        ]),
        createElementVNode("div", {
          class: "ece-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[5] || (_cache[5] = withKeys(withModifiers($event => (moveCourse(-1)), ["prevent"]), ["up"])),
            _cache[6] || (_cache[6] = withKeys(withModifiers($event => (moveCourse(1)), ["prevent"]), ["down"])),
            _cache[7] || (_cache[7] = withKeys(withModifiers($event => (selectedCourse.value && openCourseForm('view', selectedCourse.value)), ["prevent"]), ["enter"]))
          ]
        }, [
          (courseLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_12, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "ece-skeleton__row"
                  })
                }), 64))
              ]))
            : (courseError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_13, [
                  _cache[25] || (_cache[25] = createElementVNode("i", { class: "ece-state__icon" }, "!", -1)),
                  _cache[26] || (_cache[26] = createElementVNode("p", { class: "ece-state__main" }, "课程加载失败", -1)),
                  createElementVNode("p", _hoisted_14, toDisplayString(courseError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[3] || (_cache[3] = $event => (loadCourses(false)))
                  }, {
                    default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!courses.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_15, [
                    _cache[29] || (_cache[29] = createElementVNode("i", { class: "ece-state__icon" }, "∅", -1)),
                    _cache[30] || (_cache[30] = createElementVNode("p", { class: "ece-state__main" }, "当前筛选下没有课程", -1)),
                    _cache[31] || (_cache[31] = createElementVNode("p", { class: "ece-state__sub" }, "换个上架状态或清除筛选后再看", -1)),
                    createElementVNode("div", _hoisted_16, [
                      createVNode(_component_el_button, {
                        size: "small",
                        type: "primary",
                        onClick: _cache[4] || (_cache[4] = $event => (openCourseForm('add')))
                      }, {
                        default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                          createTextVNode("新增课程", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: clearFilters
                      }, {
                        default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_17, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.id,
                        class: normalizeClass(["ece-card is-course", { 'is-active': selectedCourse.value && selectedCourse.value.id === row.id }]),
                        role: "option",
                        "aria-selected": selectedCourse.value && selectedCourse.value.id === row.id ? 'true' : 'false',
                        tabindex: "0",
                        onClick: $event => (selectCourse(row))
                      }, [
                        createElementVNode("div", _hoisted_19, [
                          createElementVNode("span", {
                            class: "ece-card__name",
                            title: row.course_name
                          }, toDisplayString(row.course_name), 9, _hoisted_20),
                          createElementVNode("span", {
                            class: "ece-tag",
                            style: normalizeStyle(statusStyle(row.shelf_status_name))
                          }, toDisplayString(row.shelf_status_name || '未填状态'), 5)
                        ]),
                        createElementVNode("div", _hoisted_21, toDisplayString(row.course_no) + " · " + toDisplayString(row.course_type_name || '未填类型'), 1),
                        createElementVNode("div", _hoisted_22, [
                          createElementVNode("span", _hoisted_23, toDisplayString(num(row.chapter_count)) + " 章", 1),
                          createElementVNode("span", _hoisted_24, toDisplayString(num(row.quiz_count)) + " 题", 1),
                          createElementVNode("span", _hoisted_25, toDisplayString(row.credit_hour || 0) + " 学时", 1)
                        ]),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("button", {
                            type: "button",
                            class: "ece-link",
                            onClick: withModifiers($event => (openCourseForm('view', row)), ["stop"])
                          }, "查看", 8, _hoisted_27),
                          createElementVNode("button", {
                            type: "button",
                            class: "ece-link",
                            onClick: withModifiers($event => (openCourseForm('edit', row)), ["stop"])
                          }, "修改", 8, _hoisted_28)
                        ])
                      ], 10, _hoisted_18))
                    }), 128))
                  ]))
        ], 32),
        createElementVNode("div", _hoisted_29, [
          createVNode(_component_el_pagination, {
            "current-page": coursePage.value,
            "onUpdate:currentPage": _cache[8] || (_cache[8] = $event => ((coursePage).value = $event)),
            "page-size": unref(coursePerPage),
            total: courseTotal.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[9] || (_cache[9] = $event => (loadCourses(false)))
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_30, [
        createElementVNode("div", _hoisted_31, [
          createElementVNode("div", _hoisted_32, [
            createElementVNode("span", {
              class: "ece-col__name",
              title: selectedCourse.value ? selectedCourse.value.course_name : ''
            }, toDisplayString(selectedCourse.value ? selectedCourse.value.course_name : '未选课程'), 9, _hoisted_33),
            createElementVNode("span", _hoisted_34, toDisplayString(chapterTotal.value) + " 章 · 按章序升序", 1)
          ]),
          createElementVNode("div", _hoisted_35, [
            (chapterDirty.value)
              ? (openBlock(), createElementBlock("span", _hoisted_36, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[32] || (_cache[32] = createTextVNode("章序未保存 ", -1))
                ]))
              : createCommentVNode("", true),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !chapterDirty.value || savingOrder.value || !chapters.value.length,
              loading: savingOrder.value,
              onClick: saveOrder
            }, {
              default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                createTextVNode("保存章序", -1)
              ]))]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ]),
        createElementVNode("div", _hoisted_37, [
          (chapterLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_38, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "ece-skeleton__row"
                  })
                }), 64))
              ]))
            : (chapterError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_39, [
                  _cache[35] || (_cache[35] = createElementVNode("i", { class: "ece-state__icon" }, "!", -1)),
                  _cache[36] || (_cache[36] = createElementVNode("p", { class: "ece-state__main" }, "章节加载失败", -1)),
                  createElementVNode("p", _hoisted_40, toDisplayString(chapterError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[10] || (_cache[10] = $event => (loadChapters()))
                  }, {
                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!chapters.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_41, [
                    _cache[38] || (_cache[38] = createElementVNode("i", { class: "ece-state__icon" }, "∅", -1)),
                    _cache[39] || (_cache[39] = createElementVNode("p", { class: "ece-state__main" }, "该课程还没有章节", -1)),
                    _cache[40] || (_cache[40] = createElementVNode("p", { class: "ece-state__sub" }, "先在「课程章节管理」新增章节，再回本页编排章序", -1)),
                    createElementVNode("div", _hoisted_42, [
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: _cache[11] || (_cache[11] = $event => (loadChapters()))
                      }, {
                        default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                          createTextVNode("刷新本栏", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : (openBlock(), createBlock(unref(draggable), {
                    key: 3,
                    modelValue: chapters.value,
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((chapters).value = $event)),
                    "item-key": "id",
                    handle: ".ece-chapter__drag",
                    animation: 150,
                    "ghost-class": "is-ghost",
                    class: "ece-cards",
                    onEnd: onDragEnd
                  }, {
                    item: withCtx(({ element, index }) => [
                      createElementVNode("div", {
                        class: normalizeClass(["ece-card is-chapter", { 'is-active': selectedChapter.value && selectedChapter.value.id === element.id }]),
                        role: "option",
                        "aria-selected": selectedChapter.value && selectedChapter.value.id === element.id ? 'true' : 'false',
                        tabindex: "0",
                        onClick: $event => (selectChapter(element))
                      }, [
                        _cache[41] || (_cache[41] = createElementVNode("span", {
                          class: "ece-chapter__drag",
                          title: "拖动调整章序"
                        }, "⋮⋮", -1)),
                        createElementVNode("span", _hoisted_44, toDisplayString(index + 1), 1),
                        createElementVNode("div", _hoisted_45, [
                          createElementVNode("div", _hoisted_46, [
                            createElementVNode("span", {
                              class: "ece-card__name",
                              title: element.chapter_title
                            }, toDisplayString(element.chapter_title), 9, _hoisted_47)
                          ]),
                          createElementVNode("div", _hoisted_48, toDisplayString(element.media_type_name || '未填材料') + " · " + toDisplayString(element.duration_min || 0) + " 学时 ", 1),
                          createElementVNode("div", _hoisted_49, [
                            createElementVNode("span", {
                              class: "ece-tag",
                              style: normalizeStyle(statusStyle(element.chapter_status_name))
                            }, toDisplayString(element.chapter_status_name || '未填状态'), 5),
                            createElementVNode("span", {
                              class: normalizeClass(["ece-mini", { 'is-zero': num(element.quiz_count) === 0 }])
                            }, toDisplayString(num(element.quiz_count)) + " 题 ", 3)
                          ])
                        ]),
                        createElementVNode("button", {
                          type: "button",
                          class: "ece-link ece-chapter__edit",
                          onClick: withModifiers($event => (openChapterForm(element)), ["stop"])
                        }, "编辑", 8, _hoisted_50)
                      ], 10, _hoisted_43)
                    ]),
                    _: 1
                  }, 8, ["modelValue"]))
        ]),
        createElementVNode("div", _hoisted_51, [
          createVNode(_component_el_pagination, {
            "current-page": chapterPage.value,
            "onUpdate:currentPage": _cache[13] || (_cache[13] = $event => ((chapterPage).value = $event)),
            "page-size": unref(chapterPerPage),
            total: chapterTotal.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[14] || (_cache[14] = $event => (loadChapters()))
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_52, [
        createElementVNode("div", _hoisted_53, [
          createElementVNode("div", _hoisted_54, [
            createElementVNode("span", {
              class: "ece-col__name",
              title: selectedChapter.value ? selectedChapter.value.chapter_title : ''
            }, toDisplayString(selectedChapter.value ? ('第 ' + selectedChapter.value.chapter_no + ' 章 · ' + num(selectedChapter.value.quiz_count) + ' 题') : '未选章节'), 9, _hoisted_55),
            _cache[42] || (_cache[42] = createElementVNode("span", { class: "ece-col__sub" }, "题号=章序 · 行内改题型与答案后逐行保存", -1))
          ]),
          createElementVNode("div", _hoisted_56, [
            createVNode(_component_el_button, {
              size: "small",
              text: "",
              disabled: !selectedChapter.value,
              onClick: _cache[15] || (_cache[15] = $event => (loadQuizzes()))
            }, {
              default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                createTextVNode("刷新", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        createElementVNode("div", _hoisted_57, [
          (quizLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_58, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "ece-skeleton__row"
                  })
                }), 64))
              ]))
            : (quizError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_59, [
                  _cache[45] || (_cache[45] = createElementVNode("i", { class: "ece-state__icon" }, "!", -1)),
                  _cache[46] || (_cache[46] = createElementVNode("p", { class: "ece-state__main" }, "测验加载失败", -1)),
                  createElementVNode("p", _hoisted_60, toDisplayString(quizError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[16] || (_cache[16] = $event => (loadQuizzes()))
                  }, {
                    default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!selectedChapter.value)
                ? (openBlock(), createElementBlock("div", _hoisted_61, [...(_cache[47] || (_cache[47] = [
                    createElementVNode("i", { class: "ece-state__icon" }, "←", -1),
                    createElementVNode("p", { class: "ece-state__main" }, "先在中间栏选择一章", -1),
                    createElementVNode("p", { class: "ece-state__sub" }, "选中章节后这里显示该章的测验题", -1)
                  ]))]))
                : (!quizzes.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_62, [
                      _cache[49] || (_cache[49] = createElementVNode("i", { class: "ece-state__icon" }, "∅", -1)),
                      _cache[50] || (_cache[50] = createElementVNode("p", { class: "ece-state__main" }, "该章还没有测验题", -1)),
                      createElementVNode("p", _hoisted_63, "题号=章序，先在「章节测验管理」按题号 " + toDisplayString(selectedChapter.value.chapter_no) + " 新增，再回本页核对口径", 1),
                      createElementVNode("div", _hoisted_64, [
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: _cache[17] || (_cache[17] = $event => (loadQuizzes()))
                        }, {
                          default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                            createTextVNode("刷新本栏", -1)
                          ]))]),
                          _: 1
                        })
                      ])
                    ]))
                  : (openBlock(), createBlock(_component_el_table, {
                      key: 4,
                      data: quizzes.value,
                      size: "small",
                      class: "ece-table",
                      "row-class-name": quizRowClass,
                      "empty-text": "该章还没有测验题"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "quiz_no",
                          label: "题号",
                          width: "60"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "题干",
                          "min-width": "200"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("div", {
                              class: "ece-quiz__title",
                              title: row.quiz_title
                            }, toDisplayString(row.quiz_title), 9, _hoisted_65),
                            createElementVNode("div", _hoisted_66, [
                              createElementVNode("span", {
                                class: "ece-tag",
                                style: normalizeStyle(statusStyle(row.quiz_status_name))
                              }, toDisplayString(row.quiz_status_name || '未发布'), 5),
                              createElementVNode("button", {
                                type: "button",
                                class: "ece-link",
                                onClick: $event => (openQuizView(row))
                              }, "明细", 8, _hoisted_67)
                            ])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "题型",
                          width: "96"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode(_component_el_select, {
                              modelValue: row.quiz_type,
                              "onUpdate:modelValue": $event => ((row.quiz_type) = $event),
                              size: "small",
                              onChange: $event => (onQuizTypeChange(row))
                            }, {
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(options.quizType, (o) => {
                                  return (openBlock(), createBlock(_component_el_option, {
                                    key: o.value,
                                    label: o.label,
                                    value: o.value
                                  }, null, 8, ["label", "value"]))
                                }), 128))
                              ]),
                              _: 1
                            }, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "选项",
                          "min-width": "170"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("span", {
                              class: "ece-quiz__opts",
                              title: row.__optText
                            }, toDisplayString(row.__optText), 9, _hoisted_68)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "正确答案",
                          width: "120"
                        }, {
                          default: withCtx(({ row }) => [
                            (row.quiz_type === '判断')
                              ? (openBlock(), createBlock(_component_el_select, {
                                  key: 0,
                                  modelValue: row.right_answer,
                                  "onUpdate:modelValue": $event => ((row.right_answer) = $event),
                                  size: "small",
                                  onChange: $event => (markDirty(row))
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_option, {
                                      label: "正确",
                                      value: "正确"
                                    }),
                                    createVNode(_component_el_option, {
                                      label: "错误",
                                      value: "错误"
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "onUpdate:modelValue", "onChange"]))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  modelValue: row.right_answer,
                                  "onUpdate:modelValue": $event => ((row.right_answer) = $event),
                                  size: "small",
                                  maxlength: "4",
                                  placeholder: "如 A / ABC",
                                  onInput: $event => (markDirty(row))
                                }, null, 8, ["modelValue", "onUpdate:modelValue", "onInput"]))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "通过分值",
                          width: "152"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("div", _hoisted_69, [
                              createVNode(_component_el_input_number, {
                                modelValue: row.pass_score,
                                "onUpdate:modelValue": $event => ((row.pass_score) = $event),
                                size: "small",
                                min: 1,
                                max: 100,
                                step: 5,
                                "controls-position": "right",
                                onChange: $event => (markDirty(row))
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"]),
                              createVNode(_component_el_button, {
                                size: "small",
                                type: "primary",
                                link: "",
                                disabled: !row.__dirty,
                                loading: row.__saving,
                                onClick: $event => (saveQuiz(row))
                              }, {
                                default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["disabled", "loading", "onClick"])
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_70, [
          createElementVNode("span", _hoisted_71, toDisplayString(quizTotal.value) + " 条 · 按题号升序", 1),
          createVNode(_component_el_pagination, {
            "current-page": quizPage.value,
            "onUpdate:currentPage": _cache[18] || (_cache[18] = $event => ((quizPage).value = $event)),
            "page-size": unref(quizPerPage),
            total: quizTotal.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[19] || (_cache[19] = $event => (loadQuizzes()))
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "ece-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_72, toDisplayString(formTitle.value) + " · 记录 " + toDisplayString(formId.value || '新增') + " · 保存成功后返回本页继续编排", 1),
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
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-2e187eb1"]]);

export { Page, Page as default };
