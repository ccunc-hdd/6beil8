const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, normalizeClass, toDisplayString, unref, createCommentVNode, createTextVNode, resolveDynamicComponent, normalizeStyle, withDirectives, vShow  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smr",
  "data-page-archetype": "A11"
};
const _hoisted_2 = {
  class: "smr-bar",
  "aria-label": "报到单工具栏"
};
const _hoisted_3 = { class: "smr-bar__left" };
const _hoisted_4 = ["title", "disabled"];
const _hoisted_5 = { class: "smr-code__val" };
const _hoisted_6 = { class: "smr-bar__right" };
const _hoisted_7 = { class: "smr-bar__clock" };
const _hoisted_8 = {
  class: "smr-kpis",
  "aria-label": "报到口径"
};
const _hoisted_9 = { class: "smr-kpi__icon" };
const _hoisted_10 = { class: "smr-kpi__num" };
const _hoisted_11 = { class: "smr-kpi__label" };
const _hoisted_12 = { class: "smr-kpi__sub" };
const _hoisted_13 = {
  class: "smr-steps",
  "aria-label": "五环节进度"
};
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "smr-step__time" };
const _hoisted_16 = { class: "smr-steps__foot" };
const _hoisted_17 = { class: "smr-progress" };
const _hoisted_18 = { class: "smr-progress__track" };
const _hoisted_19 = { class: "smr-progress__cap" };
const _hoisted_20 = { class: "smr-steps__next" };
const _hoisted_21 = {
  class: "smr-main",
  "aria-label": "当前环节办理"
};
const _hoisted_22 = { class: "smr-main__body" };
const _hoisted_23 = {
  key: 0,
  class: "smr-skel"
};
const _hoisted_24 = {
  key: 1,
  class: "smr-state smr-state--error"
};
const _hoisted_25 = { class: "smr-state__sub" };
const _hoisted_26 = {
  key: 2,
  class: "smr-state smr-state--empty"
};
const _hoisted_27 = {
  key: 0,
  class: "smr-card"
};
const _hoisted_28 = { class: "smr-card__head" };
const _hoisted_29 = { class: "smr-card__ops" };
const _hoisted_30 = {
  key: 0,
  class: "smr-banner"
};
const _hoisted_31 = { class: "smr-form__grid" };
const _hoisted_32 = { class: "smr-card__foot" };
const _hoisted_33 = { class: "smr-card__btns" };
const _hoisted_34 = {
  key: 1,
  class: "smr-card"
};
const _hoisted_35 = { class: "smr-card__head" };
const _hoisted_36 = { class: "smr-card__meta" };
const _hoisted_37 = {
  key: 0,
  class: "smr-return"
};
const _hoisted_38 = {
  key: 1,
  class: "smr-muted"
};
const _hoisted_39 = {
  key: 1,
  class: "smr-state smr-state--empty"
};
const _hoisted_40 = { class: "smr-card__foot" };
const _hoisted_41 = {
  key: 2,
  class: "smr-card"
};
const _hoisted_42 = { class: "smr-card__head" };
const _hoisted_43 = {
  key: 1,
  class: "smr-state smr-state--plain"
};
const _hoisted_44 = { class: "smr-card__foot" };
const _hoisted_45 = { class: "smr-card__btns" };
const _hoisted_46 = {
  key: 3,
  class: "smr-card"
};
const _hoisted_47 = { class: "smr-card__head" };
const _hoisted_48 = { class: "smr-return" };
const _hoisted_49 = {
  key: 1,
  class: "smr-state smr-state--empty"
};
const _hoisted_50 = { class: "smr-card__foot" };
const _hoisted_51 = { class: "smr-card__btns" };
const _hoisted_52 = {
  key: 4,
  class: "smr-card"
};
const _hoisted_53 = { class: "smr-card__head" };
const _hoisted_54 = {
  key: 1,
  class: "smr-state smr-state--empty"
};
const _hoisted_55 = { class: "smr-conclusion__text" };
const _hoisted_56 = { class: "smr-conclusion__title" };
const _hoisted_57 = { class: "smr-conclusion__sub" };
const _hoisted_58 = { class: "smr-card__foot" };
const _hoisted_59 = { class: "smr-main__side" };
const _hoisted_60 = { class: "smr-side__title" };
const _hoisted_61 = { class: "smr-side__desc" };
const _hoisted_62 = { class: "smr-side__list" };
const _hoisted_63 = { class: "smr-side__list" };
const _hoisted_64 = { class: "smr-slip__head" };
const _hoisted_65 = { class: "smr-slip__meta" };
const _hoisted_66 = { class: "smr-slip__ops" };
const _hoisted_67 = { class: "smr-slip__body" };
const _hoisted_68 = {
  key: 0,
  class: "smr-stable"
};
const _hoisted_69 = ["title"];
const _hoisted_70 = {
  key: 1,
  class: "smr-state smr-state--empty smr-state--inline"
};
const _hoisted_71 = {
  class: "smr-orders",
  "aria-label": "我的报到记录"
};
const _hoisted_72 = { class: "smr-orders__head" };
const _hoisted_73 = { class: "smr-orders__total" };
const _hoisted_74 = { class: "smr-orders__body" };
const _hoisted_75 = {
  key: 1,
  class: "smr-state smr-state--empty smr-state--inline"
};
const _hoisted_76 = { class: "smr-state__title" };
const _hoisted_77 = { class: "smr-state__sub" };
const _hoisted_78 = { class: "smr-checks" };
const _hoisted_79 = ["onClick"];
const _hoisted_80 = { class: "smr-checks__label" };
const _hoisted_81 = { class: "smr-checks__val" };
const _hoisted_82 = { class: "smr-dl" };
const _hoisted_83 = { class: "smr-dl__file" };
const _hoisted_84 = { class: "smr-dialog__body" };
const _hoisted_85 = { class: "smr-return" };
const _hoisted_86 = { class: "smr-dialog__body" };
const PER_PAGE = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { CircleCheck,
  CircleClose,
  Clock,
  Document,
  DocumentCopy,
  Download,
  Files,
  Loading,
  Refresh,
  Remove,
  Search,
  Tickets,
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
  counts: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_counts',
  orders: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_orders',
  progress: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_progress',
  slip: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_slip',
  materials: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_materials',
  fee: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_fee',
  checkinfo: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_checkinfo',
  checkin: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_checkin',
  saveDraft: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_save_draft',
  submit: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_submit',
  resubmit: '/api/lc/data-service/lc_prereg_6beil8_st_my_report_resubmit',
  bind: '/lowCode/data/relations/bind'
};

const REQUIRED_KEYS = ['student_name', 'exam_no', 'id_card', 'college_name', 'contact_phone', 'arrive_time', 'transport_type'];

const operatorId = ref('');
const updatedAt = ref('');
const refreshing = ref(false);

const counts = reactive({ total: 0, draft: 0, submitted: 0, confirmed: 0, material_back: 0, checkin_done: 0 });
const orders = ref([]);
const orderTotal = ref(0);
const orderPage = ref(1);
const perPage = PER_PAGE;
const keyword = ref('');
const statusFilter = ref('');
const statusOptions = ref([]);
const ordersLoading = ref(false);
const selectedId = ref('');

const progress = reactive({
  id: '',
  prereg_no: '',
  student_name: '',
  exam_no: '',
  id_card_tail: '',
  college_name: '',
  contact_phone: '',
  arrive_time: '',
  transport_type: '',
  transport_type_name: '',
  report_code: '',
  prereg_status: '',
  prereg_status_name: '',
  submit_time: '',
  step1_state: 0,
  step2_state: 0,
  step3_state: 0,
  step4_state: 0,
  step5_state: 0,
  material_count: 0,
  material_back_count: 0,
  step5_room: '',
  step5_status_name: '',
  next_action: ''
});

const slipRows = ref([]);
const bannerReason = ref('');
const slipFolded = ref(true);
const materials = ref([]);
const fee = ref({});
const check = ref({});
const checkin = ref({});

const activeStep = ref(1);
const viewStep = ref(0);
const mainLoading = ref(false);
const mainError = ref('');
let detailSeq = 0;

const form = reactive({ contact_phone: '', arrive_time: '', transport_type: '' });
const formRef = ref(null);
const saveState = ref('idle');
const savedAt = ref('');
const submitting = ref(false);
const checkOpen = ref(false);
const downloadOpen = ref(false);
const downloading = ref(false);
const codeCopied = ref(false);

const formOpen = ref(false);
const formMode = ref('view');
const resubmitOpen = ref(false);
const resubmitRow = ref({});

const transports = ref([]);

const rules = {
  contact_phone: [
    { required: true, message: '填写联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' }
  ],
  arrive_time: [{ required: true, message: '选择预计到校时间', trigger: 'change' }],
  transport_type: [{ required: true, message: '选择交通方式', trigger: 'change' }]
};

const kpiCards = computed(() => [
  { key: 'total', label: '我的报到单', value: counts.total, tone: 'plain', icon: Tickets, sub: '本人全部填报单' },
  { key: 'draft', label: '待提交', value: counts.draft, tone: 'warn', icon: Warning, sub: '待填报，需补齐 7 项' },
  { key: 'back', label: '材料待补正', value: counts.material_back, tone: 'danger', icon: CircleClose, sub: '含材料退回的报到单' },
  { key: 'in', label: '已入住', value: counts.checkin_done, tone: 'ok', icon: CircleCheck, sub: '入住登记已完成' }
]);

const STEP_META = [
  { key: 'fill', name: '预报到填报', desc: '本人填联系方式、预计到校时间与交通方式，提交后生成报到码。', owner: '报到新生', action: '填 3 项并提交', fail: '7 项必填缺一即阻断' },
  { key: 'material', name: '材料核验', desc: '辅导员按件核验证件与档案材料，退回材料需按原因补传。', owner: '新生辅导员', action: '看结论或补传', fail: '退回原因未补正不可重提' },
  { key: 'fee', name: '缴费核验', desc: '绿色通道与缓缴申请由辅导员初审、财务核定，无申请即全额缴费。', owner: '辅导员 / 财务', action: '看核定结论', fail: '本环节不阻断报到' },
  { key: 'check', name: '现场核验', desc: '到报到点出示报到码，核验员比对证件与本人信息后给结论。', owner: '报到核验员', action: '出示报到码', fail: '异常需到报到点复核' },
  { key: 'checkin', name: '入住登记', desc: '宿管按床位登记入住，登记后本环节完成并回写报到单。', owner: '宿管员', action: '到宿舍登记', fail: '待宿管登记，本页不改床位' }
];

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}

function rowsOf(data) {
  if (Array.isArray(data)) return data
  if (data && Array.isArray(data.rows)) return data.rows
  return []
}

function totalOf(data) {
  if (data && data.total !== undefined) return num(data.total)
  return rowsOf(data).length
}

function normalizeDate(value) {
  const text = String(value || '').replace(/\//g, '-');
  if (!text) return ''
  if (text.length === 16) return text + ':00'
  return text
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

function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
}

const formPath = computed(() => resolvePath('/dynamic/lc_prereg_6beil8/form'));
const materialFormPath = computed(() => resolvePath('/dynamic/lc_material_audit_6beil8/form'));

function statusTone(name) {
  if (name === '已确认') return 'ok'
  if (name === '已提交') return 'info'
  if (name === '已退回') return 'danger'
  return 'warn'
}

function resultTone(name) {
  if (name === '已通过') return 'ok'
  if (name === '已退回') return 'danger'
  return 'warn'
}

function slipTone(name) {
  if (name === '已通过' || name === '已核验' || name === '已登记') return 'ok'
  if (name === '已退回' || name === '异常' || name === '已驳回') return 'danger'
  if (name === '无需办理') return 'mute'
  if (name === '未开始') return 'mute'
  return 'info'
}

function stateMeta(code) {
  if (code === 2) return { tone: 'ok', label: '已完成', icon: CircleCheck, el: 'success' }
  if (code === 1) return { tone: 'info', label: '进行中', icon: Loading, el: 'process' }
  if (code === 3) return { tone: 'danger', label: '异常/退回', icon: CircleClose, el: 'error' }
  if (code === 4) return { tone: 'mute', label: '无需办理', icon: Remove, el: 'wait' }
  return { tone: 'mute', label: '未开始', icon: Clock, el: 'wait' }
}

const steps = computed(() => {
  const codes = [
    progress.step1_state,
    progress.step2_state,
    progress.step3_state,
    progress.step4_state,
    progress.step5_state
  ];
  const slipMap = {};
  slipRows.value.forEach((row) => {
    slipMap[num(row.seq)] = row;
  });
  return STEP_META.map((meta, i) => {
    const code = num(codes[i]);
    const info = stateMeta(code);
    const slip = slipMap[i + 1] || {};
    const startable = code === 1 || code === 2 || code === 3 || code === 4 || i + 1 <= currentStep.value;
    return {
      key: meta.key,
      name: meta.name,
      tone: info.tone,
      icon: info.icon,
      elStatus: info.el,
      stateLabel: info.label,
      time: slip.happen_time || '',
      reachable: startable
    }
  })
});

const currentStep = computed(() => {
  const codes = [
    progress.step1_state,
    progress.step2_state,
    progress.step3_state,
    progress.step4_state,
    progress.step5_state
  ];
  for (let i = 0; i < codes.length; i += 1) {
    const code = num(codes[i]);
    if (code !== 2 && code !== 4) return i + 1
  }
  return 5
});

const doneCount = computed(() => {
  const codes = [
    progress.step1_state,
    progress.step2_state,
    progress.step3_state,
    progress.step4_state,
    progress.step5_state
  ];
  return codes.filter((c) => num(c) === 2 || num(c) === 4).length
});

const donePercent = computed(() => Math.round((doneCount.value / 5) * 100));
const activeIndex = computed(() => Math.max(0, activeStep.value - 1));

const currentStepMeta = computed(() => STEP_META[activeStep.value - 1] || STEP_META[0]);
const materialBackCount = computed(() => materials.value.filter((m) => m.audit_result_name === '已退回').length);
const editable = computed(() => ['待填报', '已退回'].includes(progress.prereg_status_name));
const idCardMask = computed(() => (progress.id_card_tail ? '****' + progress.id_card_tail : '—'));
const reportDone = computed(() => doneCount.value === 5);
const returnReason = computed(() => {
  if (bannerReason.value) return bannerReason.value
  const hit = materials.value.find((m) => m.return_reason);
  return hit ? hit.return_reason : ''
});
const elapsedDays = computed(() => {
  if (!progress.submit_time) return 0
  const start = new Date(progress.submit_time.replace(/-/g, '/'));
  if (Number.isNaN(start.getTime())) return 0
  return Math.max(0, Math.round((Date.now() - start.getTime()) / 86400000))
});

const feeTone = computed(() => {
  if (!fee.value || !fee.value.approve_status_name) return 'mute'
  return slipTone(fee.value.approve_status_name)
});

const checkTone = computed(() => (check.value && check.value.check_result_name ? slipTone(check.value.check_result_name) : 'mute'));
const checkinTone = computed(() =>
  checkin.value && checkin.value.checkin_status_name ? slipTone(checkin.value.checkin_status_name) : 'mute'
);

const saveText = computed(() => {
  if (saveState.value === 'saving') return '保存中…'
  if (saveState.value === 'failed') return '保存失败 · 点击重试'
  if (saveState.value === 'saved') return '已保存 ' + (savedAt.value || '')
  return '未修改'
});
const saveTone = computed(() => (saveState.value === 'failed' ? 'danger' : saveState.value === 'saving' ? 'info' : 'mute'));

const checkItems = computed(() =>
  REQUIRED_KEYS.map((key) => {
    const raw =
      key === 'college_name'
        ? progress.college_name
        : key === 'transport_type'
          ? progress.transport_type_name || progress.transport_type
          : key === 'id_card'
            ? progress.id_card_tail
            : form[key] !== undefined && key !== 'student_name' && key !== 'exam_no'
              ? form[key] || progress[key]
              : progress[key];
    return {
      key,
      label: {
        student_name: '姓名',
        exam_no: '考生号',
        id_card: '身份证号',
        college_name: '录取学院',
        contact_phone: '联系电话',
        arrive_time: '预计到校时间',
        transport_type: '交通方式'
      }[key],
      value: key === 'id_card' ? (progress.id_card_tail ? '已登记（尾号 ' + progress.id_card_tail + '）' : '') : raw,
      ok: Boolean(raw)
    }
  })
);

const canSubmit = computed(() => checkItems.value.every((c) => c.ok));
const downloadName = computed(
  () => '报到单_' + (progress.prereg_no || progress.id || 'unknown') + '_' + new Date().toISOString().slice(0, 10) + '.csv'
);

function orderLabel(row) {
  return (row.prereg_no || '未编号') + ' · ' + (row.student_name || '') + ' · ' + (row.prereg_status_name || '')
}

function orderRowClass({ row }) {
  return row.id === selectedId.value ? 'is-current' : ''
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
    const row = rowsOf(data)[0] || data || {};
    counts.total = num(row.total);
    counts.draft = num(row.draft);
    counts.submitted = num(row.submitted);
    counts.confirmed = num(row.confirmed);
    counts.material_back = num(row.material_back);
    counts.checkin_done = num(row.checkin_done);
  } catch (e) {
    counts.total = 0;
  }
}

function collectStatus(list) {
  const map = {};
  statusOptions.value.forEach((s) => {
    map[s.value] = s.label;
  });
  const tmap = {};
  transports.value.forEach((t) => {
    tmap[t.value] = t.label;
  });
  list.forEach((row) => {
    if (row.prereg_status && row.prereg_status_name) map[row.prereg_status] = row.prereg_status_name;
    if (row.transport_type && row.transport_type_name) tmap[row.transport_type] = row.transport_type_name;
  });
  statusOptions.value = Object.keys(map).map((value) => ({ value, label: map[value] }));
  transports.value = Object.keys(tmap).map((value) => ({ value, label: tmap[value] }));
}

async function loadOrders(page) {
  if (!operatorId.value) return
  const target = page || orderPage.value;
  ordersLoading.value = true;
  try {
    const data = await callService(API.orders, {
      uid: operatorId.value,
      kw: keyword.value,
      status: statusFilter.value,
      page: target,
      perPage
    });
    const list = rowsOf(data);
    orders.value = list;
    orderTotal.value = totalOf(data);
    orderPage.value = target;
    collectStatus(list);
    if (!selectedId.value && list.length) {
      await selectOrder(list[0].id);
    }
  } catch (e) {
    orders.value = [];
    orderTotal.value = 0;
    mainError.value = '报到单清单加载失败：' + (e.message || '请重试');
  } finally {
    ordersLoading.value = false;
  }
}

async function loadProgress() {
  if (!selectedId.value) return
  const data = await callService(API.progress, { uid: operatorId.value, mainid: selectedId.value });
  const row = rowsOf(data)[0] || {};
  Object.keys(progress).forEach((k) => {
    progress[k] = row[k] !== undefined && row[k] !== null ? row[k] : '';
  });
  progress.step1_state = num(row.step1_state);
  progress.step2_state = num(row.step2_state);
  progress.step3_state = num(row.step3_state);
  progress.step4_state = num(row.step4_state);
  progress.step5_state = num(row.step5_state);
  progress.material_count = num(row.material_count);
  progress.material_back_count = num(row.material_back_count);
  form.contact_phone = row.contact_phone || '';
  form.arrive_time = normalizeDate(row.arrive_time);
  form.transport_type = row.transport_type || '';
  saveState.value = 'idle';
  activeStep.value = currentStep.value;
  viewStep.value = 0;
}

async function loadSlip() {
  if (!selectedId.value) return
  const data = await callService(API.slip, { uid: operatorId.value, mainid: selectedId.value });
  slipRows.value = rowsOf(data);
}

async function loadStepDetail(step) {
  if (!selectedId.value) return
  const mySeq = ++detailSeq;
  mainError.value = '';
  mainLoading.value = true;
  try {
    const payload = { uid: operatorId.value, mainid: selectedId.value };
    if (step === 2) {
      const data = await callService(API.materials, payload);
      if (mySeq !== detailSeq) return
      materials.value = rowsOf(data);
    } else if (step === 3) {
      const data = await callService(API.fee, payload);
      if (mySeq !== detailSeq) return
      fee.value = rowsOf(data)[0] || {};
    } else if (step === 4) {
      const data = await callService(API.checkinfo, payload);
      if (mySeq !== detailSeq) return
      check.value = rowsOf(data)[0] || {};
    } else if (step === 5) {
      const data = await callService(API.checkin, payload);
      if (mySeq !== detailSeq) return
      checkin.value = rowsOf(data)[0] || {};
    }
  } catch (e) {
    if (mySeq !== detailSeq) return
    mainError.value = e.message || '本环节数据加载失败';
  } finally {
    if (mySeq === detailSeq) mainLoading.value = false;
  }
}

async function loadMaterialsQuiet() {
  if (!selectedId.value) return
  try {
    const data = await callService(API.materials, { uid: operatorId.value, mainid: selectedId.value });
    const list = rowsOf(data);
    const hit = list.find((m) => m.return_reason);
    bannerReason.value = hit ? hit.return_reason : '';
    if (activeStep.value === 2) materials.value = list;
  } catch (e) {
    bannerReason.value = '';
  }
}

async function selectOrder(id) {
  selectedId.value = id;
  materials.value = [];
  fee.value = {};
  check.value = {};
  checkin.value = {};
  bannerReason.value = '';
  try {
    await loadProgress();
    await loadSlip();
    await loadMaterialsQuiet();
    await loadStepDetail(activeStep.value);
  } catch (e) {
    mainError.value = e.message || '报到单加载失败';
  }
}

async function onOrderChange(id) {
  await selectOrder(id);
}

async function refreshAll() {
  refreshing.value = true;
  try {
    if (!operatorId.value) await loadOperator();
    await loadCounts();
    await loadOrders(orderPage.value);
    if (selectedId.value) {
      await loadProgress();
      await loadSlip();
      await loadStepDetail(activeStep.value);
    }
    updatedAt.value = fmtNow();
  } catch (e) {
    ElMessage.error('刷新失败：' + (e.message || '请重试'));
  } finally {
    refreshing.value = false;
  }
}

function stateOf(step) {
  return num([progress.step1_state, progress.step2_state, progress.step3_state, progress.step4_state, progress.step5_state][step - 1])
}

function reachable(step) {
  const code = stateOf(step);
  if (code === 1 || code === 2 || code === 3 || code === 4) return true
  return step <= currentStep.value
}

function gotoStep(step) {
  if (!reachable(step)) {
    ElMessage.warning('前序环节尚未完成，暂不能进入该环节');
    return
  }
  activeStep.value = step;
  viewStep.value = step;
  loadStepDetail(step);
}

async function saveDraft() {
  if (!editable.value || !selectedId.value) return
  saveState.value = 'saving';
  try {
    await callService(API.saveDraft, {
      uid: operatorId.value,
      mainid: selectedId.value,
      phone: form.contact_phone || '',
      arrive: form.arrive_time || '',
      transport: form.transport_type || ''
    });
    saveState.value = 'saved';
    savedAt.value = fmtNow();
    progress.contact_phone = form.contact_phone;
    progress.arrive_time = form.arrive_time ? form.arrive_time.slice(0, 16).replace('T', ' ') : '';
    const hit = transports.value.find((t) => t.value === form.transport_type);
    progress.transport_type_name = hit ? hit.label : progress.transport_type_name;
  } catch (e) {
    saveState.value = 'failed';
    ElMessage.warning('保存失败：' + (e.message || '请重试'));
  }
}

function openCheck() {
  if (form.contact_phone) progress.contact_phone = form.contact_phone;
  if (form.arrive_time) progress.arrive_time = form.arrive_time.slice(0, 16).replace('T', ' ');
  if (form.transport_type) {
    progress.transport_type = form.transport_type;
    const hit = transports.value.find((t) => t.value === form.transport_type);
    progress.transport_type_name = hit ? hit.label : progress.transport_type_name;
  }
  checkOpen.value = true;
}

function focusField(item) {
  if (item.ok) return
  ElMessage.info('请先补齐：' + item.label);
  if (formRef.value && formRef.value.validate) formRef.value.validate().catch(() => {});
}

async function doSubmit() {
  if (!canSubmit.value) {
    ElMessage.warning('7 项必填未齐，不能提交');
    return
  }
  submitting.value = true;
  try {
    await callService(API.submit, { uid: operatorId.value, mainid: selectedId.value });
    checkOpen.value = false;
    ElMessage.success('已提交，报到码已生成');
    await loadProgress();
    await loadSlip();
    await loadCounts();
    await loadOrders(orderPage.value);
    await loadStepDetail(activeStep.value);
  } catch (e) {
    ElMessage.error('提交失败：' + (e.message || '请重试'));
  } finally {
    submitting.value = false;
  }
}

function openResubmit(row) {
  if (!row || row.audit_result_name !== '已退回') {
    ElMessage.info('只有已退回的材料可以补传');
    return
  }
  resubmitRow.value = row;
  resubmitOpen.value = true;
}

async function onResubmitSaved(entry) {
  const matId = (entry && entry.id) || resubmitRow.value.id;
  const linked = materials.value.some((m) => String(m.id) === String(matId));
  if (!linked) {
    try {
      const res = await request({
        url: API.bind,
        method: 'post',
        data: {
          mainTable: 'lc_prereg_6beil8',
          mainId: String(selectedId.value),
          fieldName: 'audits',
          relateTable: 'lc_material_audit_6beil8',
          relateIds: [String(matId)]
        }
      });
      if (!res || res.code !== 200) throw new Error((res && res.msg) || '材料与报到单绑定失败')
    } catch (e) {
      ElMessage.error('材料已保存但未挂到报到单：' + (e.message || '请重试绑定'));
      return
    }
  }
  try {
    await callService(API.resubmit, { uid: operatorId.value, mainid: selectedId.value, matid: matId });
    resubmitOpen.value = false;
    ElMessage.success('已补正并重新提交，等待新一轮核验');
    await loadProgress();
    await loadSlip();
    await loadStepDetail(2);
    await loadOrders(orderPage.value);
    await loadCounts();
  } catch (e) {
    ElMessage.error('重提失败：' + (e.message || '请重试'));
  }
}

function openForm(mode) {
  if (!selectedId.value) return
  formMode.value = mode;
  formOpen.value = true;
}

async function onFormSuccess() {
  formOpen.value = false;
  await loadProgress();
  await loadSlip();
  await loadOrders(orderPage.value);
  await loadStepDetail(activeStep.value);
}

function openDownload() {
  downloadOpen.value = true;
}

function doDownload() {
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  downloading.value = true;
  try {
    window.__HC_DOWNLOAD__({
      url: API.slip,
      method: 'post',
      params: { uid: operatorId.value, mainid: selectedId.value },
      filename: downloadName.value
    });
    ElMessage.success('已开始下载报到单');
    downloadOpen.value = false;
  } catch (e) {
    ElMessage.warning('下载失败，请稍后重试');
  } finally {
    downloading.value = false;
  }
}

async function copyCode() {
  if (!progress.report_code) return
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(progress.report_code);
    }
    codeCopied.value = true;
    ElMessage.success('报到码已复制');
    setTimeout(() => {
      codeCopied.value = false;
    }, 1600);
  } catch (e) {
    ElMessage.warning('复制失败，请手工选中报到码');
  }
}

let keywordTimer = null;
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    reloadOrders(1);
  }, 300);
}

async function reloadOrders(page) {
  await loadOrders(page || 1);
}

function clearFilter() {
  keyword.value = '';
  statusFilter.value = '';
  reloadOrders(1);
}

function pickOrder(row) {
  if (row.id === selectedId.value) return
  selectOrder(row.id);
}

async function reloadStep() {
  mainError.value = '';
  await loadStepDetail(activeStep.value);
  await loadSlip();
}

watch(activeStep, (step) => {
  if (step && selectedId.value) loadStepDetail(step);
});

onMounted(async () => {
  try {
    await loadOperator();
  } catch (e) {
    mainError.value = '未识别登录人，请重新登录后重试';
    return
  }
  await loadCounts();
  await loadOrders(1);
  updatedAt.value = fmtNow();
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_step = resolveComponent("el-step");
  const _component_el_steps = resolveComponent("el-steps");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[26] || (_cache[26] = createElementVNode("span", { class: "smr-bar__cap" }, "我的报到单", -1)),
        createVNode(_component_el_select, {
          modelValue: selectedId.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((selectedId).value = $event)),
          class: "smr-picker",
          size: "default",
          filterable: "",
          disabled: !orders.value.length,
          placeholder: "暂无可选报到单",
          onChange: onOrderChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (row) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: row.id,
                label: orderLabel(row),
                value: row.id
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["smr-code", { 'is-off': !progress.report_code, 'is-copied': codeCopied.value }]),
          title: progress.report_code ? '点击复制报到码' : '提交报到单后生成',
          disabled: !progress.report_code,
          onClick: copyCode
        }, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "smr-code__cap" }, "报到码", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(progress.report_code || '提交后生成'), 1),
          (progress.report_code)
            ? (openBlock(), createBlock(_component_el_icon, {
                key: 0,
                class: "smr-code__icon"
              }, {
                default: withCtx(() => [
                  createVNode(unref(DocumentCopy))
                ]),
                _: 1
              }))
            : createCommentVNode("", true)
        ], 10, _hoisted_4),
        createElementVNode("span", {
          class: normalizeClass(["smr-bar__chip", 'smr-chip--' + statusTone(progress.prereg_status_name)])
        }, toDisplayString(progress.prereg_status_name || '待填报'), 3)
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("span", _hoisted_7, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          class: "smr-btn smr-btn--ghost",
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
            _cache[27] || (_cache[27] = createTextVNode("刷新 ", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createVNode(_component_el_button, {
          class: "smr-btn smr-btn--ghost",
          disabled: !selectedId.value,
          onClick: _cache[1] || (_cache[1] = $event => (openForm('view')))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Document))
              ]),
              _: 1
            }),
            _cache[28] || (_cache[28] = createTextVNode("查看填报单 ", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]),
    createElementVNode("section", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
        return (openBlock(), createElementBlock("div", {
          key: k.key,
          class: normalizeClass(["smr-kpi", 'smr-kpi--' + k.tone])
        }, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "smr-kpi__bar" }, null, -1)),
          createElementVNode("span", _hoisted_9, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(k.icon)))
              ]),
              _: 2
            }, 1024)
          ]),
          createElementVNode("span", _hoisted_10, toDisplayString(k.value), 1),
          createElementVNode("span", _hoisted_11, toDisplayString(k.label), 1),
          createElementVNode("span", _hoisted_12, toDisplayString(k.sub), 1)
        ], 2))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_13, [
      createVNode(_component_el_steps, {
        active: activeIndex.value,
        "align-center": "",
        "finish-status": "success",
        class: "smr-steps__inner"
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (s, i) => {
            return (openBlock(), createBlock(_component_el_step, {
              key: s.key,
              title: s.name,
              status: s.elStatus,
              class: normalizeClass(["smr-step", ['is-' + s.tone, { 'is-active': activeStep.value === i + 1, 'is-locked': !s.reachable }]])
            }, {
              title: withCtx(() => [
                createElementVNode("span", {
                  class: "smr-step__hit",
                  onClick: $event => (gotoStep(i + 1))
                }, toDisplayString(s.name), 9, _hoisted_14)
              ]),
              description: withCtx(() => [
                createElementVNode("span", {
                  class: normalizeClass(["smr-step__tag", 'is-' + s.tone])
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(s.icon)))
                    ]),
                    _: 2
                  }, 1024),
                  createTextVNode(toDisplayString(s.stateLabel), 1)
                ], 2),
                createElementVNode("span", _hoisted_15, toDisplayString(s.time || '时间未登记'), 1)
              ]),
              _: 2
            }, 1032, ["title", "status", "class"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["active"]),
      createElementVNode("div", _hoisted_16, [
        createElementVNode("div", _hoisted_17, [
          createElementVNode("span", _hoisted_18, [
            createElementVNode("span", {
              class: "smr-progress__fill",
              style: normalizeStyle({ width: donePercent.value + '%' })
            }, null, 4)
          ]),
          createElementVNode("span", _hoisted_19, "已完成 " + toDisplayString(doneCount.value) + "/5 环节", 1)
        ]),
        createElementVNode("span", _hoisted_20, toDisplayString(progress.next_action || '—'), 1)
      ])
    ]),
    createElementVNode("section", _hoisted_21, [
      createElementVNode("div", _hoisted_22, [
        (mainLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("span", {
                  key: n,
                  class: "smr-skel__row"
                })
              }), 64))
            ]))
          : (mainError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                _cache[31] || (_cache[31] = createElementVNode("p", { class: "smr-state__title" }, "本环节数据加载失败", -1)),
                createElementVNode("p", _hoisted_25, toDisplayString(mainError.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  onClick: reloadStep
                }, {
                  default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (!selectedId.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(Tickets))
                    ]),
                    _: 1
                  }),
                  _cache[33] || (_cache[33] = createElementVNode("p", { class: "smr-state__title" }, "还没有报到单", -1)),
                  _cache[34] || (_cache[34] = createElementVNode("p", { class: "smr-state__sub" }, "录取数据生成报到单后会出现在这里，可先刷新试试", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: refreshAll
                  }, {
                    default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                      createTextVNode("刷新", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  (activeStep.value === 1)
                    ? (openBlock(), createElementBlock("div", _hoisted_27, [
                        createElementVNode("div", _hoisted_28, [
                          _cache[38] || (_cache[38] = createElementVNode("h3", { class: "smr-card__title" }, "第 1 环节 · 预报到填报", -1)),
                          createElementVNode("div", _hoisted_29, [
                            createElementVNode("span", {
                              class: normalizeClass(["smr-save", 'is-' + saveTone.value]),
                              onClick: _cache[2] || (_cache[2] = $event => (saveState.value === 'failed' && saveDraft()))
                            }, toDisplayString(saveText.value), 3),
                            createVNode(_component_el_button, {
                              class: "smr-btn smr-btn--ghost",
                              disabled: !editable.value,
                              onClick: _cache[3] || (_cache[3] = $event => (openForm('edit')))
                            }, {
                              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                                createTextVNode(" 修改基础信息 ", -1)
                              ]))]),
                              _: 1
                            }, 8, ["disabled"]),
                            (editable.value)
                              ? (openBlock(), createBlock(_component_el_button, {
                                  key: 0,
                                  class: "smr-btn smr-btn--main",
                                  type: "primary",
                                  loading: submitting.value,
                                  onClick: openCheck
                                }, {
                                  default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                                    createTextVNode(" 提交报到单 ", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["loading"]))
                              : (openBlock(), createBlock(_component_el_button, {
                                  key: 1,
                                  class: "smr-btn smr-btn--main",
                                  type: "primary",
                                  disabled: ""
                                }, {
                                  default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                                    createTextVNode("已提交，等待核验", -1)
                                  ]))]),
                                  _: 1
                                }))
                          ])
                        ]),
                        (progress.prereg_status_name === '已退回')
                          ? (openBlock(), createElementBlock("div", _hoisted_30, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(Warning))
                                ]),
                                _: 1
                              }),
                              createElementVNode("span", null, "报到单已被退回：" + toDisplayString(returnReason.value || '请按材料退回原因补正后重新提交'), 1),
                              createVNode(_component_el_button, {
                                link: "",
                                type: "primary",
                                class: "smr-banner__go",
                                onClick: _cache[4] || (_cache[4] = $event => (gotoStep(2)))
                              }, {
                                default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                                  createTextVNode("去补正", -1)
                                ]))]),
                                _: 1
                              })
                            ]))
                          : createCommentVNode("", true),
                        createVNode(_component_el_form, {
                          ref_key: "formRef",
                          ref: formRef,
                          model: form,
                          rules: rules,
                          "label-width": "96px",
                          class: "smr-form",
                          disabled: !editable.value
                        }, {
                          default: withCtx(() => [
                            createElementVNode("div", _hoisted_31, [
                              createVNode(_component_el_form_item, { label: "姓名" }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_input, {
                                    "model-value": progress.student_name,
                                    readonly: ""
                                  }, null, 8, ["model-value"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_form_item, { label: "考生号" }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_input, {
                                    "model-value": progress.exam_no,
                                    readonly: ""
                                  }, null, 8, ["model-value"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_form_item, { label: "录取学院" }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_input, {
                                    "model-value": progress.college_name,
                                    readonly: ""
                                  }, null, 8, ["model-value"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_form_item, { label: "身份证" }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_input, {
                                    "model-value": idCardMask.value,
                                    readonly: ""
                                  }, null, 8, ["model-value"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_form_item, {
                                label: "联系电话",
                                prop: "contact_phone"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_input, {
                                    modelValue: form.contact_phone,
                                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.contact_phone) = $event)),
                                    maxlength: "20",
                                    placeholder: "11 位手机号",
                                    onBlur: saveDraft
                                  }, null, 8, ["modelValue"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_form_item, {
                                label: "预计到校",
                                prop: "arrive_time"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_date_picker, {
                                    modelValue: form.arrive_time,
                                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.arrive_time) = $event)),
                                    type: "datetime",
                                    "value-format": "YYYY-MM-DD HH:mm:ss",
                                    format: "YYYY-MM-DD HH:mm",
                                    placeholder: "选择到校时间",
                                    class: "smr-date",
                                    onChange: saveDraft
                                  }, null, 8, ["modelValue"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_form_item, {
                                label: "交通方式",
                                prop: "transport_type"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_select, {
                                    modelValue: form.transport_type,
                                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.transport_type) = $event)),
                                    placeholder: "选择交通方式",
                                    class: "smr-date",
                                    onChange: saveDraft
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(transports.value, (t) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: t.value,
                                          label: t.label,
                                          value: t.value
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_form_item, { label: "提交时间" }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_input, {
                                    "model-value": progress.submit_time || '尚未提交',
                                    readonly: ""
                                  }, null, 8, ["model-value"])
                                ]),
                                _: 1
                              })
                            ])
                          ]),
                          _: 1
                        }, 8, ["model", "disabled"]),
                        createElementVNode("div", _hoisted_32, [
                          _cache[41] || (_cache[41] = createElementVNode("span", { class: "smr-tip" }, "7 项必填齐全才能提交；提交后生成报到码，可凭码到报到点办理。", -1)),
                          createElementVNode("div", _hoisted_33, [
                            createVNode(_component_el_button, {
                              class: "smr-btn smr-btn--ghost",
                              onClick: _cache[8] || (_cache[8] = $event => (gotoStep(2)))
                            }, {
                              default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                                createTextVNode("下一步：材料核验", -1)
                              ]))]),
                              _: 1
                            })
                          ])
                        ])
                      ]))
                    : (activeStep.value === 2)
                      ? (openBlock(), createElementBlock("div", _hoisted_34, [
                          createElementVNode("div", _hoisted_35, [
                            _cache[42] || (_cache[42] = createElementVNode("h3", { class: "smr-card__title" }, "第 2 环节 · 材料核验", -1)),
                            createElementVNode("span", _hoisted_36, "共 " + toDisplayString(materials.value.length) + " 项，退回 " + toDisplayString(materialBackCount.value) + " 项", 1)
                          ]),
                          (materials.value.length)
                            ? (openBlock(), createBlock(_component_el_table, {
                                key: 0,
                                data: materials.value,
                                size: "small",
                                class: "smr-table",
                                "max-height": "320"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_table_column, {
                                    prop: "audit_no",
                                    label: "材料编号",
                                    width: "130",
                                    "show-overflow-tooltip": ""
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "material_name",
                                    label: "材料名称",
                                    width: "120",
                                    "show-overflow-tooltip": ""
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "轮次",
                                    width: "60"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createTextVNode("第 " + toDisplayString(row.audit_round) + " 轮", 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "结论",
                                    width: "92"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createElementVNode("span", {
                                        class: normalizeClass(["smr-tag", 'is-' + resultTone(row.audit_result_name)])
                                      }, toDisplayString(row.audit_result_name), 3)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "auditor_name",
                                    label: "审核人",
                                    width: "92",
                                    "show-overflow-tooltip": ""
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "audit_time",
                                    label: "审核时间",
                                    width: "140"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "退回原因",
                                    "min-width": "180"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      (row.return_reason)
                                        ? (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString(row.return_reason), 1))
                                        : (openBlock(), createElementBlock("span", _hoisted_38, "—"))
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "supplement_time",
                                    label: "补交时间",
                                    width: "140"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createTextVNode(toDisplayString(row.supplement_time || '—'), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "操作",
                                    width: "126",
                                    fixed: "right"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createVNode(_component_el_button, {
                                        link: "",
                                        type: "primary",
                                        size: "small",
                                        disabled: row.audit_result_name !== '已退回',
                                        onClick: $event => (openResubmit(row))
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(row.audit_result_name === '已退回' ? '补传并重提' : '不可补传'), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["disabled", "onClick"])
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["data"]))
                            : (openBlock(), createElementBlock("div", _hoisted_39, [
                                createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                                  default: withCtx(() => [
                                    createVNode(unref(Files))
                                  ]),
                                  _: 1
                                }),
                                _cache[44] || (_cache[44] = createElementVNode("p", { class: "smr-state__title" }, "尚未提交材料", -1)),
                                _cache[45] || (_cache[45] = createElementVNode("p", { class: "smr-state__sub" }, "材料由辅导员按件核验；提交报到单后会逐项出现在这里", -1)),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  onClick: reloadStep
                                }, {
                                  default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                    createTextVNode("刷新", -1)
                                  ]))]),
                                  _: 1
                                })
                              ])),
                          createElementVNode("div", _hoisted_40, [
                            _cache[47] || (_cache[47] = createElementVNode("span", { class: "smr-tip" }, "退回材料逐字显示原因；补传后该材料轮次加 1，报到单状态回到已提交。", -1)),
                            createVNode(_component_el_button, {
                              class: "smr-btn smr-btn--ghost",
                              onClick: _cache[9] || (_cache[9] = $event => (gotoStep(1)))
                            }, {
                              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                                createTextVNode("上一步", -1)
                              ]))]),
                              _: 1
                            })
                          ])
                        ]))
                      : (activeStep.value === 3)
                        ? (openBlock(), createElementBlock("div", _hoisted_41, [
                            createElementVNode("div", _hoisted_42, [
                              _cache[48] || (_cache[48] = createElementVNode("h3", { class: "smr-card__title" }, "第 3 环节 · 缴费核验", -1)),
                              createElementVNode("span", {
                                class: normalizeClass(["smr-tag", 'is-' + feeTone.value])
                              }, toDisplayString(fee.value && fee.value.approve_status_name ? fee.value.approve_status_name : '无需办理'), 3)
                            ]),
                            (fee.value && fee.value.apply_no)
                              ? (openBlock(), createBlock(_component_el_descriptions, {
                                  key: 0,
                                  column: 2,
                                  border: "",
                                  size: "small",
                                  class: "smr-desc"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_descriptions_item, { label: "申请编号" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fee.value.apply_no), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_descriptions_item, { label: "申请类型" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fee.value.apply_type_name || '—'), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_descriptions_item, { label: "申请金额" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fee.value.apply_amount) + " 元", 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_descriptions_item, { label: "核定时间" }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fee.value.approve_time || '待核定'), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_descriptions_item, {
                                      label: "辅导员意见",
                                      span: 2
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fee.value.counselor_opinion || '—'), 1)
                                      ]),
                                      _: 1
                                    }),
                                    createVNode(_component_el_descriptions_item, {
                                      label: "财务核定意见",
                                      span: 2
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(fee.value.finance_opinion || '—'), 1)
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }))
                              : (openBlock(), createElementBlock("div", _hoisted_43, [
                                  createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                                    default: withCtx(() => [
                                      createVNode(unref(Remove))
                                    ]),
                                    _: 1
                                  }),
                                  _cache[49] || (_cache[49] = createElementVNode("p", { class: "smr-state__title" }, "无需办理：未申请绿色通道", -1)),
                                  _cache[50] || (_cache[50] = createElementVNode("p", { class: "smr-state__sub" }, "按全额缴费办理，缴费核验由财务在报到单侧完成，本环节不阻断报到", -1))
                                ])),
                            createElementVNode("div", _hoisted_44, [
                              _cache[53] || (_cache[53] = createElementVNode("span", { class: "smr-tip" }, "缴费核验取本单绿色通道申请的核定结论；缓缴期限以财务意见为准。", -1)),
                              createElementVNode("div", _hoisted_45, [
                                createVNode(_component_el_button, {
                                  class: "smr-btn smr-btn--ghost",
                                  onClick: _cache[10] || (_cache[10] = $event => (gotoStep(2)))
                                }, {
                                  default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                                    createTextVNode("上一步", -1)
                                  ]))]),
                                  _: 1
                                }),
                                createVNode(_component_el_button, {
                                  class: "smr-btn smr-btn--ghost",
                                  onClick: _cache[11] || (_cache[11] = $event => (gotoStep(4)))
                                }, {
                                  default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                                    createTextVNode("下一步：现场核验", -1)
                                  ]))]),
                                  _: 1
                                })
                              ])
                            ])
                          ]))
                        : (activeStep.value === 4)
                          ? (openBlock(), createElementBlock("div", _hoisted_46, [
                              createElementVNode("div", _hoisted_47, [
                                _cache[54] || (_cache[54] = createElementVNode("h3", { class: "smr-card__title" }, "第 4 环节 · 现场核验", -1)),
                                createElementVNode("span", {
                                  class: normalizeClass(["smr-tag", 'is-' + checkTone.value])
                                }, toDisplayString(check.value && check.value.check_result_name || '待核验'), 3)
                              ]),
                              (check.value && check.value.check_no)
                                ? (openBlock(), createBlock(_component_el_descriptions, {
                                    key: 0,
                                    column: 2,
                                    border: "",
                                    size: "small",
                                    class: "smr-desc"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_descriptions_item, { label: "核验编号" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(check.value.check_no), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "报到点" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(check.value.check_point || '—'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "核验方式" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(check.value.check_way_name || '—'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "核验员" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(check.value.checker_name || '—'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "核验时间" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(check.value.check_time || '待核验'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "核验结论" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(check.value.check_result_name), 1)
                                        ]),
                                        _: 1
                                      }),
                                      (check.value.abnormal_desc)
                                        ? (openBlock(), createBlock(_component_el_descriptions_item, {
                                            key: 0,
                                            label: "异常说明",
                                            span: 2
                                          }, {
                                            default: withCtx(() => [
                                              createElementVNode("span", _hoisted_48, toDisplayString(check.value.abnormal_desc), 1)
                                            ]),
                                            _: 1
                                          }))
                                        : createCommentVNode("", true)
                                    ]),
                                    _: 1
                                  }))
                                : (openBlock(), createElementBlock("div", _hoisted_49, [
                                    createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                                      default: withCtx(() => [
                                        createVNode(unref(Clock))
                                      ]),
                                      _: 1
                                    }),
                                    _cache[56] || (_cache[56] = createElementVNode("p", { class: "smr-state__title" }, "报到点尚未核验", -1)),
                                    _cache[57] || (_cache[57] = createElementVNode("p", { class: "smr-state__sub" }, "到报到点出示报到码，核验员扫码后这里会显示核验结论", -1)),
                                    createVNode(_component_el_button, {
                                      size: "small",
                                      onClick: reloadStep
                                    }, {
                                      default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                                        createTextVNode("刷新", -1)
                                      ]))]),
                                      _: 1
                                    })
                                  ])),
                              createElementVNode("div", _hoisted_50, [
                                _cache[60] || (_cache[60] = createElementVNode("span", { class: "smr-tip" }, "核验异常时请到报到点复核；本页不改核验记录。", -1)),
                                createElementVNode("div", _hoisted_51, [
                                  createVNode(_component_el_button, {
                                    class: "smr-btn smr-btn--ghost",
                                    onClick: _cache[12] || (_cache[12] = $event => (gotoStep(3)))
                                  }, {
                                    default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                                      createTextVNode("上一步", -1)
                                    ]))]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_button, {
                                    class: "smr-btn smr-btn--ghost",
                                    onClick: _cache[13] || (_cache[13] = $event => (gotoStep(5)))
                                  }, {
                                    default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                                      createTextVNode("下一步：入住登记", -1)
                                    ]))]),
                                    _: 1
                                  })
                                ])
                              ])
                            ]))
                          : (openBlock(), createElementBlock("div", _hoisted_52, [
                              createElementVNode("div", _hoisted_53, [
                                _cache[61] || (_cache[61] = createElementVNode("h3", { class: "smr-card__title" }, "第 5 环节 · 入住登记", -1)),
                                createElementVNode("span", {
                                  class: normalizeClass(["smr-tag", 'is-' + checkinTone.value])
                                }, toDisplayString(checkin.value && checkin.value.checkin_status_name ? checkin.value.checkin_status_name : '待登记'), 3)
                              ]),
                              (checkin.value && checkin.value.checkin_no)
                                ? (openBlock(), createBlock(_component_el_descriptions, {
                                    key: 0,
                                    column: 2,
                                    border: "",
                                    size: "small",
                                    class: "smr-desc"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_descriptions_item, { label: "登记编号" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(checkin.value.checkin_no), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "房间号" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(checkin.value.room_no), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "登记方式" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(checkin.value.checkin_way_name || '—'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "登记时间" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(checkin.value.checkin_time || '待登记'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "退宿时间" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(checkin.value.checkout_time || '—'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_descriptions_item, { label: "登记状态" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(checkin.value.checkin_status_name), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }))
                                : (openBlock(), createElementBlock("div", _hoisted_54, [
                                    createVNode(_component_el_icon, { class: "smr-state__icon" }, {
                                      default: withCtx(() => [
                                        createVNode(unref(Clock))
                                      ]),
                                      _: 1
                                    }),
                                    _cache[63] || (_cache[63] = createElementVNode("p", { class: "smr-state__title" }, "待宿管登记入住", -1)),
                                    _cache[64] || (_cache[64] = createElementVNode("p", { class: "smr-state__sub" }, "入住由宿管在床位侧登记，登记后本环节自动完成", -1)),
                                    createVNode(_component_el_button, {
                                      size: "small",
                                      onClick: reloadStep
                                    }, {
                                      default: withCtx(() => [...(_cache[62] || (_cache[62] = [
                                        createTextVNode("刷新", -1)
                                      ]))]),
                                      _: 1
                                    })
                                  ])),
                              createElementVNode("div", {
                                class: normalizeClass(["smr-conclusion", { 'is-done': reportDone.value }])
                              }, [
                                createVNode(_component_el_icon, { class: "smr-conclusion__icon" }, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock(resolveDynamicComponent(reportDone.value ? unref(CircleCheck) : unref(Loading))))
                                  ]),
                                  _: 1
                                }),
                                createElementVNode("div", _hoisted_55, [
                                  createElementVNode("p", _hoisted_56, toDisplayString(reportDone.value ? '报到完成' : '报到未完成'), 1),
                                  createElementVNode("p", _hoisted_57, " 已完成 " + toDisplayString(doneCount.value) + "/5 环节 · 用时 " + toDisplayString(elapsedDays.value) + " 天 · " + toDisplayString(reportDone.value ? '可下载报到单' : '可先下载过程单'), 1)
                                ]),
                                createVNode(_component_el_button, {
                                  class: "smr-btn smr-btn--main",
                                  type: "primary",
                                  loading: downloading.value,
                                  onClick: openDownload
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_icon, null, {
                                      default: withCtx(() => [
                                        createVNode(unref(Download))
                                      ]),
                                      _: 1
                                    }),
                                    _cache[65] || (_cache[65] = createTextVNode("下载报到单 ", -1))
                                  ]),
                                  _: 1
                                }, 8, ["loading"])
                              ], 2),
                              createElementVNode("div", _hoisted_58, [
                                _cache[67] || (_cache[67] = createElementVNode("span", { class: "smr-tip" }, "结论与已完成环节数一致；报到单按 5 环节时间表导出。", -1)),
                                createVNode(_component_el_button, {
                                  class: "smr-btn smr-btn--ghost",
                                  onClick: _cache[14] || (_cache[14] = $event => (gotoStep(4)))
                                }, {
                                  default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                                    createTextVNode("上一步", -1)
                                  ]))]),
                                  _: 1
                                })
                              ])
                            ]))
                ], 64))
      ]),
      createElementVNode("aside", _hoisted_59, [
        _cache[76] || (_cache[76] = createElementVNode("p", { class: "smr-side__cap" }, "本环节说明", -1)),
        createElementVNode("p", _hoisted_60, toDisplayString(currentStepMeta.value.name), 1),
        createElementVNode("p", _hoisted_61, toDisplayString(currentStepMeta.value.desc), 1),
        createElementVNode("dl", _hoisted_62, [
          _cache[68] || (_cache[68] = createElementVNode("dt", null, "办理人", -1)),
          createElementVNode("dd", null, toDisplayString(currentStepMeta.value.owner), 1),
          _cache[69] || (_cache[69] = createElementVNode("dt", null, "本步动作", -1)),
          createElementVNode("dd", null, toDisplayString(currentStepMeta.value.action), 1),
          _cache[70] || (_cache[70] = createElementVNode("dt", null, "失败提示", -1)),
          createElementVNode("dd", null, toDisplayString(currentStepMeta.value.fail), 1)
        ]),
        _cache[77] || (_cache[77] = createElementVNode("p", { class: "smr-side__cap" }, "报到单摘要", -1)),
        createElementVNode("dl", _hoisted_63, [
          _cache[71] || (_cache[71] = createElementVNode("dt", null, "填报编号", -1)),
          createElementVNode("dd", null, toDisplayString(progress.prereg_no || '—'), 1),
          _cache[72] || (_cache[72] = createElementVNode("dt", null, "姓名 / 考生号", -1)),
          createElementVNode("dd", null, toDisplayString(progress.student_name || '—') + " / " + toDisplayString(progress.exam_no || '—'), 1),
          _cache[73] || (_cache[73] = createElementVNode("dt", null, "录取学院", -1)),
          createElementVNode("dd", null, toDisplayString(progress.college_name || '—'), 1),
          _cache[74] || (_cache[74] = createElementVNode("dt", null, "预计到校", -1)),
          createElementVNode("dd", null, toDisplayString(progress.arrive_time || '—'), 1),
          _cache[75] || (_cache[75] = createElementVNode("dt", null, "交通方式", -1)),
          createElementVNode("dd", null, toDisplayString(progress.transport_type_name || '—'), 1)
        ])
      ])
    ]),
    createElementVNode("section", {
      class: normalizeClass(["smr-slip", { 'is-fold': slipFolded.value }]),
      "aria-label": "环节时间与报到结论"
    }, [
      createElementVNode("div", _hoisted_64, [
        _cache[78] || (_cache[78] = createElementVNode("span", { class: "smr-slip__cap" }, "环节时间表", -1)),
        createElementVNode("span", _hoisted_65, toDisplayString(slipRows.value.length) + " 个环节 · 状态与报到单一致", 1),
        createElementVNode("div", _hoisted_66, [
          createVNode(_component_el_button, {
            link: "",
            type: "primary",
            size: "small",
            onClick: _cache[15] || (_cache[15] = $event => (slipFolded.value = !slipFolded.value))
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(slipFolded.value ? '展开' : '收起'), 1)
            ]),
            _: 1
          })
        ])
      ]),
      withDirectives(createElementVNode("div", _hoisted_67, [
        (slipRows.value.length)
          ? (openBlock(), createElementBlock("table", _hoisted_68, [
              _cache[79] || (_cache[79] = createElementVNode("thead", null, [
                createElementVNode("tr", null, [
                  createElementVNode("th", null, "环节"),
                  createElementVNode("th", null, "状态"),
                  createElementVNode("th", null, "时间"),
                  createElementVNode("th", null, "责任人"),
                  createElementVNode("th", null, "说明")
                ])
              ], -1)),
              createElementVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(slipRows.value, (row) => {
                  return (openBlock(), createElementBlock("tr", {
                    key: row.seq
                  }, [
                    createElementVNode("td", null, toDisplayString(row.seq) + " · " + toDisplayString(row.step_name), 1),
                    createElementVNode("td", null, [
                      createElementVNode("span", {
                        class: normalizeClass(["smr-tag", 'is-' + slipTone(row.state_name)])
                      }, toDisplayString(row.state_name), 3)
                    ]),
                    createElementVNode("td", null, toDisplayString(row.happen_time || '时间未登记'), 1),
                    createElementVNode("td", null, toDisplayString(row.owner_name || '—'), 1),
                    createElementVNode("td", {
                      class: "smr-stable__memo",
                      title: row.memo
                    }, toDisplayString(row.memo || '—'), 9, _hoisted_69)
                  ]))
                }), 128))
              ])
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_70, [...(_cache[80] || (_cache[80] = [
              createElementVNode("p", { class: "smr-state__title" }, "还没有环节记录", -1),
              createElementVNode("p", { class: "smr-state__sub" }, "提交报到单后，5 个环节的时间与责任人会汇总到这里", -1)
            ]))]))
      ], 512), [
        [vShow, !slipFolded.value]
      ])
    ], 2),
    createElementVNode("section", _hoisted_71, [
      createElementVNode("div", _hoisted_72, [
        _cache[81] || (_cache[81] = createElementVNode("span", { class: "smr-orders__cap" }, "我的报到记录", -1)),
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((keyword).value = $event)),
          class: "smr-orders__kw",
          size: "small",
          clearable: "",
          placeholder: "编号 / 姓名 / 考生号",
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
        createVNode(_component_el_select, {
          modelValue: statusFilter.value,
          "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((statusFilter).value = $event)),
          class: "smr-orders__st",
          size: "small",
          clearable: "",
          placeholder: "全部状态",
          onChange: _cache[18] || (_cache[18] = $event => (reloadOrders(1)))
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(statusOptions.value, (s) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: s.value,
                label: s.label,
                value: s.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_73, "共 " + toDisplayString(orderTotal.value) + " 张", 1),
        createVNode(_component_el_pagination, {
          class: "smr-orders__pager",
          layout: "total, prev, pager, next",
          total: orderTotal.value,
          "page-size": unref(perPage),
          "current-page": orderPage.value,
          small: "",
          background: "",
          onCurrentChange: reloadOrders
        }, null, 8, ["total", "page-size", "current-page"])
      ]),
      createElementVNode("div", _hoisted_74, [
        (orders.value.length)
          ? (openBlock(), createBlock(_component_el_table, {
              key: 0,
              data: orders.value,
              size: "small",
              class: "smr-table smr-table--orders",
              "max-height": "118",
              "highlight-current-row": "",
              "row-class-name": orderRowClass,
              onRowClick: pickOrder
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "prereg_no",
                  label: "填报编号",
                  width: "132",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "student_name",
                  label: "姓名",
                  width: "86"
                }),
                createVNode(_component_el_table_column, {
                  prop: "college_name",
                  label: "录取学院",
                  "min-width": "120",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  label: "填报状态",
                  width: "92"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["smr-tag", 'is-' + statusTone(row.prereg_status_name)])
                    }, toDisplayString(row.prereg_status_name), 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "材料退回",
                  width: "86"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(row.material_back_count > 0 ? 'smr-return' : 'smr-muted')
                    }, toDisplayString(row.material_back_count) + " 项", 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  prop: "submit_time",
                  label: "提交时间",
                  width: "150"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.submit_time || '未提交'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"]))
          : (openBlock(), createElementBlock("div", _hoisted_75, [
              createElementVNode("p", _hoisted_76, toDisplayString(keyword.value || statusFilter.value ? '本筛选没有报到单' : '还没有报到单'), 1),
              createElementVNode("p", _hoisted_77, toDisplayString(keyword.value || statusFilter.value ? '换个编号或状态试试，也可以清除筛选' : '录取数据生成报到单后会出现在这里'), 1),
              createVNode(_component_el_button, {
                size: "small",
                onClick: clearFilter
              }, {
                default: withCtx(() => [...(_cache[82] || (_cache[82] = [
                  createTextVNode("清除筛选", -1)
                ]))]),
                _: 1
              })
            ]))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: checkOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((checkOpen).value = $event)),
      title: "提交前校验清单",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      class: "smr-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[19] || (_cache[19] = $event => (checkOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[83] || (_cache[83] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          disabled: !canSubmit.value,
          loading: submitting.value,
          onClick: doSubmit
        }, {
          default: withCtx(() => [...(_cache[84] || (_cache[84] = [
            createTextVNode(" 确认提交 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        _cache[85] || (_cache[85] = createElementVNode("p", { class: "smr-dialog__lead" }, "提交后生成报到码并转入辅导员材料核验，7 项必填缺一不可。", -1)),
        createElementVNode("ul", _hoisted_78, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(checkItems.value, (c) => {
            return (openBlock(), createElementBlock("li", {
              key: c.key,
              class: normalizeClass(["smr-checks__row", { 'is-miss': !c.ok }]),
              onClick: $event => (focusField(c))
            }, [
              createVNode(_component_el_icon, {
                class: normalizeClass(c.ok ? 'smr-checks__ok' : 'smr-checks__miss')
              }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(c.ok ? unref(CircleCheck) : unref(CircleClose))))
                ]),
                _: 2
              }, 1032, ["class"]),
              createElementVNode("span", _hoisted_80, toDisplayString(c.label), 1),
              createElementVNode("span", _hoisted_81, toDisplayString(c.value || '未填写'), 1)
            ], 10, _hoisted_79))
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: downloadOpen.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((downloadOpen).value = $event)),
      title: "下载报到单",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      class: "smr-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[21] || (_cache[21] = $event => (downloadOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[90] || (_cache[90] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: downloading.value,
          onClick: doDownload
        }, {
          default: withCtx(() => [...(_cache[91] || (_cache[91] = [
            createTextVNode("开始下载", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        _cache[92] || (_cache[92] = createElementVNode("p", { class: "smr-dialog__lead" }, "按当前报到单的 5 环节时间表导出 CSV，文件名含填报编号。", -1)),
        createElementVNode("dl", _hoisted_82, [
          _cache[86] || (_cache[86] = createElementVNode("dt", null, "填报编号", -1)),
          createElementVNode("dd", null, toDisplayString(progress.prereg_no || '—'), 1),
          _cache[87] || (_cache[87] = createElementVNode("dt", null, "报到码", -1)),
          createElementVNode("dd", null, toDisplayString(progress.report_code || '未生成'), 1),
          _cache[88] || (_cache[88] = createElementVNode("dt", null, "环节状态", -1)),
          createElementVNode("dd", null, "已完成 " + toDisplayString(doneCount.value) + "/5，" + toDisplayString(reportDone.value ? '报到完成' : '报到未完成'), 1),
          _cache[89] || (_cache[89] = createElementVNode("dt", null, "文件名", -1)),
          createElementVNode("dd", _hoisted_83, toDisplayString(downloadName.value), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((formOpen).value = $event)),
      title: formMode.value === 'view' ? '查看填报单' : '修改填报单',
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smr-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "smr-dialog__desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "填报编号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(progress.prereg_no || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "新生姓名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(progress.student_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "填报状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(progress.prereg_status_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "报到码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(progress.report_code || '未生成'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("div", _hoisted_84, [
          (formOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formPath.value,
                mode: formMode.value,
                id: selectedId.value,
                onSuccess: onFormSuccess
              }, null, 8, ["path", "mode", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: resubmitOpen.value,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((resubmitOpen).value = $event)),
      title: "补传材料并重提",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "smr-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "smr-dialog__desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "材料名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(resubmitRow.value.material_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "审核轮次" }, {
              default: withCtx(() => [
                createTextVNode("第 " + toDisplayString(resubmitRow.value.audit_round || 1) + " 轮", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "审核结论" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(resubmitRow.value.audit_result_name || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "补交时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(resubmitRow.value.supplement_time || '尚未补交'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "退回原因",
              span: 2
            }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_85, toDisplayString(resubmitRow.value.return_reason || '未填写原因'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[93] || (_cache[93] = createElementVNode("p", { class: "smr-dialog__lead smr-dialog__lead--warn" }, " 补正后提交即把报到单状态回到已提交、该材料轮次加 1，等待辅导员新一轮核验。 ", -1)),
        createElementVNode("div", _hoisted_86, [
          (resubmitOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: materialFormPath.value,
                mode: "edit",
                id: resubmitRow.value.id,
                onSuccess: onResubmitSaved
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-16c6245c"]]);

export { Page, Page as default };
