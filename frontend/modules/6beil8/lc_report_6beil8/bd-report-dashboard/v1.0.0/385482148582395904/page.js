const { reactive, ref, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, unref, Fragment, renderList, createBlock, createTextVNode, createCommentVNode, withKeys, withModifiers, normalizeClass, normalizeStyle, withDirectives, vShow, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bdr",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "bdr-head" };
const _hoisted_3 = { class: "bdr-head__right" };
const _hoisted_4 = { class: "bdr-stamp" };
const _hoisted_5 = { class: "bdr-stamp__v" };
const _hoisted_6 = { class: "bdr-stamp__v" };
const _hoisted_7 = { class: "bdr-head__ops" };
const _hoisted_8 = { class: "bdr-filter" };
const _hoisted_9 = { class: "bdr-tags" };
const _hoisted_10 = {
  key: 0,
  class: "bdr-tags__none"
};
const _hoisted_11 = { class: "bdr-body" };
const _hoisted_12 = ["aria-pressed", "onClick", "onKeydown", "onFocus"];
const _hoisted_13 = { class: "bdr-kpi__label" };
const _hoisted_14 = { class: "bdr-kpi__value" };
const _hoisted_15 = {
  key: 0,
  class: "bdr-kpi__unit"
};
const _hoisted_16 = { class: "bdr-kpi__note" };
const _hoisted_17 = { class: "bdr-kpi__action" };
const _hoisted_18 = {
  key: 0,
  class: "bdr-kpi__skeleton",
  "aria-busy": "true"
};
const _hoisted_19 = {
  key: 0,
  class: "bdr-alert bdr-alert--error"
};
const _hoisted_20 = { class: "bdr-card bdr-trend" };
const _hoisted_21 = { class: "bdr-card__head" };
const _hoisted_22 = { class: "bdr-card__body" };
const _hoisted_23 = {
  key: 0,
  class: "bdr-skeleton",
  "aria-busy": "true"
};
const _hoisted_24 = {
  key: 1,
  class: "bdr-state bdr-state--error"
};
const _hoisted_25 = { class: "bdr-state__sub" };
const _hoisted_26 = {
  key: 2,
  class: "bdr-state"
};
const _hoisted_27 = { class: "bdr-state__ops" };
const _hoisted_28 = { class: "bdr-row" };
const _hoisted_29 = { class: "bdr-card bdr-struct" };
const _hoisted_30 = { class: "bdr-card__head" };
const _hoisted_31 = { class: "bdr-card__title" };
const _hoisted_32 = { class: "bdr-card__sub" };
const _hoisted_33 = { class: "bdr-card__badge" };
const _hoisted_34 = { class: "bdr-card__body" };
const _hoisted_35 = {
  key: 0,
  class: "bdr-skeleton bdr-skeleton--ring",
  "aria-busy": "true"
};
const _hoisted_36 = {
  key: 1,
  class: "bdr-state bdr-state--error"
};
const _hoisted_37 = { class: "bdr-state__sub" };
const _hoisted_38 = {
  key: 2,
  class: "bdr-state"
};
const _hoisted_39 = { class: "bdr-card bdr-rank" };
const _hoisted_40 = { class: "bdr-card__head" };
const _hoisted_41 = { class: "bdr-card__badge" };
const _hoisted_42 = { class: "bdr-card__body" };
const _hoisted_43 = {
  key: 0,
  class: "bdr-skeleton",
  "aria-busy": "true"
};
const _hoisted_44 = {
  key: 1,
  class: "bdr-state bdr-state--error"
};
const _hoisted_45 = { class: "bdr-state__sub" };
const _hoisted_46 = {
  key: 2,
  class: "bdr-state"
};
const _hoisted_47 = { class: "bdr-detail" };
const _hoisted_48 = { class: "bdr-detail__hint" };
const _hoisted_49 = {
  key: 0,
  class: "bdr-state bdr-state--error"
};
const _hoisted_50 = { class: "bdr-state__sub" };
const _hoisted_51 = ["onClick"];
const _hoisted_52 = { class: "bdr-detail__foot" };
const _hoisted_53 = { class: "bdr-detail__total" };
const _hoisted_54 = { class: "bdr-detail__hint" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Download, Warning, CircleCheck, CircleClose, Clock  } = window.ElementPlusIconsVue || {};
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
  kpi: '/api/lc/data-service/lc_report_6beil8_bd_report_dashboard_kpi',
  trend: '/api/lc/data-service/lc_report_6beil8_bd_report_dashboard_trend',
  structure: '/api/lc/data-service/lc_report_6beil8_bd_report_dashboard_structure',
  ranking: '/api/lc/data-service/lc_report_6beil8_bd_report_dashboard_ranking',
  detail: '/api/lc/data-service/lc_report_6beil8_bd_report_dashboard_detail',
  filters: '/api/lc/data-service/lc_report_6beil8_bd_report_dashboard_filters'
};

const STATUS_COLOR = {
  已报到: '#2E9E5B',
  已完成: '#2E9E5B',
  待现场核验: '#1B5FA8',
  材料审核中: '#1B5FA8',
  进行中: '#1B5FA8',
  缓报: '#D98A1F',
  待受理: '#D98A1F',
  处理中: '#D98A1F',
  退档: '#C24B4B',
  已退回: '#C24B4B',
  未开始: '#5B6B82',
  待填报: '#5B6B82',
  预报到已提交: '#5B6B82',
  已办结: '#2E9E5B'
};

const options = reactive({ batch: [], college: [], major: [], status: [] });
const filters = reactive({ batch: '', college: '', major: '', status: '' });

const kpi = reactive({
  should_count: null,
  reported: null,
  report_rate: null,
  verify_pending: null,
  delay_count: null,
  rejected: null,
  batch_count: null,
  data_time: '',
  last_change: ''
});
const kpiLoading = ref(false);
const kpiError = ref('');
const kpiFocus = ref(0);

const win = ref('7d');
const trendRows = ref([]);
const trendLoading = ref(false);
const trendError = ref('');

const structRows = ref([]);
const structLoading = ref(false);
const structError = ref('');
const hoverType = ref('');

const rankRows = ref([]);
const rankLoading = ref(false);
const rankError = ref('');

const refreshing = ref(false);
const detailOpen = ref(false);
const detailRows = ref([]);
const detailTotal = ref(0);
const detailPage = ref(1);
const detailPerPage = ref(10);
const detailLoading = ref(false);
const detailError = ref('');
const detailTitle = ref('报到单明细');
const detailHint = ref('只读下钻 · 按当前筛选口径取数');
const detailScope = reactive({ kind: '', atype: '' });

const formOpen = ref(false);
const formMode = ref('view');
const formId = ref('');
const formTable = ref('lc_report_6beil8');

const trendEl = ref(null);
const structEl = ref(null);
const rankEl = ref(null);
let trendChart = null;
let structChart = null;
let rankChart = null;

let kpiSeq = 0;
let trendSeq = 0;
let structSeq = 0;
let rankSeq = 0;
let detailSeq = 0;
let structClickLock = 0;

const kpiCards = computed(() => [
  {
    key: 'should_count',
    label: '应报到',
    unit: '单',
    tone: 'blue',
    note: '筛选内报到单总数（含退档）',
    action: '点卡回到全校口径',
    active: !filters.status && !filters.college && !filters.major && !filters.batch
  },
  {
    key: 'reported',
    label: '已报到',
    unit: '单',
    tone: 'green',
    note: '报到状态＝已报到',
    action: '点卡只看已报到',
    active: filters.status === '已报到'
  },
  {
    key: 'report_rate',
    label: '报到率',
    unit: '%',
    tone: 'cyan',
    note: '已报到 ÷ 应报到',
    action: '点卡看全量明细',
    active: false
  },
  {
    key: 'verify_pending',
    label: '待现场核验',
    unit: '单',
    tone: 'orange',
    note: '待现场核验 + 材料审核中',
    action: '点卡只看待核验',
    active: filters.status === '待现场核验'
  }
]);

const activeTags = computed(() => {
  const tags = [];
  if (filters.batch) tags.push({ kind: 'batch', label: '批次：' + filters.batch });
  if (filters.college) tags.push({ kind: 'college', label: '学院：' + labelOf('college', filters.college) });
  if (filters.major) tags.push({ kind: 'major', label: '专业：' + filters.major });
  if (filters.status) tags.push({ kind: 'status', label: '状态：' + filters.status });
  return tags
});
const canExport = computed(() => !!rankRows.value.length);
const structPending = computed(() => structRows.value.reduce((sum, r) => sum + Number(r.pending_cnt || 0), 0));
const structTotal = computed(() => structRows.value.reduce((sum, r) => sum + Number(r.cnt || 0), 0));
const structHint = computed(() => (hoverType.value ? '悬停：' + hoverType.value : '共 ' + structTotal.value + ' 条异常 · 点扇区下钻'));
const minRate = computed(() => {
  if (!rankRows.value.length) return 0
  return Math.min.apply(null, rankRows.value.map((r) => Number(r.report_rate || 0)))
});
const formPath = computed(() => {
  const appId = currentAppId();
  const path = '/dynamic/' + formTable.value + '/form';
  return appId ? '/app/' + appId + path : path
});

function currentAppId() {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return String(window.__HC_APP_ID__)
  const m = /\/app\/([A-Za-z0-9_-]+)\//.exec(typeof location !== 'undefined' ? location.pathname : '');
  return m ? m[1] : ''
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
function labelOf(kind, value) {
  const hit = (options[kind] || []).find((o) => String(o.value) === String(value));
  return hit ? hit.label : value
}
function num(v) {
  return v == null || v === '' ? null : Number(v)
}
function kpiValue(card) {
  const v = kpi[card.key];
  if (kpiLoading.value || v == null) return '—'
  if (card.key === 'report_rate') return Number(v).toFixed(1)
  return Number(v).toLocaleString('zh-CN')
}
function statusStyle(name) {
  const color = STATUS_COLOR[name] || '#5B6B82';
  return { color: color, borderColor: color, background: color + '1A' }
}

async function callService(url, payload) {
  const res = await request({ url: url, method: 'post', data: payload || {} });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '服务调用失败')
  return res.data
}
function payloadOf(extra) {
  const base = {
    batch: filters.batch || '',
    college: filters.college || '',
    major: filters.major || '',
    status: filters.status || ''
  };
  return Object.assign(base, extra || {})
}

async function loadFilters() {
  try {
    const data = await callService(API.filters, {});
    const rows = rowsOf(data);
    const pick = (kind) => rows.filter((r) => r.kind === kind).map((r) => ({ value: String(r.value), label: r.label }));
    options.batch = pick('batch');
    options.college = pick('college');
    options.major = pick('major');
    options.status = pick('status');
  } catch (e) {
    options.batch = [];
    options.college = [];
    options.major = [];
    options.status = [];
  }
}

async function loadKpi() {
  const seq = ++kpiSeq;
  kpiLoading.value = true;
  kpiError.value = '';
  try {
    const data = await callService(API.kpi, payloadOf({ page: 1, perPage: 10 }));
    if (seq !== kpiSeq) return
    const row = rowsOf(data)[0] || {};
    kpi.should_count = num(row.should_count);
    kpi.reported = num(row.reported);
    kpi.report_rate = num(row.report_rate);
    kpi.verify_pending = num(row.verify_pending);
    kpi.delay_count = num(row.delay_count);
    kpi.rejected = num(row.rejected);
    kpi.batch_count = num(row.batch_count);
    kpi.data_time = row.data_time || '';
    kpi.last_change = row.last_change || '';
  } catch (e) {
    if (seq !== kpiSeq) return
    kpiError.value = e.message || '查询失败';
  } finally {
    if (seq === kpiSeq) kpiLoading.value = false;
  }
}

async function loadTrend() {
  const seq = ++trendSeq;
  trendLoading.value = true;
  trendError.value = '';
  try {
    const data = await callService(API.trend, payloadOf({ win: win.value, page: 1, perPage: 90 }));
    if (seq !== trendSeq) return
    trendRows.value = rowsOf(data).sort((a, b) => String(a.d).localeCompare(String(b.d)));
    await nextTick();
    renderTrend();
  } catch (e) {
    if (seq !== trendSeq) return
    trendError.value = e.message || '查询失败';
    trendRows.value = [];
  } finally {
    if (seq === trendSeq) trendLoading.value = false;
  }
}

async function loadStructure() {
  const seq = ++structSeq;
  structLoading.value = true;
  structError.value = '';
  try {
    const data = await callService(API.structure, payloadOf({ page: 1, perPage: 60 }));
    if (seq !== structSeq) return
    structRows.value = rowsOf(data);
    await nextTick();
    renderStructure();
  } catch (e) {
    if (seq !== structSeq) return
    structError.value = e.message || '查询失败';
    structRows.value = [];
  } finally {
    if (seq === structSeq) structLoading.value = false;
  }
}

async function loadRanking() {
  const seq = ++rankSeq;
  rankLoading.value = true;
  rankError.value = '';
  try {
    const data = await callService(API.ranking, payloadOf({ page: 1, perPage: 200 }));
    if (seq !== rankSeq) return
    const rows = rowsOf(data).map((r) => ({
      college: String(r.college || ''),
      college_name: r.college_name || '未填学院',
      major_name: r.major_name || '未填专业',
      should_count: Number(r.should_count || 0),
      reported: Number(r.reported || 0),
      report_rate: Number(r.report_rate || 0)
    }));
    rows.sort((a, b) => b.report_rate - a.report_rate || b.should_count - a.should_count);
    rankRows.value = rows;
    await nextTick();
    renderRanking();
  } catch (e) {
    if (seq !== rankSeq) return
    rankError.value = e.message || '查询失败';
    rankRows.value = [];
  } finally {
    if (seq === rankSeq) rankLoading.value = false;
  }
}

function renderTrend() {
  if (!trendEl.value || !trendRows.value.length) {
    if (trendChart) {
      trendChart.dispose();
      trendChart = null;
    }
    return
  }
  if (!trendChart) trendChart = echarts.init(trendEl.value);
  const labels = trendRows.value.map((r) => r.label || String(r.d).slice(5));
  const series = [
    { name: '未开始', key: 'not_started', color: '#5B6B82' },
    { name: '进行中', key: 'doing', color: '#1B5FA8' },
    { name: '已完成', key: 'done', color: '#2E9E5B' }
  ];
  trendChart.setOption(
    {
      grid: { left: 8, right: 16, top: 34, bottom: 6, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'line', lineStyle: { color: '#7FB6E8', type: 'dashed' } },
        backgroundColor: 'rgba(6,18,42,.88)',
        borderWidth: 0,
        textStyle: { color: '#FFFFFF', fontSize: 12 }
      },
      legend: { top: 0, right: 0, itemWidth: 10, itemHeight: 10, textStyle: { color: '#5B6B82', fontSize: 12 } },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: labels,
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        name: '环节数',
        nameTextStyle: { color: '#5B6B82', fontSize: 11 },
        splitLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      series: series.map((s) => ({
        name: s.name,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 2, color: s.color },
        itemStyle: { color: s.color, borderColor: '#FFFFFF', borderWidth: 1 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: s.color + '55' },
            { offset: 1, color: s.color + '05' }
          ])
        },
        emphasis: { focus: 'series' },
        data: trendRows.value.map((r) => Number(r[s.key] || 0))
      }))
    },
    true
  );
  trendChart.off('click');
}

function renderStructure() {
  if (!structEl.value || !structRows.value.length) {
    if (structChart) {
      structChart.dispose();
      structChart = null;
    }
    return
  }
  if (!structChart) structChart = echarts.init(structEl.value);
  const palette = ['#C24B4B', '#D98A1F', '#1B5FA8', '#7FB6E8', '#2E9E5B', '#5B6B82'];
  const data = structRows.value.map((r, i) => ({
    name: r.type_name || '未分类',
    value: Number(r.cnt || 0),
    reportCnt: Number(r.report_cnt || 0),
    typeId: String(r.abnormal_type || ''),
    itemStyle: { color: palette[i % palette.length] }
  }));
  structChart.setOption(
    {
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(6,18,42,.88)',
        borderWidth: 0,
        textStyle: { color: '#FFFFFF', fontSize: 12 },
        formatter: (p) => {
          const d = p.data || {};
          return p.name + '<br/>异常 ' + p.value + ' 条 · 涉及报到单 ' + (d.reportCnt || 0) + ' 单<br/>占比 ' + p.percent + '%（点扇区下钻）'
        }
      },
      legend: {
        bottom: 0,
        itemWidth: 8,
        itemHeight: 8,
        textStyle: { color: '#5B6B82', fontSize: 11 }
      },
      series: [
        {
          name: '异常类型',
          type: 'pie',
          radius: ['50%', '70%'],
          center: ['50%', '44%'],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: '#FFFFFF', borderWidth: 2, borderRadius: 4 },
          label: { show: false },
          emphasis: {
            scale: true,
            scaleSize: 6,
            label: { show: true, fontSize: 12, fontWeight: 'bold', color: '#06122A', formatter: '{b}\n{c} 条' }
          },
          data: data
        }
      ],
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: '38%',
          style: { text: String(structTotal.value), fill: '#06122A', fontSize: 26, fontWeight: 'bold', textAlign: 'center' }
        },
        {
          type: 'text',
          left: 'center',
          top: '50%',
          style: { text: '异常总数', fill: '#5B6B82', fontSize: 12, textAlign: 'center' }
        }
      ]
    },
    true
  );
  structChart.off('click');
  structChart.off('mouseover');
  structChart.on('mouseover', (p) => {
    hoverType.value = p.name + ' ' + p.value + ' 条';
  });
  structChart.on('mouseout', () => {
    hoverType.value = '';
  });
  structChart.on('click', (p) => {
    const now = Date.now();
    if (now - structClickLock < 600) return
    structClickLock = now;
    const d = p.data || {};
    openDetail({ kind: 'atype', atype: d.typeId || '', title: '异常下钻 · ' + (p.name || ''), hint: '只读 · 该异常类型涉及的报到单，共 ' + (d.reportCnt || 0) + ' 单' });
  });
}

function renderRanking() {
  if (!rankEl.value || !rankRows.value.length) {
    if (rankChart) {
      rankChart.dispose();
      rankChart = null;
    }
    return
  }
  if (!rankChart) rankChart = echarts.init(rankEl.value);
  const top = rankRows.value.slice(0, 10).slice().reverse();
  rankChart.setOption(
    {
      grid: { left: 8, right: 86, top: 8, bottom: 6, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: 'rgba(6,18,42,.88)',
        borderWidth: 0,
        textStyle: { color: '#FFFFFF', fontSize: 12 },
        formatter: (ps) => {
          const r = top[ps[0].dataIndex] || {};
          return r.college_name + ' · ' + r.major_name + '<br/>已报到 ' + r.reported + ' / 应报到 ' + r.should_count + ' = ' + r.report_rate + '%'
        }
      },
      xAxis: {
        type: 'value',
        max: 100,
        name: '报到率 %',
        nameTextStyle: { color: '#5B6B82', fontSize: 11 },
        splitLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      yAxis: {
        type: 'category',
        data: top.map((r) => (r.college_name + '·' + r.major_name).slice(0, 14)),
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: { color: '#06122A', fontSize: 11 }
      },
      series: [
        {
          name: '报到率',
          type: 'bar',
          barWidth: 12,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#7FB6E8' },
              { offset: 1, color: '#1B5FA8' }
            ])
          },
          label: {
            show: true,
            position: 'right',
            color: '#5B6B82',
            fontSize: 11,
            formatter: (p) => {
              const r = top[p.dataIndex] || {};
              return r.reported + '/' + r.should_count + ' = ' + r.report_rate + '%'
            }
          },
          data: top.map((r) => Number(r.report_rate || 0))
        }
      ]
    },
    true
  );
  rankChart.off('click');
  rankChart.on('click', (p) => {
    const r = top[p.dataIndex];
    if (!r) return
    applyRank(r);
  });
}

function applyFilters() {
  loadAll();
}
function switchWin(next) {
  win.value = next;
  loadTrend();
}
function onKpi(card) {
  if (card.key === 'should_count') {
    if (filters.status || filters.college || filters.major || filters.batch) {
      clearFilters();
    } else {
      ElMessage.info('当前已是全校全量口径');
    }
    return
  }
  if (card.key === 'reported') {
    filters.status = filters.status === '已报到' ? '' : '已报到';
  } else if (card.key === 'verify_pending') {
    filters.status = filters.status === '待现场核验' ? '' : '待现场核验';
  } else if (card.key === 'report_rate') {
    openDetail({ kind: 'all', atype: '', title: '报到单明细 · 当前口径', hint: '只读 · 当前筛选口径下的全部报到单' });
    return
  }
  loadAll();
}
function applyRank(row) {
  if (filters.college === row.college && filters.major === row.major_name) {
    filters.college = '';
    filters.major = '';
  } else {
    filters.college = row.college;
    filters.major = row.major_name;
  }
  loadAll();
}
function removeTag(kind) {
  if (kind === 'college') {
    filters.college = '';
    filters.major = '';
  } else {
    filters[kind] = '';
  }
  loadAll();
}
function clearFilters() {
  filters.batch = '';
  filters.college = '';
  filters.major = '';
  filters.status = '';
  kpiFocus.value = 0;
  loadAll();
}
function moveKpi(step) {
  const size = kpiCards.value.length;
  kpiFocus.value = (kpiFocus.value + step + size) % size;
}

async function loadAll() {
  kpiFocus.value = 0;
  await Promise.all([loadKpi(), loadTrend(), loadStructure(), loadRanking()]);
}
async function refreshAll() {
  refreshing.value = true;
  try {
    await loadAll();
    ElMessage.success('已刷新 · ' + (kpi.data_time || ''));
  } finally {
    refreshing.value = false;
  }
}

function openDetail(ctx) {
  detailOpen.value = true;
  detailTitle.value = ctx.title || '报到单明细';
  detailHint.value = ctx.hint || '只读 · 按当前筛选口径取数';
  detailScope.kind = ctx.kind || 'all';
  detailScope.atype = ctx.atype || '';
  detailPage.value = 1;
  loadDetail(1);
}
async function loadDetail(page) {
  const seq = ++detailSeq;
  detailPage.value = page || 1;
  detailLoading.value = true;
  detailError.value = '';
  try {
    const data = await callService(
      API.detail,
      payloadOf({
        atype: detailScope.atype || '',
        page: detailPage.value,
        perPage: detailPerPage.value
      })
    );
    if (seq !== detailSeq) return
    detailRows.value = rowsOf(data);
    detailTotal.value = totalOf(data);
  } catch (e) {
    if (seq !== detailSeq) return
    detailError.value = e.message || '查询失败';
    detailRows.value = [];
    detailTotal.value = 0;
  } finally {
    if (seq === detailSeq) detailLoading.value = false;
  }
}
function openReport(row) {
  if (!row || !row.id) return
  formId.value = String(row.id);
  formMode.value = 'view';
  formTable.value = 'lc_report_6beil8';
  formOpen.value = true;
}
function onFormSuccess() {
  ElMessage.success('已保存');
}

function onExport() {
  if (!rankRows.value.length) {
    ElMessage.warning('当前口径无可导出数据');
    return
  }
  const stamp = new Date().toISOString().slice(0, 10);
  const filename = '报到进度_学院专业报到率_' + (filters.batch || '全部批次') + '_' + stamp + '.csv';
  if (typeof window === 'undefined' || typeof window.__HC_DOWNLOAD__ !== 'function') {
    ElMessage.warning('当前环境未提供下载器');
    return
  }
  window.__HC_DOWNLOAD__({
    url: API.ranking,
    method: 'post',
    params: payloadOf({ page: 1, perPage: 200 }),
    filename: filename
  });
}

function resizeCharts() {
  if (trendChart) trendChart.resize();
  if (structChart) structChart.resize();
  if (rankChart) rankChart.resize();
}

onMounted(async () => {
  await loadFilters();
  await loadAll();
  window.addEventListener('resize', resizeCharts);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts)
  ;[trendChart, structChart, rankChart].forEach((c) => {
    if (c) c.dispose();
  });
  trendChart = null;
  structChart = null;
  rankChart = null;
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[22] || (_cache[22] = createElementVNode("div", { class: "bdr-head__left" }, [
        createElementVNode("h1", { class: "bdr-head__title" }, "报到进度看板"),
        createElementVNode("p", { class: "bdr-head__sub" }, "报到季全校进度 · 只看不写"),
        createElementVNode("ul", { class: "bdr-head__rule" }, [
          createElementVNode("li", null, "应报到 = 筛选内报到单总数（含退档，退档单列不减分母）"),
          createElementVNode("li", null, "已报到 = 报到状态「已报到」；报到率 = 已报到 ÷ 应报到"),
          createElementVNode("li", null, "趋势环节日期 = 实际完成时间，未完成取计划完成时间")
        ])
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "bdr-stamp__k" }, "数据时间", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(kpi.data_time || '—'), 1),
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "bdr-stamp__k" }, "批次", -1)),
          createElementVNode("span", _hoisted_6, toDisplayString(kpi.batch_count == null ? '—' : kpi.batch_count + ' 个'), 1)
        ]),
        createElementVNode("div", _hoisted_7, [
          createVNode(_component_el_button, {
            class: "bdr-btn bdr-btn--ghost",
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
              _cache[20] || (_cache[20] = createElementVNode("span", null, "刷新", -1))
            ]),
            _: 1
          }, 8, ["loading"]),
          createVNode(_component_el_button, {
            class: "bdr-btn bdr-btn--main",
            disabled: !canExport.value,
            onClick: onExport
          }, {
            default: withCtx(() => [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Download))
                ]),
                _: 1
              }),
              _cache[21] || (_cache[21] = createElementVNode("span", null, "导出", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_8, [
      _cache[24] || (_cache[24] = createElementVNode("span", { class: "bdr-filter__lead" }, "筛选", -1)),
      createVNode(_component_el_select, {
        modelValue: filters.batch,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.batch) = $event)),
        class: "bdr-filter__sel",
        size: "default",
        placeholder: "全部批次",
        clearable: "",
        onChange: _cache[1] || (_cache[1] = $event => (applyFilters()))
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(options.batch, (o) => {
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
        modelValue: filters.college,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.college) = $event)),
        class: "bdr-filter__sel",
        size: "default",
        placeholder: "全部学院",
        clearable: "",
        filterable: "",
        onChange: _cache[3] || (_cache[3] = $event => (applyFilters()))
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(options.college, (o) => {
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
        modelValue: filters.major,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((filters.major) = $event)),
        class: "bdr-filter__sel",
        size: "default",
        placeholder: "全部专业",
        clearable: "",
        filterable: "",
        onChange: _cache[5] || (_cache[5] = $event => (applyFilters()))
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(options.major, (o) => {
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
        modelValue: filters.status,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((filters.status) = $event)),
        class: "bdr-filter__sel",
        size: "default",
        placeholder: "全部报到状态",
        clearable: "",
        onChange: _cache[7] || (_cache[7] = $event => (applyFilters()))
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(options.status, (o) => {
            return (openBlock(), createBlock(_component_el_option, {
              key: o.value,
              label: o.label,
              value: o.value
            }, null, 8, ["label", "value"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_9, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(activeTags.value, (t) => {
          return (openBlock(), createBlock(_component_el_tag, {
            key: t.kind,
            class: "bdr-tag",
            closable: "",
            type: "info",
            onClose: $event => (removeTag(t.kind))
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(t.label), 1)
            ]),
            _: 2
          }, 1032, ["onClose"]))
        }), 128)),
        (!activeTags.value.length)
          ? (openBlock(), createElementBlock("span", _hoisted_10, "当前口径：全校全量"))
          : createCommentVNode("", true)
      ]),
      createVNode(_component_el_button, {
        class: "bdr-btn bdr-btn--plain",
        disabled: !activeTags.value.length,
        onClick: clearFilters
      }, {
        default: withCtx(() => [...(_cache[23] || (_cache[23] = [
          createTextVNode("清空筛选", -1)
        ]))]),
        _: 1
      }, 8, ["disabled"])
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("section", {
        class: "bdr-kpis",
        "aria-label": "核心指标",
        onKeydown: [
          _cache[8] || (_cache[8] = withKeys(withModifiers($event => (moveKpi(-1)), ["prevent"]), ["left"])),
          _cache[9] || (_cache[9] = withKeys(withModifiers($event => (moveKpi(1)), ["prevent"]), ["right"]))
        ]
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card, idx) => {
          return (openBlock(), createElementBlock("div", {
            key: card.key,
            class: normalizeClass(["bdr-kpi", ['bdr-kpi--' + card.tone, { 'is-active': card.active, 'is-focus': kpiFocus.value === idx }]]),
            role: "button",
            tabindex: "0",
            "aria-pressed": card.active ? 'true' : 'false',
            onClick: $event => (onKpi(card)),
            onKeydown: withKeys(withModifiers($event => (onKpi(card)), ["prevent"]), ["enter"]),
            onFocus: $event => (kpiFocus.value = idx)
          }, [
            _cache[25] || (_cache[25] = createElementVNode("span", {
              class: "bdr-kpi__bar",
              "aria-hidden": "true"
            }, null, -1)),
            createElementVNode("span", _hoisted_13, toDisplayString(card.label), 1),
            createElementVNode("span", _hoisted_14, [
              createTextVNode(toDisplayString(kpiValue(card)), 1),
              (card.unit)
                ? (openBlock(), createElementBlock("em", _hoisted_15, toDisplayString(card.unit), 1))
                : createCommentVNode("", true)
            ]),
            createElementVNode("span", _hoisted_16, toDisplayString(card.note), 1),
            createElementVNode("span", _hoisted_17, toDisplayString(card.action), 1),
            (kpiLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_18))
              : createCommentVNode("", true)
          ], 42, _hoisted_12))
        }), 128))
      ], 32),
      (kpiError.value)
        ? (openBlock(), createElementBlock("p", _hoisted_19, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Warning))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "指标加载失败：" + toDisplayString(kpiError.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "bdr-retry",
              onClick: _cache[10] || (_cache[10] = $event => (loadKpi()))
            }, "重试")
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          _cache[28] || (_cache[28] = createElementVNode("div", { class: "bdr-card__title" }, [
            createTextVNode(" 现场推进趋势 "),
            createElementVNode("span", { class: "bdr-card__sub" }, "按日统计环节数 · 三状态分序列")
          ], -1)),
          createVNode(_component_el_radio_group, {
            modelValue: win.value,
            "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((win).value = $event)),
            size: "small",
            class: "bdr-switch",
            onChange: loadTrend
          }, {
            default: withCtx(() => [
              createVNode(_component_el_radio_button, { label: "7d" }, {
                default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                  createTextVNode("近 7 日", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_radio_button, { label: "all" }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("全程", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_22, [
          (trendLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    class: "bdr-skeleton__bar",
                    style: normalizeStyle({ height: 24 + n * 12 + 'px' })
                  }, null, 4)
                }), 64))
              ]))
            : (trendError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                  createVNode(_component_el_icon, { class: "bdr-state__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleClose))
                    ]),
                    _: 1
                  }),
                  _cache[29] || (_cache[29] = createElementVNode("p", { class: "bdr-state__main" }, "趋势数据加载失败", -1)),
                  createElementVNode("p", _hoisted_25, toDisplayString(trendError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "bdr-retry",
                    onClick: loadTrend
                  }, "重试")
                ]))
              : (!trendRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_26, [
                    createVNode(_component_el_icon, { class: "bdr-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(Clock))
                      ]),
                      _: 1
                    }),
                    _cache[30] || (_cache[30] = createElementVNode("p", { class: "bdr-state__main" }, "该口径下暂无环节数据", -1)),
                    _cache[31] || (_cache[31] = createElementVNode("p", { class: "bdr-state__sub" }, "可切到「全程」或清空筛选后再看", -1)),
                    createElementVNode("div", _hoisted_27, [
                      createElementVNode("button", {
                        type: "button",
                        class: "bdr-retry",
                        onClick: _cache[12] || (_cache[12] = $event => (switchWin('all')))
                      }, "切到全程"),
                      createElementVNode("button", {
                        type: "button",
                        class: "bdr-retry",
                        onClick: clearFilters
                      }, "清空筛选")
                    ])
                  ]))
                : createCommentVNode("", true),
          withDirectives(createElementVNode("div", {
            ref_key: "trendEl",
            ref: trendEl,
            class: "bdr-chart bdr-chart--trend"
          }, null, 512), [
            [vShow, !trendLoading.value && !trendError.value && trendRows.value.length]
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_28, [
        createElementVNode("section", _hoisted_29, [
          createElementVNode("div", _hoisted_30, [
            createElementVNode("div", _hoisted_31, [
              _cache[32] || (_cache[32] = createTextVNode(" 异常类型构成 ", -1)),
              createElementVNode("span", _hoisted_32, toDisplayString(structHint.value), 1)
            ]),
            createElementVNode("span", _hoisted_33, "待受理 " + toDisplayString(structPending.value) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_34, [
            (structLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_35, [...(_cache[33] || (_cache[33] = [
                  createElementVNode("i", { class: "bdr-skeleton__ring" }, null, -1)
                ]))]))
              : (structError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    createVNode(_component_el_icon, { class: "bdr-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    _cache[34] || (_cache[34] = createElementVNode("p", { class: "bdr-state__main" }, "异常构成加载失败", -1)),
                    createElementVNode("p", _hoisted_37, toDisplayString(structError.value), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "bdr-retry",
                      onClick: loadStructure
                    }, "重试")
                  ]))
                : (!structRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_38, [
                      createVNode(_component_el_icon, { class: "bdr-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(CircleCheck))
                        ]),
                        _: 1
                      }),
                      _cache[35] || (_cache[35] = createElementVNode("p", { class: "bdr-state__main" }, "本期无异常反馈", -1)),
                      _cache[36] || (_cache[36] = createElementVNode("p", { class: "bdr-state__sub" }, "换批次或清空筛选可看其它范围", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "bdr-retry",
                        onClick: clearFilters
                      }, "清空筛选")
                    ]))
                  : createCommentVNode("", true),
            withDirectives(createElementVNode("div", {
              ref_key: "structEl",
              ref: structEl,
              class: "bdr-chart bdr-chart--struct"
            }, null, 512), [
              [vShow, !structLoading.value && !structError.value && structRows.value.length]
            ])
          ])
        ]),
        createElementVNode("section", _hoisted_39, [
          createElementVNode("div", _hoisted_40, [
            _cache[37] || (_cache[37] = createElementVNode("div", { class: "bdr-card__title" }, [
              createTextVNode(" 学院 × 专业报到率排名 "),
              createElementVNode("span", { class: "bdr-card__sub" }, "降序前 10 组 · 点条联动")
            ], -1)),
            createElementVNode("span", _hoisted_41, "最低 " + toDisplayString(minRate.value) + "%", 1)
          ]),
          createElementVNode("div", _hoisted_42, [
            (rankLoading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_43, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                    return createElementVNode("i", {
                      key: n,
                      class: "bdr-skeleton__row"
                    })
                  }), 64))
                ]))
              : (rankError.value)
                ? (openBlock(), createElementBlock("div", _hoisted_44, [
                    createVNode(_component_el_icon, { class: "bdr-state__icon" }, {
                      default: withCtx(() => [
                        createVNode(unref(CircleClose))
                      ]),
                      _: 1
                    }),
                    _cache[38] || (_cache[38] = createElementVNode("p", { class: "bdr-state__main" }, "排名加载失败", -1)),
                    createElementVNode("p", _hoisted_45, toDisplayString(rankError.value), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "bdr-retry",
                      onClick: loadRanking
                    }, "重试")
                  ]))
                : (!rankRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_46, [
                      createVNode(_component_el_icon, { class: "bdr-state__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(Clock))
                        ]),
                        _: 1
                      }),
                      _cache[39] || (_cache[39] = createElementVNode("p", { class: "bdr-state__main" }, "当前筛选下没有可排名的组合", -1)),
                      _cache[40] || (_cache[40] = createElementVNode("p", { class: "bdr-state__sub" }, "清空筛选或换批次后再看", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "bdr-retry",
                        onClick: clearFilters
                      }, "清空筛选")
                    ]))
                  : createCommentVNode("", true),
            withDirectives(createElementVNode("div", {
              ref_key: "rankEl",
              ref: rankEl,
              class: "bdr-chart bdr-chart--rank"
            }, null, 512), [
              [vShow, !rankLoading.value && !rankError.value && rankRows.value.length]
            ])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((detailOpen).value = $event)),
      title: detailTitle.value,
      width: "90%",
      top: "6vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bdr-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("div", _hoisted_52, [
          createElementVNode("span", _hoisted_53, "共 " + toDisplayString(detailTotal.value) + " 条 · 每页 " + toDisplayString(detailPerPage.value) + " 条", 1),
          createVNode(_component_el_pagination, {
            "current-page": detailPage.value,
            "onUpdate:currentPage": _cache[14] || (_cache[14] = $event => ((detailPage).value = $event)),
            "page-size": detailPerPage.value,
            total: detailTotal.value,
            layout: "total, prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: loadDetail
          }, null, 8, ["current-page", "page-size", "total"]),
          createVNode(_component_el_button, {
            class: "bdr-btn bdr-btn--plain",
            onClick: _cache[15] || (_cache[15] = $event => (detailOpen.value = false))
          }, {
            default: withCtx(() => [...(_cache[42] || (_cache[42] = [
              createTextVNode("关闭", -1)
            ]))]),
            _: 1
          })
        ])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_47, [
          createElementVNode("p", _hoisted_48, toDisplayString(detailHint.value), 1),
          (detailError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_49, [
                createVNode(_component_el_icon, { class: "bdr-state__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(CircleClose))
                  ]),
                  _: 1
                }),
                _cache[41] || (_cache[41] = createElementVNode("p", { class: "bdr-state__main" }, "明细加载失败", -1)),
                createElementVNode("p", _hoisted_50, toDisplayString(detailError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "bdr-retry",
                  onClick: _cache[13] || (_cache[13] = $event => (loadDetail(detailPage.value)))
                }, "重试")
              ]))
            : withDirectives((openBlock(), createBlock(_component_el_table, {
                key: 1,
                data: detailRows.value,
                class: "bdr-table",
                height: "52vh",
                size: "small",
                border: "",
                "empty-text": "当前筛选下没有报到单"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    label: "报到单号",
                    "min-width": "140"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("button", {
                        type: "button",
                        class: "bdr-link",
                        onClick: $event => (openReport(row))
                      }, toDisplayString(row.report_no), 9, _hoisted_51)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "student_name",
                    label: "新生",
                    "min-width": "110",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "college_name",
                    label: "学院",
                    "min-width": "110",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "major_name",
                    label: "专业",
                    "min-width": "130",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "batch_no",
                    label: "批次",
                    "min-width": "110",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    label: "报到状态",
                    "min-width": "110"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: "bdr-chip",
                        style: normalizeStyle(statusStyle(row.report_status_name))
                      }, toDisplayString(row.report_status_name || '—'), 5)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "report_time",
                    label: "报到时间",
                    "min-width": "130",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    label: "异常类型",
                    "min-width": "110"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.abnormal_type_name || '—'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "处理状态",
                    "min-width": "100"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.handle_status_name || '—'), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, detailLoading.value]
              ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((formOpen).value = $event)),
      title: "报到单",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "bdr-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_54, "报到单记录 " + toDisplayString(formId.value || '—') + " · 当前为 " + toDisplayString(formMode.value === 'view' ? '只读查看' : '编辑') + " · 关闭后看板数据不变", 1),
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formPath.value,
              mode: formMode.value,
              id: formId.value,
              onSuccess: onFormSuccess
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-51083366"]]);

export { Page, Page as default };
