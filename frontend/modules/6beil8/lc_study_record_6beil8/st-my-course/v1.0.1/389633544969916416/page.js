const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, Fragment, renderList, createBlock, unref, withKeys, withModifiers, createTextVNode, normalizeClass, normalizeStyle, createCommentVNode, resolveDynamicComponent  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smc",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "smc-bar" };
const _hoisted_3 = { class: "smc-kpis" };
const _hoisted_4 = { class: "smc-kpi" };
const _hoisted_5 = { class: "smc-kpi__num" };
const _hoisted_6 = { class: "smc-kpi is-learn" };
const _hoisted_7 = { class: "smc-kpi__num" };
const _hoisted_8 = { class: "smc-kpi is-progress" };
const _hoisted_9 = { class: "smc-kpi__num" };
const _hoisted_10 = { class: "smc-kpi is-pass" };
const _hoisted_11 = { class: "smc-kpi__num" };
const _hoisted_12 = { class: "smc-tools" };
const _hoisted_13 = { class: "smc-updated" };
const _hoisted_14 = { class: "smc-grid" };
const _hoisted_15 = { class: "smc-col smc-col--course" };
const _hoisted_16 = { class: "smc-col__head" };
const _hoisted_17 = { class: "smc-col__count" };
const _hoisted_18 = {
  key: 0,
  class: "smc-skel",
  "aria-busy": "true"
};
const _hoisted_19 = {
  key: 1,
  class: "smc-state is-error"
};
const _hoisted_20 = { class: "smc-state__sub" };
const _hoisted_21 = {
  key: 2,
  class: "smc-state"
};
const _hoisted_22 = {
  key: 3,
  class: "smc-cards",
  role: "listbox",
  "aria-label": "课程列表"
};
const _hoisted_23 = ["aria-selected", "onClick"];
const _hoisted_24 = { class: "smc-card__row" };
const _hoisted_25 = ["title"];
const _hoisted_26 = { class: "smc-card__meta" };
const _hoisted_27 = { class: "smc-card__foot" };
const _hoisted_28 = { class: "smc-bar-mini" };
const _hoisted_29 = { class: "smc-card__pct" };
const _hoisted_30 = { class: "smc-card__sub" };
const _hoisted_31 = { class: "smc-col__foot" };
const _hoisted_32 = { class: "smc-col smc-col--chapter" };
const _hoisted_33 = { class: "smc-col__head" };
const _hoisted_34 = { class: "smc-col__count" };
const _hoisted_35 = ["title"];
const _hoisted_36 = {
  key: 0,
  class: "smc-state"
};
const _hoisted_37 = {
  key: 1,
  class: "smc-skel",
  "aria-busy": "true"
};
const _hoisted_38 = {
  key: 2,
  class: "smc-state is-error"
};
const _hoisted_39 = { class: "smc-state__sub" };
const _hoisted_40 = {
  key: 3,
  class: "smc-state"
};
const _hoisted_41 = {
  key: 4,
  class: "smc-cards",
  role: "listbox",
  "aria-label": "章节列表"
};
const _hoisted_42 = ["aria-selected", "onClick"];
const _hoisted_43 = { class: "smc-seq" };
const _hoisted_44 = { class: "smc-card__main" };
const _hoisted_45 = { class: "smc-card__row" };
const _hoisted_46 = ["title"];
const _hoisted_47 = { class: "smc-card__meta" };
const _hoisted_48 = { class: "smc-card__foot" };
const _hoisted_49 = { class: "smc-bar-mini" };
const _hoisted_50 = { class: "smc-card__pct" };
const _hoisted_51 = { class: "smc-col__foot" };
const _hoisted_52 = { class: "smc-col smc-col--detail" };
const _hoisted_53 = { class: "smc-col__head" };
const _hoisted_54 = {
  key: 0,
  class: "smc-col__count"
};
const _hoisted_55 = ["title"];
const _hoisted_56 = { class: "smc-col__body smc-detail" };
const _hoisted_57 = {
  key: 0,
  class: "smc-state"
};
const _hoisted_58 = { class: "smc-record" };
const _hoisted_59 = {
  key: 0,
  class: "smc-skel is-inline",
  "aria-busy": "true"
};
const _hoisted_60 = {
  key: 1,
  class: "smc-state is-error is-inline"
};
const _hoisted_61 = { class: "smc-state__sub" };
const _hoisted_62 = {
  key: 2,
  class: "smc-state is-inline"
};
const _hoisted_63 = { class: "smc-record__top" };
const _hoisted_64 = { class: "smc-record__no" };
const _hoisted_65 = { class: "smc-record__grid" };
const _hoisted_66 = { class: "smc-record__cell" };
const _hoisted_67 = { class: "smc-bar-mini is-wide" };
const _hoisted_68 = { class: "smc-record__value" };
const _hoisted_69 = { class: "smc-record__cell" };
const _hoisted_70 = { class: "smc-record__value" };
const _hoisted_71 = { class: "smc-record__cell" };
const _hoisted_72 = { class: "smc-record__cell" };
const _hoisted_73 = { class: "smc-record__text" };
const _hoisted_74 = { class: "smc-quiz" };
const _hoisted_75 = { class: "smc-quiz__head" };
const _hoisted_76 = { class: "smc-quiz__count" };
const _hoisted_77 = {
  key: 0,
  class: "smc-quiz__tip"
};
const _hoisted_78 = {
  key: 1,
  class: "smc-quiz__tip is-warn"
};
const _hoisted_79 = {
  key: 2,
  class: "smc-quiz__tip"
};
const _hoisted_80 = { class: "smc-quiz__ops" };
const _hoisted_81 = {
  key: 0,
  class: "smc-skel",
  "aria-busy": "true"
};
const _hoisted_82 = {
  key: 1,
  class: "smc-state is-error"
};
const _hoisted_83 = { class: "smc-state__sub" };
const _hoisted_84 = {
  key: 2,
  class: "smc-state"
};
const _hoisted_85 = { class: "smc-quiz__no" };
const _hoisted_86 = { class: "smc-quiz__type" };
const _hoisted_87 = { class: "smc-quiz__title-cell" };
const _hoisted_88 = {
  key: 1,
  class: "smc-quiz__locked"
};
const _hoisted_89 = { class: "smc-quiz__pass" };
const _hoisted_90 = { class: "smc-dialog__ctx" };
const _hoisted_91 = { class: "smc-dialog" };
const _hoisted_92 = { class: "smc-dialog__line" };
const _hoisted_93 = { class: "smc-dialog__line" };
const COURSE_PER = 8;
const CHAPTER_PER = 6;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { CircleCheck, CircleClose, Clock, Loading, Refresh, Search, Warning  } = window.ElementPlusIconsVue || {};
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
  courses: '/api/lc/data-service/svc_st_my_course_courses',
  chapters: '/api/lc/data-service/svc_st_my_course_chapters',
  records: '/api/lc/data-service/svc_st_my_course_records',
  quizzes: '/api/lc/data-service/svc_st_my_course_quizzes',
  summary: '/api/lc/data-service/svc_st_my_course_summary',
  options: '/api/lc/data-service/svc_st_my_course_options',
  progress: '/api/lc/data-service/svc_st_my_course_progress',
  recordAdd: '/api/lc/data-service/svc_st_my_course_record_add',
  grade: '/api/lc/data-service/svc_st_my_course_grade'
};
const me = reactive({ id: '', deptId: '', name: '' });
const filters = reactive({ courseType: '', keyword: '' });
const options = reactive({ courseType: [], studyStatus: [] });
const summary = reactive({ course_total: 0, chapter_learned: 0, avg_progress: 0, quiz_passed: 0, data_cutoff: '' });
const updatedAt = ref('');
const refreshing = ref(false);

const courses = ref([]);
const courseTotal = ref(0);
const coursePage = ref(1);
const courseLoading = ref(false);
const courseError = ref('');
const selectedCourse = ref(null);

const chapters = ref([]);
const chapterTotal = ref(0);
const chapterPage = ref(1);
const chapterLoading = ref(false);
const chapterError = ref('');
const selectedChapter = ref(null);

const records = ref([]);
const recordLoading = ref(false);
const recordError = ref('');
const quizRows = ref([]);
const quizLoading = ref(false);
const quizError = ref('');
const answers = reactive({});
const graded = ref(false);
const lastScore = ref(0);
const resultMap = reactive({});

const progressOpen = ref(false);
const gradeOpen = ref(false);
const materialOpen = ref(false);
const courseOpen = ref(false);
const materialRow = ref(null);
const courseRow = ref(null);
const saving = ref(false);
const pform = reactive({ progress: 0, duration: 0, status: '' });
const gradePreview = reactive({ total: 0, unanswered: 0, score: 0, passLine: 0, pass: false, detail: {} });

let seq2 = 0;
let seq3 = 0;
let kwTimer = null;

const currentRecord = computed(() => (records.value.length ? records.value[0] : null));
const publishedRows = computed(() => quizRows.value.filter((row) => isPublished(row)));
const publishedCount = computed(() => publishedRows.value.length);
const answeredCount = computed(() => publishedRows.value.filter((row) => picked(row.id) !== '').length);

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function genRecordNo() {
  const d = new Date();
  const pad = (v) => (v < 10 ? '0' + v : '' + v);
  return 'TEST-XXJL-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds())
}
function nowText() {
  const d = new Date();
  const pad = (v) => (v < 10 ? '0' + v : '' + v);
  return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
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
function isActiveCourse(row) {
  return !!selectedCourse.value && String(selectedCourse.value.id) === String(row.id)
}
function isActiveChapter(row) {
  return !!selectedChapter.value && String(selectedChapter.value.id) === String(row.id)
}
function chapterTagStyle(name) {
  const color = name === '已发布' ? '#2E9E5B' : name === '草稿' ? '#5B6B82' : '#D98A1F';
  return { color, borderColor: color + '66', background: color + '14' }
}
function statusTagStyle(name) {
  const color = name === '已完成' ? '#2E9E5B' : name === '未通过' ? '#C24B4B' : '#1B5FA8';
  return { color, borderColor: color + '66', background: color + '14' }
}
function statusIcon(name) {
  if (name === '已完成') return CircleCheck
  if (name === '未通过') return CircleClose
  return Loading
}
function scoreText(score) {
  if (score === null || score === undefined || score === '') return '—'
  return Number(score).toFixed(1)
}
function scoreTone(row) {
  if (!row || row.quiz_score === null || row.quiz_score === undefined) return ''
  return row.pass_flag === '1' ? 'is-pass' : 'is-fail'
}
function parseOptions(raw) {
  if (!raw) return []
  if (Array.isArray(raw)) return raw
  try {
    const parsed = JSON.parse(String(raw));
    return Array.isArray(parsed) ? parsed : []
  } catch (e) {
    return []
  }
}
function isPublished(row) {
  return (row && row.quiz_status_name) === '已发布'
}
function setSingle(id, value) {
  if (graded.value) return
  answers[id] = value;
}
function setMulti(id, value) {
  if (graded.value) return
  answers[id] = Array.isArray(value) ? value.slice() : [];
}
function normPick(id) {
  const raw = answers[id];
  const list = Array.isArray(raw) ? raw : (raw === undefined || raw === null || raw === '' ? [] : [raw]);
  const clean = list
    .filter((item) => item !== '' && item !== null && item !== undefined)
    .map((item) => String(item).replace(/\s+/g, '').toUpperCase());
  return clean.length > 1 ? clean.sort().join('') : clean.join('')
}
function picked(id) {
  return normPick(id)
}
function normRight(raw) {
  const text = String(raw || '').replace(/\s+/g, '').toUpperCase();
  return text.length > 1 ? text.split('').sort().join('') : text
}
function resultText(row) {
  if (!graded.value) return isPublished(row) ? (picked(row.id) ? '待判分' : '未答') : '未发布'
  const key = resultMap[row.id];
  if (key === 'right') return '正确'
  if (key === 'wrong') return '错误'
  return '未答'
}
function resultClass(row) {
  if (!graded.value) return isPublished(row) ? 'is-wait' : 'is-locked'
  const key = resultMap[row.id];
  if (key === 'right') return 'is-pass'
  if (key === 'wrong') return 'is-fail'
  return 'is-wait'
}
function resultIcon(row) {
  if (!graded.value) return isPublished(row) ? Clock : Warning
  const key = resultMap[row.id];
  if (key === 'right') return CircleCheck
  if (key === 'wrong') return CircleClose
  return Warning
}
function quizRowClass() {
  return graded.value ? 'is-done' : ''
}
function clearFilters() {
  filters.courseType = '';
  filters.keyword = '';
  coursePage.value = 1;
  loadCourses(false);
}
function onKeyword() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => {
    coursePage.value = 1;
    loadCourses(false);
  }, 300);
}

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const payload = (res && res.data) || res || {};
    const user = payload.user || (payload.data && payload.data.user) || {};
    me.id = String(user.id || user.userId || '');
    me.deptId = String(user.deptId || user.dept_id || '');
    me.name = user.nickName || user.nick_name || user.userName || '';
  } catch (e) {
    me.id = '';
    me.deptId = '';
    me.name = '';
  }
}
async function loadOptions() {
  const kinds = ['courseType', 'studyStatus'];
  await Promise.all(kinds.map(async (kind) => {
    try {
      const data = await callService(API.options, { kind });
      options[kind] = rowsOf(data);
    } catch (e) {
      options[kind] = [];
    }
  }));
}
async function loadSummary() {
  try {
    const data = await callService(API.summary, { uid: me.id, courseType: filters.courseType });
    const row = rowsOf(data)[0] || {};
    summary.course_total = num(row.course_total);
    summary.chapter_learned = num(row.chapter_learned);
    summary.avg_progress = num(row.avg_progress);
    summary.quiz_passed = num(row.quiz_passed);
    summary.data_cutoff = row.data_cutoff || '';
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
      perPage: COURSE_PER,
      keyword: filters.keyword,
      courseType: filters.courseType,
      uid: me.id
    });
    courses.value = rowsOf(data);
    courseTotal.value = totalOf(data);
    updatedAt.value = nowText();
    const stillThere = !!selectedCourse.value && courses.value.some((row) => String(row.id) === String(selectedCourse.value.id));
    if (!keep || !stillThere) {
      if (courses.value.length) await pickCourse(courses.value[0], true);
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
  records.value = [];
  quizRows.value = [];
  graded.value = false;
  clearAnswers();
}
function clearAnswers() {
  Object.keys(answers).forEach((key) => { delete answers[key]; });
  Object.keys(resultMap).forEach((key) => { delete resultMap[key]; });
}
async function pickCourse(row, keepDetail) {
  if (!row) return
  selectedCourse.value = row;
  chapterPage.value = 1;
  if (!keepDetail) {
    seq3 += 1;
    chapters.value = [];
    chapterTotal.value = 0;
    selectedChapter.value = null;
    records.value = [];
    quizRows.value = [];
    graded.value = false;
    clearAnswers();
  }
  await loadChapters(keepDetail);
}
async function loadChapters(keep) {
  const course = selectedCourse.value;
  if (!course) return
  chapterLoading.value = true;
  chapterError.value = '';
  const token = ++seq2;
  try {
    const data = await callService(API.chapters, {
      courseId: course.id,
      courseName: course.course_name,
      page: chapterPage.value,
      perPage: CHAPTER_PER,
      uid: me.id
    });
    if (token !== seq2) return
    chapters.value = rowsOf(data);
    chapterTotal.value = totalOf(data);
    const stillThere = !!selectedChapter.value && chapters.value.some((row) => String(row.id) === String(selectedChapter.value.id));
    if (!keep || !stillThere) {
      if (chapters.value.length) {
        selectedChapter.value = chapters.value[0];
        await loadDetail({});
      } else {
        selectedChapter.value = null;
        records.value = [];
        quizRows.value = [];
        clearAnswers();
        graded.value = false;
      }
    }
  } catch (e) {
    if (token === seq2) chapterError.value = e.message || '章节加载失败';
  } finally {
    if (token === seq2) chapterLoading.value = false;
  }
}
function moveCourse(step) {
  if (!courses.value.length) return
  const index = courses.value.findIndex((row) => isActiveCourse(row));
  const next = Math.min(Math.max(index + step, 0), courses.value.length - 1);
  if (next !== index) pickCourse(courses.value[next]);
}
function moveChapter(step) {
  if (!chapters.value.length) return
  const index = chapters.value.findIndex((row) => isActiveChapter(row));
  const next = Math.min(Math.max(index + step, 0), chapters.value.length - 1);
  if (next !== index) pickChapter(chapters.value[next]);
}
async function pickChapter(row) {
  if (!row) return
  selectedChapter.value = row;
  graded.value = false;
  clearAnswers();
  lastScore.value = 0;
  await loadDetail({});
}
async function loadDetail(opts) {
  const course = selectedCourse.value;
  const chapter = selectedChapter.value;
  if (!course || !chapter) return
  const keepAnswers = !!(opts && opts.keepAnswers);
  const token = ++seq3;
  recordLoading.value = true;
  quizLoading.value = true;
  recordError.value = '';
  quizError.value = '';
  try {
    const [recordData, quizData] = await Promise.all([
      callService(API.records, {
        courseName: course.course_name,
        chapterTitle: chapter.chapter_title,
        page: 1,
        perPage: 5,
        uid: me.id
      }),
      callService(API.quizzes, { courseId: course.id, chapterNo: chapter.chapter_no, page: 1, perPage: 10 })
    ]);
    if (token !== seq3) return
    records.value = rowsOf(recordData);
    quizRows.value = rowsOf(quizData);
    if (!keepAnswers) {
      graded.value = false;
      clearAnswers();
    }
  } catch (e) {
    if (token === seq3) {
      const message = e.message || '本栏加载失败';
      recordError.value = message;
      quizError.value = message;
    }
  } finally {
    if (token === seq3) {
      recordLoading.value = false;
      quizLoading.value = false;
    }
  }
}
function openProgress() {
  if (!selectedChapter.value) return
  if (!me.id) {
    ElMessage.warning('未取到登录人，无法登记');
    return
  }
  const row = currentRecord.value;
  pform.progress = row ? num(row.study_progress) : 0;
  pform.duration = row ? num(row.study_duration) : num(selectedChapter.value.duration_min);
  const suggested = row && row.study_status ? row.study_status : (options.studyStatus[0] || {}).value || '';
  pform.status = suggested;
  progressOpen.value = true;
}
async function saveProgress() {
  if (!selectedCourse.value || !selectedChapter.value) return
  if (!pform.status) {
    ElMessage.warning('请选择学习状态');
    return
  }
  saving.value = true;
  try {
    const row = currentRecord.value;
    let affected = 0;
    if (row && row.id) {
      affected = num(await callService(API.progress, {
        id: row.id,
        uid: me.id,
        progress: pform.progress,
        duration: pform.duration,
        status: pform.status
      }));
    } else {
      affected = num(await callService(API.recordAdd, {
        uid: me.id,
        deptId: me.deptId,
        no: genRecordNo(),
        courseName: selectedCourse.value.course_name,
        chapterTitle: selectedChapter.value.chapter_title,
        progress: pform.progress,
        duration: pform.duration,
        status: pform.status
      }));
    }
    if (affected < 1) {
      ElMessage.warning('登记未生效，可能记录已变更，已刷新');
    } else {
      ElMessage.success('已保存 ' + nowText());
    }
    progressOpen.value = false;
    await Promise.all([loadDetail({ keepAnswers: true }), refreshSide()]);
  } catch (e) {
    ElMessage.error(e.message || '登记失败，请重试');
  } finally {
    saving.value = false;
  }
}
async function refreshSide() {
  await loadSummary();
  await loadCourses(true);
  const chapter = selectedChapter.value;
  if (chapter && chapter.id) {
    try {
      const data = await callService(API.chapters, {
        courseId: selectedCourse.value.id,
        courseName: selectedCourse.value.course_name,
        page: chapterPage.value,
        perPage: CHAPTER_PER,
        uid: me.id
      });
      const rows = rowsOf(data);
      chapters.value = rows;
      chapterTotal.value = totalOf(data);
      const hit = rows.find((row) => String(row.id) === String(chapter.id));
      if (hit) {
        hit.quiz_count = chapter.quiz_count;
        selectedChapter.value = hit;
      }
    } catch (e) {
      /* 侧栏刷新失败不阻断主流程 */
    }
  }
}
function openGrade() {
  if (!selectedChapter.value) return
  if (!currentRecord.value) {
    ElMessage.warning('请先登记本章学习进度，再提交测验');
    openProgress();
    return
  }
  if (!publishedCount.value) {
    ElMessage.warning('本章测验尚未发布，暂不可判分');
    return
  }
  const preview = buildPreview();
  if (preview.unanswered > 0) {
    ElMessage.warning('还有 ' + preview.unanswered + ' 题未答，请答完再提交');
    return
  }
  Object.assign(gradePreview, preview);
  gradeOpen.value = true;
}
function buildPreview() {
  const rows = publishedRows.value;
  let correct = 0;
  let unanswered = 0;
  const detail = {};
  rows.forEach((row) => {
    const pick = normPick(row.id);
    if (!pick) {
      unanswered += 1;
      detail[row.id] = 'none';
      return
    }
    const ok = pick === normRight(row.right_answer);
    if (ok) correct += 1;
    detail[row.id] = ok ? 'right' : 'wrong';
  });
  const total = rows.length;
  const score = total ? Math.round((correct / total) * 1000) / 10 : 0;
  const passLine = total ? Math.max.apply(null, rows.map((row) => num(row.pass_score))) : 0;
  return { total, unanswered, score, passLine, pass: total > 0 && score >= passLine, detail }
}
async function doGrade() {
  if (!currentRecord.value || !selectedChapter.value) return
  saving.value = true;
  try {
    const preview = buildPreview();
    const statusLabel = preview.pass ? '已完成' : '未通过';
    const status = (options.studyStatus.find((item) => item.label === statusLabel) || {}).value || '';
    if (!status) throw new Error('学习状态字典缺失，无法回写结论')
    const affected = num(await callService(API.grade, {
      id: currentRecord.value.id,
      uid: me.id,
      score: preview.score,
      pass: preview.pass ? '1' : '0',
      status
    }));
    if (affected < 1) {
      ElMessage.warning('判分未生效，可能记录已变更，已刷新');
    } else {
      graded.value = true;
      lastScore.value = preview.score;
      Object.keys(resultMap).forEach((key) => { delete resultMap[key]; });
      Object.keys(preview.detail).forEach((key) => { resultMap[key] = preview.detail[key]; });
      ElMessage.success('已判分并写入学习记录：' + preview.score + ' 分');
    }
    gradeOpen.value = false;
    await Promise.all([loadDetail({ keepAnswers: true }), refreshSide()]);
  } catch (e) {
    ElMessage.error(e.message || '判分失败，请重试');
  } finally {
    saving.value = false;
  }
}
function redoQuiz() {
  graded.value = false;
  lastScore.value = 0;
  clearAnswers();
  ElMessage.info('已清空本次选答，可重新作答（已写入的成绩不回退）');
}
function openMaterial(row) {
  materialRow.value = row;
  materialOpen.value = true;
}
function openCourse(row) {
  courseRow.value = row;
  courseOpen.value = true;
}
async function refreshAll() {
  refreshing.value = true;
  try {
    await loadSummary();
    await loadCourses(true);
    await loadChapters(true);
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  await loadMe();
  await Promise.all([loadOptions(), loadSummary()]);
  await loadCourses(false);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "smc-kpi__label" }, "开放课程", -1)),
          createElementVNode("strong", _hoisted_5, toDisplayString(num(summary.course_total)), 1),
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "smc-kpi__unit" }, "门", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          _cache[31] || (_cache[31] = createElementVNode("span", { class: "smc-kpi__label" }, "已学章节", -1)),
          createElementVNode("strong", _hoisted_7, toDisplayString(num(summary.chapter_learned)), 1),
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "smc-kpi__unit" }, "章", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "smc-kpi__label" }, "平均进度", -1)),
          createElementVNode("strong", _hoisted_9, toDisplayString(num(summary.avg_progress)), 1),
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "smc-kpi__unit" }, "%", -1))
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[35] || (_cache[35] = createElementVNode("span", { class: "smc-kpi__label" }, "测验通过", -1)),
          createElementVNode("strong", _hoisted_11, toDisplayString(num(summary.quiz_passed)), 1),
          _cache[36] || (_cache[36] = createElementVNode("span", { class: "smc-kpi__unit" }, "章", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_12, [
        createVNode(_component_el_select, {
          modelValue: filters.courseType,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.courseType) = $event)),
          class: "smc-tools__select",
          size: "small",
          placeholder: "全部课程类型",
          clearable: "",
          onChange: _ctx.reloadCourses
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
        }, 8, ["modelValue", "onChange"]),
        createVNode(_component_el_input, {
          modelValue: filters.keyword,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.keyword) = $event)),
          class: "smc-tools__kw",
          size: "small",
          placeholder: "课程名称/编号",
          clearable: "",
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
        createVNode(_component_el_button, {
          size: "small",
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
            _cache[37] || (_cache[37] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createElementVNode("span", _hoisted_13, "更新 " + toDisplayString(updatedAt.value || '—'), 1)
      ])
    ]),
    createElementVNode("div", _hoisted_14, [
      createElementVNode("section", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          _cache[38] || (_cache[38] = createElementVNode("span", { class: "smc-col__title" }, "课程", -1)),
          createElementVNode("span", _hoisted_17, toDisplayString(courseTotal.value) + " 门", 1),
          _cache[39] || (_cache[39] = createElementVNode("span", { class: "smc-col__hint" }, "已上架 · 学院适用", -1))
        ]),
        createElementVNode("div", {
          class: "smc-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[3] || (_cache[3] = withKeys(withModifiers($event => (moveCourse(-1)), ["prevent"]), ["up"])),
            _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveCourse(1)), ["prevent"]), ["down"])),
            _cache[5] || (_cache[5] = withKeys(withModifiers($event => (selectedCourse.value && openCourse(selectedCourse.value)), ["prevent"]), ["enter"]))
          ]
        }, [
          (courseLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "smc-skel__row"
                  })
                }), 64))
              ]))
            : (courseError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[41] || (_cache[41] = createElementVNode("p", { class: "smc-state__main" }, "课程加载失败", -1)),
                  createElementVNode("p", _hoisted_20, toDisplayString(courseError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[2] || (_cache[2] = $event => (loadCourses(true)))
                  }, {
                    default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!courses.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_21, [
                    createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Clock))
                      ]),
                      _: 1
                    }),
                    _cache[43] || (_cache[43] = createElementVNode("p", { class: "smc-state__main" }, "当前筛选下没有可学课程", -1)),
                    _cache[44] || (_cache[44] = createElementVNode("p", { class: "smc-state__sub" }, "换个课程类型或清空关键词再看", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      onClick: clearFilters
                    }, {
                      default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_22, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.id,
                        class: normalizeClass(["smc-card smc-card--course", { 'is-active': isActiveCourse(row) }]),
                        role: "option",
                        "aria-selected": isActiveCourse(row) ? 'true' : 'false',
                        tabindex: "0",
                        onClick: $event => (pickCourse(row))
                      }, [
                        createElementVNode("div", _hoisted_24, [
                          createElementVNode("span", {
                            class: "smc-card__name",
                            title: row.course_name
                          }, toDisplayString(row.course_name), 9, _hoisted_25),
                          createVNode(_component_el_button, {
                            class: "smc-card__link",
                            link: "",
                            size: "small",
                            onClick: withModifiers($event => (openCourse(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                              createTextVNode("简介", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("span", null, toDisplayString(row.course_no), 1),
                          _cache[46] || (_cache[46] = createElementVNode("span", { class: "smc-dot" }, "·", -1)),
                          createElementVNode("span", null, toDisplayString(row.course_type_name || '未分类'), 1),
                          _cache[47] || (_cache[47] = createElementVNode("span", { class: "smc-dot" }, "·", -1)),
                          createElementVNode("span", null, toDisplayString(row.credit_hour || 0) + " 学时", 1)
                        ]),
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("div", _hoisted_28, [
                            createElementVNode("i", {
                              style: normalizeStyle({ width: num(row.my_progress) + '%' })
                            }, null, 4)
                          ]),
                          createElementVNode("span", _hoisted_29, toDisplayString(num(row.my_progress)) + "%", 1),
                          createElementVNode("span", _hoisted_30, toDisplayString(row.chapter_count) + " 章 / " + toDisplayString(row.quiz_count) + " 题", 1)
                        ])
                      ], 10, _hoisted_23))
                    }), 128))
                  ]))
        ], 32),
        createElementVNode("div", _hoisted_31, [
          createVNode(_component_el_pagination, {
            "current-page": coursePage.value,
            "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((coursePage).value = $event)),
            "page-size": COURSE_PER,
            total: courseTotal.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[7] || (_cache[7] = $event => (loadCourses(false)))
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_32, [
        createElementVNode("div", _hoisted_33, [
          _cache[48] || (_cache[48] = createElementVNode("span", { class: "smc-col__title" }, "章节", -1)),
          createElementVNode("span", _hoisted_34, toDisplayString(chapterTotal.value) + " 章", 1),
          createElementVNode("span", {
            class: "smc-col__hint",
            title: selectedCourse.value ? selectedCourse.value.course_name : ''
          }, toDisplayString(selectedCourse.value ? selectedCourse.value.course_name : '未选课程'), 9, _hoisted_35)
        ]),
        createElementVNode("div", {
          class: "smc-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[10] || (_cache[10] = withKeys(withModifiers($event => (moveChapter(-1)), ["prevent"]), ["up"])),
            _cache[11] || (_cache[11] = withKeys(withModifiers($event => (moveChapter(1)), ["prevent"]), ["down"])),
            _cache[12] || (_cache[12] = withKeys(withModifiers($event => (selectedChapter.value && openMaterial(selectedChapter.value)), ["prevent"]), ["enter"]))
          ]
        }, [
          (!selectedCourse.value)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [
                createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Clock))
                  ]),
                  _: 1
                }),
                _cache[49] || (_cache[49] = createElementVNode("p", { class: "smc-state__main" }, "请先选课程", -1)),
                _cache[50] || (_cache[50] = createElementVNode("p", { class: "smc-state__sub" }, "左侧选中一门课程后显示其章节", -1))
              ]))
            : (chapterLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("div", {
                      key: n,
                      class: "smc-skel__row"
                    })
                  }), 64))
                ]))
              : (chapterError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_38, [
                    createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    _cache[52] || (_cache[52] = createElementVNode("p", { class: "smc-state__main" }, "章节加载失败", -1)),
                    createElementVNode("p", _hoisted_39, toDisplayString(chapterError.value), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[8] || (_cache[8] = $event => (loadChapters(true)))
                    }, {
                      default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!chapters.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_40, [
                      createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(Clock))
                        ]),
                        _: 1
                      }),
                      _cache[54] || (_cache[54] = createElementVNode("p", { class: "smc-state__main" }, "该课程还没有章节", -1)),
                      _cache[55] || (_cache[55] = createElementVNode("p", { class: "smc-state__sub" }, "课程编排完成后章节会出现在这里", -1)),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: _cache[9] || (_cache[9] = $event => (loadChapters(true)))
                      }, {
                        default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_41, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(chapters.value, (row) => {
                        return (openBlock(), createElementBlock("div", {
                          key: row.id,
                          class: normalizeClass(["smc-card smc-card--chapter", { 'is-active': isActiveChapter(row) }]),
                          role: "option",
                          "aria-selected": isActiveChapter(row) ? 'true' : 'false',
                          tabindex: "0",
                          onClick: $event => (pickChapter(row))
                        }, [
                          createElementVNode("span", _hoisted_43, toDisplayString(row.chapter_no), 1),
                          createElementVNode("div", _hoisted_44, [
                            createElementVNode("div", _hoisted_45, [
                              createElementVNode("span", {
                                class: "smc-card__name",
                                title: row.chapter_title
                              }, toDisplayString(row.chapter_title), 9, _hoisted_46),
                              createVNode(_component_el_tag, {
                                class: "smc-tag",
                                size: "small",
                                effect: row.chapter_status_name === '已发布' ? 'light' : 'plain',
                                style: normalizeStyle(chapterTagStyle(row.chapter_status_name))
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(row.chapter_status_name || '草稿'), 1)
                                ]),
                                _: 2
                              }, 1032, ["effect", "style"])
                            ]),
                            createElementVNode("div", _hoisted_47, [
                              createElementVNode("span", null, toDisplayString(row.media_type_name || '材料'), 1),
                              _cache[56] || (_cache[56] = createElementVNode("span", { class: "smc-dot" }, "·", -1)),
                              createElementVNode("span", null, toDisplayString(row.duration_min || 0) + " 分钟", 1),
                              _cache[57] || (_cache[57] = createElementVNode("span", { class: "smc-dot" }, "·", -1)),
                              createElementVNode("span", null, toDisplayString(row.quiz_count) + " 题", 1)
                            ]),
                            createElementVNode("div", _hoisted_48, [
                              createElementVNode("div", _hoisted_49, [
                                createElementVNode("i", {
                                  style: normalizeStyle({ width: num(row.my_progress) + '%' })
                                }, null, 4)
                              ]),
                              createElementVNode("span", _hoisted_50, toDisplayString(num(row.my_progress)) + "%", 1),
                              createVNode(_component_el_button, {
                                class: "smc-card__link",
                                link: "",
                                size: "small",
                                onClick: withModifiers($event => (openMaterial(row)), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                                  createTextVNode("材料", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"])
                            ])
                          ])
                        ], 10, _hoisted_42))
                      }), 128))
                    ]))
        ], 32),
        createElementVNode("div", _hoisted_51, [
          createVNode(_component_el_pagination, {
            "current-page": chapterPage.value,
            "onUpdate:currentPage": _cache[13] || (_cache[13] = $event => ((chapterPage).value = $event)),
            "page-size": CHAPTER_PER,
            total: chapterTotal.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            disabled: !selectedCourse.value,
            onCurrentChange: _cache[14] || (_cache[14] = $event => (loadChapters(false)))
          }, null, 8, ["current-page", "total", "disabled"])
        ])
      ]),
      createElementVNode("section", _hoisted_52, [
        createElementVNode("div", _hoisted_53, [
          _cache[59] || (_cache[59] = createElementVNode("span", { class: "smc-col__title" }, "本人学习记录", -1)),
          (selectedChapter.value)
            ? (openBlock(), createElementBlock("span", _hoisted_54, "第 " + toDisplayString(selectedChapter.value.chapter_no) + " 章", 1))
            : createCommentVNode("", true),
          createElementVNode("span", {
            class: "smc-col__hint",
            title: selectedChapter.value ? selectedChapter.value.chapter_title : ''
          }, toDisplayString(selectedChapter.value ? selectedChapter.value.chapter_title : '未选章节'), 9, _hoisted_55)
        ]),
        createElementVNode("div", _hoisted_56, [
          (!selectedChapter.value)
            ? (openBlock(), createElementBlock("div", _hoisted_57, [
                createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Clock))
                  ]),
                  _: 1
                }),
                _cache[60] || (_cache[60] = createElementVNode("p", { class: "smc-state__main" }, "请先选章节", -1)),
                _cache[61] || (_cache[61] = createElementVNode("p", { class: "smc-state__sub" }, "左侧章节选中后显示本人该章记录与测验", -1))
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_58, [
                  (recordLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_59, [...(_cache[62] || (_cache[62] = [
                        createElementVNode("div", { class: "smc-skel__row" }, null, -1),
                        createElementVNode("div", { class: "smc-skel__row" }, null, -1)
                      ]))]))
                    : (recordError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_60, [
                          createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                            default: withCtx(() => [
                              createVNode(unref(CircleClose))
                            ]),
                            _: 1
                          }),
                          _cache[64] || (_cache[64] = createElementVNode("p", { class: "smc-state__main" }, "学习记录加载失败", -1)),
                          createElementVNode("p", _hoisted_61, toDisplayString(recordError.value), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[15] || (_cache[15] = $event => (loadDetail({ keepAnswers: true })))
                          }, {
                            default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (!currentRecord.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_62, [
                            createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                              default: withCtx(() => [
                                createVNode(unref(Clock))
                              ]),
                              _: 1
                            }),
                            _cache[66] || (_cache[66] = createElementVNode("p", { class: "smc-state__main" }, "本章还没有登记学习记录", -1)),
                            _cache[67] || (_cache[67] = createElementVNode("p", { class: "smc-state__sub" }, "登记学习进度后才能参与本章测验判分", -1)),
                            createVNode(_component_el_button, {
                              size: "small",
                              type: "primary",
                              onClick: openProgress
                            }, {
                              default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                                createTextVNode("登记进度", -1)
                              ]))]),
                              _: 1
                            })
                          ]))
                        : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                            createElementVNode("div", _hoisted_63, [
                              createElementVNode("span", _hoisted_64, toDisplayString(currentRecord.value.record_no), 1),
                              createVNode(_component_el_tag, {
                                class: "smc-tag",
                                size: "small",
                                style: normalizeStyle(statusTagStyle(currentRecord.value.study_status_name))
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_icon, null, {
                                    default: withCtx(() => [
                                      (openBlock(), createBlock(resolveDynamicComponent(statusIcon(currentRecord.value.study_status_name))))
                                    ]),
                                    _: 1
                                  }),
                                  createElementVNode("span", null, toDisplayString(currentRecord.value.study_status_name || '学习中'), 1)
                                ]),
                                _: 1
                              }, 8, ["style"]),
                              createElementVNode("span", {
                                class: normalizeClass(["smc-record__pass", currentRecord.value.pass_flag === '1' ? 'is-pass' : 'is-fail'])
                              }, toDisplayString(currentRecord.value.pass_flag === '1' ? '已通过' : '未通过'), 3),
                              createVNode(_component_el_button, {
                                class: "smc-record__btn",
                                size: "small",
                                onClick: openProgress
                              }, {
                                default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                                  createTextVNode("登记进度", -1)
                                ]))]),
                                _: 1
                              })
                            ]),
                            createElementVNode("div", _hoisted_65, [
                              createElementVNode("div", _hoisted_66, [
                                _cache[69] || (_cache[69] = createElementVNode("span", { class: "smc-record__label" }, "学习进度", -1)),
                                createElementVNode("div", _hoisted_67, [
                                  createElementVNode("i", {
                                    style: normalizeStyle({ width: num(currentRecord.value.study_progress) + '%' })
                                  }, null, 4)
                                ]),
                                createElementVNode("strong", _hoisted_68, toDisplayString(num(currentRecord.value.study_progress)) + "%", 1)
                              ]),
                              createElementVNode("div", _hoisted_69, [
                                _cache[70] || (_cache[70] = createElementVNode("span", { class: "smc-record__label" }, "学习时长", -1)),
                                createElementVNode("strong", _hoisted_70, toDisplayString(num(currentRecord.value.study_duration)) + " 分钟", 1)
                              ]),
                              createElementVNode("div", _hoisted_71, [
                                _cache[71] || (_cache[71] = createElementVNode("span", { class: "smc-record__label" }, "测验得分", -1)),
                                createElementVNode("strong", {
                                  class: normalizeClass(["smc-record__value", scoreTone(currentRecord.value)])
                                }, toDisplayString(scoreText(currentRecord.value.quiz_score)), 3)
                              ]),
                              createElementVNode("div", _hoisted_72, [
                                _cache[72] || (_cache[72] = createElementVNode("span", { class: "smc-record__label" }, "起止时间", -1)),
                                createElementVNode("span", _hoisted_73, toDisplayString(currentRecord.value.start_time || '—') + " → " + toDisplayString(currentRecord.value.finish_time || '—'), 1)
                              ])
                            ])
                          ], 64))
                ]),
                createElementVNode("div", _hoisted_74, [
                  createElementVNode("div", _hoisted_75, [
                    _cache[75] || (_cache[75] = createElementVNode("span", { class: "smc-quiz__title" }, "本章测验", -1)),
                    createElementVNode("span", _hoisted_76, toDisplayString(quizRows.value.length) + " 题", 1),
                    (graded.value)
                      ? (openBlock(), createElementBlock("span", _hoisted_77, "已判分 · 得分 " + toDisplayString(lastScore.value) + " 分", 1))
                      : (publishedCount.value === 0)
                        ? (openBlock(), createElementBlock("span", _hoisted_78, "本章测验未发布"))
                        : (openBlock(), createElementBlock("span", _hoisted_79, "已答 " + toDisplayString(answeredCount.value) + " / " + toDisplayString(publishedCount.value), 1)),
                    createElementVNode("div", _hoisted_80, [
                      createVNode(_component_el_button, {
                        size: "small",
                        disabled: graded.value,
                        onClick: openGrade
                      }, {
                        default: withCtx(() => [...(_cache[73] || (_cache[73] = [
                          createTextVNode("提交判分", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled"]),
                      (graded.value)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            size: "small",
                            text: "",
                            onClick: redoQuiz
                          }, {
                            default: withCtx(() => [...(_cache[74] || (_cache[74] = [
                              createTextVNode("重做", -1)
                            ]))]),
                            _: 1
                          }))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  (quizLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_81, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                          return createElementVNode("div", {
                            key: n,
                            class: "smc-skel__row"
                          })
                        }), 64))
                      ]))
                    : (quizError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_82, [
                          createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                            default: withCtx(() => [
                              createVNode(unref(CircleClose))
                            ]),
                            _: 1
                          }),
                          _cache[77] || (_cache[77] = createElementVNode("p", { class: "smc-state__main" }, "本章测验加载失败", -1)),
                          createElementVNode("p", _hoisted_83, toDisplayString(quizError.value), 1),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[16] || (_cache[16] = $event => (loadDetail({ keepAnswers: true })))
                          }, {
                            default: withCtx(() => [...(_cache[76] || (_cache[76] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (!quizRows.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_84, [
                            createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                              default: withCtx(() => [
                                createVNode(unref(Clock))
                              ]),
                              _: 1
                            }),
                            _cache[79] || (_cache[79] = createElementVNode("p", { class: "smc-state__main" }, "本章暂无测验", -1)),
                            _cache[80] || (_cache[80] = createElementVNode("p", { class: "smc-state__sub" }, "测验发布后可在本栏直接选答并判分", -1)),
                            createVNode(_component_el_button, {
                              size: "small",
                              onClick: _cache[17] || (_cache[17] = $event => (loadDetail({})))
                            }, {
                              default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                                createTextVNode("刷新", -1)
                              ]))]),
                              _: 1
                            })
                          ]))
                        : (openBlock(), createBlock(_component_el_table, {
                            key: 3,
                            data: quizRows.value,
                            size: "small",
                            class: "smc-table",
                            "row-class-name": quizRowClass
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                label: "题号",
                                width: "56"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", _hoisted_85, toDisplayString(row.quiz_no), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "题型",
                                width: "64"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", _hoisted_86, toDisplayString(row.quiz_type || '单选'), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "题干",
                                "min-width": "180"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("div", _hoisted_87, toDisplayString(row.quiz_title), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "我的选答",
                                width: "230"
                              }, {
                                default: withCtx(({ row }) => [
                                  (isPublished(row))
                                    ? (openBlock(), createElementBlock("div", {
                                        key: 0,
                                        class: normalizeClass(["smc-quiz__opts", { 'is-locked': graded.value }])
                                      }, [
                                        (row.quiz_type === '多选')
                                          ? (openBlock(), createBlock(_component_el_checkbox_group, {
                                              key: 0,
                                              "model-value": answers[row.id] || [],
                                              disabled: graded.value,
                                              size: "small",
                                              "onUpdate:modelValue": (v) => setMulti(row.id, v)
                                            }, {
                                              default: withCtx(() => [
                                                (openBlock(true), createElementBlock(Fragment, null, renderList(parseOptions(row.options_json), (opt) => {
                                                  return (openBlock(), createBlock(_component_el_checkbox, {
                                                    key: opt.key,
                                                    value: opt.key
                                                  }, {
                                                    default: withCtx(() => [
                                                      createTextVNode(toDisplayString(opt.key) + ". " + toDisplayString(opt.text), 1)
                                                    ]),
                                                    _: 2
                                                  }, 1032, ["value"]))
                                                }), 128))
                                              ]),
                                              _: 2
                                            }, 1032, ["model-value", "disabled", "onUpdate:modelValue"]))
                                          : (openBlock(), createBlock(_component_el_radio_group, {
                                              key: 1,
                                              "model-value": answers[row.id] || '',
                                              disabled: graded.value,
                                              size: "small",
                                              "onUpdate:modelValue": (v) => setSingle(row.id, v)
                                            }, {
                                              default: withCtx(() => [
                                                (openBlock(true), createElementBlock(Fragment, null, renderList(parseOptions(row.options_json), (opt) => {
                                                  return (openBlock(), createBlock(_component_el_radio, {
                                                    key: opt.key,
                                                    value: opt.key
                                                  }, {
                                                    default: withCtx(() => [
                                                      createTextVNode(toDisplayString(opt.key) + ". " + toDisplayString(opt.text), 1)
                                                    ]),
                                                    _: 2
                                                  }, 1032, ["value"]))
                                                }), 128))
                                              ]),
                                              _: 2
                                            }, 1032, ["model-value", "disabled", "onUpdate:modelValue"]))
                                      ], 2))
                                    : (openBlock(), createElementBlock("span", _hoisted_88, "测验未发布，暂不可选答"))
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "结果",
                                width: "86"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", {
                                    class: normalizeClass(["smc-quiz__result", resultClass(row)])
                                  }, [
                                    createVNode(_component_el_icon, null, {
                                      default: withCtx(() => [
                                        (openBlock(), createBlock(resolveDynamicComponent(resultIcon(row))))
                                      ]),
                                      _: 2
                                    }, 1024),
                                    createElementVNode("span", null, toDisplayString(resultText(row)), 1)
                                  ], 2)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "通过分",
                                width: "72",
                                align: "right"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", _hoisted_89, toDisplayString(row.pass_score) + " 分", 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"])),
                  _cache[81] || (_cache[81] = createElementVNode("p", { class: "smc-quiz__foot" }, " 判分口径：正确题数 ÷ 题数 × 100（保留 1 位），得分 ≥ 本章通过分即通过；判分结果写入本人该章学习记录。 ", -1))
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: progressOpen.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((progressOpen).value = $event)),
      title: "登记学习进度",
      width: "560px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[21] || (_cache[21] = $event => (progressOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[84] || (_cache[84] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: saving.value,
          onClick: saveProgress
        }, {
          default: withCtx(() => [...(_cache[85] || (_cache[85] = [
            createTextVNode("保存登记", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: pform,
          "label-width": "92px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "章节" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_90, toDisplayString(selectedCourse.value ? selectedCourse.value.course_name : '—') + " / " + toDisplayString(selectedChapter.value ? selectedChapter.value.chapter_title : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "学习进度" }, {
              default: withCtx(() => [
                createVNode(_component_el_slider, {
                  modelValue: pform.progress,
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((pform.progress) = $event)),
                  min: 0,
                  max: 100,
                  step: 5,
                  "show-input": ""
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "学习时长" }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: pform.duration,
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((pform.duration) = $event)),
                  min: 0,
                  max: 600,
                  step: 5
                }, null, 8, ["modelValue"]),
                _cache[82] || (_cache[82] = createTextVNode()),
                _cache[83] || (_cache[83] = createElementVNode("span", { class: "smc-dialog__unit" }, "分钟", -1))
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "学习状态" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: pform.status,
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((pform.status) = $event)),
                  placeholder: "请选择学习状态"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.studyStatus, (o) => {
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
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: gradeOpen.value,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((gradeOpen).value = $event)),
      title: "提交判分确认",
      width: "560px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[23] || (_cache[23] = $event => (gradeOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[95] || (_cache[95] = [
            createTextVNode("再检查一下", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: saving.value,
          onClick: doGrade
        }, {
          default: withCtx(() => [...(_cache[96] || (_cache[96] = [
            createTextVNode("确认提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_91, [
          createElementVNode("p", _hoisted_92, [
            _cache[86] || (_cache[86] = createTextVNode("本章测验共 ", -1)),
            createElementVNode("b", null, toDisplayString(gradePreview.total), 1),
            _cache[87] || (_cache[87] = createTextVNode(" 题，已答 ", -1)),
            createElementVNode("b", null, toDisplayString(gradePreview.total - gradePreview.unanswered), 1),
            _cache[88] || (_cache[88] = createTextVNode(" 题，未答 ", -1)),
            createElementVNode("b", null, toDisplayString(gradePreview.unanswered), 1),
            _cache[89] || (_cache[89] = createTextVNode(" 题。", -1))
          ]),
          createElementVNode("p", _hoisted_93, [
            _cache[90] || (_cache[90] = createTextVNode("预计得分 ", -1)),
            createElementVNode("b", null, toDisplayString(gradePreview.score), 1),
            _cache[91] || (_cache[91] = createTextVNode(" 分，本章通过分 ", -1)),
            createElementVNode("b", null, toDisplayString(gradePreview.passLine), 1),
            _cache[92] || (_cache[92] = createTextVNode(" 分，预计结论 ", -1)),
            createElementVNode("b", {
              class: normalizeClass(gradePreview.pass ? 'is-pass' : 'is-fail')
            }, toDisplayString(gradePreview.pass ? '通过' : '未通过'), 3),
            _cache[93] || (_cache[93] = createTextVNode("。", -1))
          ]),
          _cache[94] || (_cache[94] = createElementVNode("p", { class: "smc-dialog__warn" }, "提交后把得分与通过结论写入本人该章学习记录，本次作答将不可修改。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: materialOpen.value,
      "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((materialOpen).value = $event)),
      title: "章节学习材料",
      width: "720px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[25] || (_cache[25] = $event => (materialOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[97] || (_cache[97] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (materialRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: "",
              size: "small"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "章节" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(materialRow.value.chapter_title), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "材料类型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(materialRow.value.media_type_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "学时" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(materialRow.value.duration_min || 0) + " 分钟", 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(materialRow.value.chapter_status_name || '草稿'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[98] || (_cache[98] = createElementVNode("p", { class: "smc-dialog__content" }, "学习材料由课程编排维护，本页只读查看；学完后在末栏登记进度并参加本章测验。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: courseOpen.value,
      "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((courseOpen).value = $event)),
      title: "课程简介",
      width: "720px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[27] || (_cache[27] = $event => (courseOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[99] || (_cache[99] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (courseRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: "",
              size: "small"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "课程" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(courseRow.value.course_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "编号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(courseRow.value.course_no), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "类型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(courseRow.value.course_type_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "适用学院" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(courseRow.value.college_name || '全校'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "学时" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(courseRow.value.credit_hour || 0) + " 学时", 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "结业分值" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(courseRow.value.pass_score || 0) + " 分", 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[100] || (_cache[100] = createElementVNode("p", { class: "smc-dialog__content" }, "入学教育课程按学校统一口径对新生开放，修完章节并参加章测验，进度与成绩记入本人学习记录。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-75611bdf"]]);

export { Page, Page as default };
