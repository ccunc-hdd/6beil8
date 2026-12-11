const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, createTextVNode, createCommentVNode, normalizeClass, unref, withDirectives, normalizeStyle, vShow, resolveDynamicComponent, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smd",
  "data-page-archetype": "A10"
};
const _hoisted_2 = { class: "smd-bar" };
const _hoisted_3 = { class: "smd-bar__left" };
const _hoisted_4 = { class: "smd-crumb" };
const _hoisted_5 = { class: "smd-crumb__item" };
const _hoisted_6 = { class: "smd-crumb__item" };
const _hoisted_7 = { class: "smd-crumb__item is-room" };
const _hoisted_8 = { class: "smd-kpis" };
const _hoisted_9 = { class: "smd-kpi__num" };
const _hoisted_10 = { class: "smd-kpi is-bed" };
const _hoisted_11 = ["title"];
const _hoisted_12 = { class: "smd-kpi is-free" };
const _hoisted_13 = { class: "smd-kpi__num" };
const _hoisted_14 = { class: "smd-kpi is-room" };
const _hoisted_15 = { class: "smd-kpi__num" };
const _hoisted_16 = { class: "smd-kpi__unit" };
const _hoisted_17 = { class: "smd-bar__ops" };
const _hoisted_18 = { class: "smd-asof" };
const _hoisted_19 = { class: "smd-main" };
const _hoisted_20 = { class: "smd-nav" };
const _hoisted_21 = { class: "smd-nav__head" };
const _hoisted_22 = { class: "smd-nav__count" };
const _hoisted_23 = { class: "smd-nav__body" };
const _hoisted_24 = {
  key: 0,
  class: "smd-state smd-state--slim"
};
const _hoisted_25 = {
  key: 1,
  class: "smd-state"
};
const _hoisted_26 = { class: "smd-state__desc" };
const _hoisted_27 = {
  key: 2,
  class: "smd-state"
};
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "smd-cam__name" };
const _hoisted_30 = { class: "smd-cam__meta" };
const _hoisted_31 = { class: "smd-cam__body" };
const _hoisted_32 = ["aria-selected", "onClick"];
const _hoisted_33 = { class: "smd-bld__name" };
const _hoisted_34 = { class: "smd-bld__meta" };
const _hoisted_35 = { class: "smd-bld__bar" };
const _hoisted_36 = { class: "smd-map" };
const _hoisted_37 = { class: "smd-map__head" };
const _hoisted_38 = { class: "smd-map__title" };
const _hoisted_39 = { class: "smd-map__bld" };
const _hoisted_40 = { class: "smd-map__floor" };
const _hoisted_41 = { class: "smd-map__stat" };
const _hoisted_42 = { class: "smd-map__body" };
const _hoisted_43 = {
  key: 0,
  class: "smd-rooms"
};
const _hoisted_44 = {
  key: 1,
  class: "smd-state"
};
const _hoisted_45 = { class: "smd-state__desc" };
const _hoisted_46 = {
  key: 2,
  class: "smd-state"
};
const _hoisted_47 = {
  key: 3,
  class: "smd-rooms"
};
const _hoisted_48 = ["aria-selected", "onClick"];
const _hoisted_49 = { class: "smd-room__top" };
const _hoisted_50 = { class: "smd-room__no" };
const _hoisted_51 = { class: "smd-room__type" };
const _hoisted_52 = { class: "smd-room__meta" };
const _hoisted_53 = { class: "smd-room__ratio" };
const _hoisted_54 = { class: "smd-room__foot" };
const _hoisted_55 = { class: "smd-room__free" };
const _hoisted_56 = { class: "smd-room__status" };
const _hoisted_57 = { class: "smd-beds" };
const _hoisted_58 = { class: "smd-beds__head" };
const _hoisted_59 = { class: "smd-beds__title" };
const _hoisted_60 = { key: 0 };
const _hoisted_61 = { key: 1 };
const _hoisted_62 = { class: "smd-legend" };
const _hoisted_63 = { class: "smd-beds__body" };
const _hoisted_64 = {
  key: 0,
  class: "smd-state smd-state--slim"
};
const _hoisted_65 = {
  key: 1,
  class: "smd-grid"
};
const _hoisted_66 = {
  key: 2,
  class: "smd-state smd-state--slim"
};
const _hoisted_67 = { class: "smd-state__desc" };
const _hoisted_68 = {
  key: 3,
  class: "smd-state smd-state--slim"
};
const _hoisted_69 = {
  key: 4,
  class: "smd-grid"
};
const _hoisted_70 = ["aria-selected", "onClick"];
const _hoisted_71 = { class: "smd-bed__no" };
const _hoisted_72 = { class: "smd-bed__type" };
const _hoisted_73 = { class: "smd-bed__state" };
const _hoisted_74 = { class: "smd-bed__who" };
const _hoisted_75 = { class: "smd-side" };
const _hoisted_76 = { class: "smd-card__head" };
const _hoisted_77 = { class: "smd-mine" };
const _hoisted_78 = { class: "smd-mine__room" };
const _hoisted_79 = { class: "smd-mine__line" };
const _hoisted_80 = { class: "smd-mine__line" };
const _hoisted_81 = { class: "smd-mine__line" };
const _hoisted_82 = { class: "smd-mine__tip" };
const _hoisted_83 = { class: "smd-card__ops" };
const _hoisted_84 = {
  key: 0,
  class: "smd-pending"
};
const _hoisted_85 = { class: "smd-pending__value" };
const _hoisted_86 = { class: "smd-card smd-card--rec" };
const _hoisted_87 = { class: "smd-card__head" };
const _hoisted_88 = { class: "smd-card__count" };
const _hoisted_89 = { class: "smd-rec" };
const _hoisted_90 = {
  key: 0,
  class: "smd-state smd-state--slim"
};
const _hoisted_91 = {
  key: 1,
  class: "smd-state smd-state--slim"
};
const _hoisted_92 = { class: "smd-state__desc" };
const _hoisted_93 = {
  key: 2,
  class: "smd-state smd-state--slim"
};
const _hoisted_94 = ["onClick"];
const _hoisted_95 = { class: "smd-rec__top" };
const _hoisted_96 = { class: "smd-rec__meta" };
const _hoisted_97 = { class: "smd-rec__meta" };
const _hoisted_98 = { class: "smd-rec__foot" };
const _hoisted_99 = { class: "smd-refbar" };
const _hoisted_100 = { class: "smd-refbar__value" };
const _hoisted_101 = { class: "smd-embed" };
const ROOM_PER = 6;
const MY_PER = 5;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { ArrowRight, CircleCheck, CircleClose, Clock, CopyDocument, House, Lock, Refresh, Search, User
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
  summary: '/api/lc/data-service/svc_st_my_dorm_summary',
  buildings: '/api/lc/data-service/svc_st_my_dorm_buildings',
  rooms: '/api/lc/data-service/svc_st_my_dorm_rooms',
  beds: '/api/lc/data-service/svc_st_my_dorm_beds',
  my: '/api/lc/data-service/svc_st_my_dorm_my',
  options: '/api/lc/data-service/svc_st_my_dorm_options',
  claim: '/api/lc/data-service/svc_st_my_dorm_claim',
  add: '/api/lc/data-service/svc_st_my_dorm_add',
  bedLock: '/api/lc/data-service/svc_st_my_dorm_bed_lock'
};
const me = reactive({ id: '', deptId: '', name: '' });
const summary = reactive({
  my_open: 0, my_status_name: '', my_way_name: '', my_checkin_time: '', my_room_no: '',
  my_bed_no: '', my_building: '', my_m_room_no: '', building_rooms: 0, building_beds: 0,
  building_free: 0, free_total: 0, building_count: 0, campus_count: 0, data_cutoff: ''
});
const options = reactive({ way: [], roomType: [], bedStatus: [] });
const filters = reactive({ kw: '', roomType: '' });
const campusId = ref('');
const buildingName = ref('');
const floorNo = ref('');
const openCampus = reactive({});
const refreshing = ref(false);

const buildings = ref([]);
const navLoading = ref(true);
const navError = ref('');

const rooms = ref([]);
const roomTotal = ref(0);
const roomPage = ref(1);
const roomLoading = ref(false);
const roomError = ref('');
const selectedRoom = ref(null);

const beds = ref([]);
const bedLoading = ref(false);
const bedError = ref('');
const pendingBed = ref(null);

const myRows = ref([]);
const myTotal = ref(0);
const myPage = ref(1);
const myLoading = ref(false);
const myError = ref('');

const checkinOpen = ref(false);
const bedViewOpen = ref(false);
const detailOpen = ref(false);
const changeOpen = ref(false);
const bedRow = ref(null);
const detailRow = ref(null);
const submitting = ref(false);
const form = reactive({ timeText: '', wayName: '', remark: '' });

let seqRoom = 0;
let seqBed = 0;
let kwTimer = null;

const legends = [
  { name: '空闲', color: '#2E9E5B' },
  { name: '已分配', color: '#1B5FA8' },
  { name: '已入住', color: '#5B6B82' },
  { name: '已释放', color: '#B9C4D4' }
];

const changePath = computed(() => resolvePath('/dynamic/lc_bed_change_6beil8/st-my-change'));

const campusGroups = computed(() => {
  const map = {};
  buildings.value.forEach((b) => {
    const id = String(b.campus_id || '');
    if (!map[id]) map[id] = { id, name: b.campus_name || '未分校区', free: 0, buildings: [] };
    map[id].buildings.push(b);
    map[id].free += num(b.free_count);
  });
  return Object.keys(map).map((k) => map[k])
});
const campusOptions = computed(() => campusGroups.value.map((g) => ({ id: g.id, name: g.name })));
const buildingLabel = computed(() => buildingName.value || '未选楼栋');
const floorLabel = computed(() => (floorNo.value === '' || floorNo.value === null ? '全部楼层' : floorNo.value + ' 层'));
const pendingRoomLabel = computed(() => (selectedRoom.value ? buildingLabel.value + ' / ' + selectedRoom.value.room_no : '—'));
const myBedText = computed(() => {
  if (summary.my_building && summary.my_bed_no) {
    return summary.my_building + ' / ' + (summary.my_m_room_no || summary.my_room_no || '—') + ' / ' + summary.my_bed_no
  }
  return '待分配'
});
const myBedShort = computed(() => summary.my_bed_no || '待分配');
const myTone = computed(() => {
  if (!num(summary.my_open)) return 'is-none'
  return summary.my_building && summary.my_bed_no ? 'is-ok' : 'is-warn'
});
const myTip = computed(() => {
  if (!num(summary.my_open)) return '还没有入住登记：先在左侧选一间房与一张空闲床位，再点「办理入住」。'
  if (!(summary.my_building && summary.my_bed_no)) return '入住记录已登记但床位待分配：可补登记一张空闲床位，或申请换宿。'
  return '床位与入住记录一致；如需调整宿舍，请走「申请换宿」。'
});
const bedRefText = computed(() => {
  const bed = summary.my_bed_no ? summary.my_bed_no : '待分配';
  const room = summary.my_m_room_no || summary.my_room_no || '房间待分配';
  const bld = summary.my_building || '楼栋待分配';
  const no = (myRows.value[0] && myRows.value[0].checkin_no) || '—';
  return bld + ' / ' + room + ' / ' + bed + '（入住单 ' + no + '）'
});

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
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
function resolvePath(path) {
  const appId = (typeof window !== 'undefined' && window.__HC_APP_ID__) || '';
  return appId ? '/app/' + appId + path : path
}
function nowText() {
  const d = new Date();
  const pad = (v) => (v < 10 ? '0' + v : '' + v);
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
    pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}
function genCheckinNo() {
  const d = new Date();
  const pad = (v) => (v < 10 ? '0' + v : '' + v);
  const rand = String(Math.floor(Math.random() * 900) + 100);
  return 'RZ' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds()) + rand
}
function freeRate(b) {
  const total = num(b.bed_count);
  return total ? Math.max(2, Math.round((num(b.free_count) / total) * 100)) : 0
}
function roomFreeRate(r) {
  const total = num(r.bed_total) || num(r.bed_count);
  return total ? Math.max(2, Math.round((num(r.free_count) / total) * 100)) : 0
}
function roomTone(r) {
  const free = num(r.free_count);
  if (free <= 0) return 'is-full'
  if (r.room_status_name && r.room_status_name !== '可用') return 'is-repair'
  return 'is-free'
}
function bedTone(b) {
  const name = (b && b.bed_status_name) || '';
  if (name === '空闲') return 'is-free'
  if (name === '已分配') return 'is-alloc'
  if (name === '已入住') return 'is-in'
  return 'is-released'
}
function bedStyle(b) {
  const map = { 空闲: '#2E9E5B', 已分配: '#1B5FA8', 已入住: '#5B6B82', 已释放: '#B9C4D4' };
  const tone = map[(b && b.bed_status_name) || ''] || '#5B6B82';
  return { '--bed-tone': tone }
}
function bedIcon(b) {
  const name = (b && b.bed_status_name) || '';
  if (name === '空闲') return CircleCheck
  if (name === '已分配') return Clock
  if (name === '已入住') return User
  return Lock
}
function resolvedText(row) {
  const ok = String(row.resolved) === '1';
  return ok ? row.building_name + ' / ' + row.bed_no : '待分配（' + (row.room_no || '房间未知') + '）'
}
function statusTone(name) {
  if (name === '已登记') return 'is-ok'
  if (name === '已退宿') return 'is-none'
  return 'is-warn'
}
function isActiveRoom(r) {
  return !!selectedRoom.value && String(selectedRoom.value.id) === String(r.id)
}
function isPending(b) {
  return !!pendingBed.value && String(pendingBed.value.id) === String(b.id)
}
function toggleCampus(id) {
  openCampus[id] = !openCampus[id];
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
async function loadSummary() {
  try {
    const data = await callService(API.summary, { uid: me.id, building: buildingName.value });
    const row = rowsOf(data)[0] || {};
    Object.keys(summary).forEach((k) => {
      if (Object.prototype.hasOwnProperty.call(row, k)) summary[k] = row[k] === null ? '' : row[k];
    });
  } catch (e) {
    summary.data_cutoff = '';
  }
}
async function loadOptions() {
  try {
    const data = await callService(API.options, {});
    const rows = rowsOf(data);
    options.way = rows.filter((r) => r.kind === 'way');
    options.roomType = rows.filter((r) => r.kind === 'roomType');
    options.bedStatus = rows.filter((r) => r.kind === 'bedStatus');
  } catch (e) {
    options.way = [];
    options.roomType = [];
  }
}
async function loadBuildings() {
  navLoading.value = true;
  navError.value = '';
  try {
    const data = await callService(API.buildings, { campus: campusId.value });
    buildings.value = rowsOf(data);
    if (!buildings.value.length) return
    const exists = buildings.value.some((b) => b.building_name === buildingName.value);
    if (!exists) {
      const mine = buildings.value.find((b) => summary.my_building && b.building_name === summary.my_building);
      const best = mine || buildings.value.slice().sort((a, b) => num(b.free_count) - num(a.free_count))[0];
      buildingName.value = best.building_name;
      floorNo.value = best.floor_no;
    }
    const target = buildings.value.find((b) => b.building_name === buildingName.value) || buildings.value[0];
    const gid = String(target.campus_id || '');
    campusGroups.value.forEach((g) => {
      if (openCampus[g.id] === undefined) openCampus[g.id] = g.id === gid;
    });
  } catch (e) {
    navError.value = e.message || '园区数据请求失败';
  } finally {
    navLoading.value = false;
  }
}
function onCampusChange() {
  if (campusId.value) {
    const group = campusGroups.value.find((g) => g.id === String(campusId.value));
    if (group && group.buildings.length) {
      buildingName.value = group.buildings[0].building_name;
      floorNo.value = group.buildings[0].floor_no;
    }
  }
  loadBuildings().then(() => {
    loadSummary();
    loadRooms(false);
  });
}
function pickBuilding(b) {
  if (buildingName.value === b.building_name) return
  buildingName.value = b.building_name;
  floorNo.value = b.floor_no;
  filters.kw = '';
  roomPage.value = 1;
  pendingBed.value = null;
  selectedRoom.value = null;
  beds.value = [];
  loadRooms(false);
  loadSummary();
}
function onKeyword() {
  clearTimeout(kwTimer);
  kwTimer = setTimeout(() => {
    roomPage.value = 1;
    loadRooms(false);
  }, 300);
}
function clearRoomFilters() {
  filters.kw = '';
  filters.roomType = '';
  roomPage.value = 1;
  loadRooms(false);
}
async function loadRooms(keepRoom) {
  const seq = ++seqRoom;
  roomLoading.value = true;
  roomError.value = '';
  try {
    const data = await callService(API.rooms, {
      building: buildingName.value,
      kw: filters.kw,
      roomType: filters.roomType,
      page: roomPage.value,
      perPage: ROOM_PER
    });
    if (seq !== seqRoom) return
    rooms.value = rowsOf(data);
    roomTotal.value = totalOf(data);
    if (!keepRoom || !rooms.value.some((r) => isActiveRoom(r))) {
      const keep = rooms.value.find((r) => isActiveRoom(r));
      const next = keep || rooms.value[0] || null;
      selectedRoom.value = next;
      pendingBed.value = null;
      if (next) await loadBeds();
      else beds.value = [];
    }
  } catch (e) {
    if (seq !== seqRoom) return
    roomError.value = e.message || '房间请求失败';
    rooms.value = [];
    roomTotal.value = 0;
  } finally {
    if (seq === seqRoom) roomLoading.value = false;
  }
}
function pickRoom(r) {
  if (isActiveRoom(r)) return
  selectedRoom.value = r;
  pendingBed.value = null;
  loadBeds();
}
async function loadBeds() {
  if (!selectedRoom.value) {
    beds.value = [];
    return
  }
  const seq = ++seqBed;
  bedLoading.value = true;
  bedError.value = '';
  try {
    const data = await callService(API.beds, {
      roomId: selectedRoom.value.id,
      uid: me.id,
      page: 1,
      perPage: 20
    });
    if (seq !== seqBed) return
    beds.value = rowsOf(data);
    if (pendingBed.value) {
      const still = beds.value.find((b) => String(b.id) === String(pendingBed.value.id));
      pendingBed.value = still && num(still.can_claim) === 1 ? still : null;
    }
  } catch (e) {
    if (seq !== seqBed) return
    bedError.value = e.message || '床位请求失败';
    beds.value = [];
  } finally {
    if (seq === seqBed) bedLoading.value = false;
  }
}
async function loadMy() {
  myLoading.value = true;
  myError.value = '';
  try {
    const data = await callService(API.my, { uid: me.id, page: myPage.value, perPage: MY_PER });
    myRows.value = rowsOf(data);
    myTotal.value = totalOf(data);
  } catch (e) {
    myError.value = e.message || '记录请求失败';
    myRows.value = [];
    myTotal.value = 0;
  } finally {
    myLoading.value = false;
  }
}
function pickBed(b) {
  if (num(b.can_claim) !== 1) {
    bedRow.value = b;
    bedViewOpen.value = true;
    return
  }
  pendingBed.value = isPending(b) ? null : b;
}
function openCheckin() {
  if (!pendingBed.value) {
    ElMessage.warning('请先选择一张空闲床位');
    return
  }
  form.timeText = form.timeText || nowText();
  form.wayName = form.wayName || (options.way[0] && options.way[0].label) || '线上登记';
  checkinOpen.value = true;
}
async function submitCheckin() {
  if (!pendingBed.value || !selectedRoom.value) {
    ElMessage.warning('请先选择一张空闲床位');
    return
  }
  if (!form.timeText) {
    ElMessage.warning('请选择到校时间');
    return
  }
  if (!form.wayName) {
    ElMessage.warning('请选择入住方式');
    return
  }
  submitting.value = true;
  try {
    const fresh = await callService(API.beds, { roomId: selectedRoom.value.id, uid: me.id, page: 1, perPage: 20 });
    const target = rowsOf(fresh).find((b) => String(b.id) === String(pendingBed.value.id));
    if (!target || num(target.can_claim) !== 1) {
      ElMessage.warning('该床位已不是空闲状态，请重选床位');
      await loadBeds();
      return
    }
    const roomNo = String(selectedRoom.value.building_name || '') + '-' + String(selectedRoom.value.room_no || '');
    const payload = {
      uid: me.id,
      bedId: target.id,
      roomNo: roomNo,
      wayName: form.wayName,
      timeText: form.timeText,
      remark: form.remark || '本人宿舍页办理入住'
    };
    let affected = num(await callService(API.claim, payload));
    let via = '补登记';
    if (!affected) {
      affected = num(await callService(API.add, Object.assign({}, payload, { deptId: me.deptId, no: genCheckinNo() })));
      via = '新增登记';
    }
    if (!affected) {
      ElMessage.warning('已有在住登记，本次未重复写入');
      checkinOpen.value = false;
      pendingBed.value = null;
      await reloadAfterWrite();
      return
    }
    const locked = num(await callService(API.bedLock, { uid: me.id, bedId: target.id, timeText: form.timeText }));
    if (!locked) {
      ElMessage.error('入住登记已保存（' + via + '），但床位已被他人占用，请重选床位并重试');
    } else {
      ElMessage.success('入住登记完成（' + via + '）：入住记录 ' + affected + ' 行、床位 ' + locked + ' 行');
    }
    checkinOpen.value = false;
    pendingBed.value = null;
    await reloadAfterWrite();
  } catch (e) {
    ElMessage.error(e.message || '提交失败，请重试');
  } finally {
    submitting.value = false;
  }
}
async function reloadAfterWrite() {
  await loadBuildings();
  await loadSummary();
  await loadRooms(true);
  await loadBeds();
  await loadMy();
}
function openDetail(row) {
  detailRow.value = row;
  detailOpen.value = true;
}
function openChange() {
  changeOpen.value = true;
}
async function copyRef() {
  const text = bedRefText.value;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    ElMessage.success('床位引用已复制');
  } catch (e) {
    ElMessage.warning('复制失败，请手动选中引用文本');
  }
}
async function refreshAll() {
  refreshing.value = true;
  try {
    await loadSummary();
    await loadBuildings();
    await loadSummary();
    await loadRooms(true);
    await loadMy();
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  await loadMe();
  await loadOptions();
  await loadSummary();
  await loadBuildings();
  await loadSummary();
  await loadRooms(false);
  await loadMy();
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_select, {
          modelValue: campusId.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((campusId).value = $event)),
          class: "smd-campus",
          size: "small",
          placeholder: "全部校区",
          onChange: onCampusChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(campusOptions.value, (c) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: c.id,
                label: c.name,
                value: c.id
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(buildingLabel.value), 1),
          _cache[20] || (_cache[20] = createElementVNode("i", { class: "smd-crumb__sep" }, "/", -1)),
          createElementVNode("span", _hoisted_6, toDisplayString(floorLabel.value), 1),
          _cache[21] || (_cache[21] = createElementVNode("i", { class: "smd-crumb__sep" }, "/", -1)),
          createElementVNode("span", _hoisted_7, toDisplayString(selectedRoom.value ? selectedRoom.value.room_no : '未选房间'), 1),
          (pendingBed.value)
            ? (openBlock(), createBlock(_component_el_tag, {
                key: 0,
                size: "small",
                type: "success",
                effect: "plain",
                class: "smd-crumb__bed"
              }, {
                default: withCtx(() => [
                  createTextVNode(" 待办理 " + toDisplayString(pendingBed.value.bed_no), 1)
                ]),
                _: 1
              }))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("div", {
          class: normalizeClass(["smd-kpi", myTone.value])
        }, [
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "smd-kpi__label" }, "本人入住", -1)),
          createElementVNode("strong", _hoisted_9, toDisplayString(summary.my_status_name || '未登记'), 1)
        ], 2),
        createElementVNode("div", _hoisted_10, [
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "smd-kpi__label" }, "本人床位", -1)),
          createElementVNode("strong", {
            class: "smd-kpi__num",
            title: myBedText.value
          }, toDisplayString(myBedShort.value), 9, _hoisted_11)
        ]),
        createElementVNode("div", _hoisted_12, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "smd-kpi__label" }, "全校空闲床位", -1)),
          createElementVNode("strong", _hoisted_13, toDisplayString(num(summary.free_total)), 1)
        ]),
        createElementVNode("div", _hoisted_14, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "smd-kpi__label" }, "本楼栋房间", -1)),
          createElementVNode("strong", _hoisted_15, toDisplayString(num(summary.building_rooms)), 1),
          createElementVNode("span", _hoisted_16, "间 / 空床 " + toDisplayString(num(summary.building_free)), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_17, [
        createVNode(_component_el_input, {
          modelValue: filters.kw,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.kw) = $event)),
          class: "smd-kw",
          size: "small",
          placeholder: "房间号",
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
        createVNode(_component_el_select, {
          modelValue: filters.roomType,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.roomType) = $event)),
          class: "smd-type",
          size: "small",
          placeholder: "全部房型",
          clearable: "",
          onChange: _cache[3] || (_cache[3] = $event => (loadRooms(false)))
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(options.roomType, (o) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: o.value,
                label: o.label,
                value: o.label
              }, null, 8, ["label", "value"]))
            }), 128))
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
            _cache[26] || (_cache[26] = createElementVNode("span", null, "刷新", -1))
          ]),
          _: 1
        }, 8, ["loading"]),
        createElementVNode("span", _hoisted_18, "数据截至 " + toDisplayString(summary.data_cutoff || '—'), 1)
      ])
    ]),
    createElementVNode("div", _hoisted_19, [
      createElementVNode("aside", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "smd-nav__title" }, "园区定位", -1)),
          createElementVNode("span", _hoisted_22, toDisplayString(num(summary.building_count)) + " 栋", 1)
        ]),
        createElementVNode("div", _hoisted_23, [
          (navLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [...(_cache[28] || (_cache[28] = [
                createElementVNode("span", { class: "smd-skel" }, null, -1),
                createElementVNode("span", { class: "smd-skel" }, null, -1),
                createElementVNode("span", { class: "smd-skel" }, null, -1)
              ]))]))
            : (navError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_25, [
                  createVNode(_component_el_icon, { class: "smd-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[30] || (_cache[30] = createElementVNode("p", { class: "smd-state__title" }, "园区数据加载失败", -1)),
                  createElementVNode("p", _hoisted_26, toDisplayString(navError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: loadBuildings
                  }, {
                    default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!buildings.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [
                    createVNode(_component_el_icon, { class: "smd-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(House))
                      ]),
                      _: 1
                    }),
                    _cache[32] || (_cache[32] = createElementVNode("p", { class: "smd-state__title" }, "暂无园区房间数据", -1)),
                    _cache[33] || (_cache[33] = createElementVNode("p", { class: "smd-state__desc" }, "请先在宿舍房间台账登记楼栋与房间", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: loadBuildings
                    }, {
                      default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(campusGroups.value, (group) => {
                    return (openBlock(), createElementBlock("div", {
                      key: group.id,
                      class: "smd-cam"
                    }, [
                      createElementVNode("button", {
                        type: "button",
                        class: "smd-cam__head",
                        onClick: $event => (toggleCampus(group.id))
                      }, [
                        createVNode(_component_el_icon, {
                          class: normalizeClass(["smd-cam__arrow", { 'is-open': openCampus[group.id] }])
                        }, {
                          default: withCtx(() => [
                            createVNode(unref(ArrowRight))
                          ]),
                          _: 1
                        }, 8, ["class"]),
                        createElementVNode("span", _hoisted_29, toDisplayString(group.name), 1),
                        createElementVNode("span", _hoisted_30, toDisplayString(group.buildings.length) + " 栋 / 空床 " + toDisplayString(group.free), 1)
                      ], 8, _hoisted_28),
                      withDirectives(createElementVNode("div", _hoisted_31, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(group.buildings, (b) => {
                          return (openBlock(), createElementBlock("button", {
                            key: b.building_name,
                            type: "button",
                            class: normalizeClass(["smd-bld", { 'is-active': b.building_name === buildingName.value }]),
                            "aria-selected": b.building_name === buildingName.value ? 'true' : 'false',
                            onClick: $event => (pickBuilding(b))
                          }, [
                            createElementVNode("span", _hoisted_33, [
                              createTextVNode(toDisplayString(b.building_name) + " ", 1),
                              (b.building_name === summary.my_building)
                                ? (openBlock(), createBlock(_component_el_tag, {
                                    key: 0,
                                    size: "small",
                                    effect: "plain",
                                    class: "smd-bld__mine"
                                  }, {
                                    default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                                      createTextVNode("本人", -1)
                                    ]))]),
                                    _: 1
                                  }))
                                : createCommentVNode("", true)
                            ]),
                            createElementVNode("span", _hoisted_34, toDisplayString(b.room_count) + " 间 · " + toDisplayString(b.bed_count) + " 床 · 空 " + toDisplayString(b.free_count), 1),
                            createElementVNode("span", _hoisted_35, [
                              createElementVNode("i", {
                                style: normalizeStyle({ width: freeRate(b) + '%' })
                              }, null, 4)
                            ])
                          ], 10, _hoisted_32))
                        }), 128))
                      ], 512), [
                        [vShow, openCampus[group.id]]
                      ])
                    ]))
                  }), 128))
        ])
      ]),
      createElementVNode("section", _hoisted_36, [
        createElementVNode("div", _hoisted_37, [
          createElementVNode("div", _hoisted_38, [
            createElementVNode("span", _hoisted_39, toDisplayString(buildingLabel.value), 1),
            createElementVNode("span", _hoisted_40, toDisplayString(floorLabel.value), 1),
            createElementVNode("span", _hoisted_41, "房间 " + toDisplayString(roomTotal.value) + " 间 · 空床 " + toDisplayString(num(summary.building_free)), 1)
          ]),
          createVNode(_component_el_pagination, {
            "current-page": roomPage.value,
            "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((roomPage).value = $event)),
            class: "smd-pager",
            size: "small",
            layout: "total, prev, pager, next",
            "page-size": ROOM_PER,
            total: roomTotal.value,
            background: "",
            onCurrentChange: _cache[5] || (_cache[5] = $event => (loadRooms(true)))
          }, null, 8, ["current-page", "total"])
        ]),
        createElementVNode("div", _hoisted_42, [
          (roomLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_43, [
                (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                  return createElementVNode("span", {
                    key: 'rk' + n,
                    class: "smd-skel smd-skel--room"
                  })
                }), 64))
              ]))
            : (roomError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_44, [
                  createVNode(_component_el_icon, { class: "smd-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[36] || (_cache[36] = createElementVNode("p", { class: "smd-state__title" }, "房间加载失败", -1)),
                  createElementVNode("p", _hoisted_45, toDisplayString(roomError.value), 1),
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: _cache[6] || (_cache[6] = $event => (loadRooms(false)))
                  }, {
                    default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!rooms.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_46, [
                    createVNode(_component_el_icon, { class: "smd-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(House))
                      ]),
                      _: 1
                    }),
                    _cache[38] || (_cache[38] = createElementVNode("p", { class: "smd-state__title" }, "该楼栋暂无符合条件的房间", -1)),
                    _cache[39] || (_cache[39] = createElementVNode("p", { class: "smd-state__desc" }, "清空房间号与房型后重试，或换一栋楼", -1)),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: clearRoomFilters
                    }, {
                      default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                        createTextVNode("清除筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_47, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(rooms.value, (r) => {
                      return (openBlock(), createElementBlock("button", {
                        key: r.id,
                        type: "button",
                        class: normalizeClass(["smd-room", [roomTone(r), { 'is-active': isActiveRoom(r) }]]),
                        "aria-selected": isActiveRoom(r) ? 'true' : 'false',
                        onClick: $event => (pickRoom(r))
                      }, [
                        createElementVNode("span", _hoisted_49, [
                          createElementVNode("strong", _hoisted_50, toDisplayString(r.room_no), 1),
                          createElementVNode("em", _hoisted_51, toDisplayString(r.room_type_name || '—'), 1)
                        ]),
                        createElementVNode("span", _hoisted_52, toDisplayString(r.gender_type || '不限') + " · " + toDisplayString(r.bed_total) + " 床", 1),
                        createElementVNode("span", _hoisted_53, [
                          createElementVNode("i", {
                            style: normalizeStyle({ width: roomFreeRate(r) + '%' })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_54, [
                          createElementVNode("span", _hoisted_55, "空 " + toDisplayString(num(r.free_count)), 1),
                          createElementVNode("span", _hoisted_56, toDisplayString(r.room_status_name || '—'), 1)
                        ])
                      ], 10, _hoisted_48))
                    }), 128))
                  ])),
          createElementVNode("div", _hoisted_57, [
            createElementVNode("div", _hoisted_58, [
              createElementVNode("div", _hoisted_59, [
                (selectedRoom.value)
                  ? (openBlock(), createElementBlock("span", _hoisted_60, [
                      createTextVNode(toDisplayString(selectedRoom.value.room_no) + " ", 1),
                      createElementVNode("em", null, toDisplayString(selectedRoom.value.room_type_name) + " · " + toDisplayString(selectedRoom.value.gender_type || '不限') + " · 在住 " + toDisplayString(num(selectedRoom.value.in_count)) + " 人", 1)
                    ]))
                  : (openBlock(), createElementBlock("span", _hoisted_61, "床位详情"))
              ]),
              createElementVNode("div", _hoisted_62, [
                (openBlock(), createElementBlock(Fragment, null, renderList(legends, (l) => {
                  return createElementVNode("span", {
                    key: l.name,
                    class: "smd-legend__item",
                    style: normalizeStyle({ color: l.color })
                  }, [
                    createElementVNode("i", {
                      class: "smd-legend__dot",
                      style: normalizeStyle({ background: l.color })
                    }, null, 4),
                    createTextVNode(toDisplayString(l.name), 1)
                  ], 4)
                }), 64))
              ])
            ]),
            createElementVNode("div", _hoisted_63, [
              (!selectedRoom.value)
                ? (openBlock(), createElementBlock("div", _hoisted_64, [...(_cache[40] || (_cache[40] = [
                    createElementVNode("p", { class: "smd-state__title" }, "请先在左侧选择房间", -1),
                    createElementVNode("p", { class: "smd-state__desc" }, "选中房间后按床位数显示床位格，绿色空闲格可办理入住", -1)
                  ]))]))
                : (bedLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_65, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                        return createElementVNode("span", {
                          key: 'bk' + n,
                          class: "smd-skel smd-skel--bed"
                        })
                      }), 64))
                    ]))
                  : (bedError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_66, [
                        _cache[42] || (_cache[42] = createElementVNode("p", { class: "smd-state__title" }, "床位加载失败", -1)),
                        createElementVNode("p", _hoisted_67, toDisplayString(bedError.value), 1),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: loadBeds
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode("重试", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (!beds.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_68, [
                          _cache[44] || (_cache[44] = createElementVNode("p", { class: "smd-state__title" }, "该房间还没有登记床位", -1)),
                          _cache[45] || (_cache[45] = createElementVNode("p", { class: "smd-state__desc" }, "床位台账补登记后即可在此办理入住", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: loadBeds
                          }, {
                            default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                              createTextVNode("重试", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_69, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(beds.value, (b) => {
                            return (openBlock(), createElementBlock("button", {
                              key: b.id,
                              type: "button",
                              class: normalizeClass(["smd-bed", [bedTone(b), { 'is-active': isPending(b), 'is-mine': num(b.is_mine) === 1 }]]),
                              style: normalizeStyle(bedStyle(b)),
                              "aria-selected": isPending(b) ? 'true' : 'false',
                              onClick: $event => (pickBed(b))
                            }, [
                              createElementVNode("span", _hoisted_71, toDisplayString(b.bed_no), 1),
                              createElementVNode("span", _hoisted_72, toDisplayString(b.bed_type_name || '—'), 1),
                              createElementVNode("span", _hoisted_73, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock(resolveDynamicComponent(bedIcon(b))))
                                  ]),
                                  _: 2
                                }, 1024),
                                createTextVNode(toDisplayString(b.bed_status_name || '—'), 1)
                              ]),
                              createElementVNode("span", _hoisted_74, toDisplayString(b.occupant_masked || (num(b.is_mine) === 1 ? '本人' : '未关联')), 1)
                            ], 14, _hoisted_70))
                          }), 128))
                        ]))
            ])
          ])
        ])
      ]),
      createElementVNode("aside", _hoisted_75, [
        createElementVNode("div", {
          class: normalizeClass(["smd-card smd-card--mine", myTone.value])
        }, [
          createElementVNode("div", _hoisted_76, [
            _cache[46] || (_cache[46] = createElementVNode("span", { class: "smd-card__title" }, "本人床位", -1)),
            createElementVNode("span", {
              class: normalizeClass(["smd-tag", myTone.value])
            }, toDisplayString(summary.my_status_name || '未登记'), 3)
          ]),
          createElementVNode("div", _hoisted_77, [
            createElementVNode("p", _hoisted_78, toDisplayString(myBedText.value), 1),
            createElementVNode("p", _hoisted_79, [
              _cache[47] || (_cache[47] = createElementVNode("span", null, "房间原文", -1)),
              createElementVNode("em", null, toDisplayString(summary.my_room_no || '—'), 1)
            ]),
            createElementVNode("p", _hoisted_80, [
              _cache[48] || (_cache[48] = createElementVNode("span", null, "入住方式", -1)),
              createElementVNode("em", null, toDisplayString(summary.my_way_name || '—'), 1)
            ]),
            createElementVNode("p", _hoisted_81, [
              _cache[49] || (_cache[49] = createElementVNode("span", null, "入住时间", -1)),
              createElementVNode("em", null, toDisplayString(summary.my_checkin_time || '—'), 1)
            ]),
            createElementVNode("p", _hoisted_82, toDisplayString(myTip.value), 1)
          ]),
          createElementVNode("div", _hoisted_83, [
            createVNode(_component_el_button, {
              type: "primary",
              size: "small",
              class: "smd-btn-main",
              disabled: !pendingBed.value,
              onClick: openCheckin
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(CircleCheck))
                  ]),
                  _: 1
                }),
                _cache[50] || (_cache[50] = createElementVNode("span", null, "办理入住", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              disabled: !pendingBed.value,
              onClick: _cache[7] || (_cache[7] = $event => (pendingBed.value = null))
            }, {
              default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                createTextVNode("取消选择", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              onClick: openChange
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(ArrowRight))
                  ]),
                  _: 1
                }),
                _cache[52] || (_cache[52] = createElementVNode("span", null, "申请换宿", -1))
              ]),
              _: 1
            })
          ]),
          (pendingBed.value)
            ? (openBlock(), createElementBlock("div", _hoisted_84, [
                _cache[53] || (_cache[53] = createElementVNode("span", { class: "smd-pending__label" }, "待办理床位", -1)),
                createElementVNode("span", _hoisted_85, toDisplayString(pendingRoomLabel.value) + " / " + toDisplayString(pendingBed.value.bed_no) + "（" + toDisplayString(pendingBed.value.bed_type_name) + "）", 1)
              ]))
            : createCommentVNode("", true)
        ], 2),
        createElementVNode("div", _hoisted_86, [
          createElementVNode("div", _hoisted_87, [
            _cache[54] || (_cache[54] = createElementVNode("span", { class: "smd-card__title" }, "本人入住记录", -1)),
            createElementVNode("span", _hoisted_88, toDisplayString(myTotal.value) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_89, [
            (myLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_90, [...(_cache[55] || (_cache[55] = [
                  createElementVNode("span", { class: "smd-skel" }, null, -1),
                  createElementVNode("span", { class: "smd-skel" }, null, -1)
                ]))]))
              : (myError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_91, [
                    _cache[57] || (_cache[57] = createElementVNode("p", { class: "smd-state__title" }, "记录加载失败", -1)),
                    createElementVNode("p", _hoisted_92, toDisplayString(myError.value), 1),
                    createVNode(_component_el_button, {
                      size: "small",
                      onClick: loadMy
                    }, {
                      default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                        createTextVNode("重试", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : (!myRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_93, [...(_cache[58] || (_cache[58] = [
                      createElementVNode("p", { class: "smd-state__title" }, "还没有入住登记", -1),
                      createElementVNode("p", { class: "smd-state__desc" }, "先选一间房的空闲床位，再点「办理入住」", -1)
                    ]))]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(myRows.value, (row) => {
                      return (openBlock(), createElementBlock("button", {
                        key: row.id,
                        type: "button",
                        class: "smd-rec__item",
                        onClick: $event => (openDetail(row))
                      }, [
                        createElementVNode("span", _hoisted_95, [
                          createElementVNode("strong", null, toDisplayString(row.checkin_no || row.id), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["smd-tag", statusTone(row.status_name)])
                          }, toDisplayString(row.status_name || '—'), 3)
                        ]),
                        createElementVNode("span", _hoisted_96, toDisplayString(resolvedText(row)), 1),
                        createElementVNode("span", _hoisted_97, toDisplayString(row.way_name || '—') + " · " + toDisplayString(row.checkin_time || '—'), 1)
                      ], 8, _hoisted_94))
                    }), 128))
          ]),
          createElementVNode("div", _hoisted_98, [
            createVNode(_component_el_pagination, {
              "current-page": myPage.value,
              "onUpdate:currentPage": _cache[8] || (_cache[8] = $event => ((myPage).value = $event)),
              class: "smd-pager",
              size: "small",
              layout: "prev, pager, next",
              "page-size": MY_PER,
              total: myTotal.value,
              onCurrentChange: loadMy
            }, null, 8, ["current-page", "total"])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: checkinOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((checkinOpen).value = $event)),
      title: "办理入住登记",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "smd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[13] || (_cache[13] = $event => (checkinOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[59] || (_cache[59] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          size: "small",
          loading: submitting.value,
          onClick: submitCheckin
        }, {
          default: withCtx(() => [...(_cache[60] || (_cache[60] = [
            createTextVNode("确认办理", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "smd-des"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "楼栋" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(buildingLabel.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "房间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selectedRoom.value ? selectedRoom.value.room_no : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "床位" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(pendingBed.value ? pendingBed.value.bed_no : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "床型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(pendingBed.value ? pendingBed.value.bed_type_name : '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_form, {
          "label-width": "86px",
          class: "smd-form",
          onSubmit: _cache[12] || (_cache[12] = withModifiers(() => {}, ["prevent"]))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "到校时间",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: form.timeText,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.timeText) = $event)),
                  type: "datetime",
                  "value-format": "YYYY-MM-DD HH:mm:ss",
                  placeholder: "选择到校时间",
                  class: "smd-form__full"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "入住方式",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: form.wayName,
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.wayName) = $event)),
                  placeholder: "选择入住方式",
                  class: "smd-form__full"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(options.way, (o) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: o.value,
                        label: o.label,
                        value: o.label
                      }, null, 8, ["label", "value"]))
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
                  modelValue: form.remark,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.remark) = $event)),
                  type: "textarea",
                  rows: 2,
                  maxlength: "120",
                  "show-word-limit": "",
                  placeholder: "如需说明可填写"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[61] || (_cache[61] = createElementVNode("p", { class: "smd-dialog__hint" }, "提交后将写入入住登记并占用该床位，同一床位重复提交不会重复写入。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: bedViewOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((bedViewOpen).value = $event)),
      title: "床位详情",
      width: "460px",
      "align-center": "",
      "append-to-body": "",
      class: "smd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[15] || (_cache[15] = $event => (bedViewOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[62] || (_cache[62] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (bedRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: "",
              size: "small",
              class: "smd-des"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "床号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(bedRow.value.bed_no), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "床型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(bedRow.value.bed_type_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(bedRow.value.bed_status_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "同住人" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(bedRow.value.occupant_masked || '未关联'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "分配时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(bedRow.value.alloc_time || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "入住时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(bedRow.value.checkin_time || '—'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[63] || (_cache[63] = createElementVNode("p", { class: "smd-dialog__hint" }, "床位状态与宿舍床位台账（M11）同源，本页只读，不在此改床位状态。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((detailOpen).value = $event)),
      title: "入住记录详情",
      width: "640px",
      "align-center": "",
      "append-to-body": "",
      class: "smd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[17] || (_cache[17] = $event => (detailOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (detailRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: "",
              size: "small",
              class: "smd-des"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "入住单号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.checkin_no || detailRow.value.id), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.status_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "房间原文" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.room_no || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "床位" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.resolved === 1 || detailRow.value.resolved === '1' ? detailRow.value.building_name + ' / ' + detailRow.value.bed_no : '待分配'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "入住方式" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.way_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "入住时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.checkin_time || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "退宿时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.checkout_time || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "床位状态" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.bed_status_name || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, {
                  label: "备注",
                  span: 2
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(detailRow.value.remark || '—'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: changeOpen.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((changeOpen).value = $event)),
      title: "我的换宿申请",
      width: "90%",
      top: "4vh",
      "append-to-body": "",
      class: "smd-dialog smd-dialog--wide"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_99, [
          _cache[66] || (_cache[66] = createElementVNode("span", { class: "smd-refbar__label" }, "携带床位引用", -1)),
          createElementVNode("span", _hoisted_100, toDisplayString(bedRefText.value), 1),
          createVNode(_component_el_button, {
            size: "small",
            onClick: copyRef
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CopyDocument))
                ]),
                _: 1
              }),
              _cache[65] || (_cache[65] = createElementVNode("span", null, "复制", -1))
            ]),
            _: 1
          }),
          _cache[67] || (_cache[67] = createElementVNode("span", { class: "smd-refbar__tip" }, "本页只带入参考信息，不写入换宿数据", -1))
        ]),
        createElementVNode("div", _hoisted_101, [
          (changeOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: changePath.value,
                mode: "view"
              }, null, 8, ["path"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e1b965cf"]]);

export { Page, Page as default };
