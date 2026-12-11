const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, unref, createTextVNode, createCommentVNode, createBlock, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smc",
  "data-page-archetype": "A7"
};
const _hoisted_2 = {
  class: "smc-bar",
  "aria-label": "材料核验计数与筛选条"
};
const _hoisted_3 = { class: "smc-bar__chips" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "smc-chip__num" };
const _hoisted_6 = { class: "smc-chip__label" };
const _hoisted_7 = { class: "smc-bar__ops" };
const _hoisted_8 = { class: "smc-bar__clock" };
const _hoisted_9 = { class: "smc-grid" };
const _hoisted_10 = { class: "smc-col__head" };
const _hoisted_11 = { class: "smc-col__sub" };
const _hoisted_12 = {
  ref: "orderBody",
  class: "smc-col__body"
};
const _hoisted_13 = {
  key: 0,
  class: "smc-skel"
};
const _hoisted_14 = {
  key: 1,
  class: "smc-state is-error"
};
const _hoisted_15 = { class: "smc-state__sub" };
const _hoisted_16 = {
  key: 2,
  class: "smc-state is-empty"
};
const _hoisted_17 = {
  key: 3,
  class: "smc-orders",
  role: "listbox",
  "aria-label": "填报单"
};
const _hoisted_18 = ["aria-selected", "onClick"];
const _hoisted_19 = { class: "smc-order__top" };
const _hoisted_20 = { class: "smc-order__name" };
const _hoisted_21 = { class: "smc-order__no" };
const _hoisted_22 = { class: "smc-order__foot" };
const _hoisted_23 = { class: "smc-order__time" };
const _hoisted_24 = { class: "smc-col__foot" };
const _hoisted_25 = {
  class: "smc-col smc-col--diff",
  "aria-label": "差异结果"
};
const _hoisted_26 = { class: "smc-col__head" };
const _hoisted_27 = { class: "smc-col__sub" };
const _hoisted_28 = { class: "smc-diffchips" };
const _hoisted_29 = ["onClick"];
const _hoisted_30 = { class: "smc-col__body" };
const _hoisted_31 = {
  key: 0,
  class: "smc-skel"
};
const _hoisted_32 = {
  key: 1,
  class: "smc-state is-error"
};
const _hoisted_33 = { class: "smc-state__sub" };
const _hoisted_34 = {
  key: 2,
  class: "smc-state is-done"
};
const _hoisted_35 = {
  class: "smc-col smc-col--check",
  "aria-label": "实收勾对"
};
const _hoisted_36 = { class: "smc-col__head" };
const _hoisted_37 = { class: "smc-col__sub" };
const _hoisted_38 = {
  key: 0,
  class: "smc-state is-empty smc-state--check"
};
const _hoisted_39 = { class: "smc-summary" };
const _hoisted_40 = { class: "smc-summary__line" };
const _hoisted_41 = { class: "smc-summary__name" };
const _hoisted_42 = { class: "smc-summary__meta" };
const _hoisted_43 = { class: "smc-progress" };
const _hoisted_44 = { class: "smc-progress__bar" };
const _hoisted_45 = { class: "smc-progress__text" };
const _hoisted_46 = { class: "smc-col__body smc-check__body" };
const _hoisted_47 = {
  key: 0,
  class: "smc-skel"
};
const _hoisted_48 = { class: "smc-item__main" };
const _hoisted_49 = { class: "smc-item__seq" };
const _hoisted_50 = ["title"];
const _hoisted_51 = { class: "smc-item__meta" };
const _hoisted_52 = { key: 0 };
const _hoisted_53 = ["title"];
const _hoisted_54 = {
  key: 2,
  class: "smc-item__remark"
};
const _hoisted_55 = {
  key: 0,
  class: "smc-item__ops"
};
const _hoisted_56 = {
  key: 1,
  class: "smc-item__ops"
};
const _hoisted_57 = {
  key: 2,
  class: "smc-mark"
};
const _hoisted_58 = { class: "smc-check__foot" };
const _hoisted_59 = { class: "smc-check__hint" };
const _hoisted_60 = { key: 0 };
const _hoisted_61 = {
  key: 1,
  class: "is-ok"
};
const _hoisted_62 = { class: "smc-check__btns" };
const _hoisted_63 = {
  key: 0,
  class: "smc-zoom"
};
const _hoisted_64 = { class: "smc-zoom__head" };
const _hoisted_65 = { class: "smc-zoom__name" };
const _hoisted_66 = {
  key: 1,
  class: "smc-zoom__none"
};
const _hoisted_67 = { class: "smc-confirm" };
const _hoisted_68 = { class: "smc-confirm__line" };
const _hoisted_69 = { class: "smc-return" };
const _hoisted_70 = { class: "smc-return__quick" };
const _hoisted_71 = ["onClick"];
const pageSize = 20;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Search,
  Refresh,
  CircleCheck,
  CircleClose,
  Tickets
 } = window.ElementPlusIconsVue || {};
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
  counts: '/api/lc/data-service/lc_material_audit_6beil8_st_material_check_counts',
  orders: '/api/lc/data-service/lc_material_audit_6beil8_st_material_check_orders',
  items: '/api/lc/data-service/lc_material_audit_6beil8_st_material_check_items',
  diff: '/api/lc/data-service/lc_material_audit_6beil8_st_material_check_diff',
  pair: '/api/lc/data-service/lc_material_audit_6beil8_st_material_check_pair',
  conclude: '/api/lc/data-service/lc_material_audit_6beil8_st_material_check_conclude',
  state: '/api/lc/data-service/lc_material_audit_6beil8_st_material_check_state'
};

const operatorId = ref('');
const tab = ref('wait');
const keyword = ref('');
const orderPage = ref(1);
const orderTotal = ref(0);
const orders = ref([]);
const orderLoading = ref(false);
const orderError = ref('');
const selectedId = ref('');
const items = ref([]);
const itemsLoading = ref(false);
const itemsError = ref('');
const diffCounts = reactive({});
const diffFilter = ref('');
const highlightName = ref('');
const updatedAt = ref('');
const refreshing = ref(false);
const markingSeq = ref('');
const savingMark = ref(false);
const markForm = reactive({ result: '不符', remark: '' });
const zoomOpen = ref(false);
const zoomRow = reactive({ material_name: '', diff_type: '', result_name: '', remark: '', attachment: '', audit_time: '' });
const passOpen = ref(false);
const passing = ref(false);
const returnOpen = ref(false);
const returning = ref(false);
const returnForm = reactive({ reason: '', deadline: '' });
const orderDialog = ref(false);
const materialDialog = ref(false);
const entry = reactive({ path: '', id: '' });
const counts = reactive({
  orders_wait: 0,
  orders_passed: 0,
  expected_total: 0,
  received_total: 0,
  checked_total: 0,
  diff_total: 0
});

let detailSeq = 0;
let keywordTimer = null;
const quickReasons = ['缺录取通知书', '缺体检表', '身份证照片不清晰', '材料信息与填报不一致'];

const selectedOrder = computed(() => orders.value.find((row) => row.id === selectedId.value) || {});
const passedCount = computed(() => items.value.filter((row) => row.result_name === '已通过').length);
const diffCount = computed(() => items.value.filter((row) => row.diff_type !== '一致').length);
const diffRows = computed(() => {
  const list = items.value.filter((row) => row.diff_type !== '一致');
  if (!diffFilter.value) return list
  return list.filter((row) => row.diff_type === diffFilter.value)
});
const progressPct = computed(() => Math.round((passedCount.value / 5) * 100));
const canPass = computed(
  () => Boolean(selectedId.value) && diffCount.value === 0 && !passing.value && !itemsLoading.value
);
const returnValid = computed(
  () => Boolean(returnForm.reason && returnForm.reason.trim()) && Boolean(returnForm.deadline)
);
const tabCounts = computed(() => ({
  wait: num(counts.orders_wait),
  passed: num(counts.orders_passed),
  all: num(counts.orders_wait) + num(counts.orders_passed)
}));
const chipList = computed(() => [
  { key: 'wait', label: '待核验单', value: num(counts.orders_wait), tone: 'warn' },
  { key: 'expected', label: '应收项', value: num(counts.expected_total), tone: 'info' },
  { key: 'received', label: '实收项', value: num(counts.received_total), tone: 'ok' },
  { key: 'diff', label: '差异项', value: num(counts.diff_total), tone: 'danger' }
]);
const diffChips = computed(() =>
  ['缺项', '待勾对', '不符', '不清晰'].map((type) => ({
    type,
    tone: diffTone(type),
    count: num(diffCounts[type]) || items.value.filter((row) => row.diff_type === type).length
  }))
);

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function totalOf(data, list) {
  if (data && data.total !== undefined && data.total !== null) return num(data.total)
  return list.length
}

async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
}

function orderTone(name) {
  if (name === '已通过' || name === '已确认') return 'ok'
  if (name === '已退回') return 'danger'
  if (name === '已提交' || name === '待核验') return 'warn'
  return 'mute'
}

function diffTone(type) {
  if (type === '一致') return 'ok'
  if (type === '缺项' || type === '不符') return 'danger'
  if (type === '待勾对') return 'warn'
  if (type === '不清晰') return 'mute'
  return 'mute'
}

function nowClock() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return (
    d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
  )
}

async function loadOperator() {
  const res = await request({ url: '/getInfo', method: 'get' });
  const user = (res && (res.user || (res.data && res.data.user))) || {};
  operatorId.value = user && user.id ? String(user.id) : '';
  return operatorId.value
}

async function loadCounts() {
  try {
    const data = await callService(API.counts, { uid: operatorId.value });
    const row = rowsOf(data)[0] || {};
    counts.orders_wait = num(row.orders_wait);
    counts.orders_passed = num(row.orders_passed);
    counts.expected_total = num(row.expected_total);
    counts.received_total = num(row.received_total);
    counts.checked_total = num(row.checked_total);
    counts.diff_total = num(row.diff_total);
  } catch (e) {
    counts.orders_wait = 0;
    counts.expected_total = 0;
    counts.received_total = 0;
    counts.diff_total = 0;
  }
}

async function loadOrders(page, keepSelection) {
  const target = Math.max(1, num(page) || 1);
  orderLoading.value = true;
  orderError.value = '';
  try {
    const data = await callService(API.orders, {
      uid: operatorId.value,
      kw: keyword.value.trim(),
      state: tab.value,
      page: target,
      perPage: pageSize
    });
    const list = rowsOf(data);
    orders.value = list;
    orderTotal.value = totalOf(data, list);
    orderPage.value = target;
    if (!list.length) {
      selectedId.value = '';
      items.value = [];
      clearDiff();
      return
    }
    const stillThere = keepSelection && selectedId.value && list.some((row) => row.id === selectedId.value);
    if (stillThere) return
    await selectOrder(list[0]);
  } catch (e) {
    orders.value = [];
    orderTotal.value = 0;
    orderError.value = e.message || '服务不可用';
  } finally {
    orderLoading.value = false;
  }
}

function clearDiff() {
  Object.keys(diffCounts).forEach((key) => {
    diffCounts[key] = 0;
  });
}

async function selectOrder(row) {
  if (!row || !row.id) return
  selectedId.value = row.id;
  markingSeq.value = '';
  highlightName.value = '';
  await loadItemsAndDiff();
  nextTick(() => {
    const active = document.querySelector('.smc-order.is-active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  });
}

async function loadItemsAndDiff() {
  if (!selectedId.value) return
  const my = ++detailSeq;
  itemsLoading.value = true;
  itemsError.value = '';
  try {
    const [itemData, diffData] = await Promise.all([
      callService(API.items, { uid: operatorId.value, mainid: selectedId.value }),
      callService(API.diff, { uid: operatorId.value, mainid: selectedId.value })
    ]);
    if (my !== detailSeq) return
    items.value = rowsOf(itemData).map((row) => ({ ...row, busy: false }));
    clearDiff();
    rowsOf(diffData).forEach((row) => {
      diffCounts[row.diff_type] = num(row.cnt);
    });
  } catch (e) {
    if (my !== detailSeq) return
    items.value = [];
    itemsError.value = e.message || '服务不可用';
  } finally {
    if (my === detailSeq) itemsLoading.value = false;
  }
}

async function onTabChange() {
  orderPage.value = 1;
  await loadOrders(1, false);
}

function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    loadOrders(1, false);
  }, 300);
}

function onChip(chip) {
  if (chip.key === 'wait') {
    tab.value = 'wait';
    loadOrders(1, false);
  } else if (chip.key === 'diff') {
    diffFilter.value = '';
  }
}

function stepOrder(step) {
  const idx = orders.value.findIndex((row) => row.id === selectedId.value);
  if (idx < 0) return
  const next = orders.value[idx + step];
  if (next) selectOrder(next);
}

function onOrderKey(event) {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    stepOrder(event.key === 'ArrowDown' ? 1 : -1);
  }
}

function pickDiffType(type) {
  diffFilter.value = diffFilter.value === type ? '' : type;
}

function diffRowClass({ row }) {
  return highlightName.value === row.material_name ? 'is-located' : ''
}

function locate(row) {
  highlightName.value = row.material_name;
  nextTick(() => {
    const dom = document.querySelector('.smc-item.is-highlight');
    if (dom && dom.scrollIntoView) dom.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
  setTimeout(() => {
    highlightName.value = '';
  }, 1500);
}

function openZoom(row) {
  zoomRow.material_name = row.material_name;
  zoomRow.diff_type = row.diff_type;
  zoomRow.result_name = row.result_name;
  zoomRow.remark = row.remark;
  zoomRow.attachment = row.attachment;
  zoomRow.audit_time = row.audit_time;
  zoomOpen.value = true;
}

async function markSame(row) {
  if (!row.item_id || row.busy) return
  row.busy = true;
  try {
    const data = await callService(API.pair, {
      uid: operatorId.value,
      itemid: row.item_id,
      result: '一致',
      remark: ''
    });
    if (num(data) === 0) throw new Error('该材料已通过或状态已变化，请刷新')
    await afterWrite();
  } catch (e) {
    row.busy = false;
    window.alert(e.message || '勾对失败');
    await loadItemsAndDiff();
  }
}

function openMark(row) {
  markingSeq.value = row.seq;
  markForm.result = row.diff_type === '不清晰' ? '不清晰' : '不符';
  markForm.remark = '';
}

async function saveMark(row) {
  if (!markForm.remark || !markForm.remark.trim()) {
    window.alert('请先填写差异说明');
    return
  }
  savingMark.value = true;
  try {
    const data = await callService(API.pair, {
      uid: operatorId.value,
      itemid: row.item_id,
      result: markForm.result,
      remark: markForm.remark.trim()
    });
    if (num(data) === 0) throw new Error('该材料已通过或状态已变化，请刷新')
    markingSeq.value = '';
    await afterWrite();
  } catch (e) {
    window.alert(e.message || '保存失败');
  } finally {
    savingMark.value = false;
  }
}

async function afterWrite() {
  await Promise.all([loadItemsAndDiff(), loadCounts()]);
  await loadOrders(orderPage.value, true);
  updatedAt.value = nowClock();
}

function openPass() {
  if (!canPass.value) return
  passOpen.value = true;
}

async function doPass() {
  passing.value = true;
  try {
    const stateData = await callService(API.state, {
      uid: operatorId.value,
      mainid: selectedId.value,
      action: 'pass'
    });
    if (num(stateData) === 0) throw new Error('5 项应收尚未全部一致，或该单已被处理')
    const concludeData = await callService(API.conclude, {
      uid: operatorId.value,
      mainid: selectedId.value,
      action: 'pass',
      reason: '',
      deadline: ''
    });
    if (num(concludeData) === 0) throw new Error('整单结论写入失败，请刷新后重试')
    passOpen.value = false;
    await loadCounts();
    await loadOrders(orderPage.value, false);
    updatedAt.value = nowClock();
  } catch (e) {
    window.alert(e.message || '整单通过失败');
    await loadItemsAndDiff();
  } finally {
    passing.value = false;
  }
}

function openReturn() {
  if (!selectedId.value) return
  returnForm.reason = '';
  returnForm.deadline = '';
  returnOpen.value = true;
}

async function doReturn() {
  if (!returnValid.value) {
    window.alert('退回原因与补正期限都必须填写');
    return
  }
  returning.value = true;
  try {
    const concludeData = await callService(API.conclude, {
      uid: operatorId.value,
      mainid: selectedId.value,
      action: 'return',
      reason: returnForm.reason.trim(),
      deadline: returnForm.deadline
    });
    if (num(concludeData) === 0) throw new Error('退回写入失败，可能无实收材料或已被处理')
    await callService(API.state, {
      uid: operatorId.value,
      mainid: selectedId.value,
      action: 'return'
    });
    returnOpen.value = false;
    await afterWrite();
  } catch (e) {
    window.alert(e.message || '退回失败');
    await loadItemsAndDiff();
  } finally {
    returning.value = false;
  }
}

function viewOrder() {
  if (!selectedId.value) return
  entry.path = resolvePath('/dynamic/lc_prereg_6beil8/form');
  entry.id = selectedId.value;
  orderDialog.value = true;
}

function viewMaterial(row) {
  if (!row.item_id) return
  entry.path = resolvePath('/dynamic/lc_material_audit_6beil8/form');
  entry.id = row.item_id;
  materialDialog.value = true;
}

async function refreshAll() {
  refreshing.value = true;
  try {
    if (!operatorId.value) await loadOperator();
    await Promise.all([loadCounts(), loadOrders(orderPage.value, true)]);
    await loadItemsAndDiff();
    updatedAt.value = nowClock();
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  await loadOperator();
  updatedAt.value = nowClock();
  await Promise.all([loadCounts(), loadOrders(1, false)]);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_image = resolveComponent("el-image");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form = resolveComponent("el-form");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(chipList.value, (c) => {
          return (openBlock(), createElementBlock("button", {
            key: c.key,
            type: "button",
            class: normalizeClass(["smc-chip", ['is-' + c.tone]]),
            onClick: $event => (onChip(c))
          }, [
            createElementVNode("span", _hoisted_5, toDisplayString(c.value), 1),
            createElementVNode("span", _hoisted_6, toDisplayString(c.label), 1)
          ], 10, _hoisted_4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_7, [
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
          class: "smc-search",
          clearable: "",
          placeholder: "姓名 / 填报编号",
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
          class: "smc-btn smc-btn--ghost",
          disabled: !orders.value.length,
          onClick: _cache[1] || (_cache[1] = $event => (stepOrder(-1)))
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode(" 上一单 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--ghost",
          disabled: !orders.value.length,
          onClick: _cache[2] || (_cache[2] = $event => (stepOrder(1)))
        }, {
          default: withCtx(() => [...(_cache[22] || (_cache[22] = [
            createTextVNode(" 下一单 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "smc-btn smc-btn--ghost",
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
            _cache[23] || (_cache[23] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("section", _hoisted_9, [
      createElementVNode("article", {
        class: "smc-col smc-col--orders",
        "aria-label": "待核验填报单",
        onKeydown: onOrderKey
      }, [
        createElementVNode("header", _hoisted_10, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "smc-col__cap" }, "本班填报单", -1)),
          createElementVNode("span", _hoisted_11, "共 " + toDisplayString(orderTotal.value) + " 单", 1)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: tab.value,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((tab).value = $event)),
          class: "smc-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: '待核验（' + tabCounts.value.wait + '）',
              name: "wait"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '已通过（' + tabCounts.value.passed + '）',
              name: "passed"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '全部（' + tabCounts.value.all + '）',
              name: "all"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_12, [
          (orderLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_13, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "smc-skel__row"
                  })
                }), 64))
              ]))
            : (orderError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_14, [
                  createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[26] || (_cache[26] = createElementVNode("p", { class: "smc-state__title" }, "队列加载失败", -1)),
                  createElementVNode("p", _hoisted_15, toDisplayString(orderError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[4] || (_cache[4] = $event => (loadOrders(orderPage.value, true)))
                  }, {
                    default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!orders.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_16, [
                    createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Tickets))
                      ]),
                      _: 1
                    }),
                    _cache[28] || (_cache[28] = createElementVNode("p", { class: "smc-state__title" }, "本筛选无待核验单", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("p", { class: "smc-state__sub" }, "学生提交材料后进入待核验，可切「全部」或刷新", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: refreshAll
                    }, {
                      default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_17, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (row) => {
                      return (openBlock(), createElementBlock("button", {
                        key: row.id,
                        type: "button",
                        role: "option",
                        class: normalizeClass(["smc-order", { 'is-active': row.id === selectedId.value }]),
                        "aria-selected": row.id === selectedId.value ? 'true' : 'false',
                        onClick: $event => (selectOrder(row))
                      }, [
                        createElementVNode("span", _hoisted_19, [
                          createElementVNode("span", _hoisted_20, toDisplayString(row.student_name || '未命名'), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["smc-tag", 'is-' + orderTone(row.conclusion)])
                          }, toDisplayString(row.conclusion), 3)
                        ]),
                        createElementVNode("span", _hoisted_21, toDisplayString(row.prereg_no) + " · " + toDisplayString(row.college_name || '—'), 1),
                        createElementVNode("span", _hoisted_22, [
                          createElementVNode("span", null, "应收 5 / 实收 " + toDisplayString(row.received_count), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["smc-order__diff", { 'is-zero': num(row.diff_count) === 0 }])
                          }, " 差异 " + toDisplayString(row.diff_count), 3)
                        ]),
                        createElementVNode("span", _hoisted_23, "提交 " + toDisplayString(row.submit_time || '—'), 1)
                      ], 10, _hoisted_18))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("footer", _hoisted_24, [
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "total, prev, pager, next",
            total: orderTotal.value,
            "page-size": pageSize,
            "current-page": orderPage.value,
            onCurrentChange: loadOrders
          }, null, 8, ["total", "current-page"])
        ])
      ], 32),
      createElementVNode("article", _hoisted_25, [
        createElementVNode("header", _hoisted_26, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "smc-col__cap" }, "差异结果", -1)),
          createElementVNode("span", _hoisted_27, toDisplayString(diffRows.value.length) + " 项 · 点行定位右侧材料", 1)
        ]),
        createElementVNode("div", _hoisted_28, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(diffChips.value, (c) => {
            return (openBlock(), createElementBlock("button", {
              key: c.type,
              type: "button",
              class: normalizeClass(["smc-diffchip", ['is-' + c.tone, { 'is-on': diffFilter.value === c.type }]]),
              onClick: $event => (pickDiffType(c.type))
            }, [
              createTextVNode(toDisplayString(c.type) + " ", 1),
              createElementVNode("b", null, toDisplayString(c.count), 1)
            ], 10, _hoisted_29))
          }), 128)),
          (diffFilter.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "smc-diffchip is-reset",
                onClick: _cache[5] || (_cache[5] = $event => (pickDiffType('')))
              }, " 清除筛选 "))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_30, [
          (itemsLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_31, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "smc-skel__row"
                  })
                }), 64))
              ]))
            : (itemsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_32, [
                  createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[32] || (_cache[32] = createElementVNode("p", { class: "smc-state__title" }, "差异加载失败", -1)),
                  createElementVNode("p", _hoisted_33, toDisplayString(itemsError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[6] || (_cache[6] = $event => (loadItemsAndDiff()))
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (diffRows.value.length === 0)
                ? (openBlock(), createElementBlock("div", _hoisted_34, [
                    createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(CircleCheck))
                      ]),
                      _: 1
                    }),
                    _cache[33] || (_cache[33] = createElementVNode("p", { class: "smc-state__title" }, "5 项应收全部一致", -1)),
                    _cache[34] || (_cache[34] = createElementVNode("p", { class: "smc-state__sub" }, "可回到右栏整单通过", -1))
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    class: "smc-table",
                    data: diffRows.value,
                    size: "small",
                    "row-class-name": diffRowClass,
                    onRowClick: locate
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "material_name",
                        label: "材料名称",
                        "min-width": "120",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "差异类型",
                        width: "96"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["smc-tag", 'is-' + diffTone(row.diff_type)])
                          }, toDisplayString(row.diff_type), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "实收结论",
                        width: "90"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.result_name || '未实收'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "remark",
                        label: "差异说明",
                        "min-width": "130",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.remark || '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "定位",
                        width: "92",
                        fixed: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            size: "small",
                            onClick: withModifiers($event => (locate(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                              createTextVNode("定位", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_el_button, {
                            link: "",
                            type: "primary",
                            size: "small",
                            onClick: withModifiers($event => (openZoom(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                              createTextVNode("放大", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ])
      ]),
      createElementVNode("article", _hoisted_35, [
        createElementVNode("header", _hoisted_36, [
          _cache[37] || (_cache[37] = createElementVNode("span", { class: "smc-col__cap" }, "实收勾对", -1)),
          createElementVNode("span", _hoisted_37, toDisplayString(passedCount.value) + " / 5 项一致", 1)
        ]),
        (!selectedOrder.value.id)
          ? (openBlock(), createElementBlock("div", _hoisted_38, [
              createVNode(_component_el_icon, { class: "smc-state__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(Tickets))
                ]),
                _: 1
              }),
              _cache[38] || (_cache[38] = createElementVNode("p", { class: "smc-state__title" }, "请选择左侧填报单", -1)),
              _cache[39] || (_cache[39] = createElementVNode("p", { class: "smc-state__sub" }, "选中后按 5 项应收逐项勾对", -1))
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", _hoisted_39, [
                createElementVNode("div", _hoisted_40, [
                  createElementVNode("span", _hoisted_41, toDisplayString(selectedOrder.value.student_name), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["smc-tag", 'is-' + orderTone(selectedOrder.value.conclusion)])
                  }, toDisplayString(selectedOrder.value.conclusion), 3)
                ]),
                createElementVNode("div", _hoisted_42, toDisplayString(selectedOrder.value.prereg_no) + " · " + toDisplayString(selectedOrder.value.college_name || '—') + " · 提交 " + toDisplayString(selectedOrder.value.submit_time || '—'), 1),
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("span", _hoisted_44, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: progressPct.value + '%' })
                    }, null, 4)
                  ]),
                  createElementVNode("span", _hoisted_45, "勾对进度 " + toDisplayString(progressPct.value) + "%", 1)
                ])
              ]),
              createElementVNode("div", _hoisted_46, [
                (itemsLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_47, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                        return createElementVNode("span", {
                          key: n,
                          class: "smc-skel__row"
                        })
                      }), 64))
                    ]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(items.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.seq,
                        class: normalizeClass(["smc-item", [
                'is-' + diffTone(row.diff_type),
                { 'is-highlight': highlightName.value === row.material_name, 'is-missing': num(row.missing) === 1 }
              ]])
                      }, [
                        createElementVNode("div", _hoisted_48, [
                          createVNode(_component_el_checkbox, {
                            "model-value": row.result_name === '已通过',
                            disabled: num(row.missing) === 1 || row.result_name === '已通过' || row.busy,
                            onChange: $event => (markSame(row))
                          }, null, 8, ["model-value", "disabled", "onChange"]),
                          createElementVNode("span", _hoisted_49, toDisplayString(row.seq), 1),
                          createElementVNode("span", {
                            class: "smc-item__name",
                            title: row.material_name
                          }, toDisplayString(row.material_name), 9, _hoisted_50),
                          createElementVNode("span", {
                            class: normalizeClass(["smc-tag", 'is-' + diffTone(row.diff_type)])
                          }, toDisplayString(row.diff_type), 3)
                        ]),
                        createElementVNode("div", _hoisted_51, [
                          createElementVNode("span", null, toDisplayString(row.result_name || '未实收'), 1),
                          (row.audit_time)
                            ? (openBlock(), createElementBlock("span", _hoisted_52, "· " + toDisplayString(row.audit_time), 1))
                            : createCommentVNode("", true),
                          (row.remark)
                            ? (openBlock(), createElementBlock("span", {
                                key: 1,
                                class: "smc-item__remark",
                                title: row.remark
                              }, "· " + toDisplayString(row.remark), 9, _hoisted_53))
                            : (num(row.missing) === 1)
                              ? (openBlock(), createElementBlock("span", _hoisted_54, "· 该材料无实收记录"))
                              : createCommentVNode("", true)
                        ]),
                        (num(row.missing) === 1)
                          ? (openBlock(), createElementBlock("div", _hoisted_55, [
                              createVNode(_component_el_button, {
                                link: "",
                                type: "primary",
                                size: "small",
                                onClick: $event => (openReturn())
                              }, {
                                default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                                  createTextVNode("退回补正", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"])
                            ]))
                          : (openBlock(), createElementBlock("div", _hoisted_56, [
                              (row.result_name !== '已通过')
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 0,
                                    link: "",
                                    type: "warning",
                                    size: "small",
                                    onClick: $event => (openMark(row))
                                  }, {
                                    default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                                      createTextVNode(" 记录差异 ", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["onClick"]))
                                : createCommentVNode("", true),
                              createVNode(_component_el_button, {
                                link: "",
                                type: "primary",
                                size: "small",
                                onClick: $event => (openZoom(row))
                              }, {
                                default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                                  createTextVNode("放大", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]),
                              createVNode(_component_el_button, {
                                link: "",
                                type: "primary",
                                size: "small",
                                onClick: $event => (viewMaterial(row))
                              }, {
                                default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                  createTextVNode("查看", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"])
                            ])),
                        (markingSeq.value === row.seq)
                          ? (openBlock(), createElementBlock("div", _hoisted_57, [
                              createVNode(_component_el_select, {
                                modelValue: markForm.result,
                                "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((markForm.result) = $event)),
                                size: "small",
                                class: "smc-mark__select"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_option, {
                                    label: "不符",
                                    value: "不符"
                                  }),
                                  createVNode(_component_el_option, {
                                    label: "不清晰",
                                    value: "不清晰"
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              createVNode(_component_el_input, {
                                modelValue: markForm.remark,
                                "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((markForm.remark) = $event)),
                                size: "small",
                                class: "smc-mark__input",
                                placeholder: "说明（必填，如：原件与复印件不一致）",
                                maxlength: "60"
                              }, null, 8, ["modelValue"]),
                              createVNode(_component_el_button, {
                                size: "small",
                                type: "primary",
                                loading: savingMark.value,
                                onClick: $event => (saveMark(row))
                              }, {
                                default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                  createTextVNode(" 保存 ", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading", "onClick"]),
                              createVNode(_component_el_button, {
                                size: "small",
                                onClick: _cache[9] || (_cache[9] = $event => (markingSeq.value = ''))
                              }, {
                                default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                  createTextVNode("取消", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : createCommentVNode("", true)
                      ], 2))
                    }), 128))
              ]),
              createElementVNode("footer", _hoisted_58, [
                createElementVNode("div", _hoisted_59, [
                  (diffCount.value > 0)
                    ? (openBlock(), createElementBlock("span", _hoisted_60, "还有 " + toDisplayString(diffCount.value) + " 项未一致，先勾对或退回", 1))
                    : (openBlock(), createElementBlock("span", _hoisted_61, "5 项应收全部一致，可整单通过"))
                ]),
                createElementVNode("div", _hoisted_62, [
                  createVNode(_component_el_button, {
                    class: "smc-btn smc-btn--ghost",
                    onClick: viewOrder
                  }, {
                    default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                      createTextVNode("查看填报单", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    class: "smc-btn smc-btn--warn",
                    loading: returning.value,
                    onClick: _cache[10] || (_cache[10] = $event => (openReturn()))
                  }, {
                    default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                      createTextVNode(" 退回补正 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"]),
                  createVNode(_component_el_button, {
                    class: "smc-btn smc-btn--primary",
                    disabled: !canPass.value,
                    loading: passing.value,
                    onClick: openPass
                  }, {
                    default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                      createTextVNode(" 整单通过 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled", "loading"])
                ])
              ])
            ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: zoomOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((zoomOpen).value = $event)),
      title: "材料证据",
      width: "720px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[11] || (_cache[11] = $event => (zoomOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[50] || (_cache[50] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (zoomRow.material_name)
          ? (openBlock(), createElementBlock("div", _hoisted_63, [
              createElementVNode("div", _hoisted_64, [
                createElementVNode("span", _hoisted_65, toDisplayString(zoomRow.material_name), 1),
                createElementVNode("span", {
                  class: normalizeClass(["smc-tag", 'is-' + diffTone(zoomRow.diff_type)])
                }, toDisplayString(zoomRow.diff_type), 3)
              ]),
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                size: "small",
                class: "smc-zoom__desc"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "实收结论" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(zoomRow.result_name || '未实收'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "核验时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(zoomRow.audit_time || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, {
                    label: "差异说明",
                    span: 2
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(zoomRow.remark || '—'), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              (zoomRow.attachment)
                ? (openBlock(), createBlock(_component_el_image, {
                    key: 0,
                    class: "smc-zoom__img",
                    src: zoomRow.attachment,
                    fit: "contain",
                    "preview-src-list": [zoomRow.attachment]
                  }, {
                    error: withCtx(() => [...(_cache[49] || (_cache[49] = [
                      createElementVNode("div", { class: "smc-zoom__none" }, "附件地址不可用，请到「查看」中的材料记录核对", -1)
                    ]))]),
                    _: 1
                  }, 8, ["src", "preview-src-list"]))
                : (openBlock(), createElementBlock("div", _hoisted_66, "该材料无附件（本环境材料记录未上传附件），以实收结论与说明为准"))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: passOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((passOpen).value = $event)),
      title: "整单通过确认",
      width: "620px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[13] || (_cache[13] = $event => (passOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[53] || (_cache[53] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: passing.value,
          onClick: doPass
        }, {
          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
            createTextVNode("确认通过", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_67, [
          createElementVNode("p", _hoisted_68, [
            _cache[51] || (_cache[51] = createTextVNode(" 将把 ", -1)),
            createElementVNode("b", null, toDisplayString(selectedOrder.value.prereg_no), 1),
            createTextVNode("（" + toDisplayString(selectedOrder.value.student_name) + "）的 5 项应收材料结论置为 「已通过」，填报单状态置为「已确认」。 ", 1)
          ]),
          createVNode(_component_el_table, {
            data: items.value,
            size: "small",
            class: "smc-confirm__table"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "material_name",
                label: "材料名称",
                "min-width": "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "result_name",
                label: "当前结论",
                width: "100"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          _cache[52] || (_cache[52] = createElementVNode("p", { class: "smc-confirm__warn" }, "整单通过后不可在本页撤销，如需更正请从生成页处理。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: returnOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((returnOpen).value = $event)),
      title: "退回补正",
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[17] || (_cache[17] = $event => (returnOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: returning.value,
          disabled: !returnValid.value,
          onClick: doReturn
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode(" 提交退回 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_69, [
          createVNode(_component_el_descriptions, {
            column: 2,
            border: "",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "填报单" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(selectedOrder.value.prereg_no || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "新生" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(selectedOrder.value.student_name || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "差异项" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(diffCount.value) + " 项", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "当前结论" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(selectedOrder.value.conclusion || '—'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          createVNode(_component_el_form, {
            "label-width": "88px",
            class: "smc-return__form"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "退回原因",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: returnForm.reason,
                    "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((returnForm.reason) = $event)),
                    type: "textarea",
                    rows: 3,
                    maxlength: "120",
                    "show-word-limit": "",
                    placeholder: "逐条写明缺项或需补正的材料，学生按此补交"
                  }, null, 8, ["modelValue"]),
                  createElementVNode("div", _hoisted_70, [
                    _cache[55] || (_cache[55] = createElementVNode("span", { class: "smc-return__cap" }, "常用原因", -1)),
                    (openBlock(), createElementBlock(Fragment, null, renderList(quickReasons, (q) => {
                      return createElementVNode("button", {
                        key: q,
                        type: "button",
                        class: "smc-quick__btn",
                        onClick: $event => (returnForm.reason = q)
                      }, toDisplayString(q), 9, _hoisted_71)
                    }), 64))
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "补正期限",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_date_picker, {
                    modelValue: returnForm.deadline,
                    "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((returnForm.deadline) = $event)),
                    type: "date",
                    "value-format": "YYYY-MM-DD",
                    placeholder: "选择日期",
                    class: "smc-date"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: orderDialog.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((orderDialog).value = $event)),
      title: "填报单",
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        _cache[58] || (_cache[58] = createElementVNode("p", { class: "smc-dlg__cap" }, "只读查看该填报单；关闭后保留当前选中的单与勾对进度，新增或修改请回生成页操作。", -1)),
        (orderDialog.value && entry.id)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: entry.path,
              mode: "view",
              id: entry.id
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: materialDialog.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((materialDialog).value = $event)),
      title: "材料记录",
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        _cache[59] || (_cache[59] = createElementVNode("p", { class: "smc-dlg__cap" }, "只读查看该条材料记录；如需补传附件或改材料名称，请在本页「查看」关闭后到生成页处理。", -1)),
        (materialDialog.value && entry.id)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: entry.path,
              mode: "view",
              id: entry.id
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-687a7ba6"]]);

export { Page, Page as default };
