const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode, createVNode, withCtx, unref, createBlock, withDirectives, vShow  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smr",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "smr-top" };
const _hoisted_3 = { class: "smr-kpis" };
const _hoisted_4 = { class: "smr-kpi is-todo" };
const _hoisted_5 = { class: "smr-kpi__num" };
const _hoisted_6 = { class: "smr-kpi__unit" };
const _hoisted_7 = { class: "smr-kpi is-ok" };
const _hoisted_8 = { class: "smr-kpi__num" };
const _hoisted_9 = { class: "smr-kpi__unit" };
const _hoisted_10 = { class: "smr-kpi is-due" };
const _hoisted_11 = { class: "smr-kpi__num" };
const _hoisted_12 = { class: "smr-kpi is-avg" };
const _hoisted_13 = { class: "smr-kpi__num" };
const _hoisted_14 = { class: "smr-strip" };
const _hoisted_15 = { class: "smr-strip__head" };
const _hoisted_16 = { class: "smr-strip__meta" };
const _hoisted_17 = { class: "smr-strip__cells" };
const _hoisted_18 = ["title", "onClick"];
const _hoisted_19 = { class: "smr-cell__no" };
const _hoisted_20 = { class: "smr-cell__name" };
const _hoisted_21 = { class: "smr-cell__meta" };
const _hoisted_22 = { class: "smr-top__ops" };
const _hoisted_23 = { class: "smr-asof" };
const _hoisted_24 = { class: "smr-filter" };
const _hoisted_25 = { class: "smr-pills" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { key: 0 };
const _hoisted_28 = { class: "smr-filter__right" };
const _hoisted_29 = { class: "smr-scope" };
const _hoisted_30 = { class: "smr-axis" };
const _hoisted_31 = {
  key: 0,
  class: "smr-state"
};
const _hoisted_32 = {
  key: 1,
  class: "smr-state"
};
const _hoisted_33 = { class: "smr-state__desc" };
const _hoisted_34 = {
  key: 2,
  class: "smr-state"
};
const _hoisted_35 = {
  key: 3,
  class: "smr-flow"
};
const _hoisted_36 = ["data-stage"];
const _hoisted_37 = { class: "smr-body" };
const _hoisted_38 = ["aria-expanded", "onClick"];
const _hoisted_39 = { class: "smr-idx" };
const _hoisted_40 = { class: "smr-name" };
const _hoisted_41 = { class: "smr-time" };
const _hoisted_42 = { class: "smr-cnt" };
const _hoisted_43 = { class: "smr-panel" };
const _hoisted_44 = {
  key: 0,
  class: "smr-form"
};
const _hoisted_45 = { class: "smr-form__rate" };
const _hoisted_46 = { class: "smr-form__hint" };
const _hoisted_47 = { class: "smr-form__row" };
const _hoisted_48 = {
  key: 1,
  class: "smr-done"
};
const _hoisted_49 = { class: "smr-review" };
const _hoisted_50 = { class: "smr-review__meta" };
const _hoisted_51 = { class: "smr-review__text" };
const _hoisted_52 = {
  key: 0,
  class: "smr-due"
};
const _hoisted_53 = { class: "smr-revisit__head" };
const _hoisted_54 = { class: "smr-append" };
const _hoisted_55 = { class: "smr-records" };
const _hoisted_56 = { class: "smr-records__head" };
const _hoisted_57 = { class: "smr-records__total" };
const _hoisted_58 = {
  key: 0,
  class: "smr-records__state"
};
const _hoisted_59 = {
  key: 1,
  class: "smr-records__state"
};
const _hoisted_60 = {
  key: 2,
  class: "smr-records__state"
};
const _hoisted_61 = {
  key: 3,
  class: "smr-records__list"
};
const _hoisted_62 = { class: "smr-rec__status" };
const _hoisted_63 = { class: "smr-rec__point" };
const _hoisted_64 = { class: "smr-rec__time" };
const _hoisted_65 = ["title"];
const _hoisted_66 = { class: "smr-note" };
const _hoisted_67 = { class: "smr-dialog__score" };
const _hoisted_68 = { class: "smr-quote" };
const _hoisted_69 = { class: "smr-quote is-new" };
const REC_PER = 5;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { ArrowDown, ChatDotRound, CircleClose, InfoFilled, Refresh, Warning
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
  stats: '/api/lc/data-service/svc_st_my_review_stats',
  timeline: '/api/lc/data-service/svc_st_my_review_timeline',
  records: '/api/lc/data-service/svc_st_my_review_records',
  options: '/api/lc/data-service/svc_st_my_review_options',
  submit: '/api/lc/data-service/svc_st_my_review_submit',
  latest: '/api/lc/data-service/svc_st_my_review_latest',
  append: '/api/lc/data-service/svc_st_my_review_append'
};
const me = reactive({ id: '', deptId: '', name: '' });
const stats = reactive({
  total_stages: 0, evaluated: 0, pending: 0, revisit_due: 0, revisited: 0,
  avg_score: '', data_cutoff: '', stage_rows: ''
});
const opts = reactive({ stage: [], status: [], point: [] });
const filters = reactive({ status: '', point: '' });
const nodes = ref([]);
const axisLoading = ref(true);
const axisError = ref('');
const refreshing = ref(false);
const activeStage = ref('');
const expanded = reactive({});
const recStore = reactive({});
const formStore = reactive({});
const appendStore = reactive({});
const submitOpen = ref(false);
const appendOpen = ref(false);
const submitting = ref(false);
const appending = ref(false);
const submitCtx = reactive({ stageId: '', stageName: '', score: 0, pointName: '', content: '' });
const appendCtx = reactive({ stageId: '', stageName: '', id: '', origin: '', text: '' });

let seqTimeline = 0;

const statusPills = computed(() => [
  { value: '', label: '全部', count: numOr(stats.total_stages) },
  { value: '待评价', label: '待评价', count: numOr(stats.pending) },
  { value: '已评价', label: '已评价', count: Math.max(0, numOr(stats.evaluated) - numOr(stats.revisit_due)) },
  { value: '待回访', label: '待回访', count: numOr(stats.revisit_due) },
  { value: '已回访', label: '已回访', count: numOr(stats.revisited) }
]);

const stageCells = computed(() => {
  const text = stats.stage_rows || '';
  if (!text) return []
  return text.split(';').filter(Boolean).map((seg) => {
    const parts = seg.split('|');
    const status = parts[1] || '待评价';
    const score = Number(parts[2] || 0);
    let tone = 'todo';
    if (status === '已回访') tone = 'done';
    else if (status === '已评价' && score > 0 && score <= 2) tone = 'due';
    else if (status === '已评价') tone = 'ok';
    return { name: parts[0] || '', status, score, tone }
  })
});

const avgText = computed(() => {
  const v = Number(stats.avg_score);
  return Number.isFinite(v) && v > 0 ? v.toFixed(1) : '—'
});

const scopeText = computed(() => {
  const st = filters.status || '全部环节';
  const pt = filters.point || '全部报到点';
  return st + ' · ' + pt
});

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}
function numOr(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : ''
}
function pad(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? (n < 10 ? '0' + n : String(n)) : '--'
}
function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}
function recOf(n) {
  if (!recStore[n.stage_id]) {
    recStore[n.stage_id] = { rows: [], total: 0, page: 1, loading: false, error: '', loaded: false };
  }
  return recStore[n.stage_id]
}
function formOf(n) {
  if (!formStore[n.stage_id]) formStore[n.stage_id] = { score: 0, content: '', pointName: '' };
  return formStore[n.stage_id]
}
function appendOf(n) {
  if (!appendStore[n.stage_id]) appendStore[n.stage_id] = { text: '' };
  return appendStore[n.stage_id]
}
function isOpen(n) {
  return !!expanded[n.stage_id]
}
function tagType(n) {
  if (n.node_tone === 'due') return 'danger'
  if (n.node_tone === 'done') return 'success'
  if (n.node_tone === 'ok') return 'primary'
  return 'warning'
}
function scoreHint(score) {
  const v = Number(score) || 0;
  if (!v) return '请选择 1~5 星'
  if (v <= 2) return '低分将转「待回访」'
  if (v === 3) return '一般'
  return '满意'
}
function stamp() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return String(d.getFullYear()) + p(d.getMonth() + 1) + p(d.getDate()) +
    p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds())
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
  }
}

async function loadStats() {
  try {
    const data = await callService(API.stats, { uid: me.id, point: filters.point });
    const row = rowsOf(data)[0] || data || {};
    Object.keys(stats).forEach((k) => {
      if (Object.prototype.hasOwnProperty.call(row, k)) stats[k] = row[k] === null ? '' : row[k];
    });
  } catch (e) {
    stats.data_cutoff = '';
  }
}

async function loadTimeline(keepOpen) {
  seqTimeline += 1;
  const mySeq = seqTimeline;
  axisLoading.value = true;
  axisError.value = '';
  try {
    const data = await callService(API.timeline, { uid: me.id, point: filters.point, status: filters.status });
    if (mySeq !== seqTimeline) return
    const list = rowsOf(data);
    nodes.value = list;
    if (!keepOpen) {
      Object.keys(expanded).forEach((k) => { expanded[k] = false; });
      activeStage.value = '';
    }
    ensureOpen(list);
  } catch (e) {
    if (mySeq !== seqTimeline) return
    nodes.value = [];
    axisError.value = e.message || '评价数据加载失败';
  } finally {
    if (mySeq === seqTimeline) axisLoading.value = false;
  }
}

function ensureOpen(list) {
  if (!list.length) return
  const opened = list.some((n) => expanded[n.stage_id]);
  if (!opened) {
    const target = list.find((n) => Number(n.can_eval) === 1) ||
      list.find((n) => n.node_tone === 'due') || list[0];
    expanded[target.stage_id] = true;
    activeStage.value = target.stage_id;
  }
  list.filter((n) => expanded[n.stage_id]).forEach((n) => {
    if (!recOf(n).loaded) loadRecords(n, 1);
  });
}

async function loadRecords(n, page) {
  const rec = recOf(n);
  rec.loading = true;
  rec.error = '';
  rec.page = page || 1;
  try {
    const data = await callService(API.records, {
      uid: me.id, stage: n.stage_id, point: filters.point, page: rec.page, perPage: REC_PER
    });
    rec.rows = rowsOf(data);
    rec.total = num((data && data.total) || rec.rows.length);
    rec.loaded = true;
  } catch (e) {
    rec.rows = [];
    rec.error = e.message || '记录加载失败';
  } finally {
    rec.loading = false;
  }
}

async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const list = rowsOf(data);
    opts.stage = list.filter((o) => o.kind === 'stage');
    opts.status = list.filter((o) => o.kind === 'status');
    opts.point = list.filter((o) => o.kind === 'point');
  } catch (e) {
    opts.point = [];
  }
}

function toggle(n) {
  const next = !expanded[n.stage_id];
  expanded[n.stage_id] = next;
  if (next) {
    activeStage.value = n.stage_id;
    if (!recOf(n).loaded) loadRecords(n, 1);
  }
}
function setStatus(value) {
  if (filters.status === value) return
  filters.status = value;
  loadTimeline(false);
}
function onFilterChange() {
  loadStats();
  loadTimeline(true);
}
function clearFilters() {
  filters.status = '';
  filters.point = '';
  loadStats();
  loadTimeline(true);
}
function focusStage(name) {
  const target = nodes.value.find((n) => n.stage_name === name);
  if (!target) return
  expanded[target.stage_id] = true;
  activeStage.value = target.stage_id;
  if (!recOf(target).loaded) loadRecords(target, 1);
  const el = document.querySelector('[data-stage="' + target.stage_id + '"]');
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function openSubmit(n) {
  const f = formOf(n);
  if (!Number(f.score)) {
    ElMessage.warning('请先选择 1~5 星评分');
    return
  }
  Object.assign(submitCtx, {
    stageId: n.stage_id,
    stageName: n.stage_name,
    score: Number(f.score),
    pointName: f.pointName || '',
    content: (f.content || '').trim()
  });
  submitOpen.value = true;
}

async function bindReviewer(stageId) {
  // M29 的「评价新生」是 relate-user 关系字段：SQL 写入后按平台口径补绑关系，
  // 让生成 list/form 同源显示；绑定失败不回滚已提交评价。
  try {
    const list = rowsOf(await callService(API.latest, { uid: me.id, stage: stageId }));
    const row = list[0] || {};
    if (!row.id) return
    await request({
      url: '/lowCode/data/relations/bind',
      method: 'post',
      data: {
        mainTable: 'lc_report_review_6beil8',
        mainId: Number(row.id),
        fieldName: 'reviewer',
        relateTable: 'sys_user',
        relateIds: [Number(me.id)]
      }
    });
  } catch (e) {
    // 关系绑定失败只影响生成页的关系列展示，不影响本页读口径（COALESCE reviewer/user_id）
  }
}

async function confirmSubmit() {
  if (submitting.value) return
  submitting.value = true;
  try {
    const data = await callService(API.submit, {
      uid: me.id,
      deptId: me.deptId,
      no: 'PJ' + stamp() + String(Math.floor(Math.random() * 900) + 100),
      stageName: submitCtx.stageName,
      pointName: submitCtx.pointName,
      score: String(submitCtx.score),
      content: submitCtx.content
    });
    const affected = num(data);
    if (affected > 0) {
      ElMessage.success('评价已提交');
      submitOpen.value = false;
      const f = formOf({ stage_id: submitCtx.stageId });
      f.score = 0;
      f.content = '';
      f.pointName = '';
      const submitted = submitCtx.stageId;
      await bindReviewer(submitted);
      await Promise.all([loadStats(), loadTimeline(true)]);
      const target = nodes.value.find((n) => n.stage_id === submitted);
      if (target) await loadRecords(target, 1);
    } else {
      ElMessage.warning('该环节已评价，本次未重复写入');
      submitOpen.value = false;
      await loadTimeline(true);
    }
  } catch (e) {
    ElMessage.error(e.message || '提交失败，请重试');
  } finally {
    submitting.value = false;
  }
}

function openAppend(n) {
  const a = appendOf(n);
  const text = (a.text || '').trim();
  if (!text) {
    ElMessage.warning('请先填写要追加的内容');
    return
  }
  Object.assign(appendCtx, {
    stageId: n.stage_id,
    stageName: n.stage_name,
    id: n.latest_id,
    origin: n.content || '',
    text
  });
  appendOpen.value = true;
}

async function confirmAppend() {
  if (appending.value) return
  appending.value = true;
  try {
    const data = await callService(API.append, { id: appendCtx.id, uid: me.id, content: appendCtx.text });
    const affected = num(data);
    if (affected > 0) {
      ElMessage.success('追加说明已保存');
      appendOpen.value = false;
      appendOf({ stage_id: appendCtx.stageId }).text = '';
      const target = nodes.value.find((n) => n.stage_id === appendCtx.stageId);
      await loadTimeline(true);
      if (target) await loadRecords(target, 1);
    } else {
      ElMessage.warning('只能追加本人的评价，本次未写入');
    }
  } catch (e) {
    ElMessage.error(e.message || '追加失败，请重试');
  } finally {
    appending.value = false;
  }
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadStats();
    await loadTimeline(true);
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  await loadMe();
  await loadOptions();
  await Promise.all([loadStats(), loadTimeline(false)]);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_rate = resolveComponent("el-rate");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[6] || (_cache[6] = createElementVNode("span", { class: "smr-kpi__label" }, "待评价环节", -1)),
          createElementVNode("strong", _hoisted_5, toDisplayString(num(stats.pending)), 1),
          createElementVNode("span", _hoisted_6, "/ " + toDisplayString(num(stats.total_stages)) + " 个环节", 1)
        ]),
        createElementVNode("div", _hoisted_7, [
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "smr-kpi__label" }, "已评价环节", -1)),
          createElementVNode("strong", _hoisted_8, toDisplayString(num(stats.evaluated)), 1),
          createElementVNode("span", _hoisted_9, "含待回访 " + toDisplayString(num(stats.revisit_due)), 1)
        ]),
        createElementVNode("div", _hoisted_10, [
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "smr-kpi__label" }, "待回访", -1)),
          createElementVNode("strong", _hoisted_11, toDisplayString(num(stats.revisit_due)), 1),
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "smr-kpi__unit" }, "差评待辅导员回访", -1))
        ]),
        createElementVNode("div", _hoisted_12, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "smr-kpi__label" }, "平均分", -1)),
          createElementVNode("strong", _hoisted_13, toDisplayString(avgText.value), 1),
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "smr-kpi__unit" }, "仅统计已评价环节", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "smr-strip__title" }, "环节完成度", -1)),
          createElementVNode("span", _hoisted_16, "已回访 " + toDisplayString(num(stats.revisited)) + " / " + toDisplayString(num(stats.total_stages)), 1)
        ]),
        createElementVNode("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(stageCells.value, (c, i) => {
            return (openBlock(), createElementBlock("button", {
              key: c.name,
              type: "button",
              class: normalizeClass(["smr-cell", 'is-' + c.tone]),
              title: c.name + '：' + c.status,
              onClick: $event => (focusStage(c.name))
            }, [
              createElementVNode("span", _hoisted_19, toDisplayString(pad(i + 1)), 1),
              createElementVNode("span", _hoisted_20, toDisplayString(c.name), 1),
              createElementVNode("span", _hoisted_21, [
                createTextVNode(toDisplayString(c.status), 1),
                (c.score)
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(" · " + toDisplayString(c.score) + " 星", 1)
                    ], 64))
                  : createCommentVNode("", true)
              ])
            ], 10, _hoisted_18))
          }), 128))
        ])
      ]),
      createElementVNode("div", _hoisted_22, [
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
            _cache[13] || (_cache[13] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createElementVNode("span", _hoisted_23, "数据截至 " + toDisplayString(stats.data_cutoff || '—'), 1)
      ])
    ]),
    createElementVNode("section", _hoisted_24, [
      createElementVNode("div", _hoisted_25, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(statusPills.value, (p) => {
          return (openBlock(), createElementBlock("button", {
            key: p.value,
            type: "button",
            class: normalizeClass(["smr-pill", { 'is-active': filters.status === p.value }]),
            onClick: $event => (setStatus(p.value))
          }, [
            createElementVNode("span", null, toDisplayString(p.label), 1),
            (p.count !== '')
              ? (openBlock(), createElementBlock("em", _hoisted_27, toDisplayString(p.count), 1))
              : createCommentVNode("", true)
          ], 10, _hoisted_26))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_28, [
        createElementVNode("span", _hoisted_29, toDisplayString(scopeText.value), 1),
        createVNode(_component_el_select, {
          modelValue: filters.point,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.point) = $event)),
          class: "smr-point",
          size: "small",
          placeholder: "全部报到点",
          clearable: "",
          onChange: onFilterChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(opts.point, (o) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: o.value,
                label: o.label,
                value: o.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          size: "small",
          text: "",
          onClick: clearFilters
        }, {
          default: withCtx(() => [...(_cache[14] || (_cache[14] = [
            createTextVNode("清除筛选", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createElementVNode("section", _hoisted_30, [
      (axisLoading.value && !nodes.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_31, [...(_cache[15] || (_cache[15] = [
            createElementVNode("span", { class: "smr-skel" }, null, -1),
            createElementVNode("span", { class: "smr-skel" }, null, -1),
            createElementVNode("span", { class: "smr-skel" }, null, -1)
          ]))]))
        : (axisError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_32, [
              createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              _cache[17] || (_cache[17] = createElementVNode("p", { class: "smr-state__title" }, "评价数据加载失败", -1)),
              createElementVNode("p", _hoisted_33, toDisplayString(axisError.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: _cache[1] || (_cache[1] = $event => (loadTimeline(true)))
              }, {
                default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (!nodes.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[19] || (_cache[19] = createElementVNode("p", { class: "smr-state__title" }, "本筛选没有评价环节", -1)),
                _cache[20] || (_cache[20] = createElementVNode("p", { class: "smr-state__desc" }, "换一个状态或报到点试试，或查看全部环节", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: clearFilters
                }, {
                  default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                    createTextVNode("清除筛选", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_35, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(nodes.value, (n) => {
                  return (openBlock(), createElementBlock("article", {
                    key: n.stage_id,
                    class: normalizeClass(["smr-node", ['is-' + n.node_tone, { 'is-open': isOpen(n), 'is-active': activeStage.value === n.stage_id }]]),
                    "data-stage": n.stage_id
                  }, [
                    _cache[30] || (_cache[30] = createElementVNode("div", { class: "smr-rail" }, [
                      createElementVNode("span", { class: "smr-dot" }),
                      createElementVNode("i", { class: "smr-line" })
                    ], -1)),
                    createElementVNode("div", _hoisted_37, [
                      createElementVNode("button", {
                        type: "button",
                        class: "smr-head",
                        "aria-expanded": isOpen(n) ? 'true' : 'false',
                        onClick: $event => (toggle(n))
                      }, [
                        createElementVNode("span", _hoisted_39, toDisplayString(pad(n.stage_sort)), 1),
                        createElementVNode("span", _hoisted_40, toDisplayString(n.stage_name), 1),
                        createVNode(_component_el_tag, {
                          size: "small",
                          type: tagType(n),
                          effect: "light",
                          class: "smr-tag"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(n.node_status), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"]),
                        (Number(n.score) > 0)
                          ? (openBlock(), createBlock(_component_el_rate, {
                              key: 0,
                              class: "smr-head__stars",
                              "model-value": Number(n.score),
                              disabled: ""
                            }, null, 8, ["model-value"]))
                          : createCommentVNode("", true),
                        createElementVNode("span", _hoisted_41, toDisplayString(n.review_time || '未评价'), 1),
                        createElementVNode("span", _hoisted_42, toDisplayString(num(n.record_count)) + " 条记录", 1),
                        createVNode(_component_el_icon, { class: "smr-arrow" }, {
                          default: withCtx(() => [
                            createVNode(unref(ArrowDown))
                          ]),
                          _: 1
                        })
                      ], 8, _hoisted_38),
                      withDirectives(createElementVNode("div", _hoisted_43, [
                        (Number(n.can_eval) === 1)
                          ? (openBlock(), createElementBlock("div", _hoisted_44, [
                              createElementVNode("div", _hoisted_45, [
                                _cache[21] || (_cache[21] = createElementVNode("span", { class: "smr-form__label" }, "评分", -1)),
                                createVNode(_component_el_rate, {
                                  modelValue: formOf(n).score,
                                  "onUpdate:modelValue": $event => ((formOf(n).score) = $event),
                                  max: 5,
                                  "show-score": "",
                                  "score-template": "{value} 星"
                                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                createElementVNode("span", _hoisted_46, toDisplayString(scoreHint(formOf(n).score)), 1)
                              ]),
                              createVNode(_component_el_input, {
                                modelValue: formOf(n).content,
                                "onUpdate:modelValue": $event => ((formOf(n).content) = $event),
                                type: "textarea",
                                rows: 3,
                                maxlength: "300",
                                "show-word-limit": "",
                                resize: "none",
                                placeholder: "说说这个环节的体验（选填）"
                              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                              createElementVNode("div", _hoisted_47, [
                                createVNode(_component_el_select, {
                                  modelValue: formOf(n).pointName,
                                  "onUpdate:modelValue": $event => ((formOf(n).pointName) = $event),
                                  class: "smr-form__point",
                                  size: "small",
                                  placeholder: "报到点（选填）",
                                  clearable: ""
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(opts.point, (o) => {
                                      return (openBlock(), createBlock(_component_el_option, {
                                        key: o.value,
                                        label: o.label,
                                        value: o.value
                                      }, null, 8, ["label", "value"]))
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue", "onUpdate:modelValue"]),
                                _cache[23] || (_cache[23] = createElementVNode("span", { class: "smr-form__tip" }, "评分必填，提交后不可改分；≤2 星将转「待回访」", -1)),
                                createVNode(_component_el_button, {
                                  type: "primary",
                                  size: "small",
                                  onClick: $event => (openSubmit(n))
                                }, {
                                  default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                                    createTextVNode("提交评价", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])
                              ])
                            ]))
                          : (openBlock(), createElementBlock("div", _hoisted_48, [
                              createElementVNode("div", _hoisted_49, [
                                createElementVNode("div", _hoisted_50, [
                                  createElementVNode("span", null, toDisplayString(n.latest_point || '报到点未登记'), 1),
                                  _cache[24] || (_cache[24] = createElementVNode("i", null, "·", -1)),
                                  createElementVNode("span", null, toDisplayString(n.review_time), 1),
                                  _cache[25] || (_cache[25] = createElementVNode("i", null, "·", -1)),
                                  createElementVNode("span", null, "评价编号 " + toDisplayString(n.latest_no || '—'), 1)
                                ]),
                                createElementVNode("p", _hoisted_51, toDisplayString(n.content || '未填写留言'), 1)
                              ]),
                              (n.node_tone === 'due')
                                ? (openBlock(), createElementBlock("div", _hoisted_52, [
                                    createVNode(_component_el_icon, null, {
                                      default: withCtx(() => [
                                        createVNode(unref(Warning))
                                      ]),
                                      _: 1
                                    }),
                                    createElementVNode("span", null, "待回访：评分 " + toDisplayString(n.score) + " 星，辅导员会尽快联系你", 1)
                                  ]))
                                : createCommentVNode("", true),
                              createElementVNode("div", {
                                class: normalizeClass(["smr-revisit", { 'is-empty': !n.revisit_time }])
                              }, [
                                createElementVNode("div", _hoisted_53, [
                                  createVNode(_component_el_icon, null, {
                                    default: withCtx(() => [
                                      createVNode(unref(ChatDotRound))
                                    ]),
                                    _: 1
                                  }),
                                  _cache[26] || (_cache[26] = createElementVNode("span", null, "辅导员回访", -1)),
                                  createElementVNode("em", null, toDisplayString(n.revisit_time || '尚未回访'), 1)
                                ]),
                                createElementVNode("p", null, toDisplayString(n.revisit_time ? (n.revisit_result || '回访已登记，结论待补充') : '辅导员尚未回访，回访结论登记后在此只读展示。'), 1)
                              ], 2),
                              createElementVNode("div", _hoisted_54, [
                                createVNode(_component_el_input, {
                                  modelValue: appendOf(n).text,
                                  "onUpdate:modelValue": $event => ((appendOf(n).text) = $event),
                                  class: "smr-append__input",
                                  size: "small",
                                  maxlength: "200",
                                  "show-word-limit": "",
                                  placeholder: "还有要补充的？追加说明只增不改历史"
                                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  onClick: $event => (openAppend(n))
                                }, {
                                  default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                                    createTextVNode("追加说明", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])
                              ])
                            ])),
                        createElementVNode("div", _hoisted_55, [
                          createElementVNode("div", _hoisted_56, [
                            _cache[28] || (_cache[28] = createElementVNode("span", { class: "smr-records__title" }, "该环节评价记录", -1)),
                            createElementVNode("span", _hoisted_57, "共 " + toDisplayString(num(recOf(n).total)) + " 条", 1)
                          ]),
                          (recOf(n).loading)
                            ? (openBlock(), createElementBlock("div", _hoisted_58, "加载中…"))
                            : (recOf(n).error)
                              ? (openBlock(), createElementBlock("div", _hoisted_59, [
                                  createTextVNode(toDisplayString(recOf(n).error) + " ", 1),
                                  createVNode(_component_el_button, {
                                    size: "small",
                                    text: "",
                                    onClick: $event => (loadRecords(n, 1))
                                  }, {
                                    default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                                      createTextVNode("重试", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["onClick"])
                                ]))
                              : (!recOf(n).rows.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_60, "该环节暂无评价记录"))
                                : (openBlock(), createElementBlock("ul", _hoisted_61, [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(recOf(n).rows, (r) => {
                                      return (openBlock(), createElementBlock("li", {
                                        key: r.id,
                                        class: "smr-rec"
                                      }, [
                                        createVNode(_component_el_rate, {
                                          class: "smr-rec__stars",
                                          "model-value": Number(r.score),
                                          disabled: "",
                                          size: "small"
                                        }, null, 8, ["model-value"]),
                                        createElementVNode("span", _hoisted_62, toDisplayString(r.status_name), 1),
                                        createElementVNode("span", _hoisted_63, toDisplayString(r.check_point || '—'), 1),
                                        createElementVNode("span", _hoisted_64, toDisplayString(r.review_time || '—'), 1),
                                        createElementVNode("span", {
                                          class: "smr-rec__txt",
                                          title: r.content
                                        }, toDisplayString(r.content || '未填写留言'), 9, _hoisted_65)
                                      ]))
                                    }), 128))
                                  ])),
                          (recOf(n).total > REC_PER)
                            ? (openBlock(), createBlock(_component_el_pagination, {
                                key: 4,
                                class: "smr-pager",
                                size: "small",
                                layout: "total, prev, pager, next",
                                "page-size": REC_PER,
                                total: recOf(n).total,
                                "current-page": recOf(n).page,
                                onCurrentChange: (p) => loadRecords(n, p)
                              }, null, 8, ["total", "current-page", "onCurrentChange"]))
                            : createCommentVNode("", true)
                        ])
                      ], 512), [
                        [vShow, isOpen(n)]
                      ])
                    ])
                  ], 10, _hoisted_36))
                }), 128))
              ]))
    ]),
    createElementVNode("footer", _hoisted_66, [
      createVNode(_component_el_icon, null, {
        default: withCtx(() => [
          createVNode(unref(InfoFilled))
        ]),
        _: 1
      }),
      _cache[31] || (_cache[31] = createElementVNode("span", null, "评分 1~5 星，提交后不可改分；评分 ≤2 视为差评并转「待回访」；回访结论由辅导员登记，本页只读。", -1))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: submitOpen.value,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((submitOpen).value = $event)),
      title: "提交评价",
      width: "520px",
      "append-to-body": "",
      class: "smr-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[2] || (_cache[2] = $event => (submitOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[32] || (_cache[32] = [
            createTextVNode("再改改", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: submitting.value,
          onClick: confirmSubmit
        }, {
          default: withCtx(() => [...(_cache[33] || (_cache[33] = [
            createTextVNode("确认提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "72px",
          class: "smr-dialog__form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "评价环节" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(submitCtx.stageName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "评分" }, {
              default: withCtx(() => [
                createVNode(_component_el_rate, {
                  "model-value": Number(submitCtx.score),
                  disabled: ""
                }, null, 8, ["model-value"]),
                createElementVNode("span", _hoisted_67, toDisplayString(submitCtx.score) + " 星", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "报到点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(submitCtx.pointName || '未选择'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "留言" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(submitCtx.content || '未填写'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[34] || (_cache[34] = createElementVNode("p", { class: "smr-dialog__tip" }, "提交后不可改分；评分 ≤2 将转「待回访」，回访由辅导员登记。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: appendOpen.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((appendOpen).value = $event)),
      title: "追加说明",
      width: "560px",
      "append-to-body": "",
      class: "smr-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[4] || (_cache[4] = $event => (appendOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[35] || (_cache[35] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: appending.value,
          onClick: confirmAppend
        }, {
          default: withCtx(() => [...(_cache[36] || (_cache[36] = [
            createTextVNode("确认追加", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "72px",
          class: "smr-dialog__form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "评价环节" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(appendCtx.stageName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "历史原文" }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_68, toDisplayString(appendCtx.origin || '未填写留言'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "本次追加" }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_69, toDisplayString(appendCtx.text), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[37] || (_cache[37] = createElementVNode("p", { class: "smr-dialog__tip" }, "追加只会在原文之后加一段带时间的说明，不改动评分、状态与历史内容。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-dfb8dbd1"]]);

export { Page, Page as default };
