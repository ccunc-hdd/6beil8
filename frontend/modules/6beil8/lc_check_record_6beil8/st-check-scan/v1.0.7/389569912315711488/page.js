const { ref, reactive, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, normalizeClass, unref, withDirectives, withKeys, vModelText, createTextVNode, toDisplayString, createCommentVNode, resolveDynamicComponent  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = ["data-dbg"];
const _hoisted_2 = { class: "scs-top" };
const _hoisted_3 = { class: "scs-top__point" };
const _hoisted_4 = ["disabled"];
const _hoisted_5 = { class: "scs-top__right" };
const _hoisted_6 = { class: "scs-chip" };
const _hoisted_7 = { class: "scs-chip" };
const _hoisted_8 = { class: "scs-top__cut" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "scs-body" };
const _hoisted_11 = { class: "scs-col scs-col--left" };
const _hoisted_12 = { class: "scs-col__head" };
const _hoisted_13 = { class: "scs-col__count" };
const _hoisted_14 = { class: "scs-search" };
const _hoisted_15 = {
  key: 0,
  class: "scs-skel"
};
const _hoisted_16 = {
  key: 1,
  class: "scs-state"
};
const _hoisted_17 = { class: "scs-state__sub" };
const _hoisted_18 = {
  key: 2,
  class: "scs-state"
};
const _hoisted_19 = {
  key: 3,
  class: "scs-cards"
};
const _hoisted_20 = ["data-id", "onClick"];
const _hoisted_21 = { class: "scs-card__top" };
const _hoisted_22 = { class: "scs-card__code" };
const _hoisted_23 = { class: "scs-tag scs-tag--wait" };
const _hoisted_24 = { class: "scs-card__name" };
const _hoisted_25 = { class: "scs-card__college" };
const _hoisted_26 = { class: "scs-card__meta" };
const _hoisted_27 = { class: "scs-card__time" };
const _hoisted_28 = { class: "scs-pager" };
const _hoisted_29 = { class: "scs-col scs-col--right" };
const _hoisted_30 = { class: "scs-panel" };
const _hoisted_31 = { class: "scs-panel__head" };
const _hoisted_32 = { class: "scs-panel__ops" };
const _hoisted_33 = ["disabled"];
const _hoisted_34 = ["disabled"];
const _hoisted_35 = {
  key: 0,
  class: "scs-skel scs-skel--detail"
};
const _hoisted_36 = {
  key: 1,
  class: "scs-state"
};
const _hoisted_37 = { class: "scs-state__sub" };
const _hoisted_38 = {
  key: 2,
  class: "scs-state"
};
const _hoisted_39 = { class: "scs-id" };
const _hoisted_40 = { class: "scs-id__main" };
const _hoisted_41 = { class: "scs-id__name" };
const _hoisted_42 = { class: "scs-id__code" };
const _hoisted_43 = { class: "scs-check" };
const _hoisted_44 = { class: "scs-check__label" };
const _hoisted_45 = { class: "scs-check__text" };
const _hoisted_46 = {
  key: 0,
  class: "scs-warn"
};
const _hoisted_47 = { class: "scs-panel" };
const _hoisted_48 = { class: "scs-actions" };
const _hoisted_49 = ["disabled"];
const _hoisted_50 = ["disabled"];
const _hoisted_51 = ["disabled"];
const _hoisted_52 = {
  key: 0,
  class: "scs-tip"
};
const _hoisted_53 = { key: 0 };
const _hoisted_54 = { key: 1 };
const _hoisted_55 = { key: 2 };
const _hoisted_56 = { class: "scs-receipt__line" };
const _hoisted_57 = { class: "scs-receipt__no" };
const _hoisted_58 = { class: "scs-receipt__meta" };
const _hoisted_59 = {
  key: 0,
  class: "scs-panel"
};
const _hoisted_60 = { class: "scs-log" };
const _hoisted_61 = { class: "scs-log__name" };
const _hoisted_62 = { class: "scs-log__title" };
const _hoisted_63 = { class: "scs-log__no" };
const _hoisted_64 = { class: "scs-log__time" };
const _hoisted_65 = ["disabled"];
const _hoisted_66 = ["disabled"];
const _hoisted_67 = { class: "scs-form__text" };
const _hoisted_68 = ["disabled"];
const _hoisted_69 = ["disabled"];
const _hoisted_70 = {
  key: 1,
  class: "scs-dialog__text"
};
const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Aim,
  CircleCheck,
  CircleClose,
  Clock,
  Lock,
  Refresh,
  Search,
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
  points: '/api/lc/data-service/lc_check_record_6beil8_st_check_scan_points',
  pending: '/api/lc/data-service/lc_check_record_6beil8_st_check_scan_pending',
  detail: '/api/lc/data-service/lc_check_record_6beil8_st_check_scan_detail',
  confirm: '/api/lc/data-service/lc_check_record_6beil8_st_check_scan_confirm',
  abnormal: '/api/lc/data-service/lc_check_record_6beil8_st_check_scan_abnormal',
  report: '/api/lc/data-service/lc_check_record_6beil8_st_check_scan_report'
};

const typeOptions = ['证件不符', '报到码失效', '缓报需求', '系统操作异常', '退档申请'];

const operatorId = ref('');
const point = ref('');
const points = ref([]);
const kw = ref('');
const page = ref(1);
const total = ref(0);
const pendingRows = ref([]);
const pendingLoading = ref(false);
const pendingError = ref('');
const listSeq = ref(0);
const listBox = ref(null);

const current = ref(null);
const detailLoading = ref(false);
const detailError = ref('');

const scanCode = ref('');
const scanInput = ref(null);
const scanning = ref(false);
const refreshing = ref(false);
const submitting = ref(false);

const confirmOpen = ref(false);
const abnormalOpen = ref(false);
const compareOpen = ref(false);
const abnormalForm = reactive({ type: '证件不符', note: '' });

const lastResult = ref(null);
const dbgTag = computed(() => [pendingRows.value.length, total.value, current.value ? current.value.check_id : 'none', pendingLoading.value ? 1 : 0, detailLoading.value ? 1 : 0, detailError.value ? 'E' : '-'].join('/'));
const receipts = ref([]);

let kwTimer = null;
const detailSeq = ref(0);

const pointPending = computed(() => {
  const hit = points.value.find((p) => p.point_name === point.value);
  return hit ? Number(hit.pending || 0) : 0
});
const allPending = computed(() => points.value.reduce((sum, p) => sum + Number(p.pending || 0), 0));
const dataCutoff = computed(() => {
  let best = '';
  points.value.forEach((p) => {
    if (p.data_cutoff && p.data_cutoff > best) best = p.data_cutoff;
  });
  return best
});
const isOutside = computed(() => !!current.value && Number(current.value.in_point) === 0);
const canConfirm = computed(
  () => !!current.value && current.value.result_name === '待核验' && !isOutside.value && !submitting.value
);

const checklist = computed(() => {
  const row = current.value;
  if (!row) return []
  const linked = Number(row.linked) === 1;
  const status = row.prereg_status_name || '';
  return [
    {
      key: 'code',
      label: '报到码存在',
      tone: row.report_code ? 'ok' : 'wait',
      icon: row.report_code ? CircleCheck : Clock,
      text: row.report_code || '无报到码'
    },
    {
      key: 'name',
      label: '姓名可核对',
      tone: linked ? 'ok' : 'wait',
      icon: linked ? CircleCheck : Warning,
      text: linked ? '已关联填报单' : '未关联填报单'
    },
    {
      key: 'idcard',
      label: '证件后四位',
      tone: row.id_last4 ? 'ok' : 'wait',
      icon: row.id_last4 ? Aim : Clock,
      text: row.id_last4 ? '****' + row.id_last4 : '未登记证件号'
    },
    {
      key: 'status',
      label: '填报状态',
      tone: status === '待填报' || !status ? 'warn' : 'ok',
      icon: status === '待填报' || !status ? Warning : CircleCheck,
      text: status === '待填报' || !status ? '填报未提交' : status
    }
  ]
});

function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}
function totalOf(data, list) {
  if (data && data.total !== undefined && data.total !== null) return Number(data.total) || 0
  return list.length
}
async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}
function maskPhone(value) {
  if (!value) return '—'
  const text = String(value);
  if (text.length < 7) return text
  return text.slice(0, 3) + '****' + text.slice(-4)
}
function genId() {
  return String(Date.now()) + String(Math.floor(Math.random() * 100000)).padStart(5, '0')
}
function genAbnormalNo() {
  const now = new Date();
  const pad = (n) => (n < 10 ? '0' + n : String(n));
  return (
    'YC' +
    now.getFullYear() +
    pad(now.getMonth() + 1) +
    pad(now.getDate()) +
    pad(now.getHours()) +
    pad(now.getMinutes()) +
    pad(now.getSeconds()) +
    String(Math.floor(Math.random() * 900) + 100)
  )
}
function nowText() {
  const d = new Date();
  const pad = (n) => (n < 10 ? '0' + n : String(n));
  return (
    d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
    ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
  )
}
function statusTone(name) {
  if (name === '已确认') return 'scs-tag--ok'
  if (name === '已退回') return 'scs-tag--warn'
  if (name === '待填报') return 'scs-tag--wait'
  return 'scs-tag--info'
}
function bootParams() {
  const out = { id: '', code: '' };
  try {
    if (typeof window !== 'undefined') {
      const search = window.location.search || '';
      const query = new URLSearchParams(search);
      out.id = query.get('id') || query.get('checkId') || '';
      out.code = query.get('report_code') || query.get('code') || '';
    }
  } catch (e) {
    out.id = '';
    out.code = '';
  }
  return out
}
function pushReceipt(tone, row, no, title) {
  const item = {
    tone,
    title,
    name: row.student_name || '未关联填报单',
    no: no || '—',
    point: point.value || row.point_name || '—',
    time: nowText()
  };
  lastResult.value = item;
  receipts.value.unshift(item);
  receipts.value = receipts.value.slice(0, 3);
}
function copyCode() {
  const text = (current.value && current.value.report_code) || '';
  if (!text) return
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
      ElMessage.success('报到码已复制');
      return
    }
  } catch (e) {
    /* 降级到提示 */
  }
  ElMessage.info('报到码：' + text);
}

async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const data = (res && (res.data || res.user)) || {};
    const user = data.user || data;
    operatorId.value = String(user.userId || user.user_id || data.userId || '') || '';
  } catch (e) {
    operatorId.value = '';
  }
}

async function loadPoints() {
  try {
    const data = await callService(API.points, {});
    points.value = rowsOf(data).map((p) => ({
      point_name: p.point_name,
      pending: Number(p.pending || 0),
      passed: Number(p.passed || 0),
      abnormal: Number(p.abnormal || 0),
      data_cutoff: p.data_cutoff || ''
    }));
    if (!point.value && points.value.length) {
      const busiest = points.value.slice().sort((a, b) => b.pending - a.pending)[0];
      point.value = busiest.point_name;
    }
  } catch (e) {
    points.value = [];
  }
}

async function loadPending(target) {
  const seq = ++listSeq.value;
  pendingLoading.value = true;
  pendingError.value = '';
  try {
    const data = await callService(API.pending, {
      point: point.value || '',
      kw: kw.value || '',
      page: target || page.value,
      perPage
    });
    if (seq !== listSeq.value) return
    const rows = rowsOf(data);
    pendingRows.value = rows;
    total.value = totalOf(data, rows);
    page.value = target || page.value;
  } catch (e) {
    if (seq !== listSeq.value) return
    pendingRows.value = [];
    total.value = 0;
    pendingError.value = (e && e.message) || '名单加载失败';
  } finally {
    if (seq === listSeq.value) pendingLoading.value = false;
  }
}

async function loadDetail(payload) {
  const seq = ++detailSeq.value;
  detailLoading.value = true;
  detailError.value = '';
  try {
    const data = await callService(API.detail, {
      id: payload && payload.id ? payload.id : '',
      code: payload && payload.code ? payload.code : '',
      point: point.value || ''
    });
    if (seq !== detailSeq.value) return []
    const rows = rowsOf(data);
    current.value = rows.length ? rows[0] : null;
    return rows
  } catch (e) {
    if (seq !== detailSeq.value) return []
    detailError.value = (e && e.message) || '比对信息加载失败';
    return []
  } finally {
    if (seq === detailSeq.value) detailLoading.value = false;
  }
}

function scrollCardIntoView(id) {
  nextTick(() => {
    const nodes = listBox.value ? listBox.value.querySelectorAll('.scs-card') : [];
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      if (node && node.getAttribute('data-id') === String(id)) {
        if (node.scrollIntoView) node.scrollIntoView({ block: 'nearest' });
        return
      }
    }
  });
}

async function pickRow(row) {
  if (!row) return
  console.log('[scs] pickRow', row.id, row.report_code);
  const seq = ++detailSeq.value;
  detailLoading.value = true;
  detailError.value = '';
  try {
    const data = await callService(API.detail, { id: row.id, code: '', point: point.value || '' });
    if (seq !== detailSeq.value) return
    const rows = rowsOf(data);
    console.log('[scs] pickRow rows', rows.length, JSON.stringify(data).slice(0,120));
    current.value = rows.length ? rows[0] : null;
  } catch (e) {
    if (seq !== detailSeq.value) return
    console.log('[scs] pickRow err', e && e.message);
    detailError.value = (e && e.message) || '比对信息加载失败';
  } finally {
    if (seq === detailSeq.value) detailLoading.value = false;
  }
}

async function focusHit(row) {
  current.value = row;
  const inList = pendingRows.value.some((r) => String(r.id) === String(row.check_id));
  if (inList) {
    scrollCardIntoView(row.check_id);
    return
  }
  kw.value = row.report_code || row.check_no || '';
  page.value = 1;
  await loadPending(1);
  const again = pendingRows.value.some((r) => String(r.id) === String(row.check_id));
  if (again) scrollCardIntoView(row.check_id);
}

async function onScan() {
  const code = scanCode.value.trim();
  if (!code) {
    ElMessage.warning('请扫入或输入报到码后再回车');
    return
  }
  if (scanning.value) return
  scanning.value = true;
  try {
    const data = await callService(API.detail, { id: '', code, point: point.value || '' });
    const rows = rowsOf(data);
    if (!rows.length) {
      ElMessage.warning('未命中报到码，未写入任何记录');
      current.value = null;
      return
    }
    await focusHit(rows[0]);
    if (Number(rows[0].in_point) === 0) {
      ElMessage.warning('该生不在本点位待核验名单，仅供比对');
    } else {
      ElMessage.success('已定位：' + (rows[0].student_name || rows[0].report_code || ''));
    }
  } catch (e) {
    ElMessage.error('扫码查询失败：' + ((e && e.message) || ''));
  } finally {
    scanning.value = false;
    nextTick(() => {
      if (scanInput.value && scanInput.value.select) scanInput.value.select();
    });
  }
}

function clearScan() {
  scanCode.value = '';
  if (scanInput.value && scanInput.value.focus) scanInput.value.focus();
}

function onKwInput() {
  if (kwTimer) clearTimeout(kwTimer);
  kwTimer = setTimeout(() => {
    page.value = 1;
    loadPending(1);
  }, 300);
}

function clearKw() {
  kw.value = '';
  page.value = 1;
  loadPending(1);
}

function onPage(target) {
  page.value = target;
  loadPending(target);
}

async function onPointChange() {
  if (abnormalOpen.value && abnormalForm.note.trim()) {
    try {
      await ElMessageBox.confirm('切换报到点将丢弃已填写的异常说明，是否继续？', '切换报到点', {
        confirmButtonText: '继续切换',
        cancelButtonText: '留在本点位',
        type: 'warning'
      });
    } catch (e) {
      return
    }
  }
  abnormalOpen.value = false;
  kw.value = '';
  page.value = 1;
  current.value = null;
  await loadPending(1);
  if (pendingRows.value.length) {
    await pickRow(pendingRows.value[0]);
  }
  ElMessage.success('已切换到 ' + (point.value || '—'));
}

function clearSelection() {
  current.value = null;
  detailError.value = '';
  scanCode.value = '';
}

async function reloadDetail() {
  if (!current.value) return
  await loadDetail({ id: current.value.check_id });
}

function openConfirm() {
  if (!canConfirm.value) return
  confirmOpen.value = true;
}

function openAbnormal() {
  if (!canConfirm.value) return
  abnormalForm.type = '证件不符';
  abnormalForm.note = '';
  abnormalOpen.value = true;
}

function openCompare() {
  if (!current.value) return
  compareOpen.value = true;
}

async function afterWrite(keepCurrent) {
  await loadPoints();
  if (!point.value && points.value.length) point.value = points.value[0].point_name;
  await loadPending(page.value);
  if (!pendingRows.value.length && total.value > 0 && page.value > 1) {
    page.value -= 1;
    await loadPending(page.value);
  }
  if (!keepCurrent) {
    if (pendingRows.value.length) {
      await pickRow(pendingRows.value[0]);
    } else {
      current.value = null;
    }
  }
}

async function doConfirm() {
  if (!current.value || submitting.value) return
  submitting.value = true;
  try {
    const res = await callService(API.confirm, {
      id: current.value.check_id,
      uid: operatorId.value || '1',
      point: point.value || ''
    });
    const affected = Number(res || 0);
    confirmOpen.value = false;
    if (affected > 0) {
      pushReceipt('ok', current.value, current.value.check_no, '已核验');
      ElMessage.success('已确认现场报到，该生已移出待核验名单');
      scanCode.value = '';
      await afterWrite(false);
    } else {
      ElMessage.warning('该条已核验或已异常，名单已刷新');
      await afterWrite(true);
    }
  } catch (e) {
    ElMessage.error('确认失败：' + ((e && e.message) || ''));
  } finally {
    submitting.value = false;
  }
}

async function doAbnormal() {
  if (!current.value || submitting.value) return
  const note = abnormalForm.note.trim();
  if (note.length < 5) {
    ElMessage.warning('异常说明不少于 5 个字');
    return
  }
  submitting.value = true;
  const snapshot = current.value;
  const no = genAbnormalNo();
  try {
    const res = await callService(API.abnormal, {
      id: snapshot.check_id,
      uid: operatorId.value || '1',
      point: point.value || '',
      note,
      remark: '现场'
    });
    const affected = Number(res || 0);
    if (affected <= 0) {
      abnormalOpen.value = false;
      ElMessage.warning('该条已核验或已异常，未写入异常结论，名单已刷新');
      await afterWrite(true);
      return
    }
    try {
      const reported = await callService(API.report, {
        id: genId(),
        no,
        otype: abnormalForm.type,
        note,
        uid: operatorId.value || '1',
        code: snapshot.report_code || ''
      });
      if (Number(reported || 0) > 0) {
        ElMessage.success('异常结论已写入，转办单 ' + no + ' 已生成');
      } else {
        ElMessage.warning('异常结论已写入，转办单未生成（单号 ' + no + '），可重试');
      }
    } catch (e) {
      ElMessage.warning('异常结论已写入，转办单未生成（单号 ' + no + '），可重试');
    }
    abnormalOpen.value = false;
    pushReceipt('danger', snapshot, no, '异常');
    scanCode.value = '';
    await afterWrite(false);
  } catch (e) {
    ElMessage.error('异常登记失败：' + ((e && e.message) || ''));
  } finally {
    submitting.value = false;
  }
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadPoints();
    await loadPending(page.value);
    if (current.value) await loadDetail({ id: current.value.check_id });
    else if (pendingRows.value.length) await pickRow(pendingRows.value[0]);
    total.value = totalOf({ total: total.value }, pendingRows.value);
    if (!total.value && pendingRows.value.length) total.value = pendingRows.value.length;
  } finally {
    refreshing.value = false;
  }
}

async function bootSelect() {
  const boot = bootParams();
  if (boot.id || boot.code) {
    const rows = await loadDetail({ id: boot.id, code: boot.code });
    if (rows.length) {
      const hit = rows[0];
      if (hit.point_name) {
        point.value = hit.point_name;
        await loadPoints();
        point.value = hit.point_name;
      }
      if (boot.code) scanCode.value = boot.code;
      await loadPending(1);
      await focusHit(hit);
      return
    }
  }
  await loadPending(1);
  if (pendingRows.value.length) await pickRow(pendingRows.value[0]);
}

onMounted(async () => {
  console.log('[scs] mounted');
  await loadOperator();
  await loadPoints();
  if (!point.value && points.value.length) point.value = points.value[0].point_name;
  await bootSelect();
  nextTick(() => {
    if (scanInput.value && scanInput.value.focus) scanInput.value.focus();
  });
});

onBeforeUnmount(() => {
  if (kwTimer) clearTimeout(kwTimer);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");

  return (openBlock(), createElementBlock("div", {
    class: "scs",
    "data-page-archetype": "A3",
    "data-dbg": dbgTag.value
  }, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[12] || (_cache[12] = createElementVNode("span", { class: "scs-top__cap" }, "报到点", -1)),
        createVNode(_component_el_select, {
          modelValue: point.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((point).value = $event)),
          size: "small",
          class: "scs-select",
          onChange: onPointChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(points.value, (p) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: p.point_name,
                value: p.point_name,
                label: p.point_name + ' · ' + p.pending + ' 待核'
              }, null, 8, ["value", "label"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", {
        class: normalizeClass(["scs-scan", { 'is-busy': scanning.value }])
      }, [
        createVNode(_component_el_icon, { class: "scs-scan__icon" }, {
          default: withCtx(() => [
            createVNode(unref(Aim))
          ]),
          _: 1
        }),
        withDirectives(createElementVNode("input", {
          ref_key: "scanInput",
          ref: scanInput,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((scanCode).value = $event)),
          class: "scs-scan__input",
          type: "text",
          autocomplete: "off",
          placeholder: "扫报到码或输入后回车定位",
          "aria-label": "扫码或输码",
          onKeyup: withKeys(onScan, ["enter"])
        }, null, 544), [
          [vModelText, scanCode.value]
        ]),
        createElementVNode("button", {
          type: "button",
          class: "scs-scan__clear",
          disabled: !scanCode.value,
          onClick: clearScan
        }, "清除", 8, _hoisted_4)
      ], 2),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, [
          _cache[13] || (_cache[13] = createTextVNode("本点位 ", -1)),
          createElementVNode("b", null, toDisplayString(pointPending.value), 1),
          _cache[14] || (_cache[14] = createTextVNode(" 条", -1))
        ]),
        createElementVNode("span", _hoisted_7, [
          _cache[15] || (_cache[15] = createTextVNode("全部 ", -1)),
          createElementVNode("b", null, toDisplayString(allPending.value), 1),
          _cache[16] || (_cache[16] = createTextVNode(" 条", -1))
        ]),
        createElementVNode("span", _hoisted_8, [
          _cache[17] || (_cache[17] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(dataCutoff.value || '—'), 1)
        ]),
        createElementVNode("button", {
          type: "button",
          class: "scs-btn scs-btn--primary",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createVNode(_component_el_icon, {
            class: normalizeClass({ 'is-spin': refreshing.value })
          }, {
            default: withCtx(() => [
              createVNode(unref(Refresh))
            ]),
            _: 1
          }, 8, ["class"]),
          _cache[18] || (_cache[18] = createElementVNode("span", null, "刷新", -1))
        ], 8, _hoisted_9)
      ])
    ]),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("aside", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "scs-col__title" }, "待核验名单", -1)),
          createElementVNode("span", _hoisted_13, toDisplayString(total.value) + " 条", 1)
        ]),
        createElementVNode("div", _hoisted_14, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Search))
            ]),
            _: 1
          }),
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((kw).value = $event)),
            type: "text",
            placeholder: "报到码 / 姓名 / 学院",
            "aria-label": "检索待核验名单",
            onInput: onKwInput
          }, null, 544), [
            [vModelText, kw.value]
          ]),
          (kw.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "scs-search__clear",
                onClick: clearKw
              }, "×"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", {
          ref_key: "listBox",
          ref: listBox,
          class: "scs-list"
        }, [
          (pendingLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "scs-skel__row"
                  })
                }), 64))
              ]))
            : (pendingError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  createVNode(_component_el_icon, { class: "scs-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[20] || (_cache[20] = createElementVNode("p", { class: "scs-state__main" }, "名单加载失败", -1)),
                  createElementVNode("p", _hoisted_17, toDisplayString(pendingError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "scs-btn",
                    onClick: _cache[3] || (_cache[3] = $event => (loadPending(page.value)))
                  }, "重试")
                ]))
              : (!pendingRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    createVNode(_component_el_icon, { class: "scs-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Clock))
                      ]),
                      _: 1
                    }),
                    _cache[21] || (_cache[21] = createElementVNode("p", { class: "scs-state__main" }, "该点位暂无待核验新生", -1)),
                    _cache[22] || (_cache[22] = createElementVNode("p", { class: "scs-state__sub" }, "可切换报到点或清除检索条件后再看", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "scs-btn",
                      onClick: refreshAll
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_19, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pendingRows.value, (r) => {
                      return (openBlock(), createElementBlock("button", {
                        key: r.id,
                        "data-id": r.id,
                        type: "button",
                        class: normalizeClass(["scs-card", { 'is-on': current.value && String(current.value.check_id) === String(r.id), 'is-out': Number(r.linked) === 0 }]),
                        onClick: $event => (pickRow(r))
                      }, [
                        createElementVNode("div", _hoisted_21, [
                          createElementVNode("span", _hoisted_22, toDisplayString(r.report_code || '—'), 1),
                          createElementVNode("span", _hoisted_23, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(Clock))
                              ]),
                              _: 1
                            }),
                            _cache[23] || (_cache[23] = createTextVNode("待核验", -1))
                          ])
                        ]),
                        createElementVNode("div", _hoisted_24, [
                          createTextVNode(toDisplayString(r.student_name || '未关联填报单') + " ", 1),
                          createElementVNode("span", _hoisted_25, toDisplayString(r.college_name || '—'), 1)
                        ]),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("span", null, toDisplayString(r.check_point), 1),
                          createElementVNode("span", _hoisted_27, toDisplayString(r.check_time), 1)
                        ])
                      ], 10, _hoisted_20))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("div", _hoisted_28, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            total: total.value,
            "page-size": perPage,
            "current-page": page.value,
            onCurrentChange: onPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "scs-panel__title" }, "身份比对", -1)),
            createElementVNode("div", _hoisted_32, [
              createElementVNode("button", {
                type: "button",
                class: "scs-link",
                disabled: !current.value,
                onClick: openCompare
              }, "查看完整填报", 8, _hoisted_33),
              createElementVNode("button", {
                type: "button",
                class: "scs-link",
                disabled: !current.value || detailLoading.value,
                onClick: reloadDetail
              }, "重新比对", 8, _hoisted_34)
            ])
          ]),
          (detailLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_35, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "scs-skel__row"
                  })
                }), 64))
              ]))
            : (detailError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_36, [
                  createVNode(_component_el_icon, { class: "scs-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[25] || (_cache[25] = createElementVNode("p", { class: "scs-state__main" }, "比对信息加载失败", -1)),
                  createElementVNode("p", _hoisted_37, toDisplayString(detailError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "scs-btn",
                    onClick: reloadDetail
                  }, "重试")
                ]))
              : (!current.value)
                ? (openBlock(), createElementBlock("div", _hoisted_38, [
                    createVNode(_component_el_icon, { class: "scs-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Search))
                      ]),
                      _: 1
                    }),
                    _cache[26] || (_cache[26] = createElementVNode("p", { class: "scs-state__main" }, "请先在左侧选择一名新生或扫码", -1)),
                    _cache[27] || (_cache[27] = createElementVNode("p", { class: "scs-state__sub" }, "选中后这里显示姓名、报到码、证件后四位与 4 项校验", -1))
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", _hoisted_39, [
                      createElementVNode("div", _hoisted_40, [
                        createElementVNode("span", _hoisted_41, toDisplayString(current.value.student_name || '未关联填报单'), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["scs-tag", statusTone(current.value.prereg_status_name)])
                        }, toDisplayString(current.value.prereg_status_name || '未填报'), 3)
                      ]),
                      createElementVNode("div", _hoisted_42, [
                        _cache[28] || (_cache[28] = createElementVNode("span", { class: "scs-id__label" }, "报到码", -1)),
                        createElementVNode("b", null, toDisplayString(current.value.report_code || '—'), 1),
                        (current.value.report_code)
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "scs-link",
                              onClick: copyCode
                            }, "复制"))
                          : createCommentVNode("", true)
                      ])
                    ]),
                    createVNode(_component_el_descriptions, {
                      column: 3,
                      border: "",
                      size: "small",
                      class: "scs-desc"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_descriptions_item, { label: "证件后四位" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.id_last4 ? '****' + current.value.id_last4 : '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "考生号" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.exam_no || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "录取学院" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.college_name || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "联系电话" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(maskPhone(current.value.contact_phone)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "预计到校" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.arrive_time || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "交通方式" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.transport_name || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "核验点" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.point_name || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "核验方式" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.way_name || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_descriptions_item, { label: "记录编号" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(current.value.check_no || '—'), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createElementVNode("div", _hoisted_43, [
                      _cache[29] || (_cache[29] = createElementVNode("div", { class: "scs-check__cap" }, "比对校验", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(checklist.value, (item) => {
                        return (openBlock(), createElementBlock("div", {
                          key: item.key,
                          class: normalizeClass(["scs-check__item", 'is-' + item.tone])
                        }, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              (openBlock(), createBlock(resolveDynamicComponent(item.icon)))
                            ]),
                            _: 2
                          }, 1024),
                          createElementVNode("span", _hoisted_44, toDisplayString(item.label), 1),
                          createElementVNode("em", _hoisted_45, toDisplayString(item.text), 1)
                        ], 2))
                      }), 128))
                    ]),
                    (isOutside.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_46, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(Warning))
                            ]),
                            _: 1
                          }),
                          createElementVNode("span", null, "不在本点位待核验名单：当前报到点 " + toDisplayString(point.value || '未选') + "，该记录核验点为 " + toDisplayString(current.value.point_name || '—'), 1)
                        ]))
                      : createCommentVNode("", true)
                  ], 64))
        ]),
        createElementVNode("div", _hoisted_47, [
          _cache[32] || (_cache[32] = createElementVNode("div", { class: "scs-panel__head" }, [
            createElementVNode("span", { class: "scs-panel__title" }, "核验结论"),
            createElementVNode("span", { class: "scs-panel__hint" }, "确认后该生移出待核验名单")
          ], -1)),
          createElementVNode("div", _hoisted_48, [
            createElementVNode("button", {
              type: "button",
              class: "scs-btn scs-btn--primary scs-btn--lg",
              disabled: !canConfirm.value,
              onClick: openConfirm
            }, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleCheck))
                ]),
                _: 1
              }),
              _cache[30] || (_cache[30] = createElementVNode("span", null, "确认现场报到", -1))
            ], 8, _hoisted_49),
            createElementVNode("button", {
              type: "button",
              class: "scs-btn scs-btn--danger scs-btn--lg",
              disabled: !canConfirm.value,
              onClick: openAbnormal
            }, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              _cache[31] || (_cache[31] = createElementVNode("span", null, "登记异常", -1))
            ], 8, _hoisted_50),
            createElementVNode("button", {
              type: "button",
              class: "scs-btn",
              disabled: !current.value,
              onClick: clearSelection
            }, "清空选择", 8, _hoisted_51)
          ]),
          (!canConfirm.value && current.value)
            ? (openBlock(), createElementBlock("div", _hoisted_52, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Lock))
                  ]),
                  _: 1
                }),
                (current.value.result_name !== '待核验')
                  ? (openBlock(), createElementBlock("span", _hoisted_53, "该记录已是「" + toDisplayString(current.value.result_name) + "」，不可重复办理", 1))
                  : (isOutside.value)
                    ? (openBlock(), createElementBlock("span", _hoisted_54, "不在本点位待核验名单，不可在此办理"))
                    : (openBlock(), createElementBlock("span", _hoisted_55, "提交中，请稍候"))
              ]))
            : createCommentVNode("", true),
          (lastResult.value)
            ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: normalizeClass(["scs-receipt", 'is-' + lastResult.value.tone])
              }, [
                createElementVNode("div", _hoisted_56, [
                  createElementVNode("b", null, toDisplayString(lastResult.value.title), 1),
                  createElementVNode("span", null, toDisplayString(lastResult.value.name), 1),
                  createElementVNode("span", _hoisted_57, toDisplayString(lastResult.value.no), 1)
                ]),
                createElementVNode("div", _hoisted_58, [
                  createElementVNode("span", null, toDisplayString(lastResult.value.point), 1),
                  createElementVNode("span", null, toDisplayString(lastResult.value.time), 1)
                ])
              ], 2))
            : createCommentVNode("", true)
        ]),
        (receipts.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_59, [
              _cache[34] || (_cache[34] = createElementVNode("div", { class: "scs-panel__head" }, [
                createElementVNode("span", { class: "scs-panel__title" }, "本次办理回执"),
                createElementVNode("span", { class: "scs-panel__hint" }, "仅本页内存，刷新即清空")
              ], -1)),
              createElementVNode("ul", _hoisted_60, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(receipts.value, (r, i) => {
                  return (openBlock(), createElementBlock("li", {
                    key: i,
                    class: normalizeClass(["scs-log__row", 'is-' + r.tone])
                  }, [
                    _cache[33] || (_cache[33] = createElementVNode("span", { class: "scs-log__dot" }, null, -1)),
                    createElementVNode("span", _hoisted_61, toDisplayString(r.name), 1),
                    createElementVNode("span", _hoisted_62, toDisplayString(r.title), 1),
                    createElementVNode("span", _hoisted_63, toDisplayString(r.no), 1),
                    createElementVNode("span", _hoisted_64, toDisplayString(r.time), 1)
                  ], 2))
                }), 128))
              ])
            ]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((confirmOpen).value = $event)),
      title: "确认现场报到",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      class: "scs-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "scs-btn",
          disabled: submitting.value,
          onClick: _cache[4] || (_cache[4] = $event => (confirmOpen.value = false))
        }, "取消", 8, _hoisted_65),
        createElementVNode("button", {
          type: "button",
          class: "scs-btn scs-btn--primary",
          disabled: submitting.value,
          onClick: doConfirm
        }, [
          (submitting.value)
            ? (openBlock(), createBlock(_component_el_icon, {
                key: 0,
                class: "is-spin"
              }, {
                default: withCtx(() => [
                  createVNode(unref(Refresh))
                ]),
                _: 1
              }))
            : createCommentVNode("", true),
          createElementVNode("span", null, toDisplayString(submitting.value ? '提交中' : '确认办理'), 1)
        ], 8, _hoisted_66)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "姓名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(current.value ? current.value.student_name || '未关联填报单' : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "报到码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(current.value ? current.value.report_code || '—' : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "证件后四位" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(current.value && current.value.id_last4 ? '****' + current.value.id_last4 : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "核验点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(point.value || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[35] || (_cache[35] = createElementVNode("div", { class: "scs-dialog__tip" }, [
          createElementVNode("p", null, [
            createTextVNode("确认后该生将"),
            createElementVNode("b", null, "移出待核验名单"),
            createTextVNode("，并写入核验结论「已核验」、方式「扫码核验」与当前时间。")
          ]),
          createElementVNode("p", { class: "scs-dialog__warn" }, "该动作不可逆，如需更正请到记录页签核对。")
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: abnormalOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((abnormalOpen).value = $event)),
      title: "登记异常并转办",
      width: "640px",
      "align-center": "",
      "append-to-body": "",
      class: "scs-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "scs-btn",
          disabled: submitting.value,
          onClick: _cache[8] || (_cache[8] = $event => (abnormalOpen.value = false))
        }, "取消", 8, _hoisted_68),
        createElementVNode("button", {
          type: "button",
          class: "scs-btn scs-btn--danger",
          disabled: submitting.value || abnormalForm.note.trim().length < 5,
          onClick: doAbnormal
        }, [
          (submitting.value)
            ? (openBlock(), createBlock(_component_el_icon, {
                key: 0,
                class: "is-spin"
              }, {
                default: withCtx(() => [
                  createVNode(unref(Refresh))
                ]),
                _: 1
              }))
            : createCommentVNode("", true),
          createElementVNode("span", null, toDisplayString(submitting.value ? '提交中' : '提交异常并转办'), 1)
        ], 8, _hoisted_69)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: abnormalForm,
          "label-width": "96px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "异常类型",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: abnormalForm.type,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((abnormalForm.type) = $event)),
                  placeholder: "请选择异常类型"
                }, {
                  default: withCtx(() => [
                    (openBlock(), createElementBlock(Fragment, null, renderList(typeOptions, (t) => {
                      return createVNode(_component_el_option, {
                        key: t,
                        label: t,
                        value: t
                      }, null, 8, ["label", "value"])
                    }), 64))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "异常说明",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: abnormalForm.note,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((abnormalForm.note) = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "写清现场比对不一致的具体情况（不少于 5 个字）"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "比对摘要" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_67, toDisplayString(current.value ? (current.value.student_name || '未关联填报单') + ' · ' + (current.value.report_code || '—') + ' · ' + (current.value.check_no || '—') : '—'), 1)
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
      modelValue: compareOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((compareOpen).value = $event)),
      title: "完整填报信息",
      width: "680px",
      "align-center": "",
      "append-to-body": "",
      class: "scs-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "scs-btn",
          onClick: _cache[10] || (_cache[10] = $event => (compareOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        (current.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: "",
              size: "small"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "姓名" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.student_name || '未关联填报单'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "填报编号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.prereg_no || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "报到码" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.report_code || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "考生号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.exam_no || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "证件后四位" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.id_last4 ? '****' + current.value.id_last4 : '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "录取学院" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.college_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "填报状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.prereg_status_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "联系电话" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(maskPhone(current.value.contact_phone)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "预计到校" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.arrive_time || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "交通方式" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.transport_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "核验记录" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.check_no || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "核验结论" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(current.value.result_name || '—'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (current.value && current.value.abnormal_desc)
          ? (openBlock(), createElementBlock("p", _hoisted_70, "异常说明：" + toDisplayString(current.value.abnormal_desc), 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 8, _hoisted_1))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-def822de"]]);

export { Page, Page as default };
