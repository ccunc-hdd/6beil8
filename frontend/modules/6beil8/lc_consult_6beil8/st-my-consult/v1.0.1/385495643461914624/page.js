const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, createTextVNode, Fragment, renderList, normalizeClass, createBlock, resolveDynamicComponent, withKeys, withModifiers, createCommentVNode, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smc",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "smc-head" };
const _hoisted_3 = { class: "smc-head__title" };
const _hoisted_4 = { class: "smc-head__ops" };
const _hoisted_5 = { class: "smc-clock" };
const _hoisted_6 = {
  class: "smc-kpis",
  "aria-label": "我的咨询状态概览"
};
const _hoisted_7 = ["title", "onClick"];
const _hoisted_8 = { class: "smc-kpi__icon" };
const _hoisted_9 = { class: "smc-kpi__num" };
const _hoisted_10 = { class: "smc-kpi__label" };
const _hoisted_11 = { class: "smc-kpi__sub" };
const _hoisted_12 = { class: "smc-filters" };
const _hoisted_13 = {
  class: "smc-chips",
  role: "group",
  "aria-label": "按状态筛选"
};
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "smc-filters__right" };
const _hoisted_16 = { class: "smc-filters__count" };
const _hoisted_17 = {
  class: "smc-stream",
  "aria-label": "我的咨询卡片流"
};
const _hoisted_18 = {
  key: 0,
  class: "smc-skel"
};
const _hoisted_19 = {
  key: 1,
  class: "smc-state smc-state--error"
};
const _hoisted_20 = { class: "smc-state__sub" };
const _hoisted_21 = {
  key: 2,
  class: "smc-state smc-state--empty"
};
const _hoisted_22 = { class: "smc-state__main" };
const _hoisted_23 = { class: "smc-state__sub" };
const _hoisted_24 = { class: "smc-state__ops" };
const _hoisted_25 = ["onKeydown"];
const _hoisted_26 = { class: "smc-card__top" };
const _hoisted_27 = ["title"];
const _hoisted_28 = { class: "smc-card__meta" };
const _hoisted_29 = { class: "smc-card__no" };
const _hoisted_30 = { class: "smc-tag smc-tag--plain" };
const _hoisted_31 = { class: "smc-card__time" };
const _hoisted_32 = { class: "smc-card__replies" };
const _hoisted_33 = ["title"];
const _hoisted_34 = { class: "smc-card__foot" };
const _hoisted_35 = { class: "smc-card__foot-left" };
const _hoisted_36 = { class: "smc-card__rate-tip" };
const _hoisted_37 = {
  key: 1,
  class: "smc-card__last"
};
const _hoisted_38 = { class: "smc-card__foot-right" };
const _hoisted_39 = {
  key: 0,
  class: "smc-detail"
};
const _hoisted_40 = {
  key: 0,
  class: "smc-detail__loading"
};
const _hoisted_41 = {
  key: 1,
  class: "smc-detail__error"
};
const _hoisted_42 = { class: "smc-detail__ask" };
const _hoisted_43 = { class: "smc-detail__threads" };
const _hoisted_44 = { class: "smc-detail__label" };
const _hoisted_45 = {
  key: 0,
  class: "smc-detail__none"
};
const _hoisted_46 = {
  key: 1,
  class: "smc-replies"
};
const _hoisted_47 = { class: "smc-reply__head" };
const _hoisted_48 = { class: "smc-reply__user" };
const _hoisted_49 = {
  key: 0,
  class: "smc-tag smc-tag--plain"
};
const _hoisted_50 = {
  key: 1,
  class: "smc-tag smc-tag--ok"
};
const _hoisted_51 = { class: "smc-reply__time" };
const _hoisted_52 = { class: "smc-reply__body" };
const _hoisted_53 = {
  key: 0,
  class: "smc-follow"
};
const _hoisted_54 = { class: "smc-follow__foot" };
const _hoisted_55 = { class: "smc-follow__quick" };
const _hoisted_56 = ["onClick"];
const _hoisted_57 = {
  key: 1,
  class: "smc-follow smc-follow--closed"
};
const _hoisted_58 = {
  key: 2,
  class: "smc-rate"
};
const _hoisted_59 = {
  key: 0,
  class: "smc-rate__done"
};
const _hoisted_60 = {
  key: 1,
  class: "smc-rate__op"
};
const _hoisted_61 = { class: "smc-pager" };
const _hoisted_62 = { class: "smc-dialog__hint" };
const _hoisted_63 = { class: "smc-dialog__hint" };
const _hoisted_64 = { class: "smc-dialog__hint" };
const _hoisted_65 = { class: "smc-dialog__hint" };
const _hoisted_66 = { class: "smc-rate__dialog" };
const perPage = 4;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { ArrowDown,
  ArrowUp,
  ChatDotRound,
  ChatLineSquare,
  CircleCheck,
  Loading,
  Refresh,
  Search,
  Star,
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
  cards: '/api/lc/data-service/lc_consult_6beil8_st_my_consult_cards',
  stats: '/api/lc/data-service/lc_consult_6beil8_st_my_consult_stats',
  thread: '/api/lc/data-service/lc_consult_6beil8_st_my_consult_thread',
  options: '/api/lc/data-service/lc_consult_6beil8_st_my_consult_options',
  followup: '/api/lc/data-service/lc_consult_6beil8_st_my_consult_followup',
  rate: '/api/lc/data-service/lc_consult_6beil8_st_my_consult_rate'
};

const quickPhrases = ['材料要原件吗', '报到时间窗口', '绿色通道怎么办'];

const operatorId = ref('');
const operatorName = ref('');
const updatedAt = ref('');

const page = ref(1);
const total = ref(0);
const cards = ref([]);
const cardsLoading = ref(false);
const cardsError = ref('');
let cardsSeq = 0;
let keywordTimer = null;

const filters = reactive({ status: '', qtype: '', keyword: '' });

const stats = reactive({ total: 0, pending: 0, answered: 0, closed: 0, to_rate: 0, rated: 0, avg_score: 0, type_rows: '' });

const statusOptions = ref([]);
const typeOptions = ref([]);

const expandedId = ref('');
const thread = reactive({ ask_content: '', replies: [] });
const threadLoading = ref(false);
const threadError = ref('');
const askLong = ref(false);
let threadSeq = 0;
const askLongCache = new Set();

const createOpen = ref(false);
const viewOpen = ref(false);
const viewId = ref('');
const followupOpen = ref(false);
const rateOpen = ref(false);

const followup = reactive({ row: {}, content: '', sending: false });
const rate = reactive({ row: {}, score: 0, submitting: false });

const rateTexts = ['很不满意', '不满意', '一般', '满意', '很满意'];

const canFollow = computed(() => {
  const len = (followup.content || '').trim().length;
  return len > 0 && len <= 200 && !followup.sending
});

const statusMap = computed(() => {
  const map = {};
  statusOptions.value.forEach((s) => { map[s.label] = s.value; });
  return map
});

const kpiCards = computed(() => [
  {
    key: 'pending',
    label: '待答复',
    value: stats.pending,
    sub: '等待客服受理',
    tone: 'warn',
    icon: Warning,
    status: statusMap.value['待答复'] || '',
    hint: '点击只看待答复'
  },
  {
    key: 'answered',
    label: '已答复',
    value: stats.answered,
    sub: '可展开查看或追问',
    tone: 'info',
    icon: Loading,
    status: statusMap.value['已答复'] || '',
    hint: '点击只看已答复'
  },
  {
    key: 'closed',
    label: '已关闭',
    value: stats.closed,
    sub: '已归档闭环',
    tone: 'ok',
    icon: CircleCheck,
    status: statusMap.value['已关闭'] || '',
    hint: '点击只看已关闭'
  },
  {
    key: 'to_rate',
    label: '待评价',
    value: stats.to_rate,
    sub: '满意度均分 ' + (stats.avg_score || '—'),
    tone: 'danger',
    icon: Star,
    status: statusMap.value['已关闭'] || '',
    hint: '已关闭且未评分的条数；点击只看已关闭'
  }
]);

const emptyMain = computed(() => {
  if (filters.status || filters.qtype || filters.keyword) return '当前筛选下没有咨询'
  return '还没有咨询记录'
});

const emptySub = computed(() => {
  if (filters.status || filters.qtype || filters.keyword) return '换个状态或关键词试试，也可以直接清除筛选'
  return '报到过程中遇到流程、材料、缴费、宿舍、入学教育问题，都可以在这里提问'
});

function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
}
const formPath = resolvePath('/dynamic/lc_consult_6beil8/form');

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
function fmtNow() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}

async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

function toneOf(name) {
  if (name === '待答复') return 'warn'
  if (name === '已答复') return 'info'
  if (name === '已关闭') return 'ok'
  return 'plain'
}
function iconOf(name) {
  if (name === '待答复') return Warning
  if (name === '已答复') return Loading
  if (name === '已关闭') return CircleCheck
  return Star
}
function rateText(score) {
  if (!score) return '未评分'
  return rateTexts[Math.min(5, Math.max(1, score)) - 1]
}
function rateTip(row) {
  if (row.consult_status_name !== '已关闭') return '关闭后可评分'
  const s = num(row.satisfaction);
  if (s > 0) return '已评分 ' + rateText(s)
  return '待评分'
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

async function loadStats() {
  if (!operatorId.value) return
  try {
    const data = await callService(API.stats, { asker: operatorId.value });
    const row = rowsOf(data)[0] || {};
    stats.total = num(row.total);
    stats.pending = num(row.pending);
    stats.answered = num(row.answered);
    stats.closed = num(row.closed);
    stats.to_rate = num(row.to_rate);
    stats.rated = num(row.rated);
    stats.avg_score = num(row.avg_score);
    stats.type_rows = row.type_rows || '';
  } catch (e) {
    stats.pending = 0;
    stats.answered = 0;
    stats.closed = 0;
    stats.to_rate = 0;
  }
}

async function loadOptions() {
  try {
    const data = await callService(API.options, { kind: '', page: 1, perPage: 50 });
    const rows = rowsOf(data);
    statusOptions.value = rows.filter((r) => r.kind === 'status');
    typeOptions.value = rows.filter((r) => r.kind === 'qtype');
  } catch (e) {
    statusOptions.value = [];
    typeOptions.value = [];
  }
}

async function reloadCards() {
  if (!operatorId.value) {
    cardsError.value = '未识别登录人，请重新登录后再看我的咨询';
    cards.value = [];
    total.value = 0;
    return
  }
  const seq = ++cardsSeq;
  cardsLoading.value = true;
  cardsError.value = '';
  try {
    const data = await callService(API.cards, {
      asker: operatorId.value,
      status: filters.status || '',
      qtype: filters.qtype || '',
      keyword: (filters.keyword || '').trim(),
      page: page.value,
      perPage
    });
    if (seq !== cardsSeq) return
    cards.value = rowsOf(data);
    total.value = totalOf(data);
    if (expandedId.value && !cards.value.some((r) => r.id === expandedId.value)) {
      expandedId.value = '';
    }
  } catch (e) {
    if (seq !== cardsSeq) return
    cards.value = [];
    total.value = 0;
    cardsError.value = e.message || '服务调用失败';
  } finally {
    if (seq === cardsSeq) cardsLoading.value = false;
  }
}

async function loadThread(id) {
  const seq = ++threadSeq;
  threadLoading.value = true;
  threadError.value = '';
  thread.ask_content = '';
  thread.replies = [];
  try {
    const data = await callService(API.thread, { id, asker: operatorId.value });
    if (seq !== threadSeq) return
    const rows = rowsOf(data);
    if (!rows.length) {
      threadError.value = '这条咨询已不可见，请刷新后再试';
      return
    }
    thread.ask_content = rows[0].ask_content || '';
    thread.replies = rows
      .filter((r) => r.reply_id)
      .map((r) => ({ ...r }));
    askLong.value = !askLongCache.has(id) && (thread.ask_content || '').length > 120;
    if (!askLong.value) askLongCache.add(id);
  } catch (e) {
    if (seq !== threadSeq) return
    threadError.value = e.message || '答复加载失败';
  } finally {
    if (seq === threadSeq) threadLoading.value = false;
  }
}

async function refreshAll() {
  await Promise.all([loadStats(), reloadCards()]);
  updatedAt.value = fmtNow();
}

function toggleStatus(status) {
  if (!status) return
  filters.status = filters.status === status ? '' : status;
  onFilterChange();
}
function setStatus(status) {
  filters.status = status;
  onFilterChange();
}
function onFilterChange() {
  page.value = 1;
  expandedId.value = '';
  reloadCards();
}
function onKeywordInput() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    page.value = 1;
    expandedId.value = '';
    reloadCards();
  }, 300);
}
function clearFilters() {
  filters.status = '';
  filters.qtype = '';
  filters.keyword = '';
  page.value = 1;
  expandedId.value = '';
  reloadCards();
}
function onPageChange(p) {
  page.value = p;
  expandedId.value = '';
  reloadCards();
  const el = document.querySelector('.smc-stream');
  if (el) el.scrollTop = 0;
}

async function toggleExpand(row) {
  if (expandedId.value === row.id) {
    expandedId.value = '';
    return
  }
  expandedId.value = row.id;
  await loadThread(row.id);
  await nextTick();
  const el = document.querySelector('.smc-card.is-open');
  if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
}

function moveFocus(idx, step) {
  const next = idx + step;
  if (next < 0 || next >= cards.value.length) return
  const target = cards.value[next];
  if (target) toggleExpand(target);
  const nodes = document.querySelectorAll('.smc-card');
  if (nodes[next] && nodes[next].focus) nodes[next].focus();
}

function fillQuick(text) {
  followup.content = text;
}

function openCreate() {
  if (!operatorId.value) {
    ElMessage.warning('未识别登录人，请重新登录后再提问');
    return
  }
  createOpen.value = true;
}
function onCreateSuccess() {
  createOpen.value = false;
  page.value = 1;
  filters.status = '';
  filters.qtype = '';
  filters.keyword = '';
  expandedId.value = '';
  refreshAll();
  ElMessage.success('提问已提交，可在卡片流查看答复');
}
function openView(row) {
  viewId.value = String(row.id);
  viewOpen.value = true;
}

function openFollowup(row) {
  if (row.consult_status_name === '已关闭') {
    ElMessage.warning('该咨询已关闭，如需继续请重新提问');
    return
  }
  followup.row = row;
  followup.content = '';
  followupOpen.value = true;
}

async function submitFollowup(row) {
  const target = (row && row.id) ? row : followup.row;
  const content = (followup.content || '').trim();
  if (!target || !target.id) return
  if (!content) {
    ElMessage.warning('请先填写追问内容');
    return
  }
  if (content.length > 200) {
    ElMessage.warning('追问内容不能超过 200 字');
    return
  }
  if (followup.sending) return
  followup.sending = true;
  try {
    const affected = num(await callService(API.followup, {
      consultId: String(target.id),
      content,
      asker: operatorId.value
    }));
    if (affected > 0) {
      followupOpen.value = false;
      followup.content = '';
      if (expandedId.value !== target.id) {
        expandedId.value = String(target.id);
      }
      await loadThread(target.id);
      await Promise.all([reloadCards(), loadStats()]);
      ElMessage.success('追问已发送，状态已更新为待答复');
    } else {
      ElMessage.warning('该咨询已关闭或已变更，追问未提交，已刷新');
      await Promise.all([reloadCards(), loadStats()]);
      if (expandedId.value) await loadThread(expandedId.value);
    }
  } catch (e) {
    ElMessage.error('追问提交失败：' + (e.message || ''));
  } finally {
    followup.sending = false;
  }
}

async function submitRate(row) {
  const target = (row && row.id) ? row : rate.row;
  if (!target || !target.id) return
  if (!rate.score) {
    ElMessage.warning('请选择星级');
    return
  }
  if (rate.submitting) return
  try {
    await ElMessageBox.confirm(
      '评分提交后不可修改，确认为本次咨询打 ' + rate.score + ' 星？',
      '确认评分',
      { confirmButtonText: '确认提交', cancelButtonText: '再想想', type: 'warning' }
    );
  } catch (e) {
    return
  }
  rate.submitting = true;
  try {
    const affected = num(await callService(API.rate, {
      id: String(target.id),
      score: rate.score,
      asker: operatorId.value
    }));
    if (affected > 0) {
      rateOpen.value = false;
      ElMessage.success('评分已提交，感谢反馈');
      await Promise.all([reloadCards(), loadStats()]);
      if (expandedId.value) await loadThread(expandedId.value);
    } else {
      ElMessage.warning('已评分或咨询状态已变更，未重复写入，已刷新');
      rateOpen.value = false;
      await Promise.all([reloadCards(), loadStats()]);
    }
  } catch (e) {
    ElMessage.error('评分提交失败：' + (e.message || ''));
  } finally {
    rate.submitting = false;
  }
}

onMounted(async () => {
  await loadOperator();
  await Promise.all([loadOptions(), loadStats()]);
  await reloadCards();
  updatedAt.value = fmtNow();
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
  const _component_el_rate = resolveComponent("el-rate");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[18] || (_cache[18] = createElementVNode("h1", null, "我的咨询", -1)),
        createElementVNode("p", null, " 只显示本人（" + toDisplayString(operatorName.value || '当前登录人') + "）提交的咨询；展开卡片看逐条答复并就地追问，已关闭的咨询可评分。 ", 1)
      ]),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--ghost",
          loading: cardsLoading.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Refresh))
              ]),
              _: 1
            }),
            _cache[19] || (_cache[19] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--main",
          type: "primary",
          onClick: openCreate
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(ChatDotRound))
              ]),
              _: 1
            }),
            _cache[20] || (_cache[20] = createTextVNode("我要提问 ", -1))
          ]),
          _: 1
        })
      ])
    ]),
    createElementVNode("section", _hoisted_6, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
        return (openBlock(), createElementBlock("button", {
          key: k.key,
          type: "button",
          class: normalizeClass(["smc-kpi", ['smc-kpi--' + k.tone, { 'is-active': filters.status === k.status && k.status }]]),
          title: k.hint,
          onClick: $event => (toggleStatus(k.status))
        }, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "smc-kpi__bar" }, null, -1)),
          createElementVNode("span", _hoisted_8, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(k.icon)))
              ]),
              _: 2
            }, 1024)
          ]),
          createElementVNode("span", _hoisted_9, toDisplayString(k.value), 1),
          createElementVNode("span", _hoisted_10, toDisplayString(k.label), 1),
          createElementVNode("span", _hoisted_11, toDisplayString(k.sub), 1)
        ], 10, _hoisted_7))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_12, [
      createElementVNode("div", _hoisted_13, [
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["smc-chip", { 'is-on': filters.status === '' }]),
          onClick: _cache[0] || (_cache[0] = $event => (setStatus('')))
        }, "全部", 2),
        (openBlock(true), createElementBlock(Fragment, null, renderList(statusOptions.value, (s) => {
          return (openBlock(), createElementBlock("button", {
            key: s.value,
            type: "button",
            class: normalizeClass(["smc-chip", ['smc-chip--' + toneOf(s.label), { 'is-on': filters.status === s.value }]]),
            onClick: $event => (setStatus(s.value))
          }, toDisplayString(s.label), 11, _hoisted_14))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_15, [
        createVNode(_component_el_select, {
          modelValue: filters.qtype,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.qtype) = $event)),
          class: "smc-select",
          size: "small",
          placeholder: "全部问题类型",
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
          class: "smc-search",
          size: "small",
          placeholder: "搜编号 / 主题",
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
        createElementVNode("span", _hoisted_16, [
          _cache[22] || (_cache[22] = createTextVNode("共 ", -1)),
          createElementVNode("b", null, toDisplayString(total.value), 1),
          _cache[23] || (_cache[23] = createTextVNode(" 条", -1))
        ]),
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--text",
          size: "small",
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
            createTextVNode("清除筛选", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("main", _hoisted_17, [
      (cardsLoading.value && !cards.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_18, [
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
              return createElementVNode("div", {
                key: n,
                class: "smc-skel__card"
              }, [...(_cache[25] || (_cache[25] = [
                createElementVNode("span", { class: "smc-skel__line smc-skel__line--title" }, null, -1),
                createElementVNode("span", { class: "smc-skel__line" }, null, -1),
                createElementVNode("span", { class: "smc-skel__line smc-skel__line--short" }, null, -1)
              ]))])
            }), 64))
          ]))
        : (cardsError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
              createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(Warning))
                ]),
                _: 1
              }),
              _cache[27] || (_cache[27] = createElementVNode("p", { class: "smc-state__main" }, "咨询加载失败", -1)),
              createElementVNode("p", _hoisted_20, toDisplayString(cardsError.value), 1),
              createVNode(_component_el_button, {
                class: "smc-btn smc-btn--main",
                size: "small",
                onClick: reloadCards
              }, {
                default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (!cards.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [
                createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(ChatLineSquare))
                  ]),
                  _: 1
                }),
                createElementVNode("p", _hoisted_22, toDisplayString(emptyMain.value), 1),
                createElementVNode("p", _hoisted_23, toDisplayString(emptySub.value), 1),
                createElementVNode("div", _hoisted_24, [
                  createVNode(_component_el_button, {
                    class: "smc-btn smc-btn--main",
                    size: "small",
                    onClick: openCreate
                  }, {
                    default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                      createTextVNode("我要提问", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    class: "smc-btn smc-btn--ghost",
                    size: "small",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                      createTextVNode("清除筛选", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ]))
            : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(cards.value, (row, idx) => {
                return (openBlock(), createElementBlock("article", {
                  key: row.id,
                  class: normalizeClass(["smc-card", [toneOf(row.consult_status_name), { 'is-open': expandedId.value === row.id, 'is-closed': row.consult_status_name === '已关闭' }]]),
                  tabindex: "0",
                  onKeydown: [
                    withKeys(withModifiers($event => (moveFocus(idx, 1)), ["prevent"]), ["down"]),
                    withKeys(withModifiers($event => (moveFocus(idx, -1)), ["prevent"]), ["up"]),
                    withKeys(withModifiers($event => (toggleExpand(row)), ["prevent"]), ["enter"]),
                    _cache[6] || (_cache[6] = withKeys($event => (expandedId.value = ''), ["esc"]))
                  ]
                }, [
                  createElementVNode("div", _hoisted_26, [
                    createElementVNode("h2", {
                      class: "smc-card__title",
                      title: row.consult_title
                    }, toDisplayString(row.consult_title || '未命名咨询'), 9, _hoisted_27),
                    createElementVNode("span", {
                      class: normalizeClass(["smc-tag", 'smc-tag--' + toneOf(row.consult_status_name)])
                    }, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          (openBlock(), createBlock(resolveDynamicComponent(iconOf(row.consult_status_name))))
                        ]),
                        _: 2
                      }, 1024),
                      createTextVNode(" " + toDisplayString(row.consult_status_name), 1)
                    ], 2)
                  ]),
                  createElementVNode("div", _hoisted_28, [
                    createElementVNode("span", _hoisted_29, toDisplayString(row.consult_no), 1),
                    createElementVNode("span", _hoisted_30, toDisplayString(row.question_type_name || '未分类'), 1),
                    createElementVNode("span", _hoisted_31, "提问 " + toDisplayString(row.ask_time || '—'), 1),
                    createElementVNode("span", _hoisted_32, "答复 " + toDisplayString(row.reply_count || 0) + " 条", 1)
                  ]),
                  createElementVNode("p", {
                    class: "smc-card__brief",
                    title: row.last_reply_brief || ''
                  }, [
                    (row.last_reply_brief)
                      ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          _cache[30] || (_cache[30] = createElementVNode("span", { class: "smc-card__brief-label" }, "最近答复", -1)),
                          createTextVNode(" " + toDisplayString(row.last_reply_brief), 1)
                        ], 64))
                      : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          _cache[31] || (_cache[31] = createElementVNode("span", { class: "smc-card__brief-label" }, "最近答复", -1)),
                          _cache[32] || (_cache[32] = createElementVNode("span", { class: "smc-card__brief-none" }, "等待客服受理，暂无答复", -1))
                        ], 64))
                  ], 8, _hoisted_33),
                  createElementVNode("div", _hoisted_34, [
                    createElementVNode("div", _hoisted_35, [
                      (row.consult_status_name === '已关闭')
                        ? (openBlock(), createBlock(_component_el_rate, {
                            key: 0,
                            "model-value": Number(row.satisfaction) || 0,
                            disabled: "",
                            size: "small",
                            class: "smc-stars"
                          }, null, 8, ["model-value"]))
                        : createCommentVNode("", true),
                      createElementVNode("span", _hoisted_36, toDisplayString(rateTip(row)), 1),
                      (row.last_reply_time)
                        ? (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString(row.last_reply_user_name || '迎新客服') + " · " + toDisplayString(row.last_reply_time), 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_38, [
                      createVNode(_component_el_button, {
                        class: "smc-btn smc-btn--text",
                        size: "small",
                        onClick: $event => (openView(row))
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(View))
                            ]),
                            _: 1
                          }),
                          _cache[33] || (_cache[33] = createTextVNode("查看 ", -1))
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      (row.consult_status_name !== '已关闭')
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            class: "smc-btn smc-btn--text",
                            size: "small",
                            onClick: $event => (openFollowup(row))
                          }, {
                            default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                              createTextVNode("追问", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      createVNode(_component_el_button, {
                        class: "smc-btn smc-btn--ghost",
                        size: "small",
                        onClick: $event => (toggleExpand(row))
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(expandedId.value === row.id ? '收起答复' : '展开答复') + " ", 1),
                          createVNode(_component_el_icon, { class: "smc-card__caret" }, {
                            default: withCtx(() => [
                              (openBlock(), createBlock(resolveDynamicComponent(expandedId.value === row.id ? unref(ArrowUp) : unref(ArrowDown))))
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ])
                  ]),
                  (expandedId.value === row.id)
                    ? (openBlock(), createElementBlock("div", _hoisted_39, [
                        (threadLoading.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[35] || (_cache[35] = [
                              createElementVNode("span", { class: "smc-skel__line" }, null, -1),
                              createElementVNode("span", { class: "smc-skel__line smc-skel__line--short" }, null, -1)
                            ]))]))
                          : (threadError.value)
                            ? (openBlock(), createElementBlock("div", _hoisted_41, [
                                createElementVNode("span", null, toDisplayString(threadError.value), 1),
                                createVNode(_component_el_button, {
                                  class: "smc-btn smc-btn--text",
                                  size: "small",
                                  onClick: $event => (loadThread(row.id))
                                }, {
                                  default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                                    createTextVNode("重试", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])
                              ]))
                            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                                createElementVNode("div", _hoisted_42, [
                                  _cache[37] || (_cache[37] = createElementVNode("span", { class: "smc-detail__label" }, "我的提问", -1)),
                                  createElementVNode("p", {
                                    class: normalizeClass(["smc-detail__text", { 'is-long': askLong.value }])
                                  }, toDisplayString(thread.ask_content || '未填写正文'), 3),
                                  (askLong.value)
                                    ? (openBlock(), createElementBlock("button", {
                                        key: 0,
                                        type: "button",
                                        class: "smc-detail__more",
                                        onClick: _cache[3] || (_cache[3] = $event => (askLong.value = false))
                                      }, "展开全文"))
                                    : createCommentVNode("", true)
                                ]),
                                createElementVNode("div", _hoisted_43, [
                                  createElementVNode("div", _hoisted_44, "答复记录（" + toDisplayString(thread.replies.length) + " 条）", 1),
                                  (!thread.replies.length)
                                    ? (openBlock(), createElementBlock("p", _hoisted_45, "尚无答复，客服受理后会在此显示。"))
                                    : (openBlock(), createElementBlock("ul", _hoisted_46, [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(thread.replies, (rp) => {
                                          return (openBlock(), createElementBlock("li", {
                                            key: rp.reply_id,
                                            class: "smc-reply"
                                          }, [
                                            createElementVNode("div", _hoisted_47, [
                                              createElementVNode("span", _hoisted_48, toDisplayString(rp.reply_user_name || '迎新客服'), 1),
                                              (rp.reply_type_name)
                                                ? (openBlock(), createElementBlock("span", _hoisted_49, toDisplayString(rp.reply_type_name), 1))
                                                : createCommentVNode("", true),
                                              (rp.is_archived === '1')
                                                ? (openBlock(), createElementBlock("span", _hoisted_50, "已归档"))
                                                : createCommentVNode("", true),
                                              createElementVNode("span", _hoisted_51, toDisplayString(rp.reply_time), 1)
                                            ]),
                                            createElementVNode("p", _hoisted_52, toDisplayString(rp.reply_content), 1)
                                          ]))
                                        }), 128))
                                      ]))
                                ]),
                                (row.consult_status_name !== '已关闭')
                                  ? (openBlock(), createElementBlock("div", _hoisted_53, [
                                      _cache[39] || (_cache[39] = createElementVNode("div", { class: "smc-detail__label" }, "继续追问（同一主题，不新建咨询）", -1)),
                                      createVNode(_component_el_input, {
                                        modelValue: followup.content,
                                        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((followup.content) = $event)),
                                        type: "textarea",
                                        rows: 3,
                                        maxlength: "200",
                                        "show-word-limit": "",
                                        resize: "none",
                                        placeholder: "补充你的问题，例如：材料原件必须带到现场吗？",
                                        onKeydown: withKeys(withModifiers($event => (submitFollowup(row)), ["ctrl","prevent"]), ["enter"])
                                      }, null, 8, ["modelValue", "onKeydown"]),
                                      createElementVNode("div", _hoisted_54, [
                                        createElementVNode("div", _hoisted_55, [
                                          (openBlock(), createElementBlock(Fragment, null, renderList(quickPhrases, (q) => {
                                            return createElementVNode("button", {
                                              key: q,
                                              type: "button",
                                              class: "smc-quick",
                                              onClick: $event => (fillQuick(q))
                                            }, toDisplayString(q), 9, _hoisted_56)
                                          }), 64))
                                        ]),
                                        createVNode(_component_el_button, {
                                          class: "smc-btn smc-btn--main",
                                          size: "small",
                                          loading: followup.sending,
                                          disabled: !canFollow.value,
                                          onClick: $event => (submitFollowup(row))
                                        }, {
                                          default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                                            createTextVNode("发送追问", -1)
                                          ]))]),
                                          _: 1
                                        }, 8, ["loading", "disabled", "onClick"])
                                      ])
                                    ]))
                                  : (openBlock(), createElementBlock("div", _hoisted_57, [...(_cache[40] || (_cache[40] = [
                                      createElementVNode("span", null, "该咨询已关闭，如需继续请重新提问；关闭后可对本次答复评分。", -1)
                                    ]))])),
                                (row.consult_status_name === '已关闭')
                                  ? (openBlock(), createElementBlock("div", _hoisted_58, [
                                      _cache[42] || (_cache[42] = createElementVNode("div", { class: "smc-detail__label" }, "满意度评分", -1)),
                                      (Number(row.satisfaction) > 0)
                                        ? (openBlock(), createElementBlock("div", _hoisted_59, [
                                            createVNode(_component_el_rate, {
                                              "model-value": Number(row.satisfaction),
                                              disabled: ""
                                            }, null, 8, ["model-value"]),
                                            createElementVNode("span", null, "已评分 · " + toDisplayString(rateText(Number(row.satisfaction))) + "（不可重复提交）", 1)
                                          ]))
                                        : (openBlock(), createElementBlock("div", _hoisted_60, [
                                            createVNode(_component_el_rate, {
                                              modelValue: rate.score,
                                              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((rate.score) = $event)),
                                              max: 5,
                                              "show-text": "",
                                              texts: rateTexts
                                            }, null, 8, ["modelValue"]),
                                            createVNode(_component_el_button, {
                                              class: "smc-btn smc-btn--main",
                                              size: "small",
                                              loading: rate.submitting,
                                              disabled: !rate.score,
                                              onClick: $event => (submitRate(row))
                                            }, {
                                              default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                                                createTextVNode("提交评分", -1)
                                              ]))]),
                                              _: 1
                                            }, 8, ["loading", "disabled", "onClick"])
                                          ]))
                                    ]))
                                  : createCommentVNode("", true)
                              ], 64))
                      ]))
                    : createCommentVNode("", true)
                ], 42, _hoisted_25))
              }), 128))
    ]),
    createElementVNode("footer", _hoisted_61, [
      _cache[43] || (_cache[43] = createElementVNode("span", { class: "smc-pager__tip" }, "每页 4 条，按提问时间倒序", -1)),
      createVNode(_component_el_pagination, {
        background: "",
        layout: "total, prev, pager, next",
        total: total.value,
        "page-size": perPage,
        "current-page": page.value,
        onCurrentChange: onPageChange
      }, null, 8, ["total", "current-page"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: createOpen.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((createOpen).value = $event)),
      title: "我要提问",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smc-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_62, " 提交后回到本页并刷新卡片流；问题类型为五类之一，正文至少 10 字，可附截图。 当前登录人：" + toDisplayString(operatorName.value || operatorId.value || '未识别') + "（提问新生请选择本人）。 ", 1),
        (createOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: unref(formPath),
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
      title: "查看咨询单",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smc-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_63, " 记录 " + toDisplayString(viewId.value) + " · 只读回看；本页可展开答复与追问，修改请到生成表单页。当前共 " + toDisplayString(total.value) + " 条咨询。 ", 1),
        (viewOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: unref(formPath),
              mode: "view",
              id: viewId.value,
              onSuccess: _cache[8] || (_cache[8] = $event => (viewOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: followupOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((followupOpen).value = $event)),
      title: "追加追问",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smc-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--ghost",
          size: "small",
          onClick: _cache[11] || (_cache[11] = $event => (followupOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--main",
          type: "primary",
          size: "small",
          loading: followup.sending,
          disabled: !canFollow.value,
          onClick: _cache[12] || (_cache[12] = $event => (submitFollowup(followup.row)))
        }, {
          default: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createTextVNode("确认发送", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_64, " 追问会追加到「" + toDisplayString(followup.row.consult_no) + " · " + toDisplayString(followup.row.consult_title) + "」的答复记录里，不新建咨询。 ", 1),
        createVNode(_component_el_form, {
          "label-width": "72px",
          class: "smc-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "追问内容" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: followup.content,
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((followup.content) = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "200",
                  "show-word-limit": "",
                  resize: "none",
                  placeholder: "补充你还需要了解的内容"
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
      modelValue: rateOpen.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((rateOpen).value = $event)),
      title: "满意度评分",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smc-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--ghost",
          size: "small",
          onClick: _cache[15] || (_cache[15] = $event => (rateOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--main",
          type: "primary",
          size: "small",
          loading: rate.submitting,
          disabled: !rate.score,
          onClick: _cache[16] || (_cache[16] = $event => (submitRate(rate.row)))
        }, {
          default: withCtx(() => [...(_cache[48] || (_cache[48] = [
            createTextVNode("提交评分", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_65, " 对「" + toDisplayString(rate.row.consult_no) + "」的答复质量评分；评分提交后不可修改，全站只可提交一次。 ", 1),
        createElementVNode("div", _hoisted_66, [
          createVNode(_component_el_rate, {
            modelValue: rate.score,
            "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((rate.score) = $event)),
            max: 5,
            "show-text": "",
            texts: rateTexts
          }, null, 8, ["modelValue"]),
          _cache[46] || (_cache[46] = createElementVNode("p", { class: "smc-rate__tip" }, "1 很不满意 · 3 一般 · 5 很满意", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-953de374"]]);

export { Page, Page as default };
