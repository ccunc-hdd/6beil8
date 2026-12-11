const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, unref, withCtx, createTextVNode, toDisplayString, Fragment, renderList, createBlock, normalizeClass, withKeys, withModifiers, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "chg-cols" };
const _hoisted_2 = { class: "chg-col chg-col--queue" };
const _hoisted_3 = { class: "chg-col__head" };
const _hoisted_4 = { class: "chg-queue-head" };
const _hoisted_5 = { class: "chg-queue-sub" };
const _hoisted_6 = { class: "chg-queue-head__asof" };
const _hoisted_7 = { class: "chg-kpis" };
const _hoisted_8 = { class: "chg-chip chg-chip--warn" };
const _hoisted_9 = { class: "chg-chip chg-chip--over" };
const _hoisted_10 = { class: "chg-chip" };
const _hoisted_11 = { class: "chg-filters" };
const _hoisted_12 = { class: "chg-col__body" };
const _hoisted_13 = {
  key: 0,
  class: "chg-skeleton"
};
const _hoisted_14 = {
  key: 1,
  class: "chg-error"
};
const _hoisted_15 = { class: "chg-error__msg" };
const _hoisted_16 = {
  key: 2,
  class: "chg-empty"
};
const _hoisted_17 = {
  key: 3,
  class: "chg-list"
};
const _hoisted_18 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_19 = { class: "chg-card__top" };
const _hoisted_20 = { class: "chg-card__no" };
const _hoisted_21 = { class: "chg-card__mid" };
const _hoisted_22 = { class: "chg-card__target" };
const _hoisted_23 = { class: "chg-card__origin" };
const _hoisted_24 = { class: "chg-card__foot" };
const _hoisted_25 = {
  key: 0,
  class: "chg-col__foot"
};
const _hoisted_26 = { class: "chg-col chg-col--main" };
const _hoisted_27 = { class: "chg-col__head chg-col__head--ctx" };
const _hoisted_28 = { class: "chg-ctx__no" };
const _hoisted_29 = { class: "chg-ctx__meta" };
const _hoisted_30 = { class: "chg-ctx__meta" };
const _hoisted_31 = {
  key: 1,
  class: "chg-ctx__no chg-ctx__no--empty"
};
const _hoisted_32 = { class: "chg-col__body" };
const _hoisted_33 = {
  key: 0,
  class: "chg-skeleton chg-skeleton--pad"
};
const _hoisted_34 = {
  key: 1,
  class: "chg-error"
};
const _hoisted_35 = { class: "chg-error__msg" };
const _hoisted_36 = {
  key: 2,
  class: "chg-empty"
};
const _hoisted_37 = { class: "chg-block" };
const _hoisted_38 = {
  key: 0,
  class: "chg-dim"
};
const _hoisted_39 = { class: "chg-block" };
const _hoisted_40 = {
  key: 0,
  class: "chg-alert"
};
const _hoisted_41 = { class: "chg-bedcard" };
const _hoisted_42 = { class: "chg-bedcard__main" };
const _hoisted_43 = { class: "chg-bedcard__no" };
const _hoisted_44 = { class: "chg-bedcard__loc" };
const _hoisted_45 = { class: "chg-dim" };
const _hoisted_46 = { class: "chg-bedcard__facts" };
const _hoisted_47 = { class: "chg-fact" };
const _hoisted_48 = { class: "chg-fact" };
const _hoisted_49 = { class: "chg-fact" };
const _hoisted_50 = { class: "chg-fact" };
const _hoisted_51 = { class: "chg-block chg-block--cand" };
const _hoisted_52 = { class: "chg-block__title" };
const _hoisted_53 = {
  key: 0,
  class: "chg-skeleton chg-skeleton--pad"
};
const _hoisted_54 = {
  key: 1,
  class: "chg-error"
};
const _hoisted_55 = { class: "chg-error__msg" };
const _hoisted_56 = {
  key: 2,
  class: "chg-empty chg-empty--sm"
};
const _hoisted_57 = { class: "chg-dim" };
const _hoisted_58 = { class: "chg-dim" };
const _hoisted_59 = { class: "chg-cand__foot" };
const _hoisted_60 = { class: "chg-dim" };
const _hoisted_61 = { class: "chg-col chg-col--act" };
const _hoisted_62 = { class: "chg-col__head" };
const _hoisted_63 = { class: "chg-act__sub" };
const _hoisted_64 = { class: "chg-col__body" };
const _hoisted_65 = { class: "chg-block chg-block--act" };
const _hoisted_66 = {
  key: 0,
  class: "chg-target"
};
const _hoisted_67 = { class: "chg-target__no" };
const _hoisted_68 = { class: "chg-target__loc" };
const _hoisted_69 = { class: "chg-target__facts" };
const _hoisted_70 = {
  key: 1,
  class: "chg-target chg-target--empty"
};
const _hoisted_71 = { class: "chg-block chg-block--act" };
const _hoisted_72 = { class: "chg-actions" };
const _hoisted_73 = {
  key: 0,
  class: "chg-readonly"
};
const _hoisted_74 = {
  key: 1,
  class: "chg-hint"
};
const _hoisted_75 = { class: "chg-block chg-block--timeline" };
const _hoisted_76 = {
  key: 0,
  class: "chg-timeline"
};
const _hoisted_77 = { class: "chg-timeline__body" };
const _hoisted_78 = { class: "chg-timeline__head" };
const _hoisted_79 = { class: "chg-timeline__name" };
const _hoisted_80 = { class: "chg-timeline__time" };
const _hoisted_81 = { class: "chg-timeline__desc" };
const _hoisted_82 = {
  key: 1,
  class: "chg-empty chg-empty--sm"
};
const _hoisted_83 = { class: "chg-dialog__ctx" };
const _hoisted_84 = { class: "chg-dialog__no" };
const _hoisted_85 = { class: "chg-dim" };
const _hoisted_86 = {
  key: 0,
  class: "chg-form-error"
};
const _hoisted_87 = { class: "chg-dialog__ctx" };
const _hoisted_88 = { class: "chg-dialog__no" };
const _hoisted_89 = { class: "chg-flow" };
const _hoisted_90 = { class: "chg-flow__side" };
const _hoisted_91 = { class: "chg-flow__bed" };
const _hoisted_92 = { class: "chg-dim" };
const _hoisted_93 = { class: "chg-flow__side" };
const _hoisted_94 = { class: "chg-flow__bed" };
const _hoisted_95 = { class: "chg-dim" };
const _hoisted_96 = { class: "chg-flow__list" };
const queuePerPage = 10;
const candPerPage = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, WarningFilled  } = window.ElementPlusIconsVue || {};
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


useRoute();
const rootEl = ref(null);

const API = {
  stats: '/api/lc/data-service/svc_dm_change_desk_stats',
  queue: '/api/lc/data-service/svc_dm_change_desk_queue',
  detail: '/api/lc/data-service/svc_dm_change_desk_detail',
  candidates: '/api/lc/data-service/svc_dm_change_desk_candidates',
  reject: '/api/lc/data-service/svc_dm_change_desk_reject',
  approve: '/api/lc/data-service/svc_dm_change_desk_approve'
};

const STATUS_TONE = {
  待提交: 'draft',
  待审批: 'pending',
  已通过: 'approved',
  已驳回: 'rejected',
  已释放: 'released',
  已分配: 'assigned',
  已入住: 'checked',
  空闲: 'free'
};

const stats = reactive({
  draft_n: 0,
  pending_n: 0,
  approved_n: 0,
  rejected_n: 0,
  total_n: 0,
  over24_n: 0,
  avg_wait_hours: 0,
  buildings: '',
  data_as_of: ''
});

const activeStatus = ref('待审批');
const filterBuilding = ref('');
const keyword = ref('');
const queueRows = ref([]);
const queueTotal = ref(0);
const queuePage = ref(1);
const queueLoading = ref(false);
const queueError = ref('');
const currentId = ref('');

const detail = ref({});
const detailLoading = ref(false);
const detailError = ref('');

const candRows = ref([]);
const candTotal = ref(0);
const candPage = ref(1);
const candLoading = ref(false);
const candError = ref('');
const candBuilding = ref('');

const targetBed = ref(null);
const opinion = ref('');
const meId = ref('');

const rejecting = ref(false);
const approving = ref(false);
const rejectVisible = ref(false);
const rejectReason = ref('');
const approveVisible = ref(false);

let queueSeq = 0;
let detailSeq = 0;
let candSeq = 0;
let keywordTimer = null;

const buildings = computed(() => String(stats.buildings || '').split(',').filter(Boolean));

const statusTabs = computed(() => [
  { value: '待审批', label: '待审批', count: num(stats.pending_n) },
  { value: '待提交', label: '待提交', count: num(stats.draft_n) },
  { value: '已通过', label: '已通过', count: num(stats.approved_n) },
  { value: '已驳回', label: '已驳回', count: num(stats.rejected_n) }
]);

const isPending = computed(() => detail.value.status_name === '待审批');

const originChanged = computed(() => {
  const s = detail.value.origin_bed_status;
  return !!detail.value.change_id && s !== '已分配' && s !== '已入住'
});

const roommates = computed(() => {
  const beds = Number(detail.value.room_beds) || 0;
  const occupied = Number(detail.value.room_occupied) || 0;
  return beds > 0 ? Math.max(occupied - 1, 0) : 0
});

const canApprove = computed(() => isPending.value && !!targetBed.value && !approving.value);

const actionHint = computed(() => {
  if (!detail.value.change_id) return '未选择申请'
  if (!isPending.value) return '该单已审批'
  return targetBed.value ? '目标床已选，可放行或驳回' : '待选择目标床'
});

const timeline = computed(() => {
  const d = detail.value;
  if (!d.change_id) return []
  const nodes = [
    { name: '提交申请', time: d.apply_time || '', desc: '申请人 ' + (d.apply_user_name || '—') + ' 提交换宿申请', tone: 'draft' }
  ];
  if (d.status_name === '待提交') return nodes
  nodes.push({ name: '进入待审队列', time: d.apply_time || '', desc: '等待后勤宿管员核查原床位与候选空床', tone: 'pending' });
  if (d.status_name === '已通过' || d.status_name === '已驳回') {
    nodes.push({
      name: d.status_name,
      time: d.approve_time || '—',
      desc:
        (d.status_name === '已通过' ? '审批人 ' + (d.approver_name || '—') + ' 放行，床位台账已回写' : '审批人 ' + (d.approver_name || '—') + ' 驳回') +
        (d.approve_opinion ? '：' + d.approve_opinion : ''),
      tone: d.status_name === '已通过' ? 'approved' : 'rejected'
    });
  }
  return nodes
});

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}

function statusKey(name) {
  return STATUS_TONE[name] || 'draft'
}

function waitText(hours) {
  const h = num(hours);
  if (h >= 48) return Math.round(h / 24) + ' 天'
  return h + ' 小时'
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

async function loadMe() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    meId.value = String((res && res.user && res.user.id) || '');
  } catch (e) {
    meId.value = '';
  }
}

async function loadStats() {
  try {
    const data = await callService(API.stats, {});
    const row = rowsOf(data)[0] || {};
    Object.keys(stats).forEach((k) => {
      if (row[k] !== undefined && row[k] !== null) stats[k] = row[k];
    });
  } catch (e) {
    // stats 失败不拖垮三栏，chips 显示 0 并在队列错误里提示
  }
}

async function loadQueue(selectFirst) {
  const my = ++queueSeq;
  queueLoading.value = true;
  queueError.value = '';
  try {
    const data = await callService(API.queue, {
      status: activeStatus.value,
      building: filterBuilding.value,
      keyword: keyword.value,
      page: queuePage.value,
      perPage: queuePerPage
    });
    if (my !== queueSeq) return
    queueRows.value = rowsOf(data);
    queueTotal.value = totalOf(data);
    if (selectFirst !== false) {
      if (queueRows.value.length) {
        await selectChange(queueRows.value[0]);
      } else {
        currentId.value = '';
        detail.value = {};
        candRows.value = [];
        candTotal.value = 0;
        targetBed.value = null;
      }
    }
  } catch (e) {
    if (my !== queueSeq) return
    queueError.value = e.message || '队列加载失败';
  } finally {
    if (my === queueSeq) queueLoading.value = false;
  }
}

async function loadDetail(selectBedName) {
  const my = ++detailSeq;
  detailLoading.value = true;
  detailError.value = '';
  try {
    const data = await callService(API.detail, { changeId: currentId.value });
    if (my !== detailSeq) return
    const row = rowsOf(data)[0] || {};
    detail.value = row;
    if (selectBedName) targetBed.value = null;
  } catch (e) {
    if (my !== detailSeq) return
    detailError.value = e.message || '详情加载失败';
  } finally {
    if (my === detailSeq) detailLoading.value = false;
  }
}

async function loadCandidates() {
  const my = ++candSeq;
  candLoading.value = true;
  candError.value = '';
  try {
    const data = await callService(API.candidates, {
      changeId: currentId.value,
      building: candBuilding.value,
      page: candPage.value,
      perPage: candPerPage
    });
    if (my !== candSeq) return
    candRows.value = rowsOf(data);
    candTotal.value = totalOf(data);
  } catch (e) {
    if (my !== candSeq) return
    candError.value = e.message || '候选空床加载失败';
  } finally {
    if (my === candSeq) candLoading.value = false;
  }
}

async function selectChange(row) {
  if (!row || !row.change_id) return
  if (row.change_id === currentId.value && detail.value.change_id) return
  currentId.value = row.change_id;
  targetBed.value = null;
  opinion.value = '';
  candBuilding.value = '';
  candPage.value = 1;
  detail.value = {};
  candRows.value = [];
  candTotal.value = 0;
  await loadDetail(true);
  await loadCandidates();
}

function onStatusChange() {
  queuePage.value = 1;
  loadQueue();
}

function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    queuePage.value = 1;
    loadQueue();
  }, 300);
}

function onQueuePage(p) {
  queuePage.value = p;
  loadQueue();
}

function onCandPage(p) {
  candPage.value = p;
  loadCandidates();
}

function reloadQueue() {
  queuePage.value = 1;
  loadQueue();
}

function reloadDetail() {
  if (currentId.value) loadDetail(false);
  if (currentId.value) loadCandidates();
}

function reloadCandidates(clearSelected) {
  candPage.value = 1;
  if (clearSelected) targetBed.value = null;
  if (currentId.value) loadCandidates();
}

function switchAllBuildings() {
  candBuilding.value = '*';
  reloadCandidates(true);
}

function goPending() {
  activeStatus.value = '待审批';
  queuePage.value = 1;
  loadQueue();
}

function pickBed(row) {
  if (!row) return
  if (!isPending.value) {
    ElMessage.warning('该单已审批，不能更换目标床');
    return
  }
  if (targetBed.value && targetBed.value.bed_id === row.bed_id) {
    targetBed.value = null;
    return
  }
  targetBed.value = row;
}

function clearBed() {
  targetBed.value = null;
}

function candRowClass({ row }) {
  return targetBed.value && targetBed.value.bed_id === row.bed_id ? 'is-picked' : ''
}

async function refreshAll() {
  await loadStats();
  await loadQueue();
}

function openReject() {
  if (!isPending.value) return
  rejectReason.value = '';
  rejectVisible.value = true;
}

function openApprove() {
  if (!canApprove.value) return
  approveVisible.value = true;
}

async function doReject() {
  const reason = rejectReason.value.trim();
  if (reason.length < 10) {
    ElMessage.warning('驳回原因至少 10 个字');
    return
  }
  rejecting.value = true;
  try {
    const affected = Number(await callService(API.reject, {
      changeId: currentId.value,
      approver: meId.value || '1',
      opinion: reason
    }));
    if (!affected) throw new Error('驳回失败：申请状态已变更或原因不足 10 字，本次未写入任何数据')
    ElMessage.success('已驳回并记录审批留痕');
    rejectVisible.value = false;
    opinion.value = '';
    await refreshAll();
  } catch (e) {
    ElMessage.error(e.message || '驳回失败');
  } finally {
    rejecting.value = false;
  }
}

async function doApprove() {
  if (!targetBed.value) {
    ElMessage.warning('请先选择目标床位');
    return
  }
  approving.value = true;
  try {
    const affected = Number(await callService(API.approve, {
      changeId: currentId.value,
      targetBedId: targetBed.value.bed_id,
      approver: meId.value || '1',
      opinion: opinion.value || ''
    }));
    if (!affected) throw new Error('放行失败：目标床已被占用或申请状态已变更，本次未写入任何数据')
    ElMessage.success('已放行：原床已释放、目标床已分配、换宿次数 +1');
    approveVisible.value = false;
    targetBed.value = null;
    opinion.value = '';
    await refreshAll();
  } catch (e) {
    ElMessage.error(e.message || '放行失败');
  } finally {
    approving.value = false;
  }
}

onMounted(async () => {
  await loadStats();
  await loadQueue();
  loadMe();
});

onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
  queueSeq++;
  detailSeq++;
  candSeq++;
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", {
    ref_key: "rootEl",
    ref: rootEl,
    class: "chg",
    "data-page-archetype": "A4"
  }, [
    createElementVNode("div", _hoisted_1, [
      createElementVNode("aside", _hoisted_2, [
        createElementVNode("div", _hoisted_3, [
          createElementVNode("div", _hoisted_4, [
            _cache[17] || (_cache[17] = createElementVNode("span", { class: "chg-queue-head__title" }, "待审队列", -1)),
            createVNode(_component_el_button, {
              size: "small",
              icon: unref(Refresh),
              loading: queueLoading.value,
              onClick: refreshAll
            }, {
              default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                createTextVNode("刷新", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "loading"])
          ]),
          createElementVNode("div", _hoisted_5, [
            createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(stats.data_as_of || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_7, [
            createElementVNode("span", _hoisted_8, [
              _cache[18] || (_cache[18] = createTextVNode("待审批 ", -1)),
              createElementVNode("em", null, toDisplayString(num(stats.pending_n)), 1)
            ]),
            createElementVNode("span", _hoisted_9, [
              _cache[19] || (_cache[19] = createTextVNode("超 24h ", -1)),
              createElementVNode("em", null, toDisplayString(num(stats.over24_n)), 1)
            ]),
            createElementVNode("span", _hoisted_10, [
              _cache[20] || (_cache[20] = createTextVNode("平均等待 ", -1)),
              createElementVNode("em", null, toDisplayString(waitText(stats.avg_wait_hours)), 1)
            ])
          ]),
          createVNode(_component_el_tabs, {
            modelValue: activeStatus.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeStatus).value = $event)),
            class: "chg-tabs",
            onTabChange: onStatusChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(statusTabs.value, (t) => {
                return (openBlock(), createBlock(_component_el_tab_pane, {
                  key: t.value,
                  name: t.value
                }, {
                  label: withCtx(() => [
                    createElementVNode("span", {
                      class: normalizeClass(["chg-tabs__label", 'is-' + statusKey(t.value)])
                    }, [
                      _cache[21] || (_cache[21] = createElementVNode("i", { class: "chg-dot" }, null, -1)),
                      createTextVNode(toDisplayString(t.label), 1),
                      createElementVNode("em", null, toDisplayString(t.count), 1)
                    ], 2)
                  ]),
                  _: 2
                }, 1032, ["name"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_11, [
            createVNode(_component_el_select, {
              modelValue: filterBuilding.value,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filterBuilding).value = $event)),
              class: "chg-filters__sel",
              size: "small",
              placeholder: "全部楼栋",
              clearable: "",
              onChange: _cache[2] || (_cache[2] = $event => (reloadQueue()))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全部楼栋",
                  value: ""
                }),
                (openBlock(true), createElementBlock(Fragment, null, renderList(buildings.value, (b) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: b,
                    label: b,
                    value: b
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: keyword.value,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((keyword).value = $event)),
              class: "chg-filters__kw",
              size: "small",
              placeholder: "单号 / 目标床号",
              clearable: "",
              onInput: onKeyword
            }, null, 8, ["modelValue"])
          ])
        ]),
        createElementVNode("div", _hoisted_12, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_13, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "chg-skeleton__row"
                  })
                }), 64)),
                _cache[22] || (_cache[22] = createElementVNode("span", { class: "chg-sr" }, "loading", -1))
              ]))
            : (queueError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_14, [
                  _cache[24] || (_cache[24] = createElementVNode("span", { class: "chg-error__title" }, "队列加载失败", -1)),
                  createElementVNode("span", _hoisted_15, toDisplayString(queueError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    type: "primary",
                    onClick: _cache[4] || (_cache[4] = $event => (reloadQueue()))
                  }, {
                    default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!queueRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_16, [
                    _cache[26] || (_cache[26] = createElementVNode("span", { class: "chg-empty__title" }, "该状态下没有换宿申请", -1)),
                    _cache[27] || (_cache[27] = createElementVNode("span", { class: "chg-empty__desc" }, "换个状态页签或清空筛选再看", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      plain: "",
                      onClick: goPending
                    }, {
                      default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                        createTextVNode("切到待审批", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_17, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(queueRows.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.change_id,
                        class: normalizeClass(["chg-card", { 'is-active': row.change_id === currentId.value, 'is-overdue': Number(row.wait_hours) > 24 }]),
                        tabindex: "0",
                        role: "option",
                        "aria-selected": row.change_id === currentId.value ? 'true' : 'false',
                        onClick: $event => (selectChange(row)),
                        onKeydown: [
                          withKeys(withModifiers($event => (selectChange(row)), ["prevent"]), ["enter"]),
                          withKeys(withModifiers($event => (selectChange(row)), ["prevent"]), ["space"])
                        ]
                      }, [
                        createElementVNode("div", _hoisted_19, [
                          createElementVNode("span", _hoisted_20, toDisplayString(row.change_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["chg-tag", 'is-' + statusKey(row.status_name)])
                          }, toDisplayString(row.status_name), 3)
                        ]),
                        createElementVNode("div", _hoisted_21, [
                          createElementVNode("span", _hoisted_22, toDisplayString(row.target_building) + " · " + toDisplayString(row.target_bed_no), 1),
                          createElementVNode("span", _hoisted_23, "原床 " + toDisplayString(row.origin_bed_no || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_24, [
                          createElementVNode("span", null, "申请人 " + toDisplayString(row.apply_user_name), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["chg-card__wait", { 'is-over': Number(row.wait_hours) > 24 }])
                          }, [
                            _cache[28] || (_cache[28] = createElementVNode("i", { class: "chg-dot" }, null, -1)),
                            createTextVNode("已等待 " + toDisplayString(waitText(row.wait_hours)), 1)
                          ], 2)
                        ])
                      ], 42, _hoisted_18))
                    }), 128))
                  ]))
        ]),
        (queueTotal.value > queuePerPage)
          ? (openBlock(), createElementBlock("div", _hoisted_25, [
              createVNode(_component_el_pagination, {
                small: "",
                layout: "prev, pager, next",
                total: queueTotal.value,
                "page-size": queuePerPage,
                "current-page": queuePage.value,
                onCurrentChange: onQueuePage
              }, null, 8, ["total", "current-page"])
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_26, [
        createElementVNode("div", _hoisted_27, [
          (detail.value.change_id)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("span", _hoisted_28, toDisplayString(detail.value.change_no), 1),
                createElementVNode("span", {
                  class: normalizeClass(["chg-tag", 'is-' + statusKey(detail.value.status_name)])
                }, toDisplayString(detail.value.status_name), 3),
                createElementVNode("span", _hoisted_29, "提交 " + toDisplayString(detail.value.apply_time || '—'), 1),
                createElementVNode("span", _hoisted_30, "审批人 " + toDisplayString(detail.value.status_name === '待审批' || detail.value.status_name === '待提交' ? '待指定' : (detail.value.approver_name || '—')), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  text: "",
                  type: "primary",
                  onClick: _cache[5] || (_cache[5] = $event => (reloadDetail()))
                }, {
                  default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                    createTextVNode("重新核查", -1)
                  ]))]),
                  _: 1
                })
              ], 64))
            : (openBlock(), createElementBlock("span", _hoisted_31, "从左侧队列选择一条换宿申请"))
        ]),
        createElementVNode("div", _hoisted_32, [
          (detailLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_33, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: i,
                    class: "chg-skeleton__row"
                  })
                }), 64))
              ]))
            : (detailError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_34, [
                  _cache[31] || (_cache[31] = createElementVNode("span", { class: "chg-error__title" }, "申请详情加载失败", -1)),
                  createElementVNode("span", _hoisted_35, toDisplayString(detailError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    type: "primary",
                    onClick: _cache[6] || (_cache[6] = $event => (reloadDetail()))
                  }, {
                    default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!detail.value.change_id)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [...(_cache[32] || (_cache[32] = [
                    createElementVNode("span", { class: "chg-empty__title" }, "未获取到申请详情", -1),
                    createElementVNode("span", { class: "chg-empty__desc" }, "请先在中栏队列选一条申请", -1)
                  ]))]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", _hoisted_37, [
                      _cache[33] || (_cache[33] = createElementVNode("div", { class: "chg-block__title" }, "申请信息", -1)),
                      createVNode(_component_el_descriptions, {
                        column: 2,
                        size: "small",
                        border: "",
                        class: "chg-desc",
                        "label-width": "80px"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_descriptions_item, { label: "单号" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(detail.value.change_no), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "申请人" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(detail.value.apply_user_name || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "申请时间" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(detail.value.apply_time || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "期望楼栋" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(detail.value.target_building || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "目标床号" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(detail.value.target_bed_no || '—'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "关联分配单" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(detail.value.alloc_no || '—'), 1),
                              (detail.value.alloc_batch)
                                ? (openBlock(), createElementBlock("span", _hoisted_38, " · " + toDisplayString(detail.value.alloc_batch), 1))
                                : createCommentVNode("", true)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, {
                            label: "换宿原因",
                            span: 2
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(detail.value.change_reason || '未填写'), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    createElementVNode("div", _hoisted_39, [
                      _cache[38] || (_cache[38] = createElementVNode("div", { class: "chg-block__title" }, [
                        createTextVNode(" 原床位现状 "),
                        createElementVNode("span", { class: "chg-block__hint" }, "只读对照")
                      ], -1)),
                      (originChanged.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_40, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(WarningFilled))
                              ]),
                              _: 1
                            }),
                            createElementVNode("span", null, "原床已变动：原床当前状态为「" + toDisplayString(detail.value.origin_bed_status || '未知') + "」，请核对后再放行", 1)
                          ]))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_41, [
                        createElementVNode("div", _hoisted_42, [
                          createElementVNode("div", _hoisted_43, toDisplayString(detail.value.origin_bed_no || '—'), 1),
                          createElementVNode("div", _hoisted_44, [
                            createTextVNode(toDisplayString(detail.value.origin_building || '—') + " · " + toDisplayString(detail.value.origin_room_no || '—') + " ", 1),
                            createElementVNode("span", _hoisted_45, "（" + toDisplayString(detail.value.origin_floor || 0) + " 层 / " + toDisplayString(detail.value.origin_room_type || '未分房型') + "）", 1)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_46, [
                          createElementVNode("span", _hoisted_47, [
                            _cache[34] || (_cache[34] = createElementVNode("em", null, "床型", -1)),
                            createTextVNode(toDisplayString(detail.value.origin_bed_type || '—'), 1)
                          ]),
                          createElementVNode("span", _hoisted_48, [
                            _cache[35] || (_cache[35] = createElementVNode("em", null, "床态", -1)),
                            createElementVNode("span", {
                              class: normalizeClass(["chg-tag", 'is-' + statusKey(detail.value.origin_bed_status)])
                            }, toDisplayString(detail.value.origin_bed_status || '—'), 3)
                          ]),
                          createElementVNode("span", _hoisted_49, [
                            _cache[36] || (_cache[36] = createElementVNode("em", null, "适用性别", -1)),
                            createTextVNode(toDisplayString(detail.value.origin_gender || '不限'), 1)
                          ]),
                          createElementVNode("span", _hoisted_50, [
                            _cache[37] || (_cache[37] = createElementVNode("em", null, "同住人数", -1)),
                            createTextVNode(toDisplayString(roommates.value) + " 人", 1)
                          ])
                        ])
                      ])
                    ]),
                    createElementVNode("div", _hoisted_51, [
                      createElementVNode("div", _hoisted_52, [
                        _cache[39] || (_cache[39] = createTextVNode(" 候选空床 ", -1)),
                        _cache[40] || (_cache[40] = createElementVNode("span", { class: "chg-block__hint" }, "只含空闲且性别匹配的床，本步不写库", -1)),
                        createVNode(_component_el_select, {
                          modelValue: candBuilding.value,
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((candBuilding).value = $event)),
                          class: "chg-cand__sel",
                          size: "small",
                          placeholder: '期望楼栋（' + (detail.value.target_building || '—') + '）',
                          onChange: _cache[8] || (_cache[8] = $event => (reloadCandidates(true)))
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_option, {
                              label: '期望楼栋（' + (detail.value.target_building || '—') + '）',
                              value: ""
                            }, null, 8, ["label"]),
                            createVNode(_component_el_option, {
                              label: "全部楼栋",
                              value: "*"
                            }),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(buildings.value, (b) => {
                              return (openBlock(), createBlock(_component_el_option, {
                                key: b,
                                label: b,
                                value: b
                              }, null, 8, ["label", "value"]))
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "placeholder"])
                      ]),
                      (candLoading.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_53, [
                            (openBlock(), createElementBlock(Fragment, null, renderList(3, (i) => {
                              return createElementVNode("div", {
                                key: i,
                                class: "chg-skeleton__row"
                              })
                            }), 64))
                          ]))
                        : (candError.value)
                          ? (openBlock(), createElementBlock("div", _hoisted_54, [
                              _cache[42] || (_cache[42] = createElementVNode("span", { class: "chg-error__title" }, "候选空床加载失败", -1)),
                              createElementVNode("span", _hoisted_55, toDisplayString(candError.value), 1),
                              createVNode(_component_el_button, {
                                size: "small",
                                text: "",
                                type: "primary",
                                onClick: _cache[9] || (_cache[9] = $event => (reloadCandidates()))
                              }, {
                                default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                                  createTextVNode("重试", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : (!candRows.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_56, [
                                _cache[44] || (_cache[44] = createElementVNode("span", { class: "chg-empty__title" }, "该楼栋没有性别匹配的空床", -1)),
                                _cache[45] || (_cache[45] = createElementVNode("span", { class: "chg-empty__desc" }, "可以切换楼栋，或改为驳回并写明原因", -1)),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  type: "primary",
                                  plain: "",
                                  onClick: switchAllBuildings
                                }, {
                                  default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                    createTextVNode("切全部楼栋", -1)
                                  ]))]),
                                  _: 1
                                })
                              ]))
                            : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                createVNode(_component_el_table, {
                                  data: candRows.value,
                                  size: "small",
                                  border: "",
                                  "row-key": "bed_id",
                                  "row-class-name": candRowClass,
                                  class: "chg-table",
                                  onRowClick: pickBed
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_table_column, {
                                      prop: "bed_no",
                                      label: "床号",
                                      width: "104",
                                      "show-overflow-tooltip": ""
                                    }),
                                    createVNode(_component_el_table_column, {
                                      label: "房号 / 楼层",
                                      width: "118",
                                      "show-overflow-tooltip": ""
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createTextVNode(toDisplayString(row.room_no), 1),
                                        createElementVNode("span", _hoisted_57, " · " + toDisplayString(row.floor_no) + " 层", 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_table_column, {
                                      prop: "building_name",
                                      label: "楼栋",
                                      "min-width": "100",
                                      "show-overflow-tooltip": ""
                                    }),
                                    createVNode(_component_el_table_column, {
                                      label: "房型 / 性别",
                                      width: "104",
                                      "show-overflow-tooltip": ""
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createTextVNode(toDisplayString(row.room_type_name), 1),
                                        createElementVNode("span", _hoisted_58, " · " + toDisplayString(row.gender_type || '不限'), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_table_column, {
                                      label: "房态",
                                      width: "72"
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createElementVNode("span", {
                                          class: normalizeClass(['chg-tag', row.room_status_name === '可用' ? 'is-ok' : 'is-warn'])
                                        }, toDisplayString(row.room_status_name || '—'), 3)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_table_column, {
                                      label: "操作",
                                      width: "118",
                                      fixed: "right"
                                    }, {
                                      default: withCtx(({ row }) => [
                                        createVNode(_component_el_button, {
                                          size: "small",
                                          type: targetBed.value && targetBed.value.bed_id === row.bed_id ? 'success' : 'primary',
                                          plain: !(targetBed.value && targetBed.value.bed_id === row.bed_id),
                                          onClick: withModifiers($event => (pickBed(row)), ["stop"])
                                        }, {
                                          default: withCtx(() => [
                                            createTextVNode(toDisplayString(targetBed.value && targetBed.value.bed_id === row.bed_id ? '已选为目标床' : '选为目标床'), 1)
                                          ]),
                                          _: 2
                                        }, 1032, ["type", "plain", "onClick"])
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["data"]),
                                createElementVNode("div", _hoisted_59, [
                                  createElementVNode("span", _hoisted_60, "共 " + toDisplayString(candTotal.value) + " 张候选床 · 房态非「可用」仅提示不阻断放行", 1),
                                  (candTotal.value > candPerPage)
                                    ? (openBlock(), createBlock(_component_el_pagination, {
                                        key: 0,
                                        small: "",
                                        layout: "prev, pager, next",
                                        total: candTotal.value,
                                        "page-size": candPerPage,
                                        "current-page": candPage.value,
                                        onCurrentChange: onCandPage
                                      }, null, 8, ["total", "current-page"]))
                                    : createCommentVNode("", true)
                                ])
                              ], 64))
                    ])
                  ], 64))
        ])
      ]),
      createElementVNode("section", _hoisted_61, [
        createElementVNode("div", _hoisted_62, [
          _cache[46] || (_cache[46] = createElementVNode("span", { class: "chg-act__title" }, "审批动作", -1)),
          createElementVNode("span", _hoisted_63, toDisplayString(actionHint.value), 1)
        ]),
        createElementVNode("div", _hoisted_64, [
          createElementVNode("div", _hoisted_65, [
            _cache[48] || (_cache[48] = createElementVNode("div", { class: "chg-block__title" }, "目标床位", -1)),
            (targetBed.value)
              ? (openBlock(), createElementBlock("div", _hoisted_66, [
                  createElementVNode("div", _hoisted_67, toDisplayString(targetBed.value.bed_no), 1),
                  createElementVNode("div", _hoisted_68, toDisplayString(targetBed.value.building_name) + " · " + toDisplayString(targetBed.value.room_no), 1),
                  createElementVNode("div", _hoisted_69, [
                    createElementVNode("span", null, toDisplayString(targetBed.value.room_type_name), 1),
                    createElementVNode("span", null, toDisplayString(targetBed.value.gender_type || '不限'), 1),
                    createElementVNode("span", {
                      class: normalizeClass(targetBed.value.room_status_name === '可用' ? 'is-ok' : 'is-warn')
                    }, "房态 " + toDisplayString(targetBed.value.room_status_name), 3)
                  ]),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    type: "danger",
                    onClick: clearBed
                  }, {
                    default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                      createTextVNode("取消目标床", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_70, "尚未选择目标床，请在中栏候选床点「选为目标床」"))
          ]),
          createElementVNode("div", _hoisted_71, [
            _cache[49] || (_cache[49] = createElementVNode("div", { class: "chg-block__title" }, "审批意见", -1)),
            createVNode(_component_el_input, {
              modelValue: opinion.value,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((opinion).value = $event)),
              type: "textarea",
              rows: 3,
              maxlength: "200",
              "show-word-limit": "",
              placeholder: "通过时可留空；驳回原因至少 10 字",
              disabled: !isPending.value
            }, null, 8, ["modelValue", "disabled"])
          ]),
          createElementVNode("div", _hoisted_72, [
            createVNode(_component_el_button, {
              type: "primary",
              class: "chg-actions__main",
              loading: approving.value,
              disabled: !canApprove.value,
              onClick: openApprove
            }, {
              default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                createTextVNode(" 通过放行 ", -1)
              ]))]),
              _: 1
            }, 8, ["loading", "disabled"]),
            createVNode(_component_el_button, {
              type: "danger",
              plain: "",
              loading: rejecting.value,
              disabled: !isPending.value,
              onClick: openReject
            }, {
              default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                createTextVNode(" 驳回 ", -1)
              ]))]),
              _: 1
            }, 8, ["loading", "disabled"])
          ]),
          (!isPending.value && detail.value.change_id)
            ? (openBlock(), createElementBlock("div", _hoisted_73, " 该单已审批（" + toDisplayString(detail.value.status_name) + "），只可查看留痕，不能再次放行或驳回 ", 1))
            : (isPending.value && !targetBed.value)
              ? (openBlock(), createElementBlock("div", _hoisted_74, "通过与放行需先在候选床中选择目标床位"))
              : createCommentVNode("", true),
          createElementVNode("div", _hoisted_75, [
            _cache[54] || (_cache[54] = createElementVNode("div", { class: "chg-block__title" }, "审批留痕", -1)),
            (timeline.value.length)
              ? (openBlock(), createElementBlock("ul", _hoisted_76, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (node, idx) => {
                    return (openBlock(), createElementBlock("li", {
                      key: idx,
                      class: normalizeClass(["chg-timeline__item", 'is-' + node.tone])
                    }, [
                      _cache[52] || (_cache[52] = createElementVNode("i", { class: "chg-timeline__dot" }, null, -1)),
                      createElementVNode("div", _hoisted_77, [
                        createElementVNode("div", _hoisted_78, [
                          createElementVNode("span", _hoisted_79, toDisplayString(node.name), 1),
                          createElementVNode("span", _hoisted_80, toDisplayString(node.time || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_81, toDisplayString(node.desc), 1)
                      ])
                    ], 2))
                  }), 128))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_82, [...(_cache[53] || (_cache[53] = [
                  createElementVNode("span", { class: "chg-empty__title" }, "暂无审批留痕", -1)
                ]))]))
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: rejectVisible.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((rejectVisible).value = $event)),
      title: "驳回换宿申请",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "chg-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[12] || (_cache[12] = $event => (rejectVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[55] || (_cache[55] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "danger",
          loading: rejecting.value,
          disabled: rejectReason.value.trim().length < 10,
          onClick: doReject
        }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
            createTextVNode(" 确认驳回 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_83, [
          createElementVNode("span", _hoisted_84, toDisplayString(detail.value.change_no), 1),
          createElementVNode("span", _hoisted_85, "期望 " + toDisplayString(detail.value.target_building) + " · " + toDisplayString(detail.value.target_bed_no), 1)
        ]),
        createVNode(_component_el_input, {
          modelValue: rejectReason.value,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((rejectReason).value = $event)),
          type: "textarea",
          rows: 4,
          maxlength: "200",
          "show-word-limit": "",
          placeholder: "请填写驳回原因（至少 10 字），将写入审批意见并通知申请人"
        }, null, 8, ["modelValue"]),
        (rejectReason.value && rejectReason.value.length < 10)
          ? (openBlock(), createElementBlock("div", _hoisted_86, "驳回原因至少 10 个字"))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: approveVisible.value,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((approveVisible).value = $event)),
      title: "确认放行换宿",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      class: "chg-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[14] || (_cache[14] = $event => (approveVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: approving.value,
          onClick: doApprove
        }, {
          default: withCtx(() => [...(_cache[65] || (_cache[65] = [
            createTextVNode("确认放行", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_87, [
          createElementVNode("span", _hoisted_88, toDisplayString(detail.value.change_no), 1),
          _cache[57] || (_cache[57] = createElementVNode("span", { class: "chg-dim" }, "放行后不可撤销，将同时回写两张床位台账与分配单换宿次数", -1))
        ]),
        createElementVNode("div", _hoisted_89, [
          createElementVNode("div", _hoisted_90, [
            _cache[58] || (_cache[58] = createElementVNode("div", { class: "chg-flow__label" }, "原床位 → 已释放", -1)),
            createElementVNode("div", _hoisted_91, toDisplayString(detail.value.origin_bed_no || '—'), 1),
            createElementVNode("div", _hoisted_92, toDisplayString(detail.value.origin_building) + " · " + toDisplayString(detail.value.origin_room_no), 1)
          ]),
          _cache[60] || (_cache[60] = createElementVNode("div", { class: "chg-flow__arrow" }, "→", -1)),
          createElementVNode("div", _hoisted_93, [
            _cache[59] || (_cache[59] = createElementVNode("div", { class: "chg-flow__label" }, "目标床位 → 已分配", -1)),
            createElementVNode("div", _hoisted_94, toDisplayString(targetBed.value ? targetBed.value.bed_no : '—'), 1),
            createElementVNode("div", _hoisted_95, toDisplayString(targetBed.value ? targetBed.value.building_name + ' · ' + targetBed.value.room_no : '未选择'), 1)
          ])
        ]),
        createElementVNode("ul", _hoisted_96, [
          _cache[61] || (_cache[61] = createElementVNode("li", null, "申请单：审批状态 → 已通过，写入审批人与时间", -1)),
          _cache[62] || (_cache[62] = createElementVNode("li", null, "原床位：床态 → 已释放，清空在住新生与分配/入住时间", -1)),
          _cache[63] || (_cache[63] = createElementVNode("li", null, "目标床位：床态 → 已分配，记入在住新生与分配时间", -1)),
          createElementVNode("li", null, "分配单：换宿次数 +1（" + toDisplayString(detail.value.alloc_no || '—') + "）", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 512))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-70b61269"]]);

export { Page, Page as default };
