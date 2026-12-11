const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, unref, normalizeClass, createTextVNode, toDisplayString, createCommentVNode, Fragment, renderList, createBlock, resolveDynamicComponent, withKeys, withModifiers, Transition  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "vp",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "vp-shell" };
const _hoisted_3 = { class: "vp-brand" };
const _hoisted_4 = { class: "vp-brand__mark" };
const _hoisted_5 = {
  key: 0,
  class: "vp-brand__time"
};
const _hoisted_6 = {
  class: "vp-stats",
  "aria-label": "门户陈列概览"
};
const _hoisted_7 = { class: "vp-stat__icon" };
const _hoisted_8 = { class: "vp-stat__num" };
const _hoisted_9 = { class: "vp-stat__label" };
const _hoisted_10 = { class: "vp-stat__sub" };
const _hoisted_11 = { class: "vp-search" };
const _hoisted_12 = {
  key: 1,
  class: "vp-search__hint"
};
const _hoisted_13 = { class: "vp-body" };
const _hoisted_14 = {
  key: 0,
  class: "vp-skeleton"
};
const _hoisted_15 = {
  key: 1,
  class: "vp-state is-error"
};
const _hoisted_16 = {
  key: 2,
  class: "vp-state is-empty"
};
const _hoisted_17 = {
  key: 3,
  class: "vp-clause-list"
};
const _hoisted_18 = { class: "vp-clause__head" };
const _hoisted_19 = { class: "vp-clause__no" };
const _hoisted_20 = { class: "vp-clause__title" };
const _hoisted_21 = { class: "vp-clause__text" };
const _hoisted_22 = { class: "vp-clause__foot" };
const _hoisted_23 = { class: "vp-clause__src" };
const _hoisted_24 = {
  key: 4,
  class: "vp-pager"
};
const _hoisted_25 = {
  key: 0,
  class: "vp-skeleton"
};
const _hoisted_26 = {
  key: 1,
  class: "vp-state is-error"
};
const _hoisted_27 = {
  key: 2,
  class: "vp-state is-empty"
};
const _hoisted_28 = {
  key: 3,
  class: "vp-cards"
};
const _hoisted_29 = { class: "vp-card__head" };
const _hoisted_30 = ["title"];
const _hoisted_31 = { class: "vp-card__intro" };
const _hoisted_32 = { class: "vp-card__foot" };
const _hoisted_33 = { class: "vp-card__no" };
const _hoisted_34 = { class: "vp-card__count" };
const _hoisted_35 = { class: "vp-card__scope" };
const _hoisted_36 = {
  key: 0,
  class: "vp-card__fold"
};
const _hoisted_37 = {
  key: 0,
  class: "vp-skeleton vp-skeleton--inline"
};
const _hoisted_38 = {
  key: 1,
  class: "vp-state is-error is-inline"
};
const _hoisted_39 = {
  key: 2,
  class: "vp-state is-empty is-inline"
};
const _hoisted_40 = {
  key: 3,
  class: "vp-clause-list"
};
const _hoisted_41 = { class: "vp-clause__head" };
const _hoisted_42 = { class: "vp-clause__no" };
const _hoisted_43 = { class: "vp-clause__title" };
const _hoisted_44 = { class: "vp-clause__text" };
const _hoisted_45 = {
  key: 4,
  class: "vp-pager"
};
const _hoisted_46 = { class: "vp-body" };
const _hoisted_47 = {
  key: 0,
  class: "vp-state is-guest"
};
const _hoisted_48 = { class: "vp-topic-filter" };
const _hoisted_49 = { class: "vp-topic-filter__hint" };
const _hoisted_50 = {
  key: 0,
  class: "vp-skeleton"
};
const _hoisted_51 = {
  key: 1,
  class: "vp-state is-error"
};
const _hoisted_52 = {
  key: 2,
  class: "vp-state is-empty"
};
const _hoisted_53 = {
  key: 3,
  class: "vp-cards"
};
const _hoisted_54 = { class: "vp-card__head" };
const _hoisted_55 = ["title"];
const _hoisted_56 = { class: "vp-topic__courses" };
const _hoisted_57 = { class: "vp-topic__foot" };
const _hoisted_58 = { class: "vp-topic__req" };
const _hoisted_59 = { class: "vp-topic__src" };
const _hoisted_60 = {
  key: 4,
  class: "vp-pager"
};
const CONSULT_URL = '/app/6beil8/dynamic/lc_consult_6beil8/st-my-consult?source=visitor-portal';
const PER_PAGE = 10;
const CONSULT_TYPE = '咨询入口';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search,
  Refresh,
  CircleCheck,
  CircleClose,
  Warning,
  Lock,
  User,
  ChatDotRound,
  School,
  Reading,
  Collection,
  ArrowRight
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
  sections: '/api/lc/data-service/svc_visitor_portal_sections',
  clauses: '/api/lc/data-service/svc_visitor_portal_clauses',
  topics: '/api/lc/data-service/svc_visitor_portal_topics',
  options: '/api/lc/data-service/svc_visitor_portal_options',
  stats: '/api/lc/data-service/svc_visitor_portal_stats'
};

const tab = ref('section');
const loggedIn = ref(false);
const me = reactive({ id: '', nickName: '' });
const dataTime = ref('');

const stats = reactive({ section_online: 0, clause_guest: 0, topic_online: 0, course_online: 0 });
const options = reactive({ sectionType: [], college: [], openBatch: [] });
const filters = reactive({ keyword: '', sectionType: '', college: '', batch: '' });

const sections = ref([]);
const sectionTotal = ref(0);
const sectionPage = ref(1);
const expandedId = ref('');
const clauseCache = reactive({});
const clauseLoading = ref(false);
const clauseError = ref('');

const searchRows = ref([]);
const searchTotal = ref(0);
const searchPage = ref(1);
const searchLoading = ref(false);
const searchError = ref('');

const topics = ref([]);
const topicTotal = ref(0);
const topicPage = ref(1);
const expandedTopicId = ref('');

const loading = reactive({ stats: false, sections: false, topics: false });
const errors = reactive({ sections: '', topics: '' });

let seqSections = 0;
let seqSearch = 0;
let seqTopics = 0;
let seqClause = 0;
let keywordTimer = null;

const keywordTrim = computed(() => (filters.keyword || '').trim());
const isSearching = computed(() => keywordTrim.value.length > 0);
const identityText = computed(() =>
  loggedIn.value ? '已登录 · ' + (me.nickName || '新生') : '游客（未登录）'
);
const statCards = computed(() => [
  { key: 'section', icon: Collection, tone: 'primary', value: num(stats.section_online), label: '已上架栏目', sub: '对外公布的栏目录' },
  { key: 'clause', icon: Reading, tone: 'success', value: num(stats.clause_guest), label: '游客可见条款', sub: '已发布且对游客展示' },
  { key: 'topic', icon: School, tone: 'warning', value: num(stats.topic_online), label: '入学教育专题', sub: '已上架专题' },
  { key: 'course', icon: Reading, tone: 'info', value: num(stats.course_online), label: '在架课程', sub: '专题内已上架课程' }
]);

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
function isConsult(row) {
  return String(row && row.section_type_name) === CONSULT_TYPE
}
function foldClauses(id) {
  return clauseCache[id] || []
}
function stamp() {
  dataTime.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
}
/** 关键词高亮切片：不拼 HTML，按片段渲染，避免注入 */
function hlParts(text) {
  const src = String(text || '');
  const kw = keywordTrim.value;
  if (!kw || !src) return [{ text: src, hit: false }]
  const lower = src.toLowerCase();
  const target = kw.toLowerCase();
  const out = [];
  let start = 0;
  let at = lower.indexOf(target);
  while (at >= 0) {
    if (at > start) out.push({ text: src.slice(start, at), hit: false });
    out.push({ text: src.slice(at, at + target.length), hit: true });
    start = at + target.length;
    at = lower.indexOf(target, start);
  }
  if (start < src.length) out.push({ text: src.slice(start), hit: false });
  return out.length ? out : [{ text: src, hit: false }]
}
function courseNames(row) {
  return String(row && row.course_names ? row.course_names : '')
    .split('、')
    .filter((x) => x)
}

async function loadMe() {
  try {
    const res = await request({
      url: '/getInfo',
      method: 'get',
      headers: { isToken: false, ignoreGlobalError: true }
    });
    const payload = (res && res.data) || res || {};
    const user = payload.user || (payload.data && payload.data.user) || {};
    me.id = String(user.id || user.userId || '');
    me.nickName = user.nickName || user.user_id || user.userName || '';
    loggedIn.value = Boolean(me.id || me.nickName);
  } catch (e) {
    loggedIn.value = false;
  }
}

async function loadStats() {
  loading.stats = true;
  try {
    const data = await callService(API.stats, {});
    const row = rowsOf(data)[0] || {};
    stats.section_online = num(row.section_online);
    stats.clause_guest = num(row.clause_guest);
    stats.topic_online = num(row.topic_online);
    stats.course_online = num(row.course_online);
  } catch (e) {
    ElMessage.error('统计读取失败：' + (e.message || '未知错误'));
  } finally {
    loading.stats = false;
  }
}

async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const list = rowsOf(data);
    const pick = (kind) =>
      list.filter((x) => x && x.kind === kind).map((x) => ({ value: String(x.value), label: x.label }));
    options.sectionType = pick('sectionType');
    options.college = pick('college');
    options.openBatch = pick('openBatch');
  } catch (e) {
    ElMessage.error('筛选项读取失败：' + (e.message || '未知错误'));
  }
}

async function loadSections(page) {
  const mine = ++seqSections;
  const target = page || 1;
  loading.sections = true;
  errors.sections = '';
  try {
    const data = await callService(API.sections, {
      sectionType: filters.sectionType,
      keyword: '',
      page: target,
      perPage: PER_PAGE
    });
    if (mine !== seqSections) return
    sectionPage.value = target;
    sections.value = rowsOf(data).map((r) => Object.assign({}, r, { id: String(r.id) }));
    sectionTotal.value = totalOf(data);
    expandedId.value = '';
    stamp();
  } catch (e) {
    if (mine !== seqSections) return
    sections.value = [];
    errors.sections = e.message || '栏目读取失败';
  } finally {
    if (mine === seqSections) loading.sections = false;
  }
}

async function loadClauses(sectionId, force) {
  if (!force && clauseCache[sectionId]) return
  const mine = ++seqClause;
  clauseLoading.value = true;
  clauseError.value = '';
  try {
    const data = await callService(API.clauses, {
      sectionId: sectionId,
      sectionType: '',
      keyword: '',
      page: 1,
      perPage: PER_PAGE
    });
    if (mine !== seqClause) return
    clauseCache[sectionId] = rowsOf(data).map((r) => Object.assign({}, r, { id: String(r.id) }));
  } catch (e) {
    if (mine !== seqClause) return
    clauseCache[sectionId] = [];
    clauseError.value = e.message || '条款读取失败';
  } finally {
    if (mine === seqClause) clauseLoading.value = false;
  }
}

async function toggleExpand(row) {
  if (expandedId.value === row.id) {
    expandedId.value = '';
    return
  }
  if (expandedId.value) ElMessage.info('已收起上一张卡的指南');
  expandedId.value = row.id;
  await loadClauses(row.id);
}

async function runSearch(page) {
  const target = page || 1;
  if (!keywordTrim.value) {
    clearKeyword();
    return
  }
  const mine = ++seqSearch;
  searchLoading.value = true;
  searchError.value = '';
  try {
    const data = await callService(API.clauses, {
      sectionId: '',
      sectionType: filters.sectionType,
      keyword: keywordTrim.value,
      page: target,
      perPage: PER_PAGE
    });
    if (mine !== seqSearch) return
    searchPage.value = target;
    searchRows.value = rowsOf(data).map((r) => Object.assign({}, r, { id: String(r.id) }));
    searchTotal.value = totalOf(data);
    stamp();
  } catch (e) {
    if (mine !== seqSearch) return
    searchRows.value = [];
    searchError.value = e.message || '检索失败';
  } finally {
    if (mine === seqSearch) searchLoading.value = false;
  }
}

function onKeywordInput() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    keywordTimer = null;
    if (keywordTrim.value) runSearch(1);
    else {
      expandedId.value = '';
      loadSections(1);
    }
  }, 300);
}

function onKeywordClear() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = null;
  clearKeyword();
}

function clearKeyword() {
  filters.keyword = '';
  searchRows.value = [];
  searchTotal.value = 0;
  searchPage.value = 1;
  searchError.value = '';
  loadSections(1);
}

function onTypeChange() {
  if (isSearching.value) runSearch(1);
  else loadSections(1);
}

function onSectionPage(page) {
  loadSections(page);
}

async function loadTopics(page) {
  if (!loggedIn.value) return
  const mine = ++seqTopics;
  const target = page || 1;
  loading.topics = true;
  errors.topics = '';
  try {
    const data = await callService(API.topics, {
      college: filters.college,
      batch: filters.batch,
      page: target,
      perPage: PER_PAGE
    });
    if (mine !== seqTopics) return
    topicPage.value = target;
    topics.value = rowsOf(data).map((r) => Object.assign({}, r, { id: String(r.id) }));
    topicTotal.value = totalOf(data);
    expandedTopicId.value = '';
    stamp();
  } catch (e) {
    if (mine !== seqTopics) return
    topics.value = [];
    errors.topics = e.message || '专题读取失败';
  } finally {
    if (mine === seqTopics) loading.topics = false;
  }
}

function toggleTopic(row) {
  expandedTopicId.value = expandedTopicId.value === row.id ? '' : row.id;
}

function resetTopicFilter() {
  filters.college = '';
  filters.batch = '';
  loadTopics(1);
}

function onTabChange(name) {
  if (name === 'topic' && loggedIn.value && !topics.value.length && !loading.topics) loadTopics(1);
}

async function gotoConsult(row) {
  if (!loggedIn.value) {
    try {
      await ElMessageBox.alert(
        '咨询入口需要登录后使用：登录后即可提问、查看答复与评价。本页不记录任何提问内容。',
        '请先登录',
        { confirmButtonText: '去登录', cancelButtonText: '留在本页', type: 'warning' }
      );
      goLogin();
    } catch (e) {
      /* 关闭弹窗留在本页，不写库 */
    }
    return
  }
  try {
    await ElMessageBox.confirm(
      '将打开「我的咨询」并带上来源标记 source=visitor-portal（栏目 ' + (row.section_no || '—') + '）。门户首页不记录提问内容。',
      '去咨询',
      { confirmButtonText: '去咨询', cancelButtonText: '取消', type: 'info' }
    );
    window.location.assign(CONSULT_URL);
  } catch (e) {
    /* 取消留在本页 */
  }
}

function goLogin() {
  window.location.assign('/login');
}

function refreshAll() {
  loadStats();
  if (tab.value === 'topic' && loggedIn.value) loadTopics(topicPage.value);
  else if (isSearching.value) runSearch(searchPage.value);
  else loadSections(sectionPage.value);
}

onMounted(async () => {
  await loadMe();
  loadStats();
  loadOptions();
  loadSections(1);
});

onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = null;
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createVNode(_component_el_icon, { class: "vp-brand__icon" }, {
            default: withCtx(() => [
              createVNode(unref(School))
            ]),
            _: 1
          }),
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "vp-brand__name" }, "迎新门户", -1))
        ]),
        _cache[13] || (_cache[13] = createElementVNode("p", { class: "vp-brand__welcome" }, "欢迎来到迎新门户，先看栏目与指南，再按需检索", -1)),
        createElementVNode("span", {
          class: normalizeClass(["vp-brand__ident", loggedIn.value ? 'is-in' : 'is-guest'])
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(User))
            ]),
            _: 1
          }),
          createTextVNode(toDisplayString(identityText.value), 1)
        ], 2),
        (dataTime.value)
          ? (openBlock(), createElementBlock("span", _hoisted_5, "数据截至 " + toDisplayString(dataTime.value), 1))
          : createCommentVNode("", true),
        createVNode(_component_el_button, {
          class: "vp-btn vp-btn--ghost",
          size: "small",
          loading: loading.stats,
          onClick: refreshAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[12] || (_cache[12] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ]),
      createElementVNode("div", _hoisted_6, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(statCards.value, (k) => {
          return (openBlock(), createElementBlock("div", {
            key: k.key,
            class: normalizeClass(["vp-stat", 'is-' + k.tone])
          }, [
            _cache[14] || (_cache[14] = createElementVNode("span", { class: "vp-stat__bar" }, null, -1)),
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
          ], 2))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_11, [
        createVNode(_component_el_input, {
          modelValue: filters.keyword,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.keyword) = $event)),
          class: "vp-search__kw",
          size: "default",
          clearable: "",
          "prefix-icon": unref(Search),
          placeholder: "搜指南标题或正文，如 宿舍",
          onInput: onKeywordInput,
          onClear: onKeywordClear,
          onKeydown: _cache[1] || (_cache[1] = withKeys(withModifiers($event => (runSearch(1)), ["prevent"]), ["enter"]))
        }, null, 8, ["modelValue", "prefix-icon"]),
        createVNode(_component_el_select, {
          modelValue: filters.sectionType,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.sectionType) = $event)),
          class: "vp-search__sel",
          size: "default",
          clearable: "",
          placeholder: "全部栏目类型",
          onChange: onTypeChange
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
        (isSearching.value)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              class: "vp-btn vp-btn--ghost",
              size: "default",
              onClick: clearKeyword
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                _cache[15] || (_cache[15] = createTextVNode("清空关键词 ", -1))
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (isSearching.value)
          ? (openBlock(), createElementBlock("span", _hoisted_12, "检索「" + toDisplayString(keywordTrim.value) + "」· 命中 " + toDisplayString(searchTotal.value) + " 条", 1))
          : createCommentVNode("", true)
      ]),
      createVNode(_component_el_tabs, {
        modelValue: tab.value,
        "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((tab).value = $event)),
        class: "vp-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            name: "section",
            label: '栏目与指南(' + stats.section_online + ')'
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_13, [
                (isSearching.value)
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      (searchLoading.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_14, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                              return createElementVNode("div", {
                                key: n,
                                class: "vp-skeleton__row"
                              })
                            }), 64)),
                            _cache[16] || (_cache[16] = createElementVNode("span", { class: "vp-skeleton__tip" }, "正在检索条款…", -1))
                          ]))
                        : (searchError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_15, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(CircleClose))
                                ]),
                                _: 1
                              }),
                              createElementVNode("span", null, toDisplayString(searchError.value), 1),
                              createVNode(_component_el_button, {
                                link: "",
                                type: "primary",
                                onClick: _cache[3] || (_cache[3] = $event => (runSearch(searchPage.value)))
                              }, {
                                default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!searchRows.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Lock))
                                  ]),
                                  _: 1
                                }),
                                _cache[19] || (_cache[19] = createElementVNode("span", { class: "vp-state__main" }, "暂无匹配条款", -1)),
                                _cache[20] || (_cache[20] = createElementVNode("span", { class: "vp-state__sub" }, "换个关键词试试，或清空关键词回到栏目列表", -1)),
                                createVNode(_component_el_button, {
                                  class: "vp-btn vp-btn--main",
                                  size: "small",
                                  onClick: clearKeyword
                                }, {
                                  default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                                    createTextVNode("清空关键词", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_17, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(searchRows.value, (c) => {
                                  return (openBlock(), createElementBlock("article", {
                                    key: 's-' + c.id,
                                    class: "vp-clause"
                                  }, [
                                    createElementVNode("div", _hoisted_18, [
                                      createElementVNode("span", _hoisted_19, toDisplayString(c.clause_no), 1),
                                      createElementVNode("h3", _hoisted_20, [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(hlParts(c.clause_title), (seg, i) => {
                                          return (openBlock(), createElementBlock("span", {
                                            key: 't' + i,
                                            class: normalizeClass({ 'is-hit': seg.hit })
                                          }, toDisplayString(seg.text), 3))
                                        }), 128))
                                      ]),
                                      (c.faq_flag === '1')
                                        ? (openBlock(), createBlock(_component_el_tag, {
                                            key: 0,
                                            size: "small",
                                            effect: "plain",
                                            class: "vp-tag vp-tag--faq"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(_component_el_icon, null, {
                                                default: withCtx(() => [
                                                  createVNode(unref(Warning))
                                                ]),
                                                _: 1
                                              }),
                                              _cache[21] || (_cache[21] = createTextVNode("FAQ ", -1))
                                            ]),
                                            _: 1
                                          }))
                                        : createCommentVNode("", true)
                                    ]),
                                    createElementVNode("p", _hoisted_21, [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(hlParts(c.clause_content), (seg, i) => {
                                        return (openBlock(), createElementBlock("span", {
                                          key: 'c' + i,
                                          class: normalizeClass({ 'is-hit': seg.hit })
                                        }, toDisplayString(seg.text), 3))
                                      }), 128))
                                    ]),
                                    createElementVNode("div", _hoisted_22, [
                                      createVNode(_component_el_tag, {
                                        size: "small",
                                        effect: "plain",
                                        class: "vp-tag vp-tag--info"
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(c.section_name), 1)
                                        ]),
                                        _: 2
                                      }, 1024),
                                      createElementVNode("span", _hoisted_23, toDisplayString(c.section_no), 1)
                                    ])
                                  ]))
                                }), 128))
                              ])),
                      (!searchLoading.value && searchRows.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_24, [
                            createVNode(_component_el_pagination, {
                              small: "",
                              background: "",
                              layout: "total, prev, pager, next",
                              total: searchTotal.value,
                              "page-size": PER_PAGE,
                              "current-page": searchPage.value,
                              onCurrentChange: runSearch
                            }, null, 8, ["total", "current-page"])
                          ]))
                        : createCommentVNode("", true)
                    ], 64))
                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      (loading.sections)
                        ? (openBlock(), createElementBlock("div", _hoisted_25, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                              return createElementVNode("div", {
                                key: n,
                                class: "vp-skeleton__row"
                              })
                            }), 64)),
                            _cache[22] || (_cache[22] = createElementVNode("span", { class: "vp-skeleton__tip" }, "正在读取对外公布的栏目…", -1))
                          ]))
                        : (errors.sections)
                          ? (openBlock(), createElementBlock("div", _hoisted_26, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(CircleClose))
                                ]),
                                _: 1
                              }),
                              createElementVNode("span", null, toDisplayString(errors.sections), 1),
                              createVNode(_component_el_button, {
                                link: "",
                                type: "primary",
                                onClick: _cache[4] || (_cache[4] = $event => (loadSections(sectionPage.value)))
                              }, {
                                default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!sections.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_27, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Lock))
                                  ]),
                                  _: 1
                                }),
                                _cache[25] || (_cache[25] = createElementVNode("span", { class: "vp-state__main" }, "还没有对外公布的栏目", -1)),
                                _cache[26] || (_cache[26] = createElementVNode("span", { class: "vp-state__sub" }, "栏目上架后会自动出现在这里", -1)),
                                createVNode(_component_el_button, {
                                  class: "vp-btn vp-btn--main",
                                  size: "small",
                                  onClick: refreshAll
                                }, {
                                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                                    createTextVNode("刷新", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_28, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(sections.value, (s) => {
                                  return (openBlock(), createElementBlock("article", {
                                    key: s.id,
                                    class: normalizeClass(["vp-card", { 'is-open': expandedId.value === s.id, 'is-consult': isConsult(s) }])
                                  }, [
                                    _cache[38] || (_cache[38] = createElementVNode("span", { class: "vp-card__bar" }, null, -1)),
                                    createElementVNode("div", _hoisted_29, [
                                      createVNode(_component_el_tag, {
                                        size: "small",
                                        effect: "plain",
                                        class: "vp-tag vp-tag--type"
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(s.section_type_name || '未分类'), 1)
                                        ]),
                                        _: 2
                                      }, 1024),
                                      createElementVNode("h3", {
                                        class: "vp-card__title",
                                        title: s.section_name
                                      }, toDisplayString(s.section_name), 9, _hoisted_30),
                                      createVNode(_component_el_tag, {
                                        size: "small",
                                        effect: "plain",
                                        class: "vp-tag vp-tag--online"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_icon, null, {
                                            default: withCtx(() => [
                                              createVNode(unref(CircleCheck))
                                            ]),
                                            _: 1
                                          }),
                                          _cache[27] || (_cache[27] = createTextVNode("已上架 ", -1))
                                        ]),
                                        _: 1
                                      }),
                                      (isConsult(s))
                                        ? (openBlock(), createBlock(_component_el_tag, {
                                            key: 0,
                                            size: "small",
                                            effect: "plain",
                                            class: "vp-tag vp-tag--consult"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(_component_el_icon, null, {
                                                default: withCtx(() => [
                                                  createVNode(unref(ChatDotRound))
                                                ]),
                                                _: 1
                                              }),
                                              _cache[28] || (_cache[28] = createTextVNode("咨询入口 ", -1))
                                            ]),
                                            _: 1
                                          }))
                                        : createCommentVNode("", true),
                                      (s.desensitize_flag === '1')
                                        ? (openBlock(), createBlock(_component_el_tag, {
                                            key: 1,
                                            size: "small",
                                            effect: "plain",
                                            class: "vp-tag vp-tag--muted"
                                          }, {
                                            default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                                              createTextVNode("已脱敏", -1)
                                            ]))]),
                                            _: 1
                                          }))
                                        : createCommentVNode("", true),
                                      (num(s.faq_guest) > 0)
                                        ? (openBlock(), createBlock(_component_el_tag, {
                                            key: 2,
                                            size: "small",
                                            effect: "plain",
                                            class: "vp-tag vp-tag--faq"
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(_component_el_icon, null, {
                                                default: withCtx(() => [
                                                  createVNode(unref(Warning))
                                                ]),
                                                _: 1
                                              }),
                                              createTextVNode("FAQ " + toDisplayString(s.faq_guest), 1)
                                            ]),
                                            _: 2
                                          }, 1024))
                                        : createCommentVNode("", true)
                                    ]),
                                    createElementVNode("p", _hoisted_31, toDisplayString(s.section_intro || '该栏目暂无栏目说明'), 1),
                                    createElementVNode("div", _hoisted_32, [
                                      createElementVNode("span", _hoisted_33, toDisplayString(s.section_no), 1),
                                      createElementVNode("span", _hoisted_34, [
                                        _cache[30] || (_cache[30] = createTextVNode("游客可见条款 ", -1)),
                                        createElementVNode("b", null, toDisplayString(s.clause_guest), 1),
                                        _cache[31] || (_cache[31] = createTextVNode(" 条", -1))
                                      ]),
                                      createElementVNode("span", _hoisted_35, toDisplayString(s.visible_scope_name || '范围未定'), 1),
                                      _cache[33] || (_cache[33] = createElementVNode("span", { class: "vp-card__spacer" }, null, -1)),
                                      (isConsult(s))
                                        ? (openBlock(), createBlock(_component_el_button, {
                                            key: 0,
                                            class: "vp-btn vp-btn--main",
                                            size: "small",
                                            onClick: $event => (gotoConsult(s))
                                          }, {
                                            default: withCtx(() => [
                                              _cache[32] || (_cache[32] = createTextVNode(" 去咨询", -1)),
                                              createVNode(_component_el_icon, null, {
                                                default: withCtx(() => [
                                                  createVNode(unref(ArrowRight))
                                                ]),
                                                _: 1
                                              })
                                            ]),
                                            _: 1
                                          }, 8, ["onClick"]))
                                        : (openBlock(), createBlock(_component_el_button, {
                                            key: 1,
                                            class: "vp-btn vp-btn--ghost",
                                            size: "small",
                                            onClick: $event => (toggleExpand(s))
                                          }, {
                                            default: withCtx(() => [
                                              createVNode(_component_el_icon, null, {
                                                default: withCtx(() => [
                                                  createVNode(unref(Reading))
                                                ]),
                                                _: 1
                                              }),
                                              createTextVNode(toDisplayString(expandedId.value === s.id ? '收起指南' : '展开指南'), 1)
                                            ]),
                                            _: 2
                                          }, 1032, ["onClick"]))
                                    ]),
                                    createVNode(Transition, { name: "vp-fold" }, {
                                      default: withCtx(() => [
                                        (expandedId.value === s.id)
                                          ? (openBlock(), createElementBlock("div", _hoisted_36, [
                                              (clauseLoading.value)
                                                ? (openBlock(), createElementBlock("div", _hoisted_37, [
                                                    (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                                                      return createElementVNode("div", {
                                                        key: n,
                                                        class: "vp-skeleton__row"
                                                      })
                                                    }), 64)),
                                                    _cache[34] || (_cache[34] = createElementVNode("span", { class: "vp-skeleton__tip" }, "正在展开该栏目条款…", -1))
                                                  ]))
                                                : (clauseError.value)
                                                  ? (openBlock(), createElementBlock("div", _hoisted_38, [
                                                      createVNode(_component_el_icon, null, {
                                                        default: withCtx(() => [
                                                          createVNode(unref(CircleClose))
                                                        ]),
                                                        _: 1
                                                      }),
                                                      createElementVNode("span", null, toDisplayString(clauseError.value), 1),
                                                      createVNode(_component_el_button, {
                                                        link: "",
                                                        type: "primary",
                                                        onClick: $event => (loadClauses(s.id, true))
                                                      }, {
                                                        default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                                                          createTextVNode("重试", -1)
                                                        ]))]),
                                                        _: 1
                                                      }, 8, ["onClick"])
                                                    ]))
                                                  : (!foldClauses(s.id).length)
                                                    ? (openBlock(), createElementBlock("div", _hoisted_39, [
                                                        createVNode(_component_el_icon, null, {
                                                          default: withCtx(() => [
                                                            createVNode(unref(Lock))
                                                          ]),
                                                          _: 1
                                                        }),
                                                        _cache[36] || (_cache[36] = createElementVNode("span", null, "该栏目下暂无可对游客展示的条款", -1))
                                                      ]))
                                                    : (openBlock(), createElementBlock("div", _hoisted_40, [
                                                        (openBlock(true), createElementBlock(Fragment, null, renderList(foldClauses(s.id), (c) => {
                                                          return (openBlock(), createElementBlock("article", {
                                                            key: 'f-' + c.id,
                                                            class: "vp-clause"
                                                          }, [
                                                            createElementVNode("div", _hoisted_41, [
                                                              createElementVNode("span", _hoisted_42, toDisplayString(c.clause_no), 1),
                                                              createElementVNode("h4", _hoisted_43, toDisplayString(c.clause_title), 1),
                                                              (c.faq_flag === '1')
                                                                ? (openBlock(), createBlock(_component_el_tag, {
                                                                    key: 0,
                                                                    size: "small",
                                                                    effect: "plain",
                                                                    class: "vp-tag vp-tag--faq"
                                                                  }, {
                                                                    default: withCtx(() => [
                                                                      createVNode(_component_el_icon, null, {
                                                                        default: withCtx(() => [
                                                                          createVNode(unref(Warning))
                                                                        ]),
                                                                        _: 1
                                                                      }),
                                                                      _cache[37] || (_cache[37] = createTextVNode("FAQ ", -1))
                                                                    ]),
                                                                    _: 1
                                                                  }))
                                                                : createCommentVNode("", true)
                                                            ]),
                                                            createElementVNode("p", _hoisted_44, toDisplayString(c.clause_content || '该条款暂无正文'), 1)
                                                          ]))
                                                        }), 128))
                                                      ]))
                                            ]))
                                          : createCommentVNode("", true)
                                      ]),
                                      _: 2
                                    }, 1024)
                                  ], 2))
                                }), 128))
                              ])),
                      (!loading.sections && sections.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_45, [
                            createVNode(_component_el_pagination, {
                              small: "",
                              background: "",
                              layout: "total, prev, pager, next",
                              total: sectionTotal.value,
                              "page-size": PER_PAGE,
                              "current-page": sectionPage.value,
                              onCurrentChange: onSectionPage
                            }, null, 8, ["total", "current-page"])
                          ]))
                        : createCommentVNode("", true)
                    ], 64))
              ])
            ]),
            _: 1
          }, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            name: "topic",
            label: '入学教育专题(' + stats.topic_online + ')'
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_46, [
                (!loggedIn.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_47, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(Collection))
                        ]),
                        _: 1
                      }),
                      _cache[40] || (_cache[40] = createElementVNode("span", { class: "vp-state__main" }, "登录后可查看入学教育专题", -1)),
                      _cache[41] || (_cache[41] = createElementVNode("span", { class: "vp-state__sub" }, "入学教育专题按学院与开放批次陈列，只对已报到新生开放", -1)),
                      createVNode(_component_el_button, {
                        class: "vp-btn vp-btn--main",
                        size: "small",
                        onClick: goLogin
                      }, {
                        default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                          createTextVNode("去登录", -1)
                        ]))]),
                        _: 1
                      })
                    ]))
                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createElementVNode("div", _hoisted_48, [
                        createVNode(_component_el_select, {
                          modelValue: filters.college,
                          "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((filters.college) = $event)),
                          class: "vp-topic-filter__sel",
                          size: "small",
                          placeholder: "全部学院",
                          onChange: _cache[6] || (_cache[6] = $event => (loadTopics(1)))
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_option, {
                              label: "全部学院",
                              value: ""
                            }),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(options.college, (o) => {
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
                          modelValue: filters.batch,
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((filters.batch) = $event)),
                          class: "vp-topic-filter__sel",
                          size: "small",
                          placeholder: "全部批次",
                          onChange: _cache[8] || (_cache[8] = $event => (loadTopics(1)))
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_option, {
                              label: "全部批次",
                              value: ""
                            }),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(options.openBatch, (o) => {
                              return (openBlock(), createBlock(_component_el_option, {
                                key: o.value,
                                label: o.label,
                                value: o.value
                              }, null, 8, ["label", "value"]))
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        createElementVNode("span", _hoisted_49, "共 " + toDisplayString(topicTotal.value) + " 个已上架专题 · 课程只列已上架", 1)
                      ]),
                      (loading.topics)
                        ? (openBlock(), createElementBlock("div", _hoisted_50, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                              return createElementVNode("div", {
                                key: n,
                                class: "vp-skeleton__row"
                              })
                            }), 64)),
                            _cache[42] || (_cache[42] = createElementVNode("span", { class: "vp-skeleton__tip" }, "正在读取入学教育专题…", -1))
                          ]))
                        : (errors.topics)
                          ? (openBlock(), createElementBlock("div", _hoisted_51, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(CircleClose))
                                ]),
                                _: 1
                              }),
                              createElementVNode("span", null, toDisplayString(errors.topics), 1),
                              createVNode(_component_el_button, {
                                link: "",
                                type: "primary",
                                onClick: _cache[9] || (_cache[9] = $event => (loadTopics(topicPage.value)))
                              }, {
                                default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!topics.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_52, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Lock))
                                  ]),
                                  _: 1
                                }),
                                _cache[45] || (_cache[45] = createElementVNode("span", { class: "vp-state__main" }, "该学院/批次下暂无已上架专题", -1)),
                                _cache[46] || (_cache[46] = createElementVNode("span", { class: "vp-state__sub" }, "试试切换学院或开放批次", -1)),
                                createVNode(_component_el_button, {
                                  class: "vp-btn vp-btn--ghost",
                                  size: "small",
                                  onClick: resetTopicFilter
                                }, {
                                  default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                    createTextVNode("重置筛选", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_53, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(topics.value, (t) => {
                                  return (openBlock(), createElementBlock("article", {
                                    key: 't-' + t.id,
                                    class: "vp-card vp-card--topic"
                                  }, [
                                    _cache[53] || (_cache[53] = createElementVNode("span", { class: "vp-card__bar" }, null, -1)),
                                    createElementVNode("div", _hoisted_54, [
                                      createElementVNode("h3", {
                                        class: "vp-card__title",
                                        title: t.topic_name
                                      }, toDisplayString(t.topic_name), 9, _hoisted_55),
                                      createVNode(_component_el_tag, {
                                        size: "small",
                                        effect: "plain",
                                        class: "vp-tag vp-tag--online"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_icon, null, {
                                            default: withCtx(() => [
                                              createVNode(unref(CircleCheck))
                                            ]),
                                            _: 1
                                          }),
                                          _cache[47] || (_cache[47] = createTextVNode("已上架 ", -1))
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_tag, {
                                        size: "small",
                                        effect: "plain",
                                        class: "vp-tag vp-tag--info"
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(t.college_name || '学院未定'), 1)
                                        ]),
                                        _: 2
                                      }, 1024),
                                      createVNode(_component_el_tag, {
                                        size: "small",
                                        effect: "plain",
                                        class: "vp-tag vp-tag--muted"
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(t.open_batch || '批次未定'), 1)
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ]),
                                    createElementVNode("p", {
                                      class: normalizeClass(["vp-topic__intro", { 'is-open': expandedTopicId.value === t.id }])
                                    }, toDisplayString(t.topic_intro || '该专题暂无专题说明'), 3),
                                    createElementVNode("div", _hoisted_56, [
                                      _cache[50] || (_cache[50] = createElementVNode("span", { class: "vp-topic__label" }, "课程清单", -1)),
                                      (num(t.course_online) > 0)
                                        ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(courseNames(t), (name) => {
                                            return (openBlock(), createBlock(_component_el_tag, {
                                              key: name,
                                              size: "small",
                                              effect: "plain",
                                              class: "vp-tag vp-tag--course"
                                            }, {
                                              default: withCtx(() => [
                                                createVNode(_component_el_icon, null, {
                                                  default: withCtx(() => [
                                                    createVNode(unref(Reading))
                                                  ]),
                                                  _: 1
                                                }),
                                                createTextVNode(toDisplayString(name), 1),
                                                _cache[48] || (_cache[48] = createElementVNode("em", null, "已上架", -1))
                                              ]),
                                              _: 2
                                            }, 1024))
                                          }), 128))
                                        : (openBlock(), createBlock(_component_el_tag, {
                                            key: 1,
                                            size: "small",
                                            effect: "plain",
                                            class: "vp-tag vp-tag--muted"
                                          }, {
                                            default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                                              createTextVNode("课程筹备中", -1)
                                            ]))]),
                                            _: 1
                                          }))
                                    ]),
                                    createElementVNode("div", _hoisted_57, [
                                      createElementVNode("span", _hoisted_58, [
                                        _cache[51] || (_cache[51] = createElementVNode("b", null, "学习要求", -1)),
                                        createTextVNode(toDisplayString(t.study_require || '课程上架后显示学习要求'), 1)
                                      ]),
                                      _cache[52] || (_cache[52] = createElementVNode("span", { class: "vp-card__spacer" }, null, -1)),
                                      createElementVNode("span", _hoisted_59, toDisplayString(t.topic_no) + " · " + toDisplayString(t.section_name || '未挂栏目'), 1),
                                      ((t.topic_intro || '').length > 42)
                                        ? (openBlock(), createBlock(_component_el_button, {
                                            key: 0,
                                            class: "vp-btn vp-btn--ghost",
                                            size: "small",
                                            onClick: $event => (toggleTopic(t))
                                          }, {
                                            default: withCtx(() => [
                                              createTextVNode(toDisplayString(expandedTopicId.value === t.id ? '收起说明' : '展开说明'), 1)
                                            ]),
                                            _: 2
                                          }, 1032, ["onClick"]))
                                        : createCommentVNode("", true)
                                    ])
                                  ]))
                                }), 128))
                              ])),
                      (!loading.topics && topics.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_60, [
                            createVNode(_component_el_pagination, {
                              small: "",
                              background: "",
                              layout: "total, prev, pager, next",
                              total: topicTotal.value,
                              "page-size": PER_PAGE,
                              "current-page": topicPage.value,
                              onCurrentChange: loadTopics
                            }, null, 8, ["total", "current-page"])
                          ]))
                        : createCommentVNode("", true)
                    ], 64))
              ])
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a222e0ae"]]);

export { Page, Page as default };
