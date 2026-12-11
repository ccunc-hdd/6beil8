const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, createTextVNode, toDisplayString, Fragment, renderList, createCommentVNode, normalizeStyle, createStaticVNode, createVNode, withCtx, nextTick  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "dmc",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "dmc-top" };
const _hoisted_3 = { class: "dmc-top__win" };
const _hoisted_4 = {
  class: "dmc-seg",
  role: "tablist",
  "aria-label": "统计时间窗"
};
const _hoisted_5 = ["aria-selected"];
const _hoisted_6 = ["aria-selected"];
const _hoisted_7 = ["aria-selected"];
const _hoisted_8 = { class: "dmc-top__right" };
const _hoisted_9 = { class: "dmc-top__time" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "dmc-body" };
const _hoisted_12 = ["title", "onClick"];
const _hoisted_13 = {
  key: 1,
  class: "dmc-link__none"
};
const _hoisted_14 = { class: "dmc-link__win" };
const _hoisted_15 = ["disabled"];
const _hoisted_16 = {
  class: "dmc-kpis",
  "aria-label": "床位使用关键指标"
};
const _hoisted_17 = {
  key: 0,
  class: "dmc-err"
};
const _hoisted_18 = {
  key: 1,
  class: "dmc-kpis__skeleton",
  "aria-busy": "true"
};
const _hoisted_19 = {
  key: 2,
  class: "dmc-kpis__grid"
};
const _hoisted_20 = ["title", "onClick"];
const _hoisted_21 = { class: "dmc-kpi__label" };
const _hoisted_22 = { class: "dmc-kpi__val" };
const _hoisted_23 = { key: 0 };
const _hoisted_24 = { class: "dmc-kpi__sub" };
const _hoisted_25 = { class: "dmc-kpi__mark" };
const _hoisted_26 = { class: "dmc-card dmc-card--trend" };
const _hoisted_27 = { class: "dmc-card__head" };
const _hoisted_28 = { class: "dmc-card__hint" };
const _hoisted_29 = { class: "dmc-card__sum" };
const _hoisted_30 = { class: "dmc-card__body dmc-card__body--trend" };
const _hoisted_31 = {
  key: 0,
  class: "dmc-veil is-loading"
};
const _hoisted_32 = {
  key: 1,
  class: "dmc-veil is-error"
};
const _hoisted_33 = {
  key: 2,
  class: "dmc-veil is-empty"
};
const _hoisted_34 = { class: "dmc-row" };
const _hoisted_35 = { class: "dmc-card dmc-card--struct" };
const _hoisted_36 = { class: "dmc-card__body" };
const _hoisted_37 = {
  key: 0,
  class: "dmc-skelist"
};
const _hoisted_38 = {
  key: 1,
  class: "dmc-veil is-error"
};
const _hoisted_39 = {
  key: 2,
  class: "dmc-veil is-empty"
};
const _hoisted_40 = {
  key: 3,
  class: "dmc-matrix"
};
const _hoisted_41 = { class: "dmc-matrix__rowhead" };
const _hoisted_42 = { class: "dmc-matrix__campus" };
const _hoisted_43 = { class: "dmc-matrix__type" };
const _hoisted_44 = { class: "dmc-matrix__rooms" };
const _hoisted_45 = ["title", "onClick"];
const _hoisted_46 = {
  key: 0,
  class: "dmc-matrix__na"
};
const _hoisted_47 = ["onClick"];
const _hoisted_48 = ["onClick"];
const _hoisted_49 = { class: "dmc-ratebar" };
const _hoisted_50 = { class: "dmc-matrix__total" };
const _hoisted_51 = { class: "dmc-matrix__rate" };
const _hoisted_52 = { class: "dmc-card dmc-card--rank" };
const _hoisted_53 = { class: "dmc-card__head" };
const _hoisted_54 = { class: "dmc-card__title" };
const _hoisted_55 = { class: "dmc-card__hint" };
const _hoisted_56 = { class: "dmc-card__body" };
const _hoisted_57 = {
  key: 0,
  class: "dmc-skelist"
};
const _hoisted_58 = {
  key: 1,
  class: "dmc-veil is-error"
};
const _hoisted_59 = {
  key: 2,
  class: "dmc-veil is-empty"
};
const _hoisted_60 = {
  key: 3,
  class: "dmc-bars"
};
const _hoisted_61 = ["onClick"];
const _hoisted_62 = { class: "dmc-bar__no" };
const _hoisted_63 = { class: "dmc-bar__main" };
const _hoisted_64 = { class: "dmc-bar__top" };
const _hoisted_65 = { class: "dmc-bar__track" };
const _hoisted_66 = { class: "dmc-bar__val" };
const _hoisted_67 = { class: "dmc-bar__period" };
const _hoisted_68 = { class: "dmc-card__foot" };
const _hoisted_69 = { class: "dmc-card dmc-card--detail" };
const _hoisted_70 = { class: "dmc-card__head" };
const _hoisted_71 = { class: "dmc-card__title" };
const _hoisted_72 = { class: "dmc-card__hint" };
const _hoisted_73 = ["disabled", "title"];
const _hoisted_74 = { class: "dmc-tablewrap" };
const _hoisted_75 = {
  key: 0,
  class: "dmc-tableload"
};
const _hoisted_76 = {
  key: 1,
  class: "dmc-tableerr"
};
const _hoisted_77 = { class: "dmc-card__foot dmc-card__foot--pager" };
const detailPerPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const echarts = window.__HC_ECHART__ || window.echarts;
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
  kpi: '/api/lc/data-service/svc_dm_bed_dashboard_kpi',
  trend: '/api/lc/data-service/svc_dm_bed_dashboard_trend',
  structure: '/api/lc/data-service/svc_dm_bed_dashboard_structure',
  rank: '/api/lc/data-service/svc_dm_bed_dashboard_rank',
  detail: '/api/lc/data-service/svc_dm_bed_dashboard_detail'
};

const PERIODS = [
  { key: '7d', label: '近 7 日', start: '', end: '' },
  { key: 'season', label: '2026 入学季', start: '2026-09-01', end: '2026-09-30' },
  { key: 'all', label: '全部', start: '2000-01-01', end: '' }
];

const STATUS_COLS = [
  { key: 'free', field: 'free_n', label: '空闲', tone: '#2E9E5B' },
  { key: 'assigned', field: 'assigned_n', label: '已分配', tone: '#1B5FA8' },
  { key: 'checkedin', field: 'checkedin_n', label: '已入住', tone: '#0B2A52' },
  { key: 'released', field: 'released_n', label: '已释放', tone: '#D98A1F' }
];

const route = useRoute();
const router = useRouter();
const trendEl = ref(null);

const period = ref('season');
const glossaryOpen = ref(false);
const detailPage = ref(1);
const detailTotal = ref(0);

const filters = reactive({ campus: '', campusName: '', roomType: '', roomTypeName: '', building: '', statusName: '' });

const kpi = reactive({ loading: true, error: '', data: {} });
const trend = reactive({ loading: true, error: '', rows: [] });
const struct = reactive({ loading: true, error: '', rows: [] });
const rank = reactive({ loading: true, error: '', rows: [] });
const detail = reactive({ loading: true, error: '', rows: [] });

let chart = null;
let kpiSeq = 0;
let trendSeq = 0;
let structSeq = 0;
let rankSeq = 0;
let detailSeq = 0;

const periodLabel = computed(() => {
  const hit = PERIODS.find((p) => p.key === period.value);
  return hit ? hit.label : ''
});

const anyLoading = computed(
  () => kpi.loading || trend.loading || struct.loading || rank.loading || detail.loading
);

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}
function rateText(v) {
  const n = Number(v);
  return isNaN(n) ? '0.0%' : n.toFixed(1) + '%'
}
function rateWidth(v) {
  const n = Math.max(0, Math.min(100, Number(v) || 0));
  return n + '%'
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n
}
function dateStr(d) {
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
function todayStr() {
  return dateStr(new Date())
}
function shiftDays(str, delta) {
  const parts = String(str).split('-');
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  d.setDate(d.getDate() + delta);
  return dateStr(d)
}
function resolveRange(key) {
  const today = todayStr();
  if (key === '7d') return { start: shiftDays(today, -6), end: today }
  if (key === 'season') return { start: '2026-09-01', end: '2026-09-30' }
  return { start: '2000-01-01', end: today }
}
const range = computed(() => resolveRange(period.value));

function appId() {
  const m = String(route.path || '').match(/^\/app\/([^/]+)/);
  return m ? m[1] : ''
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

function baseParams() {
  return {
    start: range.value.start,
    end: range.value.end,
    campus: filters.campus,
    building: filters.building,
    roomType: filters.roomType
  }
}

// ---------------- KPI ----------------
const kpiCards = computed(() => {
  const d = kpi.data;
  return [
    {
      key: 'room',
      label: '宿舍房间',
      value: num(d.room_total),
      unit: '间',
      tone: '#1B5FA8',
      mark: '房',
      hint: '维修/停用 ' + num(d.blocked_rooms) + ' 间',
      sub: '维修/停用 ' + num(d.blocked_rooms) + ' 间',
      on: false
    },
    {
      key: 'bed',
      label: '床位数',
      value: num(d.bed_total),
      unit: '张',
      tone: '#0B2A52',
      mark: '床',
      hint: '已挂到房间的在用床位',
      sub: '本期分配 ' + num(d.period_alloc) + ' 张',
      on: false
    },
    {
      key: 'assigned',
      label: '已分配',
      value: num(d.assigned_n),
      unit: '张',
      tone: '#1B5FA8',
      mark: '分',
      hint: '床态为已分配的床位，点卡按该床态下钻',
      sub: '本期分配 ' + num(d.period_alloc) + ' 张',
      status: '已分配',
      on: filters.statusName === '已分配'
    },
    {
      key: 'checkedin',
      label: '已入住',
      value: num(d.checkedin_n),
      unit: '张',
      tone: '#0B2A52',
      mark: '住',
      hint: '床态为已入住的床位，点卡按该床态下钻',
      sub: '本期入住 ' + num(d.period_checkin) + ' 张',
      status: '已入住',
      on: filters.statusName === '已入住'
    },
    {
      key: 'free',
      label: '空闲',
      value: num(d.free_n),
      unit: '张',
      tone: '#2E9E5B',
      mark: '空',
      hint: '从未分配的空床，点卡按空闲下钻',
      sub: '可直接落位',
      status: '空闲',
      on: filters.statusName === '空闲'
    },
    {
      key: 'released',
      label: '已释放',
      value: num(d.released_n),
      unit: '张',
      tone: '#D98A1F',
      mark: '释',
      hint: '曾分配后释放的床位，点卡按已释放下钻',
      sub: '本期释放 ' + num(d.period_release) + ' 张',
      status: '已释放',
      on: filters.statusName === '已释放'
    },
    {
      key: 'blocked',
      label: '维修/停用房',
      value: num(d.blocked_rooms),
      unit: '间',
      tone: '#D98A1F',
      mark: '修',
      hint: '房态为维修或停用的房间，点卡看口径',
      sub: '该房床位不进可分配池',
      on: false
    },
    {
      key: 'rate',
      label: '床位使用率',
      value: rateText(d.occupancy_rate).replace('%', ''),
      unit: '%',
      tone: '#1B5FA8',
      mark: '率',
      hint: '（已分配+已入住）/ 床位数，点卡看口径',
      sub: '已分配 ' + num(d.assigned_n) + ' + 已入住 ' + num(d.checkedin_n),
      on: false
    }
  ]
});

async function loadKpi() {
  const seq = ++kpiSeq;
  kpi.loading = true;
  kpi.error = '';
  try {
    const rows = rowsOf(await callService(API.kpi, baseParams()));
    if (seq !== kpiSeq) return
    const row = rows[0] || {};
    Object.keys(kpi.data).forEach((k) => delete kpi.data[k]);
    Object.assign(kpi.data, row);
  } catch (e) {
    if (seq !== kpiSeq) return
    kpi.error = e.message || '指标服务失败';
  } finally {
    if (seq === kpiSeq) kpi.loading = false;
  }
}

function pickKpi(card) {
  if (card.status) {
    filters.statusName = filters.statusName === card.status ? '' : card.status;
    detailPage.value = 1;
    reloadFilters();
    return
  }
  glossaryOpen.value = true;
}

// ---------------- 趋势 ----------------
const trendTotal = computed(() => {
  return trend.rows.reduce((sum, r) => sum + num(r.alloc_n) + num(r.checkin_n) + num(r.release_n), 0)
});
const trendHint = computed(() => {
  if (period.value === 'all') return '全部事件日期按日聚合，超过 60 天自动按周合并'
  return range.value.start + ' 至 ' + range.value.end + '，按日聚合'
});

function eachDate(start, end) {
  const out = [];
  const s = new Date(start.replace(/-/g, '/'));
  const e = new Date(end.replace(/-/g, '/'));
  if (isNaN(s.getTime()) || isNaN(e.getTime())) return out
  const cur = new Date(s.getTime());
  let guard = 0;
  while (cur.getTime() <= e.getTime() && guard < 800) {
    out.push(dateStr(cur));
    cur.setDate(cur.getDate() + 1);
    guard += 1;
  }
  return out
}

function buildTrendSeries() {
  const map = {};
  trend.rows.forEach((r) => {
    map[r.stat_date] = {
      alloc: num(r.alloc_n),
      checkin: num(r.checkin_n),
      release: num(r.release_n)
    };
  });
  let dates;
  if (period.value === 'all') {
    const keys = Object.keys(map).sort();
    dates = keys.length ? eachDate(keys[0], keys[keys.length - 1]) : [];
  } else {
    dates = eachDate(range.value.start, range.value.end);
  }
  let labels = [];
  let alloc = [];
  let checkin = [];
  let release = [];
  if (dates.length > 60) {
    for (let i = 0; i < dates.length; i += 7) {
      const chunk = dates.slice(i, i + 7);
      labels.push(chunk[0].slice(5) + ' 起');
      alloc.push(chunk.reduce((s, d) => s + (map[d] ? map[d].alloc : 0), 0));
      checkin.push(chunk.reduce((s, d) => s + (map[d] ? map[d].checkin : 0), 0));
      release.push(chunk.reduce((s, d) => s + (map[d] ? map[d].release : 0), 0));
    }
  } else {
    labels = dates.map((d) => d.slice(5));
    alloc = dates.map((d) => (map[d] ? map[d].alloc : 0));
    checkin = dates.map((d) => (map[d] ? map[d].checkin : 0));
    release = dates.map((d) => (map[d] ? map[d].release : 0));
  }
  return { labels, alloc, checkin, release }
}

function renderTrend() {
  const el = trendEl.value;
  if (!el) return
  if (!trendTotal.value) {
    if (chart && !chart.isDisposed()) chart.clear();
    return
  }
  if (!chart || chart.isDisposed()) chart = echarts.init(el);
  const s = buildTrendSeries();
  chart.setOption(
    {
      animationDuration: 240,
      color: ['#1B5FA8', '#0B2A52', '#D98A1F'],
      grid: { left: 12, right: 18, top: 18, bottom: 6, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'line' },
        backgroundColor: 'rgba(6,18,42,.86)',
        borderWidth: 0,
        textStyle: { color: '#FFFFFF', fontSize: 12 },
        formatter: (items) => {
          if (!items || !items.length) return ''
          const name = items[0].axisValue;
          const lines = items.map((it) => it.marker + it.seriesName + '：' + it.value + ' 张');
          const sum = items.reduce((acc, it) => acc + Number(it.value || 0), 0);
          return name + '<br/>' + lines.join('<br/>') + '<br/>当日合计：' + sum + ' 张'
        }
      },
      legend: { show: false },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: s.labels,
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisTick: { show: false },
        axisLabel: { color: '#5B6B82', fontSize: 11, hideOverlap: true }
      },
      yAxis: {
        type: 'value',
        name: '张',
        nameTextStyle: { color: '#7B8BA3', fontSize: 11 },
        minInterval: 1,
        splitLine: { lineStyle: { color: '#EEF3FB', type: 'dashed' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      series: [
        {
          name: '当日分配',
          type: 'line',
          smooth: false,
          symbol: 'circle',
          symbolSize: 4,
          data: s.alloc,
          lineStyle: { width: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(27,95,168,.28)' },
              { offset: 1, color: 'rgba(27,95,168,0)' }
            ])
          }
        },
        {
          name: '当日入住',
          type: 'line',
          smooth: false,
          symbol: 'circle',
          symbolSize: 4,
          data: s.checkin,
          lineStyle: { width: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(11,42,82,.22)' },
              { offset: 1, color: 'rgba(11,42,82,0)' }
            ])
          }
        },
        {
          name: '当日释放',
          type: 'line',
          smooth: false,
          symbol: 'circle',
          symbolSize: 4,
          data: s.release,
          lineStyle: { width: 2, type: 'dashed' }
        }
      ]
    },
    true
  );
  chart.resize();
}

async function loadTrend() {
  const seq = ++trendSeq;
  trend.loading = true;
  trend.error = '';
  try {
    const rows = rowsOf(await callService(API.trend, baseParams()));
    if (seq !== trendSeq) return
    trend.rows = rows;
    await nextTick();
    renderTrend();
  } catch (e) {
    if (seq !== trendSeq) return
    trend.error = e.message || '趋势服务失败';
    trend.rows = [];
  } finally {
    if (seq === trendSeq) trend.loading = false;
  }
}

// ---------------- 结构 ----------------
const structTotal = computed(() => {
  const acc = { free_n: 0, assigned_n: 0, checkedin_n: 0, released_n: 0, bed_total: 0 };
  struct.rows.forEach((r) => {
    acc.free_n += num(r.free_n);
    acc.assigned_n += num(r.assigned_n);
    acc.checkedin_n += num(r.checkedin_n);
    acc.released_n += num(r.released_n);
    acc.bed_total += num(r.bed_total);
  });
  acc.occupancy_rate = acc.bed_total ? ((acc.assigned_n + acc.checkedin_n) * 100) / acc.bed_total : 0;
  return acc
});

function isStructOn(row) {
  return filters.campus === row.campus_id && filters.roomType === row.room_type_id
}

async function loadStructure() {
  const seq = ++structSeq;
  struct.loading = true;
  struct.error = '';
  try {
    const rows = rowsOf(await callService(API.structure, baseParams()));
    if (seq !== structSeq) return
    struct.rows = rows;
  } catch (e) {
    if (seq !== structSeq) return
    struct.error = e.message || '结构服务失败';
    struct.rows = [];
  } finally {
    if (seq === structSeq) struct.loading = false;
  }
}

function pickStruct(row, statusCol) {
  const same = filters.campus === row.campus_id && filters.roomType === row.room_type_id;
  if (same && !statusCol) {
    filters.campus = '';
    filters.campusName = '';
    filters.roomType = '';
    filters.roomTypeName = '';
    filters.statusName = '';
  } else {
    filters.campus = String(row.campus_id || '');
    filters.campusName = row.campus_name || '';
    filters.roomType = String(row.room_type_id || '');
    filters.roomTypeName = row.room_type_name || '';
    filters.statusName = statusCol ? statusCol.label : '';
  }
  detailPage.value = 1;
  reloadFilters();
}

// ---------------- 排名 ----------------
const focusLabel = computed(() => filters.statusName || '空闲');
const rankTotal = computed(() => rank.rows.reduce((s, r) => s + num(r.focus_n), 0));
const maxFocus = computed(() => rank.rows.reduce((m, r) => Math.max(m, num(r.focus_n)), 1));

function barWidth(v) {
  const n = num(v);
  return Math.max(4, Math.round((n / maxFocus.value) * 100)) + '%'
}

async function loadRank() {
  const seq = ++rankSeq;
  rank.loading = true;
  rank.error = '';
  const payload = baseParams();
  payload.statusName = focusLabel.value;
  try {
    const rows = rowsOf(await callService(API.rank, payload));
    if (seq !== rankSeq) return
    rank.rows = rows;
  } catch (e) {
    if (seq !== rankSeq) return
    rank.error = e.message || '排名服务失败';
    rank.rows = [];
  } finally {
    if (seq === rankSeq) rank.loading = false;
  }
}

function pickBuilding(b) {
  if (filters.building === b.building_name) {
    filters.building = '';
  } else {
    filters.building = b.building_name;
    filters.statusName = focusLabel.value;
  }
  detailPage.value = 1;
  reloadFilters();
}

// ---------------- 明细 ----------------
async function loadDetail(page) {
  const seq = ++detailSeq;
  detail.loading = true;
  detail.error = '';
  const payload = baseParams();
  payload.statusName = filters.statusName;
  payload.page = page || detailPage.value;
  payload.perPage = detailPerPage;
  try {
    const data = await callService(API.detail, payload);
    if (seq !== detailSeq) return
    detail.rows = rowsOf(data);
    detailTotal.value = totalOf(data);
  } catch (e) {
    if (seq !== detailSeq) return
    detail.error = e.message || '明细服务失败';
    detail.rows = [];
  } finally {
    if (seq === detailSeq) detail.loading = false;
  }
}

// ---------------- 联动与刷新 ----------------
const activeTags = computed(() => {
  const tags = [];
  if (filters.campus) tags.push({ key: 'campus', label: '校区：' + filters.campusName });
  if (filters.roomType) tags.push({ key: 'roomType', label: '房型：' + filters.roomTypeName });
  if (filters.building) tags.push({ key: 'building', label: '楼栋：' + filters.building });
  if (filters.statusName) tags.push({ key: 'statusName', label: '床态：' + filters.statusName });
  return tags
});

function removeTag(tag) {
  if (tag.key === 'campus') {
    filters.campus = '';
    filters.campusName = '';
    filters.roomType = '';
    filters.roomTypeName = '';
  } else if (tag.key === 'roomType') {
    filters.roomType = '';
    filters.roomTypeName = '';
  } else if (tag.key === 'building') {
    filters.building = '';
  } else if (tag.key === 'statusName') {
    filters.statusName = '';
  }
  detailPage.value = 1;
  reloadFilters();
}

function clearFilters() {
  filters.campus = '';
  filters.campusName = '';
  filters.roomType = '';
  filters.roomTypeName = '';
  filters.building = '';
  filters.statusName = '';
  detailPage.value = 1;
  reloadFilters();
}

function reloadFilters() {
  loadKpi();
  loadTrend();
  loadStructure();
  loadRank();
  loadDetail(detailPage.value);
}

function setPeriod(key) {
  if (period.value === key) return
  period.value = key;
  detailPage.value = 1;
  reloadFilters();
}

function loadAll() {
  reloadFilters();
}

function goAlloc() {
  if (!filters.building) {
    ElMessage({ message: '先点一栋楼上钻，再带着楼栋去分配台', type: 'warning', duration: 2400 });
    return
  }
  router.push({
    path: pagePath('lc_bed_alloc_6beil8', 'dm-bed-alloc'),
    query: {
      building: filters.building,
      status: '空闲',
      batch: '2026级第一批',
      from: 'dm-bed-dashboard',
      window: period.value
    }
  });
}

function bedTone(name) {
  if (name === '空闲') return 'dmc-tag--free'
  if (name === '已分配') return 'dmc-tag--assigned'
  if (name === '已入住') return 'dmc-tag--in'
  if (name === '已释放') return 'dmc-tag--released'
  return 'dmc-tag--muted'
}

function onResize() {
  if (chart && !chart.isDisposed()) chart.resize();
}

onMounted(() => {
  loadAll();
  window.addEventListener('resize', onResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (chart && !chart.isDisposed()) chart.dispose();
  chart = null;
});

return (_ctx, _cache) => {
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "dmc-top__label" }, "统计时间窗", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["dmc-seg__btn", { 'is-on': period.value === '7d' }]),
            role: "tab",
            "aria-selected": period.value === '7d' ? 'true' : 'false',
            onClick: _cache[0] || (_cache[0] = $event => (setPeriod('7d')))
          }, " 近 7 日 ", 10, _hoisted_5),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["dmc-seg__btn", { 'is-on': period.value === 'season' }]),
            role: "tab",
            "aria-selected": period.value === 'season' ? 'true' : 'false',
            onClick: _cache[1] || (_cache[1] = $event => (setPeriod('season')))
          }, " 2026 入学季 ", 10, _hoisted_6),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["dmc-seg__btn", { 'is-on': period.value === 'all' }]),
            role: "tab",
            "aria-selected": period.value === 'all' ? 'true' : 'false',
            onClick: _cache[2] || (_cache[2] = $event => (setPeriod('all')))
          }, " 全部 ", 10, _hoisted_7)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, [
          _cache[16] || (_cache[16] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(kpi.data.data_as_of || '—'), 1)
        ]),
        createElementVNode("button", {
          type: "button",
          class: "dmc-ghost",
          title: "查看使用率与床态口径",
          onClick: _cache[3] || (_cache[3] = $event => (glossaryOpen.value = true))
        }, " 口径说明 "),
        createElementVNode("button", {
          type: "button",
          class: "dmc-btn",
          disabled: anyLoading.value,
          onClick: _cache[4] || (_cache[4] = $event => (loadAll()))
        }, [
          createElementVNode("i", {
            class: normalizeClass(["dmc-btn__dot", { 'is-spin': anyLoading.value }])
          }, null, 2),
          createTextVNode(toDisplayString(anyLoading.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_10)
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("div", {
        class: normalizeClass(["dmc-link", { 'is-idle': !activeTags.value.length }])
      }, [
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "dmc-link__label" }, "联动筛选", -1)),
        (activeTags.value.length)
          ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(activeTags.value, (tag) => {
              return (openBlock(), createElementBlock("button", {
                key: tag.key,
                type: "button",
                class: "dmc-chip",
                title: '取消 ' + tag.label,
                onClick: $event => (removeTag(tag))
              }, [
                createTextVNode(toDisplayString(tag.label), 1),
                _cache[17] || (_cache[17] = createElementVNode("i", { class: "dmc-chip__x" }, "×", -1))
              ], 8, _hoisted_12))
            }), 128))
          : (openBlock(), createElementBlock("span", _hoisted_13, "未设联动维度，四个区块为全校口径")),
        _cache[19] || (_cache[19] = createElementVNode("span", { class: "dmc-link__spacer" }, null, -1)),
        createElementVNode("span", _hoisted_14, toDisplayString(periodLabel.value), 1),
        createElementVNode("button", {
          type: "button",
          class: "dmc-ghost",
          disabled: !activeTags.value.length,
          onClick: clearFilters
        }, "清空筛选", 8, _hoisted_15)
      ], 2),
      createElementVNode("section", _hoisted_16, [
        (kpi.error)
          ? (openBlock(), createElementBlock("p", _hoisted_17, [
              createElementVNode("span", null, "指标加载失败：" + toDisplayString(kpi.error), 1),
              createElementVNode("button", {
                type: "button",
                class: "dmc-retry",
                onClick: _cache[5] || (_cache[5] = $event => (loadKpi()))
              }, "重试")
            ]))
          : createCommentVNode("", true),
        (kpi.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              (openBlock(), createElementBlock(Fragment, null, renderList(8, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "dmc-skcard"
                })
              }), 64))
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_19, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
                return (openBlock(), createElementBlock("button", {
                  key: card.key,
                  type: "button",
                  class: normalizeClass(["dmc-kpi", { 'is-on': card.on }]),
                  style: normalizeStyle({ '--dmc-tone': card.tone }),
                  title: card.hint,
                  onClick: $event => (pickKpi(card))
                }, [
                  _cache[20] || (_cache[20] = createElementVNode("span", { class: "dmc-kpi__bar" }, null, -1)),
                  createElementVNode("span", _hoisted_21, toDisplayString(card.label), 1),
                  createElementVNode("span", _hoisted_22, [
                    createTextVNode(toDisplayString(card.value), 1),
                    (card.unit)
                      ? (openBlock(), createElementBlock("em", _hoisted_23, toDisplayString(card.unit), 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("span", _hoisted_24, toDisplayString(card.sub), 1),
                  createElementVNode("i", _hoisted_25, toDisplayString(card.mark), 1)
                ], 14, _hoisted_20))
              }), 128))
            ]))
      ]),
      createElementVNode("section", _hoisted_26, [
        createElementVNode("div", _hoisted_27, [
          _cache[21] || (_cache[21] = createElementVNode("h3", { class: "dmc-card__title" }, "入住推进趋势", -1)),
          createElementVNode("span", _hoisted_28, toDisplayString(trendHint.value), 1),
          _cache[22] || (_cache[22] = createStaticVNode("<span class=\"dmc-card__spacer\" data-v-c622a2fc></span><span class=\"dmc-legend\" data-v-c622a2fc><i class=\"dmc-legend__dot dmc-legend__dot--a\" data-v-c622a2fc></i>当日分配</span><span class=\"dmc-legend\" data-v-c622a2fc><i class=\"dmc-legend__dot dmc-legend__dot--b\" data-v-c622a2fc></i>当日入住</span><span class=\"dmc-legend\" data-v-c622a2fc><i class=\"dmc-legend__dot dmc-legend__dot--c\" data-v-c622a2fc></i>当日释放</span>", 4)),
          createElementVNode("span", _hoisted_29, "本期分配 " + toDisplayString(num(kpi.data.period_alloc)) + " · 入住 " + toDisplayString(num(kpi.data.period_checkin)) + " · 释放 " + toDisplayString(num(kpi.data.period_release)), 1)
        ]),
        createElementVNode("div", _hoisted_30, [
          createElementVNode("div", {
            ref_key: "trendEl",
            ref: trendEl,
            class: "dmc-chart"
          }, null, 512),
          (trend.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_31, [...(_cache[23] || (_cache[23] = [
                createElementVNode("i", { class: "dmc-spin" }, null, -1),
                createTextVNode("加载中…", -1)
              ]))]))
            : (trend.error)
              ? (openBlock(), createElementBlock("div", _hoisted_32, [
                  _cache[24] || (_cache[24] = createElementVNode("i", { class: "dmc-veil__icon" }, "!", -1)),
                  createElementVNode("p", null, "趋势加载失败：" + toDisplayString(trend.error), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "dmc-retry",
                    onClick: _cache[6] || (_cache[6] = $event => (loadTrend()))
                  }, "重试")
                ]))
              : (!trendTotal.value)
                ? (openBlock(), createElementBlock("div", _hoisted_33, [
                    _cache[25] || (_cache[25] = createElementVNode("i", { class: "dmc-veil__icon" }, "∅", -1)),
                    _cache[26] || (_cache[26] = createElementVNode("p", null, "该时间窗内没有分配/入住/释放事件", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "dmc-retry",
                      onClick: _cache[7] || (_cache[7] = $event => (setPeriod('all')))
                    }, "切全部时间窗")
                  ]))
                : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_34, [
        createElementVNode("section", _hoisted_35, [
          _cache[32] || (_cache[32] = createElementVNode("div", { class: "dmc-card__head" }, [
            createElementVNode("h3", { class: "dmc-card__title" }, "校区 × 房型 × 床态"),
            createElementVNode("span", { class: "dmc-card__hint" }, "格内为床位数，点格按校区·房型·床态下钻")
          ], -1)),
          createElementVNode("div", _hoisted_36, [
            (struct.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                    return createElementVNode("div", {
                      key: n,
                      class: "dmc-skrow"
                    })
                  }), 64))
                ]))
              : (struct.error)
                ? (openBlock(), createElementBlock("div", _hoisted_38, [
                    _cache[27] || (_cache[27] = createElementVNode("i", { class: "dmc-veil__icon" }, "!", -1)),
                    createElementVNode("p", null, "结构加载失败：" + toDisplayString(struct.error), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "dmc-retry",
                      onClick: _cache[8] || (_cache[8] = $event => (loadStructure()))
                    }, "重试")
                  ]))
                : (!struct.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_39, [
                      _cache[28] || (_cache[28] = createElementVNode("i", { class: "dmc-veil__icon" }, "∅", -1)),
                      _cache[29] || (_cache[29] = createElementVNode("p", null, "该筛选下没有房间", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "dmc-retry",
                        onClick: clearFilters
                      }, "清空筛选")
                    ]))
                  : (openBlock(), createElementBlock("table", _hoisted_40, [
                      _cache[31] || (_cache[31] = createElementVNode("thead", null, [
                        createElementVNode("tr", null, [
                          createElementVNode("th", { class: "dmc-matrix__rowhead" }, "校区 · 房型"),
                          createElementVNode("th", null, "空闲"),
                          createElementVNode("th", null, "已分配"),
                          createElementVNode("th", null, "已入住"),
                          createElementVNode("th", null, "已释放"),
                          createElementVNode("th", null, "合计"),
                          createElementVNode("th", null, "使用率")
                        ])
                      ], -1)),
                      createElementVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(struct.rows, (row) => {
                          return (openBlock(), createElementBlock("tr", {
                            key: row.campus_id + '-' + row.room_type_id,
                            class: normalizeClass({ 'is-on': isStructOn(row) })
                          }, [
                            createElementVNode("td", _hoisted_41, [
                              createElementVNode("span", _hoisted_42, toDisplayString(row.campus_name), 1),
                              createElementVNode("span", _hoisted_43, toDisplayString(row.room_type_name), 1),
                              createElementVNode("em", _hoisted_44, toDisplayString(num(row.room_n)) + " 间", 1)
                            ]),
                            (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_COLS, (st) => {
                              return createElementVNode("td", {
                                key: st.key,
                                class: normalizeClass(["dmc-matrix__cell", { 'is-zero': num(row[st.field]) === 0 }]),
                                title: row.campus_name + ' · ' + row.room_type_name + ' · ' + st.label + '：' + num(row[st.field]) + ' 张',
                                onClick: $event => (pickStruct(row, st))
                              }, [
                                (num(row.bed_total) === 0)
                                  ? (openBlock(), createElementBlock("span", _hoisted_46, "无数据"))
                                  : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                      createTextVNode(toDisplayString(num(row[st.field])), 1)
                                    ], 64))
                              ], 10, _hoisted_45)
                            }), 64)),
                            createElementVNode("td", {
                              class: "dmc-matrix__total",
                              onClick: $event => (pickStruct(row, null))
                            }, toDisplayString(num(row.bed_total)), 9, _hoisted_47),
                            createElementVNode("td", {
                              class: "dmc-matrix__rate",
                              onClick: $event => (pickStruct(row, null))
                            }, [
                              createElementVNode("span", _hoisted_49, [
                                createElementVNode("i", {
                                  style: normalizeStyle({ width: rateWidth(row.occupancy_rate) })
                                }, null, 4)
                              ]),
                              createElementVNode("em", null, toDisplayString(rateText(row.occupancy_rate)), 1)
                            ], 8, _hoisted_48)
                          ], 2))
                        }), 128))
                      ]),
                      createElementVNode("tfoot", null, [
                        createElementVNode("tr", null, [
                          _cache[30] || (_cache[30] = createElementVNode("td", { class: "dmc-matrix__rowhead" }, "合计", -1)),
                          (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_COLS, (st) => {
                            return createElementVNode("td", {
                              key: st.key
                            }, toDisplayString(num(structTotal.value[st.field])), 1)
                          }), 64)),
                          createElementVNode("td", _hoisted_50, toDisplayString(num(structTotal.value.bed_total)), 1),
                          createElementVNode("td", _hoisted_51, [
                            createElementVNode("em", null, toDisplayString(rateText(structTotal.value.occupancy_rate)), 1)
                          ])
                        ])
                      ])
                    ]))
          ])
        ]),
        createElementVNode("section", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            createElementVNode("h3", _hoisted_54, "楼栋" + toDisplayString(focusLabel.value) + "排名", 1),
            createElementVNode("span", _hoisted_55, "点条下钻该栋" + toDisplayString(focusLabel.value) + "明细", 1)
          ]),
          createElementVNode("div", _hoisted_56, [
            (rank.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_57, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                    return createElementVNode("div", {
                      key: n,
                      class: "dmc-skrow"
                    })
                  }), 64))
                ]))
              : (rank.error)
                ? (openBlock(), createElementBlock("div", _hoisted_58, [
                    _cache[33] || (_cache[33] = createElementVNode("i", { class: "dmc-veil__icon" }, "!", -1)),
                    createElementVNode("p", null, "排名加载失败：" + toDisplayString(rank.error), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "dmc-retry",
                      onClick: _cache[9] || (_cache[9] = $event => (loadRank()))
                    }, "重试")
                  ]))
                : (!rank.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_59, [
                      _cache[34] || (_cache[34] = createElementVNode("i", { class: "dmc-veil__icon" }, "∅", -1)),
                      _cache[35] || (_cache[35] = createElementVNode("p", null, "该筛选下没有楼栋", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "dmc-retry",
                        onClick: clearFilters
                      }, "清空筛选")
                    ]))
                  : (openBlock(), createElementBlock("div", _hoisted_60, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(rank.rows, (b, i) => {
                        return (openBlock(), createElementBlock("button", {
                          key: b.building_name,
                          type: "button",
                          class: normalizeClass(["dmc-bar", { 'is-on': filters.building === b.building_name }]),
                          onClick: $event => (pickBuilding(b))
                        }, [
                          createElementVNode("span", _hoisted_62, toDisplayString(i + 1), 1),
                          createElementVNode("span", _hoisted_63, [
                            createElementVNode("span", _hoisted_64, [
                              createElementVNode("b", null, toDisplayString(b.building_name), 1),
                              createElementVNode("em", null, toDisplayString(b.campus_name) + " · " + toDisplayString(num(b.room_n)) + " 间 · " + toDisplayString(num(b.bed_total)) + " 床", 1)
                            ]),
                            createElementVNode("span", _hoisted_65, [
                              createElementVNode("i", {
                                style: normalizeStyle({ width: barWidth(b.focus_n) })
                              }, null, 4)
                            ])
                          ]),
                          createElementVNode("span", _hoisted_66, [
                            createElementVNode("b", null, toDisplayString(num(b.focus_n)), 1),
                            createElementVNode("em", null, toDisplayString(focusLabel.value), 1),
                            createElementVNode("em", _hoisted_67, "本期分配 " + toDisplayString(num(b.period_alloc)), 1)
                          ])
                        ], 10, _hoisted_61))
                      }), 128))
                    ]))
          ]),
          createElementVNode("div", _hoisted_68, [
            createElementVNode("span", null, toDisplayString(focusLabel.value) + "合计 " + toDisplayString(num(rankTotal.value)) + " 张 · 使用率 " + toDisplayString(rateText(kpi.data.occupancy_rate)), 1)
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_69, [
        createElementVNode("div", _hoisted_70, [
          createElementVNode("h3", _hoisted_71, toDisplayString(filters.statusName ? filters.statusName + '床位明细' : '床位明细'), 1),
          createElementVNode("span", _hoisted_72, "共 " + toDisplayString(num(detailTotal.value)) + " 条 · 每页 10 条 · 按楼栋名、房号、床位号升序", 1),
          _cache[36] || (_cache[36] = createElementVNode("span", { class: "dmc-card__spacer" }, null, -1)),
          createElementVNode("button", {
            type: "button",
            class: "dmc-btn",
            disabled: !filters.building,
            title: filters.building ? '带着楼栋与批次去分配台' : '先点一栋楼上钻再跳转',
            onClick: goAlloc
          }, " 去分配台 ", 8, _hoisted_73)
        ]),
        createElementVNode("div", _hoisted_74, [
          (detail.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_75, [...(_cache[37] || (_cache[37] = [
                createElementVNode("i", { class: "dmc-spin" }, null, -1),
                createTextVNode("加载中…", -1)
              ]))]))
            : createCommentVNode("", true),
          createVNode(_component_el_table, {
            data: detail.rows,
            size: "small",
            class: "dmc-table",
            "row-key": "bed_id",
            "empty-text": "该条件下没有床位"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "bed_no",
                label: "床位号",
                "min-width": "120",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "room_no",
                label: "房号",
                "min-width": "120",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "building_name",
                label: "楼栋",
                "min-width": "120",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "campus_name",
                label: "校区",
                width: "96"
              }),
              createVNode(_component_el_table_column, {
                prop: "floor_no",
                label: "楼层",
                width: "72"
              }),
              createVNode(_component_el_table_column, {
                prop: "room_type_name",
                label: "房型",
                width: "96"
              }),
              createVNode(_component_el_table_column, {
                prop: "gender_type",
                label: "适用性别",
                width: "96"
              }),
              createVNode(_component_el_table_column, {
                label: "床态",
                width: "96"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(["dmc-tag", bedTone(row.bed_status_name)])
                  }, toDisplayString(row.bed_status_name || '未设置'), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "分配日期",
                width: "112"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.alloc_date || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "入住日期",
                width: "112"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.checkin_date || '—'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"]),
          (detail.error)
            ? (openBlock(), createElementBlock("div", _hoisted_76, [
                createElementVNode("span", null, "明细加载失败：" + toDisplayString(detail.error), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "dmc-retry",
                  onClick: _cache[10] || (_cache[10] = $event => (loadDetail(detailPage.value)))
                }, "重试")
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_77, [
          _cache[38] || (_cache[38] = createElementVNode("span", { class: "dmc-card__hint" }, "翻页保留当前筛选；点楼栋条或结构格可继续收窄", -1)),
          createVNode(_component_el_pagination, {
            "current-page": detailPage.value,
            "onUpdate:currentPage": _cache[11] || (_cache[11] = $event => ((detailPage).value = $event)),
            "page-size": detailPerPage,
            total: detailTotal.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: _cache[12] || (_cache[12] = $event => (loadDetail(detailPage.value)))
          }, null, 8, ["current-page", "total"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: glossaryOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((glossaryOpen).value = $event)),
      title: "统计口径说明",
      width: "480px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "dmc-btn",
          onClick: _cache[13] || (_cache[13] = $event => (glossaryOpen.value = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        _cache[39] || (_cache[39] = createElementVNode("ul", { class: "dmc-glossary" }, [
          createElementVNode("li", null, [
            createElementVNode("b", null, "床位口径"),
            createTextVNode("：床位表在用行且已挂到房间的床位，当前 220 张。")
          ]),
          createElementVNode("li", null, [
            createElementVNode("b", null, "床位使用率"),
            createTextVNode("：（已分配 + 已入住）/ 床位数，保留 1 位小数。")
          ]),
          createElementVNode("li", null, [
            createElementVNode("b", null, "空闲"),
            createTextVNode("：床态为空闲（从未分配）；"),
            createElementVNode("b", null, "已释放"),
            createTextVNode("：曾分配后释放，两者都可再落位。")
          ]),
          createElementVNode("li", null, [
            createElementVNode("b", null, "维修/停用房"),
            createTextVNode("：房态为维修或停用的房间数，房内床位不进可分配池。")
          ]),
          createElementVNode("li", null, [
            createElementVNode("b", null, "本期数"),
            createTextVNode("：时间窗内分配时间 / 入住时间落在窗口的床位数。")
          ]),
          createElementVNode("li", null, [
            createElementVNode("b", null, "数据来源"),
            createTextVNode("：床位台账与房间台账实时聚合，本页不写任何库。")
          ])
        ], -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c622a2fc"]]);

export { Page, Page as default };
