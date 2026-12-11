const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, createTextVNode, toDisplayString, createVNode, unref, withCtx, createBlock, withModifiers, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "myc",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "myc-scroll" };
const _hoisted_3 = { class: "myc-bar" };
const _hoisted_4 = { class: "myc-bar__chips" };
const _hoisted_5 = ["onClick"];
const _hoisted_6 = { class: "myc-bar__ops" };
const _hoisted_7 = { class: "myc-asof" };
const _hoisted_8 = { class: "myc-card myc-card--list" };
const _hoisted_9 = { class: "myc-card__head" };
const _hoisted_10 = {
  key: 0,
  class: "myc-error"
};
const _hoisted_11 = {
  key: 1,
  class: "myc-loading"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "myc-cell" };
const _hoisted_14 = { class: "myc-cell myc-cell--sub" };
const _hoisted_15 = { class: "myc-cell" };
const _hoisted_16 = { class: "myc-cell myc-cell--sub" };
const _hoisted_17 = ["title"];
const _hoisted_18 = {
  key: 1,
  class: "myc-opinion myc-opinion--none"
};
const _hoisted_19 = { class: "myc-rowops" };
const _hoisted_20 = { class: "myc-card__foot" };
const _hoisted_21 = { class: "myc-total" };
const _hoisted_22 = { class: "myc-card myc-card--wizard" };
const _hoisted_23 = { class: "myc-wizard__head" };
const _hoisted_24 = { class: "myc-wizard__title" };
const _hoisted_25 = {
  key: 0,
  class: "myc-wizard__no"
};
const _hoisted_26 = {
  key: 1,
  class: "myc-badge myc-badge--dirty"
};
const _hoisted_27 = {
  key: 0,
  class: "myc-stepbody"
};
const _hoisted_28 = {
  key: 0,
  class: "myc-empty myc-empty--inline"
};
const _hoisted_29 = { class: "myc-bedcard" };
const _hoisted_30 = { class: "myc-bedcard__head" };
const _hoisted_31 = { class: "myc-bedcard__no" };
const _hoisted_32 = { class: "myc-bedcard__room" };
const _hoisted_33 = { class: "myc-bedcard__grid" };
const _hoisted_34 = { class: "myc-bedcard__foot" };
const _hoisted_35 = {
  key: 1,
  class: "myc-stepbody"
};
const _hoisted_36 = {
  key: 2,
  class: "myc-stepbody"
};
const _hoisted_37 = {
  key: 0,
  class: "myc-readonly"
};
const _hoisted_38 = { class: "myc-checklist" };
const _hoisted_39 = { class: "myc-checklist__list" };
const _hoisted_40 = ["onClick"];
const _hoisted_41 = { class: "myc-checklist__text" };
const _hoisted_42 = { class: "myc-checklist__val" };
const _hoisted_43 = { class: "myc-checklist__act" };
const _hoisted_44 = { class: "myc-summary" };
const _hoisted_45 = { class: "myc-summary__reason" };
const _hoisted_46 = {
  key: 3,
  class: "myc-wizard__foot"
};
const _hoisted_47 = { class: "myc-card myc-card--progress" };
const _hoisted_48 = { class: "myc-progress__head" };
const _hoisted_49 = {
  key: 0,
  class: "myc-progress__err"
};
const _hoisted_50 = {
  key: 1,
  class: "myc-progress__sub"
};
const _hoisted_51 = {
  key: 0,
  class: "myc-loading myc-loading--line"
};
const _hoisted_52 = {
  key: 1,
  class: "myc-timeline"
};
const _hoisted_53 = { class: "myc-timeline__body" };
const _hoisted_54 = { class: "myc-timeline__name" };
const _hoisted_55 = { class: "myc-timeline__time" };
const _hoisted_56 = ["title"];
const _hoisted_57 = { class: "myc-dialog__ctx" };
const _hoisted_58 = { class: "myc-dialog__no" };
const _hoisted_59 = { class: "myc-dialog__grid" };
const _hoisted_60 = { class: "myc-dialog__ctx" };
const _hoisted_61 = { class: "myc-dialog__no" };
const _hoisted_62 = { class: "myc-dialog__quote" };
const _hoisted_63 = { class: "myc-dialog__grid" };
const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Search, Plus, EditPen  } = window.ElementPlusIconsVue || {};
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
  stats: '/api/lc/data-service/svc_st_my_change_stats',
  list: '/api/lc/data-service/svc_st_my_change_list',
  detail: '/api/lc/data-service/svc_st_my_change_detail',
  options: '/api/lc/data-service/svc_st_my_change_form_options',
  progress: '/api/lc/data-service/svc_st_my_change_progress',
  save: '/api/lc/data-service/svc_st_my_change_save',
  submit: '/api/lc/data-service/svc_st_my_change_submit',
  cancel: '/api/lc/data-service/svc_st_my_change_cancel'
};

const STATUS_TONE = {
  待提交: 'draft',
  待审批: 'pending',
  已通过: 'approved',
  已驳回: 'rejected',
  已分配: 'assigned',
  已入住: 'checked',
  空闲: 'free',
  已释放: 'released'
};

const stepDefs = [
  { key: 'bed', title: '确认原床位', desc: '台账带出，只读核对' },
  { key: 'intent', title: '填写换宿意向', desc: '楼栋 / 床号 / 原因' },
  { key: 'submit', title: '校验并提交', desc: '清单全绿再提交' }
];

const meId = ref('');
const stats = reactive({ draft_n: 0, pending_n: 0, approved_n: 0, rejected_n: 0, total_n: 0, data_as_of: '' });
const buildings = ref([]);

const activeStatus = ref('全部');
const keyword = ref('');
const rows = ref([]);
const total = ref(0);
const page = ref(1);
const listLoading = ref(false);
const listError = ref('');
let tabGuard = false;
let listSeq = 0;
let keywordTimer = null;

const selectedId = ref('');
const detail = ref({});
const stepIndex = ref(0);
const form = reactive({ building: '', bedNo: '', reason: '' });
const dirty = ref(false);
const saving = ref(false);
const saveState = ref(null);
const myBed = ref({});

const progressNodes = ref([]);
const progressLoading = ref(false);
const progressError = ref('');

const submitOpen = ref(false);
const deleteOpen = ref(false);
const deleteRow = ref({});
const resubmitOpen = ref(false);
const resubmitSource = ref({});
const resubmitReason = ref('');
const resubmitError = ref('');
const changeViewOpen = ref(false);
const changeViewId = ref('');
const bedViewOpen = ref(false);
const bedViewId = ref('');

function appPath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
}
const changeFormPath = appPath('/dynamic/lc_bed_change_6beil8/form');
const bedFormPath = appPath('/dynamic/lc_dorm_bed_6beil8/form');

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
function statusKey(name) {
  return STATUS_TONE[name] || 'draft'
}
function affectedOf(data) {
  if (typeof data === 'number') return data
  if (data && typeof data === 'object') {
    if (typeof data.affected !== 'undefined') return num(data.affected)
    if (typeof data.affectedRows !== 'undefined') return num(data.affectedRows)
  }
  return num(data)
}

async function callService(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}

const chips = computed(() => [
  { key: 'draft', label: '待提交', tone: 'draft', status: '待提交', value: num(stats.draft_n) },
  { key: 'pending', label: '待审批', tone: 'pending', status: '待审批', value: num(stats.pending_n) },
  { key: 'approved', label: '已通过', tone: 'approved', status: '已通过', value: num(stats.approved_n) },
  { key: 'rejected', label: '已驳回', tone: 'rejected', status: '已驳回', value: num(stats.rejected_n) }
]);

const tabs = computed(() => [
  { value: '全部', label: '全部', count: num(stats.total_n) },
  { value: '待提交', label: '待提交', count: num(stats.draft_n) },
  { value: '待审批', label: '待审批', count: num(stats.pending_n) },
  { value: '已通过', label: '已通过', count: num(stats.approved_n) },
  { value: '已驳回', label: '已驳回', count: num(stats.rejected_n) }
]);

const myOptionsBed = computed(() => ({
  bed_no: myBed.value.my_bed_no || '',
  bed_status: myBed.value.my_bed_status || '',
  building: myBed.value.my_building || '',
  room_no: myBed.value.my_room_no || '',
  floor: myBed.value.my_floor || '',
  room_type: myBed.value.my_room_type || '',
  bed_type: myBed.value.my_bed_type || '',
  gender: myBed.value.my_gender || '',
  occupied: myBed.value.my_room_occupied || 0,
  room_status: myBed.value.my_room_status || '',
  id: myBed.value.my_bed_id || ''
}));

const bedCard = computed(() => {
  const d = detail.value || {};
  if (d.origin_bed_no) {
    return {
      bed_no: d.origin_bed_no,
      bed_status: d.origin_bed_status || '',
      building: d.origin_building || '',
      room_no: d.origin_room_no || '',
      floor: d.origin_floor || '',
      room_type: d.origin_room_type || '',
      bed_type: d.origin_bed_type || '',
      gender: d.origin_gender || '',
      occupied: d.room_occupied || 0,
      room_status: d.origin_room_status || '',
      id: d.origin_bed_id || ''
    }
  }
  return myOptionsBed.value
});

const wizardTitle = computed(() => {
  if (readOnly.value) return '申请已提交 · 只读回看'
  if (dirty.value) return '换宿申请填写中'
  if (detail.value.status_name === '待提交') return '继续填写换宿申请'
  return '发起换宿申请'
});

const readOnly = computed(() => {
  const s = detail.value.status_name;
  return !!s && s !== '待提交'
});

const errors = computed(() => ({
  building: form.building ? '' : '请选择期望楼栋',
  bedNo: form.bedNo.trim() ? '' : '请填写目标床号',
  reason: form.reason.trim().length >= 10 ? '' : '换宿原因不少于 10 字'
}));

const canNext = computed(() => {
  if (stepIndex.value === 0) return !!bedCard.value.bed_no
  if (stepIndex.value === 1) return !errors.value.building && !errors.value.bedNo && !errors.value.reason
  return checklistOk.value
});

const checks = computed(() => [
  {
    key: 'bed',
    step: 0,
    label: '原床位已确认',
    value: bedCard.value.bed_no ? bedCard.value.building + ' ' + bedCard.value.room_no + ' ' + bedCard.value.bed_no : '未查到本人床位',
    ok: !!bedCard.value.bed_no
  },
  {
    key: 'building',
    step: 1,
    label: '期望楼栋已选择',
    value: form.building || '未选择',
    ok: !!form.building
  },
  {
    key: 'reason',
    step: 1,
    label: '换宿原因不少于 10 字',
    value: form.reason.trim() ? form.reason.trim().length + ' 字' : '未填写',
    ok: form.reason.trim().length >= 10
  }
]);

const checklistOk = computed(() => checks.value.every((c) => c.ok));

const canResubmit = computed(() => {
  return detail.value.status_name === '已驳回' && !!detail.value.change_id && !dirty.value
});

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
    const data = await callService(API.stats, { me: meId.value });
    const row = rowsOf(data)[0] || {};
    Object.keys(stats).forEach((k) => {
      if (row[k] !== undefined && row[k] !== null) stats[k] = row[k];
    });
  } catch (e) {
    // 计数失败不拖垮列表，chips 显示 0 并在列表错误里提示
  }
}

async function loadOptions() {
  try {
    const data = await callService(API.options, { me: meId.value });
    const row = rowsOf(data)[0] || {};
    myBed.value = row;
    buildings.value = String(row.buildings || '').split(',').filter(Boolean);
  } catch (e) {
    buildings.value = [];
  }
}

async function loadList(selectFirst) {
  const my = ++listSeq;
  listLoading.value = true;
  listError.value = '';
  try {
    const data = await callService(API.list, {
      status: activeStatus.value === '全部' ? '' : activeStatus.value,
      keyword: keyword.value,
      me: meId.value,
      page: page.value,
      perPage
    });
    if (my !== listSeq) return
    rows.value = rowsOf(data);
    total.value = totalOf(data);
    if (selectFirst || !selectedId.value) {
      const first = rows.value[0];
      if (first) selectRow(first, true);
    } else if (!rows.value.some((r) => r.change_id === selectedId.value)) {
      const first = rows.value[0];
      if (first) selectRow(first, true);
    }
  } catch (e) {
    if (my !== listSeq) return
    listError.value = e.message || '我的申请加载失败';
    rows.value = [];
    total.value = 0;
  } finally {
    if (my === listSeq) listLoading.value = false;
  }
}

function fillFromDetail(d) {
  form.building = d.target_building || '';
  form.bedNo = d.target_bed_no || '';
  form.reason = d.change_reason || '';
  const step = num(d.draft_step);
  const submitted = !!d.status_name && d.status_name !== '待提交';
  stepIndex.value = submitted ? 2 : step >= 3 ? 2 : step === 2 ? 1 : 0;
  dirty.value = false;
}

async function loadDetail(changeId) {
  try {
    const data = await callService(API.detail, { changeId, me: meId.value });
    detail.value = rowsOf(data)[0] || {};
    fillFromDetail(detail.value);
  } catch (e) {
    detail.value = {};
  }
}

async function loadProgress(changeId) {
  progressLoading.value = true;
  progressError.value = '';
  try {
    const data = await callService(API.progress, { changeId, me: meId.value });
    progressNodes.value = rowsOf(data);
  } catch (e) {
    progressNodes.value = [];
    progressError.value = e.message || '进度加载失败';
  } finally {
    progressLoading.value = false;
  }
}

async function selectRow(row, keepState) {
  selectedId.value = row.change_id;
  if (!keepState) saveState.value = null;
  await loadDetail(row.change_id);
  await loadProgress(row.change_id);
}

function touch() {
  dirty.value = true;
  saveState.value = null;
}

function pickChip(status) {
  switchStatus(status || '全部');
  page.value = 1;
  loadList(true);
}

function onStatusChange() {
  if (tabGuard) return
  page.value = 1;
  loadList(true);
}

function switchStatus(status) {
  tabGuard = true;
  activeStatus.value = status;
  setTimeout(() => { tabGuard = false; }, 0);
}

function onKeywordInput() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    page.value = 1;
    loadList(true);
  }, 300);
}

function startNew() {
  if (dirty.value) {
    ElMessage.warning('有未暂存的填写，请先暂存草稿或清除后再发起新申请');
    return
  }
  selectedId.value = '';
  detail.value = {};
  progressNodes.value = [];
  form.building = '';
  form.bedNo = '';
  form.reason = '';
  stepIndex.value = 0;
  dirty.value = false;
  saveState.value = null;
}

function resumeDraft(row) {
  selectRow(row);
  ElMessage.success('已恢复到上次填写的第 ' + (num(row.draft_step) >= 3 ? 3 : 2) + ' 步');
}

function goStep(i) {
  if (readOnly.value) return
  if (i > stepIndex.value) return
  stepIndex.value = i;
}

async function nextStep() {
  if (readOnly.value) return
  if (!canNext.value) {
    ElMessage.warning('请先完成本步必填项');
    return
  }
  if (stepIndex.value === 2) return
  const target = stepIndex.value + 1;
  if (target === 2) {
    const ok = await saveDraft(true, 3);
    if (!ok) return
  }
  stepIndex.value = target;
}

function prevStep() {
  if (stepIndex.value > 0) stepIndex.value -= 1;
}

async function saveDraft(silent, stepOverride) {
  saving.value = true;
  saveState.value = { tone: 'saving', text: '保存中…' };
  const stepNo = stepOverride || (stepIndex.value === 0 ? 2 : stepIndex.value + 1);
  const isNew = !detail.value.change_id;
  try {
    await callService(API.save, {
      changeId: detail.value.change_id || '',
      me: meId.value,
      building: form.building,
      bedNo: form.bedNo,
      reason: form.reason,
      step: String(stepNo),
      originBed: bedCard.value.id || ''
    });
    saveState.value = { tone: 'ok', text: '已保存 ' + nowText() };
    dirty.value = false;
    await loadStats();
    if (isNew) {
      switchStatus('待提交');
      page.value = 1;
      await loadList(true);
      await bindOwner(selectedId.value);
    } else {
      await loadList(false);
      if (detail.value.change_id) {
        await loadDetail(detail.value.change_id);
        await loadProgress(detail.value.change_id);
      }
    }
    if (!silent) ElMessage.success('草稿已保存，下次进入可接着填');
    return true
  } catch (e) {
    saveState.value = { tone: 'bad', text: '保存失败，点此重试' };
    if (!silent) ElMessage.error(e.message || '草稿保存失败');
    return false
  } finally {
    saving.value = false;
  }
}


async function bindOwner(changeId) {
  if (!changeId) return
  const me = meId.value;
  const bed = bedCard.value.id;
  try {
    if (me) {
      await request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: {
          mainTable: 'lc_bed_change_6beil8',
          mainId: changeId,
          fieldName: 'apply_user',
          relateTable: 'sys_user',
          relateId: String(me)
        }
      });
    }
    if (bed) {
      await request({
        url: '/lowCode/data/relations/bind',
        method: 'post',
        data: {
          mainTable: 'lc_bed_change_6beil8',
          mainId: changeId,
          fieldName: 'origin_bed',
          relateTable: 'lc_dorm_bed_6beil8',
          relateId: String(bed)
        }
      });
    }
  } catch (e) {
    // 关系回写失败不阻断流程：apply_user 与 origin_bed 列值已写入，列表与详情可回读
    if (typeof console !== 'undefined') console.warn('st-my-change relation bind failed:', e && e.message);
  }
}

function openSubmit() {
  if (readOnly.value) return
  if (!checklistOk.value) {
    ElMessage.warning('校验清单未全绿，请先补填');
    return
  }
  submitOpen.value = true;
}

async function doSubmit() {
  saving.value = true;
  try {
    const ok = await saveDraft(true, 3);
    if (!ok) throw new Error('草稿保存失败，未提交')
    const changeId = detail.value.change_id;
    if (!changeId) throw new Error('未取得申请单，请刷新后重试')
    const data = await callService(API.submit, {
      changeId,
      building: form.building,
      reason: form.reason,
      step: '3'
    });
    if (affectedOf(data) < 1) throw new Error('该单已提交或必填不足，本次未写入')
    submitOpen.value = false;
    dirty.value = false;
    ElMessage.success('已提交，等待宿管审批');
    await loadStats();
    switchStatus('待审批');
    page.value = 1;
    await loadList(true);
    await loadDetail(changeId);
    await loadProgress(changeId);
  } catch (e) {
    ElMessage.error(e.message || '提交失败');
  } finally {
    saving.value = false;
  }
}

function openDelete(row) {
  deleteRow.value = row;
  deleteOpen.value = true;
}

async function doDelete() {
  saving.value = true;
  try {
    const data = await callService(API.cancel, { changeId: deleteRow.value.change_id });
    if (affectedOf(data) < 1) throw new Error('该单已提交，不能删除')
    deleteOpen.value = false;
    ElMessage.success('草稿已删除');
    selectedId.value = '';
    detail.value = {};
    progressNodes.value = [];
    startNew();
    await loadStats();
    await loadList(true);
  } catch (e) {
    ElMessage.error(e.message || '删除失败');
  } finally {
    saving.value = false;
  }
}

function openResubmit() {
  resubmitSource.value = detail.value;
  resubmitReason.value = detail.value.change_reason || '';
  resubmitError.value = '';
  resubmitOpen.value = true;
}

async function doResubmit() {
  if (resubmitReason.value.trim().length < 10) {
    resubmitError.value = '重提理由不少于 10 字';
    return
  }
  saving.value = true;
  try {
    await callService(API.save, {
      changeId: '',
      me: meId.value,
      building: resubmitSource.value.target_building || '',
      bedNo: resubmitSource.value.target_bed_no || '',
      reason: resubmitReason.value,
      step: '3',
      originBed: resubmitSource.value.origin_bed_id || ''
    });
    resubmitOpen.value = false;
    ElMessage.success('已生成新草稿，核对后提交');
    await loadStats();
    switchStatus('待提交');
    page.value = 1;
    await loadList(true);
  } catch (e) {
    ElMessage.error(e.message || '重提失败');
  } finally {
    saving.value = false;
  }
}

function openChangeView(row) {
  changeViewId.value = row.change_id;
  changeViewOpen.value = true;
}

function openBedView(bed) {
  if (!bed || !bed.id) return
  bedViewId.value = bed.id;
  bedViewOpen.value = true;
}

function nowText() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}

async function refreshAll() {
  page.value = 1;
  await loadStats();
  await loadOptions();
  await loadList(false);
  if (detail.value.change_id) await loadProgress(detail.value.change_id);
}

onMounted(async () => {
  await loadMe();
  await loadStats();
  await loadOptions();
  await loadList(true);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_step = resolveComponent("el-step");
  const _component_el_steps = resolveComponent("el-steps");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("section", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (c) => {
            return (openBlock(), createElementBlock("button", {
              key: c.key,
              type: "button",
              class: normalizeClass(["myc-chip", ['is-' + c.tone, activeStatus.value === c.status ? 'is-on' : '']]),
              onClick: $event => (pickChip(c.status))
            }, [
              _cache[21] || (_cache[21] = createElementVNode("span", { class: "myc-chip__dot" }, null, -1)),
              createTextVNode(toDisplayString(c.label), 1),
              createElementVNode("em", null, toDisplayString(c.value), 1)
            ], 10, _hoisted_5))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("span", _hoisted_7, "数据截至 " + toDisplayString(stats.data_as_of || '—'), 1),
          createVNode(_component_el_button, {
            size: "small",
            icon: unref(Refresh),
            loading: listLoading.value,
            onClick: refreshAll
          }, {
            default: withCtx(() => [...(_cache[22] || (_cache[22] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["icon", "loading"]),
          createVNode(_component_el_button, {
            type: "primary",
            size: "small",
            class: "myc-btn-main",
            icon: unref(Plus),
            onClick: startNew
          }, {
            default: withCtx(() => [...(_cache[23] || (_cache[23] = [
              createTextVNode(" 发起换宿 ", -1)
            ]))]),
            _: 1
          }, 8, ["icon"])
        ])
      ]),
      createElementVNode("section", _hoisted_8, [
        createElementVNode("div", _hoisted_9, [
          createVNode(_component_el_tabs, {
            modelValue: activeStatus.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeStatus).value = $event)),
            class: "myc-tabs",
            onTabChange: onStatusChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (t) => {
                return (openBlock(), createBlock(_component_el_tab_pane, {
                  key: t.value,
                  name: t.value
                }, {
                  label: withCtx(() => [
                    createElementVNode("span", {
                      class: normalizeClass(["myc-tabs__label", 'is-' + statusKey(t.value)])
                    }, [
                      _cache[24] || (_cache[24] = createElementVNode("i", { class: "myc-tabs__dot" }, null, -1)),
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
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            class: "myc-search",
            size: "small",
            clearable: "",
            placeholder: "单号 / 目标床号",
            "prefix-icon": unref(Search),
            onInput: onKeywordInput
          }, null, 8, ["modelValue", "prefix-icon"])
        ]),
        (listError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_10, [
              _cache[26] || (_cache[26] = createElementVNode("i", { class: "fa-solid fa-circle-exclamation" }, null, -1)),
              createElementVNode("span", null, toDisplayString(listError.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                text: "",
                onClick: _cache[2] || (_cache[2] = $event => (loadList(true)))
              }, {
                default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (listLoading.value && !rows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_11, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("span", {
                    key: n,
                    class: "myc-loading__row"
                  })
                }), 64))
              ]))
            : (!rows.value.length)
              ? (openBlock(), createBlock(_component_el_empty, {
                  key: 2,
                  class: "myc-empty",
                  "image-size": 72
                }, {
                  description: withCtx(() => [...(_cache[27] || (_cache[27] = [
                    createElementVNode("p", { class: "myc-empty__title" }, "该状态下没有换宿申请", -1),
                    createElementVNode("p", { class: "myc-empty__sub" }, "换宿需求从「发起换宿」开始，三步提交后可在此回看进度", -1)
                  ]))]),
                  default: withCtx(() => [
                    createVNode(_component_el_button, {
                      type: "primary",
                      size: "small",
                      onClick: startNew
                    }, {
                      default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                        createTextVNode("发起换宿", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  _: 1
                }))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 3,
                  data: rows.value,
                  class: "myc-table",
                  size: "small",
                  "highlight-current-row": "",
                  "current-row-key": selectedId.value,
                  "row-key": "change_id",
                  onRowClick: selectRow
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "申请单号",
                      "min-width": "150"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("button", {
                          type: "button",
                          class: "myc-link",
                          onClick: withModifiers($event => (openChangeView(row)), ["stop"])
                        }, toDisplayString(row.change_no), 9, _hoisted_12)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "申请时间",
                      prop: "apply_time",
                      width: "140"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "状态",
                      width: "98"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", {
                          class: normalizeClass(["myc-tag", 'is-' + statusKey(row.status_name)])
                        }, toDisplayString(row.status_name), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "期望楼栋 / 目标床号",
                      "min-width": "170"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", _hoisted_13, toDisplayString(row.target_building || '—'), 1),
                        createElementVNode("span", _hoisted_14, toDisplayString(row.target_bed_no || '未填'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "原床位",
                      "min-width": "140"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", _hoisted_15, toDisplayString(row.origin_building || '—') + " " + toDisplayString(row.origin_room_no || ''), 1),
                        createElementVNode("span", _hoisted_16, toDisplayString(row.origin_bed_no || '—'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "结论与操作",
                      "min-width": "230"
                    }, {
                      default: withCtx(({ row }) => [
                        (row.approve_opinion)
                          ? (openBlock(), createElementBlock("span", {
                              key: 0,
                              class: "myc-opinion",
                              title: row.approve_opinion
                            }, toDisplayString(row.approve_opinion), 9, _hoisted_17))
                          : (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(row.status_name === '待提交' ? '草稿未提交' : row.status_name === '待审批' ? '等待宿管审批' : '—'), 1)),
                        createElementVNode("span", _hoisted_19, [
                          (row.status_name === '待提交')
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                size: "small",
                                text: "",
                                type: "primary",
                                onClick: withModifiers($event => (resumeDraft(row)), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                                  createTextVNode("继续填写", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]))
                            : createCommentVNode("", true),
                          (row.status_name === '待提交')
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 1,
                                size: "small",
                                text: "",
                                type: "danger",
                                onClick: withModifiers($event => (openDelete(row)), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                                  createTextVNode("删除草稿", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]))
                            : createCommentVNode("", true),
                          createVNode(_component_el_button, {
                            size: "small",
                            text: "",
                            onClick: withModifiers($event => (openChangeView(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                              createTextVNode("查看", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data", "current-row-key"])),
        createElementVNode("div", _hoisted_20, [
          createElementVNode("span", _hoisted_21, "共 " + toDisplayString(total.value) + " 条 · 每页 " + toDisplayString(perPage) + " 条", 1),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
            "page-size": perPage,
            total: total.value,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[4] || (_cache[4] = $event => (loadList(false)))
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_22, [
        createElementVNode("div", _hoisted_23, [
          createElementVNode("span", _hoisted_24, toDisplayString(wizardTitle.value), 1),
          (detail.value.change_no)
            ? (openBlock(), createElementBlock("span", _hoisted_25, toDisplayString(detail.value.change_no), 1))
            : createCommentVNode("", true),
          (dirty.value)
            ? (openBlock(), createElementBlock("span", _hoisted_26, "未暂存"))
            : createCommentVNode("", true),
          (saveState.value)
            ? (openBlock(), createElementBlock("span", {
                key: 2,
                class: normalizeClass(["myc-badge", 'is-' + saveState.value.tone])
              }, toDisplayString(saveState.value.text), 3))
            : createCommentVNode("", true)
        ]),
        createVNode(_component_el_steps, {
          active: stepIndex.value,
          "align-center": "",
          "finish-status": "success",
          class: "myc-steps"
        }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock(Fragment, null, renderList(stepDefs, (s, i) => {
              return createVNode(_component_el_step, {
                key: s.key,
                title: s.title,
                description: s.desc
              }, {
                icon: withCtx(() => [
                  createElementVNode("span", {
                    class: normalizeClass(["myc-step-dot", i < stepIndex.value ? 'is-done' : i === stepIndex.value ? 'is-now' : 'is-wait'])
                  }, toDisplayString(i < stepIndex.value ? '✓' : i + 1), 3)
                ]),
                _: 2
              }, 1032, ["title", "description"])
            }), 64))
          ]),
          _: 1
        }, 8, ["active"]),
        (stepIndex.value === 0)
          ? (openBlock(), createElementBlock("div", _hoisted_27, [
              (!bedCard.value.bed_no)
                ? (openBlock(), createElementBlock("div", _hoisted_28, [
                    _cache[33] || (_cache[33] = createElementVNode("p", { class: "myc-empty__title" }, "请先完成入住再申请换宿", -1)),
                    _cache[34] || (_cache[34] = createElementVNode("p", { class: "myc-empty__sub" }, "未查到本人名下床位，入住确认后回到本页即可发起换宿", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: loadOptions
                    }, {
                      default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                        createTextVNode("刷新", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createElementVNode("div", _hoisted_29, [
                      createElementVNode("div", _hoisted_30, [
                        createElementVNode("span", _hoisted_31, toDisplayString(bedCard.value.bed_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["myc-tag", 'is-' + statusKey(bedCard.value.bed_status)])
                        }, toDisplayString(bedCard.value.bed_status), 3),
                        createElementVNode("span", _hoisted_32, toDisplayString(bedCard.value.building) + " · " + toDisplayString(bedCard.value.room_no), 1)
                      ]),
                      createElementVNode("dl", _hoisted_33, [
                        createElementVNode("div", null, [
                          _cache[35] || (_cache[35] = createElementVNode("dt", null, "楼栋", -1)),
                          createElementVNode("dd", null, toDisplayString(bedCard.value.building || '—'), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[36] || (_cache[36] = createElementVNode("dt", null, "房号", -1)),
                          createElementVNode("dd", null, toDisplayString(bedCard.value.room_no || '—') + "（" + toDisplayString(bedCard.value.floor ? bedCard.value.floor + ' 层' : '—') + "）", 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[37] || (_cache[37] = createElementVNode("dt", null, "房型", -1)),
                          createElementVNode("dd", null, toDisplayString(bedCard.value.room_type || '—'), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[38] || (_cache[38] = createElementVNode("dt", null, "床位类型", -1)),
                          createElementVNode("dd", null, toDisplayString(bedCard.value.bed_type || '—'), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[39] || (_cache[39] = createElementVNode("dt", null, "适用性别", -1)),
                          createElementVNode("dd", null, toDisplayString(bedCard.value.gender || '不限'), 1)
                        ]),
                        createElementVNode("div", null, [
                          _cache[40] || (_cache[40] = createElementVNode("dt", null, "同住人数", -1)),
                          createElementVNode("dd", null, toDisplayString(num(bedCard.value.occupied)) + " 人", 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_34, [
                        _cache[42] || (_cache[42] = createElementVNode("span", null, "原床位由床位台账带出，只读；如需修改请先到宿管处更正台账", -1)),
                        createVNode(_component_el_button, {
                          size: "small",
                          text: "",
                          type: "primary",
                          onClick: _cache[5] || (_cache[5] = $event => (openBedView(bedCard.value)))
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode("查看床位详情", -1)
                          ]))]),
                          _: 1
                        })
                      ])
                    ]),
                    _cache[43] || (_cache[43] = createElementVNode("p", { class: "myc-hint" }, "第 1 步：核对原床位无误后点「下一步」填写换宿意向。", -1))
                  ], 64))
            ]))
          : (stepIndex.value === 1)
            ? (openBlock(), createElementBlock("div", _hoisted_35, [
                createVNode(_component_el_form, {
                  "label-width": "96px",
                  class: "myc-form",
                  "label-position": "left"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "期望楼栋",
                      required: "",
                      error: errors.value.building
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          modelValue: form.building,
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.building) = $event)),
                          placeholder: "请选择期望楼栋",
                          class: "myc-form__sel",
                          onChange: touch
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(buildings.value, (b) => {
                              return (openBlock(), createBlock(_component_el_option, {
                                key: b,
                                label: b,
                                value: b
                              }, null, 8, ["label", "value"]))
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["error"]),
                    createVNode(_component_el_form_item, {
                      label: "目标床号",
                      required: "",
                      error: errors.value.bedNo
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.bedNo,
                          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.bedNo) = $event)),
                          maxlength: "32",
                          placeholder: "如 T12（按期望楼栋现有床号填写）",
                          onInput: touch
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["error"]),
                    createVNode(_component_el_form_item, {
                      label: "换宿原因",
                      required: "",
                      error: errors.value.reason
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.reason,
                          "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.reason) = $event)),
                          type: "textarea",
                          rows: 4,
                          maxlength: "500",
                          "show-word-limit": "",
                          placeholder: "写清换宿原因（不少于 10 字），如宿舍潮湿、朝向、与同学作息冲突等",
                          onInput: touch
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }, 8, ["error"])
                  ]),
                  _: 1
                }),
                _cache[44] || (_cache[44] = createElementVNode("p", { class: "myc-hint" }, "第 2 步：期望楼栋必选、目标床号必填、原因不少于 10 字；可先「暂存草稿」，下次回来接着填。", -1))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_36, [
                (readOnly.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_37, " 该单已" + toDisplayString(detail.value.status_name) + "，仅可查看进度与结论，不能再次修改或提交。 ", 1))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_38, [
                  _cache[45] || (_cache[45] = createElementVNode("p", { class: "myc-checklist__title" }, "提交前校验清单", -1)),
                  createElementVNode("ul", _hoisted_39, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (item) => {
                      return (openBlock(), createElementBlock("li", {
                        key: item.key,
                        class: normalizeClass(item.ok ? 'is-ok' : 'is-bad'),
                        onClick: $event => (goStep(item.step))
                      }, [
                        createElementVNode("i", {
                          class: normalizeClass(item.ok ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation')
                        }, null, 2),
                        createElementVNode("span", _hoisted_41, toDisplayString(item.label), 1),
                        createElementVNode("span", _hoisted_42, toDisplayString(item.value), 1),
                        createElementVNode("em", _hoisted_43, toDisplayString(item.ok ? '已通过' : '去补填'), 1)
                      ], 10, _hoisted_40))
                    }), 128))
                  ])
                ]),
                createElementVNode("dl", _hoisted_44, [
                  createElementVNode("div", null, [
                    _cache[46] || (_cache[46] = createElementVNode("dt", null, "原床位", -1)),
                    createElementVNode("dd", null, toDisplayString(bedCard.value.building || '—') + " " + toDisplayString(bedCard.value.room_no || '') + " " + toDisplayString(bedCard.value.bed_no || ''), 1)
                  ]),
                  createElementVNode("div", null, [
                    _cache[47] || (_cache[47] = createElementVNode("dt", null, "期望楼栋", -1)),
                    createElementVNode("dd", null, toDisplayString(form.building || '—'), 1)
                  ]),
                  createElementVNode("div", null, [
                    _cache[48] || (_cache[48] = createElementVNode("dt", null, "目标床号", -1)),
                    createElementVNode("dd", null, toDisplayString(form.bedNo || '—'), 1)
                  ]),
                  createElementVNode("div", null, [
                    _cache[49] || (_cache[49] = createElementVNode("dt", null, "换宿原因", -1)),
                    createElementVNode("dd", _hoisted_45, toDisplayString(form.reason || '—'), 1)
                  ])
                ]),
                _cache[50] || (_cache[50] = createElementVNode("p", { class: "myc-hint" }, "第 3 步：三项校验全绿后提交；提交后不可修改，被驳回可在进度区补充理由重提。", -1))
              ])),
        (stepIndex.value !== 0 || bedCard.value.bed_no)
          ? (openBlock(), createElementBlock("div", _hoisted_46, [
              (stepIndex.value > 0 && !readOnly.value)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    size: "small",
                    disabled: saving.value,
                    onClick: prevStep
                  }, {
                    default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                      createTextVNode("上一步", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]))
                : createCommentVNode("", true),
              (stepIndex.value === 1)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    size: "small",
                    loading: saving.value,
                    disabled: readOnly.value,
                    onClick: _cache[9] || (_cache[9] = $event => (saveDraft(false)))
                  }, {
                    default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                      createTextVNode("暂存草稿", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading", "disabled"]))
                : createCommentVNode("", true),
              (stepIndex.value < 2)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 2,
                    type: "primary",
                    size: "small",
                    class: "myc-btn-main",
                    disabled: !canNext.value || readOnly.value,
                    onClick: nextStep
                  }, {
                    default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                      createTextVNode("下一步", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]))
                : (openBlock(), createBlock(_component_el_button, {
                    key: 3,
                    type: "primary",
                    size: "small",
                    class: "myc-btn-main",
                    disabled: !checklistOk.value || readOnly.value,
                    onClick: openSubmit
                  }, {
                    default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                      createTextVNode("提交申请", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]))
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_47, [
        createElementVNode("div", _hoisted_48, [
          _cache[56] || (_cache[56] = createElementVNode("span", { class: "myc-progress__title" }, "审批进度", -1)),
          (progressError.value)
            ? (openBlock(), createElementBlock("span", _hoisted_49, toDisplayString(progressError.value), 1))
            : (openBlock(), createElementBlock("span", _hoisted_50, toDisplayString(detail.value.change_no || '未选择申请'), 1)),
          (canResubmit.value)
            ? (openBlock(), createBlock(_component_el_button, {
                key: 2,
                size: "small",
                type: "primary",
                plain: "",
                icon: unref(EditPen),
                onClick: openResubmit
              }, {
                default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                  createTextVNode(" 补充理由重提 ", -1)
                ]))]),
                _: 1
              }, 8, ["icon"]))
            : createCommentVNode("", true)
        ]),
        (progressLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_51, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("span", {
                  key: n,
                  class: "myc-loading__node"
                })
              }), 64))
            ]))
          : (openBlock(), createElementBlock("ul", _hoisted_52, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(progressNodes.value, (n) => {
                return (openBlock(), createElementBlock("li", {
                  key: n.node_key,
                  class: normalizeClass(["myc-timeline__item", 'is-' + n.node_state])
                }, [
                  _cache[57] || (_cache[57] = createElementVNode("span", { class: "myc-timeline__dot" }, [
                    createElementVNode("i", { class: "fa-solid fa-circle" })
                  ], -1)),
                  createElementVNode("div", _hoisted_53, [
                    createElementVNode("span", _hoisted_54, toDisplayString(n.node_name), 1),
                    createElementVNode("span", _hoisted_55, toDisplayString(n.node_time || '待发生'), 1),
                    createElementVNode("span", {
                      class: "myc-timeline__desc",
                      title: n.node_desc
                    }, toDisplayString(n.node_desc), 9, _hoisted_56)
                  ])
                ], 2))
              }), 128))
            ]))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: submitOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((submitOpen).value = $event)),
      title: "确认提交换宿申请",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "myc-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: saving.value,
          onClick: _cache[10] || (_cache[10] = $event => (submitOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[63] || (_cache[63] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          loading: saving.value,
          onClick: doSubmit
        }, {
          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
            createTextVNode("确认提交", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_57, [
          createElementVNode("span", _hoisted_58, toDisplayString(detail.value.change_no || '新申请'), 1),
          _cache[58] || (_cache[58] = createElementVNode("span", { class: "myc-dialog__state" }, "提交后进入待审批，不可修改", -1))
        ]),
        createElementVNode("dl", _hoisted_59, [
          createElementVNode("div", null, [
            _cache[59] || (_cache[59] = createElementVNode("dt", null, "原床位", -1)),
            createElementVNode("dd", null, toDisplayString(bedCard.value.building || '—') + " " + toDisplayString(bedCard.value.room_no || '') + " " + toDisplayString(bedCard.value.bed_no || ''), 1)
          ]),
          createElementVNode("div", null, [
            _cache[60] || (_cache[60] = createElementVNode("dt", null, "期望楼栋", -1)),
            createElementVNode("dd", null, toDisplayString(form.building), 1)
          ]),
          createElementVNode("div", null, [
            _cache[61] || (_cache[61] = createElementVNode("dt", null, "目标床号", -1)),
            createElementVNode("dd", null, toDisplayString(form.bedNo), 1)
          ]),
          createElementVNode("div", null, [
            _cache[62] || (_cache[62] = createElementVNode("dt", null, "换宿原因", -1)),
            createElementVNode("dd", null, toDisplayString(form.reason), 1)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: resubmitOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((resubmitOpen).value = $event)),
      title: "补充理由后重新提交",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "myc-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: saving.value,
          onClick: _cache[13] || (_cache[13] = $event => (resubmitOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[66] || (_cache[66] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          loading: saving.value,
          disabled: resubmitReason.value.trim().length < 10,
          onClick: doResubmit
        }, {
          default: withCtx(() => [...(_cache[67] || (_cache[67] = [
            createTextVNode(" 确认重提 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_60, [
          createElementVNode("span", _hoisted_61, "原单 " + toDisplayString(resubmitSource.value.change_no), 1),
          _cache[65] || (_cache[65] = createElementVNode("span", { class: "myc-dialog__state" }, "重提生成新单，原单保留为已驳回", -1))
        ]),
        createElementVNode("p", _hoisted_62, "驳回意见：" + toDisplayString(resubmitSource.value.approve_opinion || '—'), 1),
        createVNode(_component_el_form, {
          "label-width": "88px",
          "label-position": "left",
          class: "myc-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "重提理由",
              required: "",
              error: resubmitError.value
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: resubmitReason.value,
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((resubmitReason).value = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "500",
                  "show-word-limit": "",
                  placeholder: "补充说明后重新提交（不少于 10 字）"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["error"])
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: deleteOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((deleteOpen).value = $event)),
      title: "删除换宿草稿",
      width: "440px",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "myc-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          disabled: saving.value,
          onClick: _cache[15] || (_cache[15] = $event => (deleteOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[70] || (_cache[70] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "danger",
          size: "small",
          loading: saving.value,
          onClick: doDelete
        }, {
          default: withCtx(() => [...(_cache[71] || (_cache[71] = [
            createTextVNode("确认删除", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        _cache[72] || (_cache[72] = createElementVNode("p", { class: "myc-dialog__warn" }, "删除后该草稿不可恢复，已填内容将清空。", -1)),
        createElementVNode("dl", _hoisted_63, [
          createElementVNode("div", null, [
            _cache[68] || (_cache[68] = createElementVNode("dt", null, "申请单号", -1)),
            createElementVNode("dd", null, toDisplayString(deleteRow.value.change_no), 1)
          ]),
          createElementVNode("div", null, [
            _cache[69] || (_cache[69] = createElementVNode("dt", null, "期望楼栋", -1)),
            createElementVNode("dd", null, toDisplayString(deleteRow.value.target_building || '未填'), 1)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: changeViewOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((changeViewOpen).value = $event)),
      title: "查看换宿申请单",
      width: "80%",
      top: "5vh",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "myc-dialog"
    }, {
      default: withCtx(() => [
        _cache[73] || (_cache[73] = createElementVNode("p", { class: "myc-dialog__hint" }, "只读回看该申请单；修改请在草稿状态回到本页「继续填写」。", -1)),
        (changeViewOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: unref(changeFormPath),
              mode: "view",
              id: changeViewId.value,
              onSuccess: _cache[17] || (_cache[17] = $event => (changeViewOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: bedViewOpen.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((bedViewOpen).value = $event)),
      title: "查看床位详情",
      width: "80%",
      top: "5vh",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "myc-dialog"
    }, {
      default: withCtx(() => [
        _cache[74] || (_cache[74] = createElementVNode("p", { class: "myc-dialog__hint" }, "床位台账只读回看，床态变更请在宿管端「宿舍床位管理台」办理。", -1)),
        (bedViewOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: unref(bedFormPath),
              mode: "view",
              id: bedViewId.value,
              onSuccess: _cache[19] || (_cache[19] = $event => (bedViewOpen.value = false))
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0f70094e"]]);

export { Page, Page as default };
