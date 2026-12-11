const { reactive, ref, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, normalizeClass, createCommentVNode, withKeys, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "dma",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "dma-bar" };
const _hoisted_3 = { class: "dma-bar__filters" };
const _hoisted_4 = { class: "dma-bar__meta" };
const _hoisted_5 = { class: "dma-chip" };
const _hoisted_6 = { class: "dma-chip" };
const _hoisted_7 = { class: "dma-chip dma-chip--warn" };
const _hoisted_8 = { class: "dma-updated" };
const _hoisted_9 = { class: "dma-main" };
const _hoisted_10 = { class: "dma-col dma-col--rooms" };
const _hoisted_11 = { class: "dma-col__head" };
const _hoisted_12 = { class: "dma-tabs__label" };
const _hoisted_13 = { class: "dma-tabs__num" };
const _hoisted_14 = { class: "dma-col__sub" };
const _hoisted_15 = {
  key: 0,
  class: "dma-warn"
};
const _hoisted_16 = {
  key: 0,
  class: "dma-skeleton",
  "aria-busy": "true"
};
const _hoisted_17 = {
  key: 1,
  class: "dma-state dma-state--error"
};
const _hoisted_18 = { class: "dma-state__sub" };
const _hoisted_19 = {
  key: 2,
  class: "dma-state"
};
const _hoisted_20 = { class: "dma-state__main" };
const _hoisted_21 = { class: "dma-state__ops" };
const _hoisted_22 = {
  key: 3,
  class: "dma-cards"
};
const _hoisted_23 = ["aria-selected", "onClick"];
const _hoisted_24 = { class: "dma-card__top" };
const _hoisted_25 = { class: "dma-card__no" };
const _hoisted_26 = { class: "dma-card__meta" };
const _hoisted_27 = { class: "dma-card__meta" };
const _hoisted_28 = ["title"];
const _hoisted_29 = { class: "dma-card__foot" };
const _hoisted_30 = {
  key: 0,
  class: "dma-tag dma-tag--warn"
};
const _hoisted_31 = {
  key: 1,
  class: "dma-tag dma-tag--muted"
};
const _hoisted_32 = ["onClick"];
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "dma-col dma-col--beds" };
const _hoisted_35 = { class: "dma-col__head" };
const _hoisted_36 = { class: "dma-head__line" };
const _hoisted_37 = { class: "dma-head__room" };
const _hoisted_38 = ["title"];
const _hoisted_39 = { class: "dma-kpis" };
const _hoisted_40 = ["onClick"];
const _hoisted_41 = { class: "dma-kpi__label" };
const _hoisted_42 = { class: "dma-kpi__value" };
const _hoisted_43 = { class: "dma-check" };
const _hoisted_44 = {
  key: 0,
  class: "dma-warn"
};
const _hoisted_45 = {
  key: 1,
  class: "dma-ok"
};
const _hoisted_46 = ["title"];
const _hoisted_47 = {
  key: 1,
  class: "dma-head__empty"
};
const _hoisted_48 = { class: "dma-col__body" };
const _hoisted_49 = {
  key: 0,
  class: "dma-state"
};
const _hoisted_50 = {
  key: 1,
  class: "dma-skeleton",
  "aria-busy": "true"
};
const _hoisted_51 = {
  key: 2,
  class: "dma-state dma-state--error"
};
const _hoisted_52 = { class: "dma-state__sub" };
const _hoisted_53 = {
  key: 3,
  class: "dma-state"
};
const _hoisted_54 = { class: "dma-state__main" };
const _hoisted_55 = { class: "dma-state__ops" };
const _hoisted_56 = ["onClick"];
const _hoisted_57 = { key: 0 };
const _hoisted_58 = {
  key: 1,
  class: "dma-muted"
};
const _hoisted_59 = ["disabled", "title", "onClick"];
const _hoisted_60 = ["onClick"];
const _hoisted_61 = ["onClick"];
const _hoisted_62 = { class: "dma-col__foot" };
const _hoisted_63 = { class: "dma-col__foot-total" };
const _hoisted_64 = { class: "dma-dialog__hint" };
const _hoisted_65 = { class: "dma-dialog__hint" };
const _hoisted_66 = {
  key: 0,
  class: "dma-form-error"
};
const _hoisted_67 = { class: "dma-dialog__hint" };
const _hoisted_68 = {
  key: 0,
  class: "dma-form-error"
};
const ROOM_TABLE = 'lc_dorm_room_6beil8';
const BED_TABLE = 'lc_dorm_bed_6beil8';
const PER_PAGE_ROOMS = 200;
const PER_PAGE_BEDS = 200;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
  rooms: '/api/lc/data-service/svc_dm_admin_desk_rooms',
  beds: '/api/lc/data-service/svc_dm_admin_desk_beds',
  stats: '/api/lc/data-service/svc_dm_admin_desk_stats',
  options: '/api/lc/data-service/svc_dm_admin_desk_options',
  checkin: '/api/lc/data-service/svc_dm_admin_desk_checkin',
  bedStatus: '/api/lc/data-service/svc_dm_admin_desk_bed_status',
  roomStatus: '/api/lc/data-service/svc_dm_admin_desk_room_status',
  bedCreate: '/lowCode/data/lc_dorm_bed_6beil8',
  bind: '/lowCode/data/relations/bind'
};

const SEG = {
  free: '#5B6B82',
  alloc: '#1B5FA8',
  occ: '#2E9E5B',
  rel: '#D98A1F'
};
const STATUS_COLOR = {
  可用: '#2E9E5B',
  维修: '#D98A1F',
  停用: '#C24B4B',
  空闲: '#5B6B82',
  已分配: '#1B5FA8',
  已入住: '#2E9E5B',
  已释放: '#D98A1F'
};

const filters = reactive({ campus: '', building: '', keyword: '' });
const options = reactive({ campus: [], building: [], bed_type: [], bed_status: [], room_status: [] });
const stats = reactive({
  rooms: 0,
  beds: 0,
  free_beds: 0,
  allocated_beds: 0,
  occupied_beds: 0,
  released_beds: 0,
  rooms_available: 0,
  rooms_repair: 0,
  rooms_disabled: 0,
  short_rooms: 0
});
const updatedAt = ref('');
const activeStatus = ref('');

const rooms = ref([]);
const roomsLoading = ref(false);
const roomsError = ref('');
const roomsTruncated = ref(false);
const selectedRoom = ref(null);

const beds = ref([]);
const bedsLoading = ref(false);
const bedsError = ref('');
const bedsPage = ref(1);
const bedsPerPage = ref(10);
const activeBedId = ref('');
const bedStatusFilter = ref('');

const formDlg = reactive({ open: false, title: '', hint: '', mode: 'view', id: '', path: '' });
const bedCreate = reactive({
  open: false,
  bed_no: '',
  bed_type: '',
  bed_status: '',
  bed_remark: '',
  submitting: false,
  error: ''
});
const roomStatusDlg = reactive({
  open: false,
  id: '',
  roomNo: '',
  from: '',
  target: '',
  remark: '',
  submitting: false,
  error: ''
});

let roomsSeq = 0;
let bedsSeq = 0;
let keywordTimer = null;

const num = (v) => (v === null || v === undefined || v === '' ? 0 : Number(v));

const statusTabs = computed(() => [
  { name: '', label: '全部', count: num(stats.rooms) },
  { name: '可用', label: '可用', count: num(stats.rooms_available) },
  { name: '维修', label: '维修', count: num(stats.rooms_repair) },
  { name: '停用', label: '停用', count: num(stats.rooms_disabled) }
]);

const shortBeds = computed(() => {
  const r = selectedRoom.value;
  if (!r) return 0
  return Math.max(num(r.bed_count) - num(r.bed_total), 0)
});

const kpis = computed(() => {
  const r = selectedRoom.value;
  const pick = (key) => (r ? num(r[key]) : '—');
  return [
    { key: 'free_beds', name: '空闲', label: '空闲', value: pick('free_beds'), tone: 'muted' },
    { key: 'allocated_beds', name: '已分配', label: '已分配', value: pick('allocated_beds'), tone: 'info' },
    { key: 'occupied_beds', name: '已入住', label: '已入住', value: pick('occupied_beds'), tone: 'ok' },
    { key: 'released_beds', name: '已释放', label: '已释放', value: pick('released_beds'), tone: 'warn' }
  ]
});

const roomContext = computed(() => {
  const r = selectedRoom.value;
  if (!r) return ''
  const parts = [
    r.building_name || '未填楼栋',
    r.campus_name || '未分类',
    r.room_type_name || '未分类',
    num(r.floor_no) + ' 层',
    '适用' + (r.gender_name || '不限'),
    '宿管 ' + (r.manage_user_name || '未指定')
  ];
  return parts.join(' · ')
});

const filteredBeds = computed(() => {
  const key = bedStatusFilter.value;
  if (!key) return beds.value
  return beds.value.filter((b) => b.bed_status_name === key)
});

const pagedBeds = computed(() => {
  const start = (bedsPage.value - 1) * bedsPerPage.value;
  return filteredBeds.value.slice(start, start + bedsPerPage.value)
});

const emptyRoomsText = computed(() => {
  if (activeStatus.value) return '当前条件下没有「' + activeStatus.value + '」房间'
  return '当前筛选下没有房间'
});
const emptyBedsText = computed(() => {
  if (bedStatusFilter.value) return '本房没有「' + bedStatusFilter.value + '」床位'
  return '本房还没有登记床位'
});

function statusStyle(name) {
  const color = STATUS_COLOR[name] || '#5B6B82';
  return { color, borderColor: color, background: color + '1A' }
}
function allocatable(row) {
  return !!row && row.room_status_name === '可用'
}
function fmtDate(v) {
  if (!v) return ''
  const s = String(v).replace('T', ' ');
  return s.length > 16 ? s.slice(0, 16) : s
}
function bedSegments(row) {
  const total = num(row.bed_total);
  const defs = [
    { key: 'free', value: num(row.free_beds) },
    { key: 'alloc', value: num(row.allocated_beds) },
    { key: 'occ', value: num(row.occupied_beds) },
    { key: 'rel', value: num(row.released_beds) }
  ];
  return defs.map((d) => ({
    key: d.key,
    color: SEG[d.key],
    width: total > 0 ? Math.round((d.value * 1000) / total) / 10 : 0
  }))
}
function segTitle(row) {
  return (
    '空闲 ' + num(row.free_beds) + ' · 已分配 ' + num(row.allocated_beds) +
    ' · 已入住 ' + num(row.occupied_beds) + ' · 已释放 ' + num(row.released_beds)
  )
}
function checkinBlockReason(row) {
  if (!row) return ''
  if (!allocatable(selectedRoom.value)) {
    return '该房当前为「' + (selectedRoom.value ? selectedRoom.value.room_status_name : '') + '」，其空床不进可分配池，暂不能确认入住'
  }
  if (row.bed_status_name !== '已分配') return '仅「已分配」可确认入住，当前为「' + row.bed_status_name + '」'
  return ''
}
function nextStatus(row) {
  if (!row) return null
  if (row.bed_status_name === '已入住') return { label: '设为已释放', target: '已释放' }
  if (row.bed_status_name === '已释放') return { label: '回空闲池', target: '空闲' }
  return null
}
function bedRowClass({ row }) {
  return row && row.id === activeBedId.value ? 'dma-row-current' : ''
}
function onBedRowClick(row) {
  activeBedId.value = row && row.id ? row.id : '';
}

function appId() {
  const hit = String((typeof window !== 'undefined' && window.location && window.location.pathname) || '').match(
    /\/app\/([A-Za-z0-9_]+)\//
  );
  if (hit) return hit[1]
  return (typeof window !== 'undefined' && window.__HC_APP_ID__) || ''
}
function pagePath(table, code) {
  const id = appId();
  const tail = '/dynamic/' + table + '/' + code;
  return id ? '/app/' + id + tail : tail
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
  if (data && typeof data.total !== 'undefined') return Number(data.total) || 0
  return rowsOf(data).length
}

async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const list = rowsOf(data);
    const pick = (kind) => list.filter((r) => r.kind === kind).map((r) => ({ value: r.value, label: r.label }));
    options.campus = pick('campus');
    options.building = pick('building');
    options.bed_type = pick('bed_type');
    options.bed_status = pick('bed_status');
    options.room_status = pick('room_status');
  } catch (e) {
    options.campus = [];
    options.building = [];
    options.bed_type = [];
    options.bed_status = [];
    options.room_status = [];
  }
}

async function loadStats() {
  try {
    const data = await callService(API.stats, { campus: filters.campus, building: filters.building });
    const row = rowsOf(data)[0] || {};
    Object.keys(stats).forEach((k) => {
      stats[k] = row[k] === null || row[k] === undefined ? 0 : Number(row[k]);
    });
    updatedAt.value = row.updated_at || '';
  } catch (e) {
    updatedAt.value = '';
  }
}

async function loadBeds(roomId) {
  const seq = ++bedsSeq;
  bedsLoading.value = true;
  bedsError.value = '';
  bedStatusFilter.value = '';
  bedsPage.value = 1;
  try {
    const data = await callService(API.beds, { roomId: roomId, page: 1, perPage: PER_PAGE_BEDS });
    if (seq !== bedsSeq) return
    beds.value = rowsOf(data);
    activeBedId.value = beds.value.length ? beds.value[0].id : '';
  } catch (e) {
    if (seq !== bedsSeq) return
    bedsError.value = e.message || '床位服务异常';
    beds.value = [];
    activeBedId.value = '';
  } finally {
    if (seq === bedsSeq) bedsLoading.value = false;
  }
}

function selectRoom(row) {
  if (!row || (selectedRoom.value && selectedRoom.value.id === row.id)) return
  selectedRoom.value = row;
  beds.value = [];
  loadBeds(row.id);
}

async function loadRooms(opts) {
  const keep = !!(opts && opts.keep);
  const seq = ++roomsSeq;
  roomsLoading.value = true;
  roomsError.value = '';
  try {
    const data = await callService(API.rooms, {
      campus: filters.campus,
      building: filters.building,
      status: activeStatus.value,
      keyword: filters.keyword,
      page: 1,
      perPage: PER_PAGE_ROOMS
    });
    if (seq !== roomsSeq) return
    const list = rowsOf(data);
    roomsTruncated.value = totalOf(data) > list.length;
    rooms.value = list;
    if (keep && selectedRoom.value) {
      const still = list.find((r) => r.id === selectedRoom.value.id);
      if (still) {
        selectedRoom.value = still;
        await loadBeds(still.id);
        return
      }
    }
    if (list.length) {
      selectedRoom.value = null;
      selectRoom(list[0]);
    } else {
      selectedRoom.value = null;
      bedsSeq++;
      beds.value = [];
      bedsError.value = '';
      bedsLoading.value = false;
    }
  } catch (e) {
    if (seq !== roomsSeq) return
    roomsError.value = e.message || '房间服务异常';
    rooms.value = [];
  } finally {
    if (seq === roomsSeq) roomsLoading.value = false;
  }
}

function reloadRooms() {
  return loadRooms()
}
function reloadBeds() {
  if (!selectedRoom.value) return Promise.resolve()
  const page = bedsPage.value;
  return loadBeds(selectedRoom.value.id).then(() => {
    bedsPage.value = page;
  })
}
async function refreshAll() {
  await Promise.all([loadStats(), loadOptions(), loadRooms({ keep: true })]);
}
function onFilterChange() {
  loadStats();
  loadRooms();
}
function onKeyword() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    loadStats();
    loadRooms();
  }, 300);
}
function resetFilters() {
  filters.campus = '';
  filters.building = '';
  filters.keyword = '';
  activeStatus.value = '';
  loadStats();
  loadRooms();
}
function moveRoom(step) {
  if (!rooms.value.length) return
  const idx = rooms.value.findIndex((r) => selectedRoom.value && r.id === selectedRoom.value.id);
  const next = Math.min(Math.max(idx + step, 0), rooms.value.length - 1);
  if (next === idx) return
  selectRoom(rooms.value[next]);
}
function toggleBedFilter(name) {
  bedStatusFilter.value = bedStatusFilter.value === name ? '' : name;
  bedsPage.value = 1;
}
function onBedPage(page) {
  bedsPage.value = page;
}

async function checkin(row) {
  if (!row) return
  if (!allocatable(selectedRoom.value)) {
    ElMessage.warning('该房当前为「' + selectedRoom.value.room_status_name + '」，空床不会进入可分配池，暂不能确认入住');
    return
  }
  if (row.bed_status_name !== '已分配') {
    ElMessage.warning('仅「已分配」可确认入住，当前为「' + row.bed_status_name + '」');
    return
  }
  try {
    await ElMessageBox.confirm(
      '确认把床位「' + row.bed_no + '」转为已入住并记录当前入住时间？该动作会写回床位台账。',
      '确认入住',
      { type: 'warning', confirmButtonText: '确认入住', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  const snap = { status: row.bed_status_name, time: row.checkin_time };
  try {
    const affected = await callService(API.checkin, { id: row.id });
    if (!Number(affected)) throw new Error('状态已变化，已刷新')
    ElMessage.success('床位「' + row.bed_no + '」已确认入住');
    await Promise.all([reloadBeds(), loadRooms({ keep: true }), loadStats()]);
  } catch (err) {
    row.bed_status_name = snap.status;
    row.checkin_time = snap.time;
    ElMessage.error((err && err.message) || '确认入住失败');
  }
}

async function changeBedStatus(row) {
  const next = nextStatus(row);
  if (!row || !next) return
  try {
    await ElMessageBox.confirm(
      '确认把床位「' + row.bed_no + '」从「' + row.bed_status_name + '」改为「' + next.target + '」？',
      '确认改床态',
      { type: 'warning', confirmButtonText: '确认', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  const snap = row.bed_status_name;
  try {
    const affected = await callService(API.bedStatus, {
      id: row.id,
      fromStatus: row.bed_status_name,
      targetStatus: next.target
    });
    if (!Number(affected)) throw new Error('状态已变化，已刷新')
    ElMessage.success('床位状态已更新为「' + next.target + '」');
    await Promise.all([reloadBeds(), loadRooms({ keep: true }), loadStats()]);
  } catch (err) {
    row.bed_status_name = snap;
    ElMessage.error((err && err.message) || '改床态失败');
  }
}

function openRoomStatus(row) {
  if (!row) return
  roomStatusDlg.open = true;
  roomStatusDlg.id = row.id;
  roomStatusDlg.roomNo = row.room_no;
  roomStatusDlg.from = row.room_status_name;
  roomStatusDlg.target = row.room_status_name;
  roomStatusDlg.remark = '';
  roomStatusDlg.error = '';
  roomStatusDlg.submitting = false;
}

async function submitRoomStatus() {
  if (!roomStatusDlg.id || !roomStatusDlg.target) return
  if (roomStatusDlg.target === roomStatusDlg.from) {
    roomStatusDlg.error = '目标状态与当前状态相同，无需切换';
    return
  }
  try {
    await ElMessageBox.confirm(
      '确认把房间「' + roomStatusDlg.roomNo + '」从「' + roomStatusDlg.from + '」改为「' +
        roomStatusDlg.target + '」？维修/停用会同时影响可分配床位池。',
      '确认改房态',
      { type: 'warning', confirmButtonText: '确认切换', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  const snap = roomStatusDlg.from;
  roomStatusDlg.submitting = true;
  roomStatusDlg.error = '';
  try {
    const affected = await callService(API.roomStatus, {
      id: roomStatusDlg.id,
      fromStatus: snap,
      targetStatus: roomStatusDlg.target,
      remark: roomStatusDlg.remark
    });
    if (!Number(affected)) throw new Error('状态已变化，已刷新')
    ElMessage.success('房间状态已更新为「' + roomStatusDlg.target + '」');
    roomStatusDlg.open = false;
    await Promise.all([loadRooms({ keep: true }), loadStats()]);
  } catch (err) {
    roomStatusDlg.error = (err && err.message) || '改房态失败';
  } finally {
    roomStatusDlg.submitting = false;
  }
}

function openBedCreate() {
  if (!selectedRoom.value) {
    ElMessage.warning('请先在左侧选择房间');
    return
  }
  bedCreate.open = true;
  bedCreate.bed_no = '';
  bedCreate.bed_type = options.bed_type.length ? options.bed_type[0].value : '';
  bedCreate.bed_status = options.bed_status.length ? options.bed_status[0].value : '';
  bedCreate.bed_remark = '';
  bedCreate.error = '';
  bedCreate.submitting = false;
}

async function submitBedCreate() {
  const room = selectedRoom.value;
  if (!room) return
  const no = String(bedCreate.bed_no || '').trim();
  if (!no) {
    bedCreate.error = '床位号不能为空';
    return
  }
  const dup = beds.value.some((b) => String(b.bed_no || '').trim().toLowerCase() === no.toLowerCase());
  if (dup) {
    bedCreate.error = '本房已有床位号「' + no + '」，请换一个';
    return
  }
  bedCreate.submitting = true;
  bedCreate.error = '';
  try {
    const payload = { bed_no: no };
    if (bedCreate.bed_type) payload.bed_type = String(bedCreate.bed_type);
    if (bedCreate.bed_status) payload.bed_status = String(bedCreate.bed_status);
    if (bedCreate.bed_remark) payload.bed_remark = bedCreate.bed_remark;
    const created = await callService(API.bedCreate, payload);
    const newId = created && typeof created === 'object' ? created.id : created;
    if (newId) {
      try {
        await request({
          url: API.bind,
          method: 'post',
          data: {
            mainTable: ROOM_TABLE,
            mainId: String(room.id),
            fieldName: 'beds',
            relateTable: BED_TABLE,
            relateIds: [String(newId)]
          }
        });
      } catch (bindErr) {
        ElMessage.warning('床位「' + no + '」已建立，但未挂到本房，请稍后重试绑定或联系管理员');
      }
    }
    ElMessage.success('已新增床位 ' + no);
    bedCreate.open = false;
    await Promise.all([loadBeds(room.id), loadRooms({ keep: true }), loadStats()]);
  } catch (err) {
    bedCreate.error = (err && err.message) || '新增床位失败';
  } finally {
    bedCreate.submitting = false;
  }
}

function openFormDlg(title, hint, mode, id, path) {
  formDlg.open = true;
  formDlg.title = title;
  formDlg.hint = hint;
  formDlg.mode = mode;
  formDlg.id = id || '';
  formDlg.path = path;
}
function openRoomView(row) {
  if (!row) return
  openFormDlg('查看房间 ' + row.room_no, '生成页（M10 宿舍房间）· 只读', 'view', row.id, pagePath(ROOM_TABLE, 'form'));
}
function openBedForm(row, mode) {
  if (!row) return
  const label = mode === 'edit' ? '修改床位 ' : '查看床位 ';
  openFormDlg(label + row.bed_no, '生成页（M11 宿舍床位）· ' + (mode === 'edit' ? '保存后回刷本房' : '只读'), mode, row.id, pagePath(BED_TABLE, 'form'));
}
function onFormSuccess() {
  formDlg.open = false;
  if (selectedRoom.value) loadBeds(selectedRoom.value.id);
  loadRooms({ keep: true });
  loadStats();
}
function onFormSwitchMode(mode, id) {
  formDlg.mode = mode || 'view';
  if (id) formDlg.id = id;
}

watch(activeStatus, () => {
  bedsPage.value = 1;
  loadRooms();
});
watch(bedStatusFilter, () => {
  bedsPage.value = 1;
});

onMounted(() => {
  loadOptions();
  loadStats();
  loadRooms();
});
onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
  roomsSeq++;
  bedsSeq++;
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_select, {
          modelValue: filters.campus,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.campus) = $event)),
          class: "dma-sel",
          size: "small",
          placeholder: "全部校区",
          clearable: "",
          onChange: onFilterChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(options.campus, (o) => {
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
          modelValue: filters.building,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.building) = $event)),
          class: "dma-sel",
          size: "small",
          placeholder: "全部楼栋",
          clearable: "",
          onChange: onFilterChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(options.building, (o) => {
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
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.keyword) = $event)),
          class: "dma-kw",
          size: "small",
          placeholder: "房号 / 楼栋",
          clearable: "",
          onInput: onKeyword
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          size: "small",
          onClick: resetFilters
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode("重置", -1)
          ]))]),
          _: 1
        })
      ]),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("span", _hoisted_5, [
          _cache[26] || (_cache[26] = createTextVNode("房间", -1)),
          createElementVNode("em", null, toDisplayString(stats.rooms), 1)
        ]),
        createElementVNode("span", _hoisted_6, [
          _cache[27] || (_cache[27] = createTextVNode("床位", -1)),
          createElementVNode("em", null, toDisplayString(stats.beds), 1)
        ]),
        createElementVNode("span", _hoisted_7, [
          _cache[28] || (_cache[28] = createTextVNode("空床", -1)),
          createElementVNode("em", null, toDisplayString(stats.free_beds), 1)
        ]),
        createElementVNode("span", {
          class: normalizeClass(["dma-chip", { 'dma-chip--danger': Number(stats.short_rooms) > 0 }])
        }, [
          _cache[29] || (_cache[29] = createTextVNode(" 缺床房", -1)),
          createElementVNode("em", null, toDisplayString(stats.short_rooms), 1)
        ], 2),
        createElementVNode("span", _hoisted_8, "数据更新 " + toDisplayString(updatedAt.value || '—'), 1),
        createVNode(_component_el_button, {
          size: "small",
          loading: roomsLoading.value,
          onClick: refreshAll
        }, {
          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      createElementVNode("aside", _hoisted_10, [
        createElementVNode("div", _hoisted_11, [
          createVNode(_component_el_tabs, {
            modelValue: activeStatus.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((activeStatus).value = $event)),
            class: "dma-tabs"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(statusTabs.value, (t) => {
                return (openBlock(), createBlock(_component_el_tab_pane, {
                  key: t.name,
                  name: t.name
                }, {
                  label: withCtx(() => [
                    createElementVNode("span", _hoisted_12, [
                      createTextVNode(toDisplayString(t.label), 1),
                      createElementVNode("em", _hoisted_13, toDisplayString(t.count), 1)
                    ])
                  ]),
                  _: 2
                }, 1032, ["name"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_14, [
            createElementVNode("span", null, "共 " + toDisplayString(rooms.value.length) + " 间", 1),
            (roomsTruncated.value)
              ? (openBlock(), createElementBlock("span", _hoisted_15, "仅显示前 200 间"))
              : createCommentVNode("", true),
            _cache[31] || (_cache[31] = createElementVNode("span", { class: "dma-col__spacer" }, null, -1)),
            _cache[32] || (_cache[32] = createElementVNode("span", { class: "dma-col__hint" }, "↑↓ 切房，Enter 查看", -1))
          ])
        ]),
        createElementVNode("div", {
          class: "dma-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[5] || (_cache[5] = withKeys(withModifiers($event => (moveRoom(-1)), ["prevent"]), ["up"])),
            _cache[6] || (_cache[6] = withKeys(withModifiers($event => (moveRoom(1)), ["prevent"]), ["down"])),
            _cache[7] || (_cache[7] = withKeys(withModifiers($event => (openRoomView(selectedRoom.value)), ["prevent"]), ["enter"]))
          ]
        }, [
          (roomsLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "dma-skeleton__row"
                  })
                }), 64))
              ]))
            : (roomsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  _cache[34] || (_cache[34] = createElementVNode("i", { class: "dma-state__icon" }, "!", -1)),
                  _cache[35] || (_cache[35] = createElementVNode("p", { class: "dma-state__main" }, "房间列表加载失败", -1)),
                  createElementVNode("p", _hoisted_18, toDisplayString(roomsError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[4] || (_cache[4] = $event => (reloadRooms()))
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!rooms.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_19, [
                    _cache[38] || (_cache[38] = createElementVNode("i", { class: "dma-state__icon" }, "∅", -1)),
                    createElementVNode("p", _hoisted_20, toDisplayString(emptyRoomsText.value), 1),
                    _cache[39] || (_cache[39] = createElementVNode("p", { class: "dma-state__sub" }, "可切换房态页签或清除筛选后再看", -1)),
                    createElementVNode("div", _hoisted_21, [
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: resetFilters
                      }, {
                        default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                          createTextVNode("清除筛选", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_button, {
                        size: "small",
                        onClick: refreshAll
                      }, {
                        default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                          createTextVNode("刷新", -1)
                        ]))]),
                        _: 1
                      })
                    ])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_22, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(rooms.value, (r) => {
                      return (openBlock(), createElementBlock("div", {
                        key: r.id,
                        class: normalizeClass(["dma-card", { 'is-active': selectedRoom.value && selectedRoom.value.id === r.id, 'is-blocked': !allocatable(r) }]),
                        role: "option",
                        "aria-selected": selectedRoom.value && selectedRoom.value.id === r.id ? 'true' : 'false',
                        tabindex: "0",
                        onClick: $event => (selectRoom(r))
                      }, [
                        createElementVNode("div", _hoisted_24, [
                          createElementVNode("span", _hoisted_25, toDisplayString(r.room_no), 1),
                          createElementVNode("span", {
                            class: "dma-tag",
                            style: normalizeStyle(statusStyle(r.room_status_name))
                          }, toDisplayString(r.room_status_name), 5)
                        ]),
                        createElementVNode("div", _hoisted_26, toDisplayString(r.building_name || '未填楼栋') + " · " + toDisplayString(r.campus_name), 1),
                        createElementVNode("div", _hoisted_27, toDisplayString(r.room_type_name) + " · 可住 " + toDisplayString(num(r.bed_count)) + " 人 · 空床 " + toDisplayString(num(r.free_beds)), 1),
                        createElementVNode("div", {
                          class: "dma-seg",
                          title: segTitle(r)
                        }, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(bedSegments(r), (seg) => {
                            return (openBlock(), createElementBlock("i", {
                              key: seg.key,
                              class: "dma-seg__item",
                              style: normalizeStyle({ width: seg.width + '%', background: seg.color })
                            }, null, 4))
                          }), 128))
                        ], 8, _hoisted_28),
                        createElementVNode("div", _hoisted_29, [
                          (Number(r.short_flag))
                            ? (openBlock(), createElementBlock("span", _hoisted_30, " 缺床 " + toDisplayString(num(r.bed_count) - num(r.bed_total)), 1))
                            : createCommentVNode("", true),
                          (!allocatable(r))
                            ? (openBlock(), createElementBlock("span", _hoisted_31, "不可分配"))
                            : createCommentVNode("", true),
                          _cache[40] || (_cache[40] = createElementVNode("span", { class: "dma-card__spacer" }, null, -1)),
                          createElementVNode("button", {
                            class: "dma-link",
                            type: "button",
                            onClick: withModifiers($event => (openRoomView(r)), ["stop"])
                          }, "查看", 8, _hoisted_32),
                          createElementVNode("button", {
                            class: "dma-link",
                            type: "button",
                            onClick: withModifiers($event => (openRoomStatus(r)), ["stop"])
                          }, "改房态", 8, _hoisted_33)
                        ])
                      ], 10, _hoisted_23))
                    }), 128))
                  ]))
        ], 32)
      ]),
      createElementVNode("section", _hoisted_34, [
        createElementVNode("div", _hoisted_35, [
          (selectedRoom.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("div", _hoisted_36, [
                  createElementVNode("span", _hoisted_37, toDisplayString(selectedRoom.value.room_no), 1),
                  createElementVNode("span", {
                    class: "dma-tag",
                    style: normalizeStyle(statusStyle(selectedRoom.value.room_status_name))
                  }, toDisplayString(selectedRoom.value.room_status_name), 5),
                  createElementVNode("span", {
                    class: "dma-head__ctx",
                    title: roomContext.value
                  }, toDisplayString(roomContext.value), 9, _hoisted_38),
                  _cache[43] || (_cache[43] = createElementVNode("span", { class: "dma-card__spacer" }, null, -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    onClick: _cache[8] || (_cache[8] = $event => (openBedCreate()))
                  }, {
                    default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                      createTextVNode("新增床位", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "small",
                    plain: "",
                    loading: bedsLoading.value,
                    onClick: _cache[9] || (_cache[9] = $event => (reloadBeds()))
                  }, {
                    default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                      createTextVNode("刷新床位", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"])
                ]),
                createElementVNode("div", _hoisted_39, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
                    return (openBlock(), createElementBlock("button", {
                      key: k.key,
                      type: "button",
                      class: normalizeClass(["dma-kpi", ['dma-kpi--' + k.tone, { 'is-on': bedStatusFilter.value === k.name }]]),
                      onClick: $event => (toggleBedFilter(k.name))
                    }, [
                      createElementVNode("span", _hoisted_41, toDisplayString(k.label), 1),
                      createElementVNode("span", _hoisted_42, toDisplayString(k.value), 1),
                      _cache[44] || (_cache[44] = createElementVNode("i", {
                        class: "dma-kpi__bar",
                        "aria-hidden": "true"
                      }, null, -1))
                    ], 10, _hoisted_40))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("span", null, [
                    _cache[45] || (_cache[45] = createTextVNode("床位数 ", -1)),
                    createElementVNode("em", null, toDisplayString(num(selectedRoom.value.bed_total)), 1),
                    _cache[46] || (_cache[46] = createTextVNode(" / 可住 ", -1)),
                    createElementVNode("em", null, toDisplayString(num(selectedRoom.value.bed_count)), 1)
                  ]),
                  (shortBeds.value > 0)
                    ? (openBlock(), createElementBlock("span", _hoisted_44, "缺床 " + toDisplayString(shortBeds.value) + " 张", 1))
                    : (openBlock(), createElementBlock("span", _hoisted_45, "床位齐")),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    disabled: shortBeds.value <= 0,
                    onClick: _cache[10] || (_cache[10] = $event => (openBedCreate()))
                  }, {
                    default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                      createTextVNode("补齐床位", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  _cache[48] || (_cache[48] = createElementVNode("span", { class: "dma-card__spacer" }, null, -1)),
                  createElementVNode("span", {
                    class: "dma-check__remark",
                    title: selectedRoom.value.room_remark
                  }, toDisplayString(selectedRoom.value.room_remark || '无房间说明'), 9, _hoisted_46)
                ])
              ], 64))
            : (openBlock(), createElementBlock("div", _hoisted_47, "请从左侧选择房间"))
        ]),
        createElementVNode("div", _hoisted_48, [
          (!selectedRoom.value)
            ? (openBlock(), createElementBlock("div", _hoisted_49, [...(_cache[49] || (_cache[49] = [
                createElementVNode("i", { class: "dma-state__icon" }, "←", -1),
                createElementVNode("p", { class: "dma-state__main" }, "请从左侧选择房间", -1),
                createElementVNode("p", { class: "dma-state__sub" }, "选中房间后这里会显示它的床位台账", -1)
              ]))]))
            : (bedsLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_50, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                    return createElementVNode("div", {
                      key: n,
                      class: "dma-skeleton__row"
                    })
                  }), 64))
                ]))
              : (bedsError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_51, [
                    _cache[51] || (_cache[51] = createElementVNode("i", { class: "dma-state__icon" }, "!", -1)),
                    _cache[52] || (_cache[52] = createElementVNode("p", { class: "dma-state__main" }, "床位台账加载失败", -1)),
                    createElementVNode("p", _hoisted_52, toDisplayString(bedsError.value), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: _cache[11] || (_cache[11] = $event => (reloadBeds()))
                    }, {
                      default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!filteredBeds.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_53, [
                      _cache[55] || (_cache[55] = createElementVNode("i", { class: "dma-state__icon" }, "∅", -1)),
                      createElementVNode("p", _hoisted_54, toDisplayString(emptyBedsText.value), 1),
                      _cache[56] || (_cache[56] = createElementVNode("p", { class: "dma-state__sub" }, "可新增床位或按床态筛选复位后再看", -1)),
                      createElementVNode("div", _hoisted_55, [
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: _cache[12] || (_cache[12] = $event => (openBedCreate()))
                        }, {
                          default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                            createTextVNode("新增床位", -1)
                          ]))]),
                          _: 1
                        }),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: _cache[13] || (_cache[13] = $event => (toggleBedFilter('')))
                        }, {
                          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                            createTextVNode("清除床态筛选", -1)
                          ]))]),
                          _: 1
                        })
                      ])
                    ]))
                  : (openBlock(), createBlock(_component_el_table, {
                      key: 4,
                      data: pagedBeds.value,
                      size: "small",
                      class: "dma-table",
                      "row-class-name": bedRowClass,
                      onRowClick: onBedRowClick
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          label: "床位号",
                          width: "150"
                        }, {
                          default: withCtx((scope) => [
                            createElementVNode("button", {
                              class: "dma-link dma-link--strong",
                              type: "button",
                              onClick: withModifiers($event => (openBedForm(scope.row, 'view')), ["stop"])
                            }, toDisplayString(scope.row.bed_no), 9, _hoisted_56)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "bed_type_name",
                          label: "床位类型",
                          width: "110",
                          "show-overflow-tooltip": ""
                        }),
                        createVNode(_component_el_table_column, {
                          label: "床位状态",
                          width: "110"
                        }, {
                          default: withCtx((scope) => [
                            createElementVNode("span", {
                              class: "dma-tag",
                              style: normalizeStyle(statusStyle(scope.row.bed_status_name))
                            }, toDisplayString(scope.row.bed_status_name), 5)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "在住新生",
                          "min-width": "130",
                          "show-overflow-tooltip": ""
                        }, {
                          default: withCtx((scope) => [
                            (scope.row.occupy_user_name)
                              ? (openBlock(), createElementBlock("span", _hoisted_57, toDisplayString(scope.row.occupy_user_name), 1))
                              : (openBlock(), createElementBlock("span", _hoisted_58, "—"))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "分配时间",
                          width: "150"
                        }, {
                          default: withCtx((scope) => [
                            createTextVNode(toDisplayString(fmtDate(scope.row.alloc_time) || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "入住时间",
                          width: "150"
                        }, {
                          default: withCtx((scope) => [
                            createTextVNode(toDisplayString(fmtDate(scope.row.checkin_time) || '—'), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "230"
                        }, {
                          default: withCtx((scope) => [
                            createElementVNode("button", {
                              class: "dma-act",
                              type: "button",
                              disabled: !allocatable(selectedRoom.value),
                              title: checkinBlockReason(scope.row) || '确认入住并记入住时间',
                              onClick: withModifiers($event => (checkin(scope.row)), ["stop"])
                            }, " 确认入住 ", 8, _hoisted_59),
                            (nextStatus(scope.row))
                              ? (openBlock(), createElementBlock("button", {
                                  key: 0,
                                  class: "dma-act",
                                  type: "button",
                                  onClick: withModifiers($event => (changeBedStatus(scope.row)), ["stop"])
                                }, toDisplayString(nextStatus(scope.row).label), 9, _hoisted_60))
                              : createCommentVNode("", true),
                            createElementVNode("button", {
                              class: "dma-act",
                              type: "button",
                              onClick: withModifiers($event => (openBedForm(scope.row, 'edit')), ["stop"])
                            }, "编辑", 8, _hoisted_61)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_62, [
          createElementVNode("span", _hoisted_63, "本房床位 " + toDisplayString(filteredBeds.value.length) + " 条", 1),
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "total, prev, pager, next",
            total: filteredBeds.value.length,
            "page-size": bedsPerPage.value,
            "current-page": bedsPage.value,
            onCurrentChange: onBedPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "dma-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_64, toDisplayString(formDlg.hint), 1),
        createVNode(_component_el_descriptions, {
          column: 3,
          size: "small",
          border: "",
          class: "dma-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "记录 id" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(formDlg.id || '新增'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前模式" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(formDlg.mode === 'edit' ? '修改' : '查看'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "所属房间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selectedRoom.value ? selectedRoom.value.room_no : '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (formDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formDlg.path,
              mode: formDlg.mode,
              id: formDlg.id,
              onSuccess: onFormSuccess,
              onSwitchMode: onFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: bedCreate.open,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((bedCreate.open) = $event)),
      title: "新增床位",
      width: "505px",
      "align-center": "",
      "append-to-body": "",
      class: "dma-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[19] || (_cache[19] = $event => (bedCreate.open = false))
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: bedCreate.submitting,
          onClick: submitBedCreate
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("保存床位", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_65, " 房间 " + toDisplayString(selectedRoom.value ? selectedRoom.value.room_no : '—') + " · 可住 " + toDisplayString(selectedRoom.value ? num(selectedRoom.value.bed_count) : '—') + " 人 · 现有床位 " + toDisplayString(selectedRoom.value ? num(selectedRoom.value.bed_total) : '—') + " 张 ", 1),
        createVNode(_component_el_form, {
          "label-width": "84px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "床位号",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: bedCreate.bed_no,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((bedCreate.bed_no) = $event)),
                  placeholder: "如 TEST-CW-221",
                  clearable: "",
                  maxlength: "32"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "床位类型" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: bedCreate.bed_type,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((bedCreate.bed_type) = $event)),
                  class: "dma-full",
                  placeholder: "请选择床位类型",
                  clearable: ""
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.bed_type, (o) => {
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
            }),
            createVNode(_component_el_form_item, { label: "床位状态" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: bedCreate.bed_status,
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((bedCreate.bed_status) = $event)),
                  class: "dma-full",
                  placeholder: "默认空闲"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.bed_status, (o) => {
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
            }),
            createVNode(_component_el_form_item, { label: "床位说明" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: bedCreate.bed_remark,
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((bedCreate.bed_remark) = $event)),
                  type: "textarea",
                  rows: 2,
                  maxlength: "200",
                  "show-word-limit": ""
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (bedCreate.error)
          ? (openBlock(), createElementBlock("p", _hoisted_66, toDisplayString(bedCreate.error), 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: roomStatusDlg.open,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((roomStatusDlg.open) = $event)),
      title: "切换房间状态",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "dma-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[23] || (_cache[23] = $event => (roomStatusDlg.open = false))
        }, {
          default: withCtx(() => [...(_cache[59] || (_cache[59] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          disabled: !roomStatusDlg.target || roomStatusDlg.target === roomStatusDlg.from,
          loading: roomStatusDlg.submitting,
          onClick: submitRoomStatus
        }, {
          default: withCtx(() => [...(_cache[60] || (_cache[60] = [
            createTextVNode(" 确认切换 ", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_67, " 房间 " + toDisplayString(roomStatusDlg.roomNo) + " · 当前 " + toDisplayString(roomStatusDlg.from || '—'), 1),
        createVNode(_component_el_form, {
          "label-width": "84px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "目标状态",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_radio_group, {
                  modelValue: roomStatusDlg.target,
                  "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((roomStatusDlg.target) = $event))
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.room_status, (o) => {
                      return (openBlock(), createBlock(_component_el_radio, {
                        key: o.value,
                        label: o.value
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(o.label), 1)
                        ]),
                        _: 2
                      }, 1032, ["label"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "备注" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: roomStatusDlg.remark,
                  "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((roomStatusDlg.remark) = $event)),
                  type: "textarea",
                  rows: 2,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "留空则保留原备注"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[61] || (_cache[61] = createElementVNode("p", { class: "dma-dialog__tip" }, "切为「维修 / 停用」后，该房空床不再进入可分配池。", -1)),
        (roomStatusDlg.error)
          ? (openBlock(), createElementBlock("p", _hoisted_68, toDisplayString(roomStatusDlg.error), 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a833e760"]]);

export { Page, Page as default };
