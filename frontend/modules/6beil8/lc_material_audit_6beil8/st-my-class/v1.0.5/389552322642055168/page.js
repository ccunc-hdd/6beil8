const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, createTextVNode, normalizeClass, unref, resolveDynamicComponent, createCommentVNode, normalizeStyle, withDirectives, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "smc2",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "smc2-top" };
const _hoisted_3 = { class: "smc2-top__left" };
const _hoisted_4 = { class: "smc2-top__hint" };
const _hoisted_5 = { class: "smc2-top__right" };
const _hoisted_6 = { class: "smc2-top__cut" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = {
  class: "smc2-card smc2-kpis",
  "aria-label": "班级报到指标"
};
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { class: "smc2-kpi__ico" };
const _hoisted_11 = { class: "smc2-kpi__num" };
const _hoisted_12 = { class: "smc2-kpi__label" };
const _hoisted_13 = { class: "smc2-kpi__sub" };
const _hoisted_14 = { class: "smc2-grid2" };
const _hoisted_15 = { class: "smc2-card smc2-panel" };
const _hoisted_16 = { class: "smc2-panel__body" };
const _hoisted_17 = { class: "smc2-chartwrap" };
const _hoisted_18 = {
  key: 0,
  class: "smc2-state"
};
const _hoisted_19 = {
  key: 1,
  class: "smc2-state"
};
const _hoisted_20 = {
  key: 2,
  class: "smc2-state"
};
const _hoisted_21 = { class: "smc2-card smc2-panel" };
const _hoisted_22 = { class: "smc2-panel__body smc2-funnel" };
const _hoisted_23 = {
  key: 0,
  class: "smc2-error"
};
const _hoisted_24 = {
  key: 1,
  class: "smc2-empty"
};
const _hoisted_25 = { class: "smc2-funnel__name" };
const _hoisted_26 = { class: "smc2-funnel__bar" };
const _hoisted_27 = { class: "smc2-funnel__num" };
const _hoisted_28 = { class: "smc2-grid2" };
const _hoisted_29 = { class: "smc2-card smc2-panel smc2-panel--short" };
const _hoisted_30 = { class: "smc2-panel__head" };
const _hoisted_31 = { class: "smc2-panel__tip" };
const _hoisted_32 = { class: "smc2-panel__body" };
const _hoisted_33 = {
  key: 0,
  class: "smc2-error"
};
const _hoisted_34 = {
  key: 1,
  class: "smc2-empty"
};
const _hoisted_35 = {
  key: 2,
  class: "smc2-bars"
};
const _hoisted_36 = { class: "smc2-bar__name" };
const _hoisted_37 = { class: "smc2-bar__track" };
const _hoisted_38 = { class: "smc2-bar__num" };
const _hoisted_39 = { class: "smc2-card smc2-panel smc2-panel--short" };
const _hoisted_40 = { class: "smc2-panel__head" };
const _hoisted_41 = { class: "smc2-panel__tip" };
const _hoisted_42 = { class: "smc2-panel__body" };
const _hoisted_43 = {
  key: 0,
  class: "smc2-error"
};
const _hoisted_44 = {
  key: 1,
  class: "smc2-empty"
};
const _hoisted_45 = {
  key: 2,
  class: "smc2-bars"
};
const _hoisted_46 = { class: "smc2-bar__name" };
const _hoisted_47 = { class: "smc2-bar__track" };
const _hoisted_48 = { class: "smc2-bar__num" };
const _hoisted_49 = { class: "smc2-card smc2-panel smc2-bottom" };
const _hoisted_50 = { class: "smc2-panel__head smc2-panel__head--tabs" };
const _hoisted_51 = { class: "smc2-tablabel" };
const _hoisted_52 = { class: "smc2-badge" };
const _hoisted_53 = { class: "smc2-rank" };
const _hoisted_54 = {
  key: 0,
  class: "smc2-error"
};
const _hoisted_55 = {
  key: 1,
  class: "smc2-empty"
};
const _hoisted_56 = ["aria-current", "onClick"];
const _hoisted_57 = { class: "smc2-rank__pos" };
const _hoisted_58 = { class: "smc2-rank__name" };
const _hoisted_59 = { class: "smc2-rank__track" };
const _hoisted_60 = { class: "smc2-rank__num" };
const _hoisted_61 = { class: "smc2-tablabel" };
const _hoisted_62 = { class: "smc2-badge" };
const _hoisted_63 = { class: "smc2-list" };
const _hoisted_64 = { class: "smc2-toolbar" };
const _hoisted_65 = {
  key: 0,
  class: "smc2-error"
};
const _hoisted_66 = {
  key: 0,
  class: "smc2-reminded"
};
const _hoisted_67 = ["disabled", "onClick"];
const _hoisted_68 = { class: "smc2-pager" };
const _hoisted_69 = { class: "smc2-dialog" };
const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const echarts = window.__HC_ECHART__ || window.echarts;
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Aim, CircleCheck, CircleClose, Clock, Lock, Refresh, Search, TrendCharts, Warning  } = window.ElementPlusIconsVue || {};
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
  classes: '/api/lc/data-service/lc_report_6beil8_st_my_class_classes',
  stat: '/api/lc/data-service/lc_report_6beil8_st_my_class_stat',
  trend: '/api/lc/data-service/lc_report_6beil8_st_my_class_trend',
  compose: '/api/lc/data-service/lc_report_6beil8_st_my_class_compose',
  unreported: '/api/lc/data-service/lc_report_6beil8_st_my_class_unreported',
  remind: '/api/lc/data-service/lc_report_6beil8_st_my_class_remind'
};

const scope = ref('');
const classes = ref([]);
const classesLoading = ref(false);
const classesError = ref('');
const stat = reactive({
  total: 0,
  should_count: 0,
  reported: 0,
  withdrawn: 0,
  deferred: 0,
  not_filled: 0,
  submitted: 0,
  auditing: 0,
  onsite: 0,
  report_rate: 0,
  data_cutoff: '',
  first_date: '',
  last_date: ''
});
const statLoading = ref(false);
const statError = ref('');
const trendRows = ref([]);
const trendLoading = ref(false);
const trendError = ref('');
const trendEmpty = ref(false);
const composeRows = ref([]);
const composeLoading = ref(false);
const composeError = ref('');
const listRows = ref([]);
const listTotal = ref(0);
const listLoading = ref(false);
const listError = ref('');
const page = ref(1);
const kw = ref('');
const activeTab = ref('rank');
const seq = ref(0);
const refreshing = ref(false);
const reminding = ref('');
const detailOpen = ref(false);
const detailId = ref('');
const detailRow = ref({});
const user = reactive({ id: '', name: '' });
const trendEl = ref(null);
let chart = null;
let searchTimer = null;

const iconMap = { rate: TrendCharts, reported: CircleCheck, unreported: Warning, withdrawn: CircleClose, deferred: Clock, lock: Lock };

const classOptions = computed(() => {
  const counter = {};
  classes.value.forEach((c) => {
    const name = c.dept_name || '未分配学院';
    counter[name] = (counter[name] || 0) + 1;
  });
  return [...classes.value]
    .sort((a, b) => String(a.college).localeCompare(String(b.college), 'zh'))
    .map((c) => {
      const name = c.dept_name || '未分配学院';
      return {
        college: c.college,
        label: counter[name] > 1 ? name + ' · ' + c.college : name,
        dept_name: name
      }
    })
});

const classCount = computed(() => classOptions.value.length);

const scopeLabel = computed(() => {
  if (!scope.value) return '全部班级'
  const hit = classOptions.value.find((c) => String(c.college) === String(scope.value));
  return hit ? hit.dept_name : '全部班级'
});

const unreported = computed(() => Math.max(num(stat.should_count) - num(stat.reported), 0));

const kpiCards = computed(() => [
  {
    key: 'rate',
    label: '报到率',
    value: fmtRate(stat.report_rate),
    sub: '已报到 ' + num(stat.reported) + ' / 应报到 ' + num(stat.should_count),
    tone: 'rate',
    icon: 'rate'
  },
  {
    key: 'reported',
    label: '已报到',
    value: num(stat.reported),
    sub: '点击看批次/专业构成',
    tone: 'ok',
    icon: 'reported'
  },
  {
    key: 'unreported',
    label: '未报到',
    value: unreported.value,
    sub: '其中缓报 ' + num(stat.deferred),
    tone: 'warn',
    icon: 'unreported'
  },
  {
    key: 'withdrawn',
    label: '退档',
    value: num(stat.withdrawn),
    sub: '不计入应报到，不参与催办',
    tone: 'danger',
    icon: 'withdrawn'
  }
]);

const stageRows = computed(() => {
  const should = num(stat.should_count);
  const submittedPlus = num(stat.submitted) + num(stat.auditing) + num(stat.onsite) + num(stat.reported);
  const auditPlus = num(stat.auditing) + num(stat.onsite) + num(stat.reported);
  const onsitePlus = num(stat.onsite) + num(stat.reported);
  const defs = [
    { key: 'should', label: '应报到', n: should },
    { key: 'submitted', label: '已提交及以上', n: submittedPlus },
    { key: 'audit', label: '材料审核中及以上', n: auditPlus },
    { key: 'onsite', label: '待现场核验及以上', n: onsitePlus },
    { key: 'reported', label: '已报到', n: num(stat.reported) }
  ];
  return defs.map((d) => ({
    ...d,
    pct: should ? Math.max((d.n / should) * 100, d.n ? 2 : 0) : 0,
    rate: (should ? (d.n / should) * 100 : 0).toFixed(1) + '%'
  }))
});

function barRows(rows, dim) {
  const list = rows.filter((r) => r.dim === dim).map((r) => ({ name: r.name || '未标注', n: num(r.n) }));
  const max = Math.max(...list.map((r) => r.n), 1);
  const sum = list.reduce((acc, r) => acc + r.n, 0);
  return list.map((r) => ({
    ...r,
    pct: Math.round((r.n / max) * 100),
    share: (sum ? (r.n / sum) * 100 : 0).toFixed(1) + '%'
  }))
}

const batchRows = computed(() => barRows(composeRows.value, '批次'));
const majorRows = computed(() => barRows(composeRows.value, '专业'));

const rankRows = computed(() => {
  const counter = {};
  classOptions.value.forEach((c) => {
    counter[c.dept_name] = (counter[c.dept_name] || 0) + 1;
  });
  const list = [...classes.value].map((c) => {
    const name = c.dept_name || '未分配学院';
    return {
      college: c.college,
      label: counter[name] > 1 ? name + ' · ' + c.college : name,
      reported: num(c.reported),
      should_count: num(c.should_count),
      rateNum: num(c.report_rate),
      report_rate: fmtRate(c.report_rate)
    }
  });
  list.sort((a, b) => {
    const diff = b.rateNum - a.rateNum;
    if (diff !== 0) return diff
    if (b.reported !== a.reported) return b.reported - a.reported
    return String(a.college).localeCompare(String(b.college))
  });
  const maxRate = Math.max(...list.map((r) => r.rateNum), 1);
  return list.map((r, i) => ({
    ...r,
    pos: i + 1,
    width: Math.max((r.rateNum / maxRate) * 100, r.rateNum > 0 ? 3 : 0)
  }))
});

const reportFormPath = computed(() => resolvePath('/dynamic/lc_report_6beil8/form'));

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function fmtRate(value) {
  return num(value).toFixed(2) + '%'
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

function pad2(n) {
  return n < 10 ? '0' + n : String(n)
}

function tagClass(name) {
  if (name === '缓报') return 'smc2-tag--warn'
  if (name === '退档') return 'smc2-tag--danger'
  return 'smc2-tag--info'
}

async function loadUser() {
  try {
    const res = await request({ url: '/getInfo', method: 'get' });
    const info = (res && (res.user || (res.data && res.data.user))) || {};
    user.id = info.id ? String(info.id) : '';
    user.name = info.nickName || info.nick_name || info.userName || info.user_name || '';
  } catch (e) {
    user.id = '';
    user.name = '';
  }
}

async function loadClasses() {
  classesLoading.value = true;
  classesError.value = '';
  try {
    const data = await callService(API.classes, {});
    classes.value = rowsOf(data);
  } catch (e) {
    classesError.value = (e && e.message) || '班级服务调用失败';
  } finally {
    classesLoading.value = false;
  }
}

async function loadStat(token) {
  statLoading.value = true;
  statError.value = '';
  try {
    const data = await callService(API.stat, { college: scope.value });
    if (token !== seq.value) return
    const row = rowsOf(data)[0] || {};
    Object.keys(stat).forEach((key) => {
      if (key === 'data_cutoff' || key === 'first_date' || key === 'last_date') stat[key] = row[key] || '';
      else stat[key] = num(row[key]);
    });
  } catch (e) {
    if (token === seq.value) statError.value = (e && e.message) || '统计服务调用失败';
  } finally {
    if (token === seq.value) statLoading.value = false;
  }
  await nextTick();
  if (token === seq.value && !statError.value && trendRows.value.length) {
    trendEmpty.value = false;
    renderChart();
  }
}

async function loadTrend(token) {
  trendLoading.value = true;
  trendError.value = '';
  try {
    const data = await callService(API.trend, { college: scope.value });
    if (token !== seq.value) return
    trendRows.value = rowsOf(data);
    trendEmpty.value = trendRows.value.length === 0;
  } catch (e) {
    if (token === seq.value) trendError.value = (e && e.message) || '趋势服务调用失败';
  } finally {
    if (token === seq.value) trendLoading.value = false;
  }
  await nextTick();
  if (token === seq.value && !trendError.value && !trendEmpty.value) {
    renderChart();
    setTimeout(() => {
      if (chart && token === seq.value) chart.resize();
    }, 260);
  }
}

async function loadCompose(token) {
  composeLoading.value = true;
  composeError.value = '';
  try {
    const data = await callService(API.compose, { college: scope.value });
    if (token !== seq.value) return
    composeRows.value = rowsOf(data);
  } catch (e) {
    if (token === seq.value) composeError.value = (e && e.message) || '构成服务调用失败';
  } finally {
    if (token === seq.value) composeLoading.value = false;
  }
}

async function loadList(token) {
  listLoading.value = true;
  listError.value = '';
  try {
    const data = await callService(API.unreported, {
      college: scope.value,
      kw: kw.value,
      page: page.value,
      perPage
    });
    if (token !== seq.value) return
    listRows.value = rowsOf(data);
    listTotal.value = totalOf(data, listRows.value);
  } catch (e) {
    if (token === seq.value) listError.value = (e && e.message) || '名单服务调用失败';
  } finally {
    if (token === seq.value) listLoading.value = false;
  }
}

function loadAll(resetPage) {
  if (resetPage) page.value = 1;
  const token = ++seq.value;
  Promise.all([loadStat(token), loadTrend(token), loadCompose(token), loadList(token)]);
}

function onScopeChange() {
  page.value = 1;
  loadAll(false);
}

function onPickClass(college) {
  if (String(college) === String(scope.value)) return
  scope.value = college;
  page.value = 1;
  loadAll(false);
}

function onKpi(card) {
  if (card.key === 'unreported') activeTab.value = 'list';
  else activeTab.value = 'rank';
}

function onPage(value) {
  page.value = value;
  loadList(seq.value);
}

function onSearch() {
  if (searchTimer) clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    page.value = 1;
    loadList(seq.value);
  }, 300);
}

function openDetail(row) {
  if (!row || !row.id) return
  detailRow.value = row;
  detailId.value = row.id;
  detailOpen.value = true;
}

async function onRemind(row) {
  if (!row || !row.report_no) return
  if (row.reminded_time) {
    ElMessage.info('今日已催办，无需重复发送');
    return
  }
  try {
    await ElMessageBox.confirm(
      '向「' + (row.student_name || row.report_no) + '」发送报到催办？报到单号 ' + row.report_no + '，同一单号同日只催办一次。',
      '催办确认',
      { confirmButtonText: '发送催办', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return
  }
  reminding.value = row.id;
  try {
    const data = await callService(API.remind, {
      report_no: row.report_no,
      sender_id: user.id,
      sender_name: user.name
    });
    if (num(data) > 0) {
      ElMessage.success('已发送催办并留痕');
      await loadList(seq.value);
    } else {
      ElMessage.info('今日已催办或单号无效，未重复写入');
      await loadList(seq.value);
    }
  } catch (e) {
    ElMessage.error((e && e.message) || '催办失败');
  } finally {
    reminding.value = '';
  }
}

function dateList() {
  const start = stat.first_date ? new Date(stat.first_date + 'T00:00:00') : null;
  const end = stat.last_date ? new Date(stat.last_date + 'T00:00:00') : null;
  if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return []
  const out = [];
  const cursor = new Date(start.getTime());
  while (cursor <= end) {
    out.push(cursor.getFullYear() + '-' + pad2(cursor.getMonth() + 1) + '-' + pad2(cursor.getDate()));
    cursor.setDate(cursor.getDate() + 1);
  }
  return out
}

function trendSeries() {
  const labels = dateList();
  const counts = {};
  trendRows.value.forEach((row) => {
    counts[row.d] = num(row.n);
  });
  const should = num(stat.should_count);
  let cum = 0;
  const bars = labels.map((d) => counts[d] || 0);
  const rates = bars.map((n) => {
    cum += n;
    return should ? Number(((cum / should) * 100).toFixed(2)) : 0
  });
  return { labels, bars, rates }
}

function renderChart() {
  if (!trendEl.value) return
  const series = trendSeries();
  if (!series.labels.length) {
    trendEmpty.value = true;
    return
  }
  if (!chart) chart = echarts.init(trendEl.value);
  chart.setOption(
    {
      color: ['#2E9E5B', '#1B5FA8'],
      grid: { left: 44, right: 46, top: 34, bottom: 46 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(11,42,82,.92)',
        borderWidth: 0,
        textStyle: { color: '#FFFFFF', fontSize: 12 }
      },
      legend: { top: 4, left: 'center', itemWidth: 10, itemHeight: 8, textStyle: { fontSize: 12, color: '#5B6B82' } },
      xAxis: {
        type: 'category',
        data: series.labels.map((d) => d.slice(5)),
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisTick: { show: false },
        axisLabel: { color: '#5B6B82', fontSize: 11, hideOverlap: true }
      },
      yAxis: [
        {
          type: 'value',
          name: '人',
          minInterval: 1,
          splitLine: { lineStyle: { color: '#EEF3FA' } },
          axisLabel: { color: '#5B6B82', fontSize: 11 }
        },
        {
          type: 'value',
          name: '%',
          min: 0,
          max: 100,
          splitLine: { show: false },
          axisLabel: { color: '#5B6B82', fontSize: 11, formatter: '{value}%' }
        }
      ],
      dataZoom: [
        {
          type: 'slider',
          xAxisIndex: 0,
          height: 12,
          bottom: 4,
          borderColor: '#E3ECF7',
          fillerColor: 'rgba(27,95,168,.10)',
          handleStyle: { color: '#7FB6E8' },
          textStyle: { fontSize: 10, color: '#7B8BA3' }
        }
      ],
      series: [
        {
          name: '当日已报到',
          type: 'bar',
          barMaxWidth: 12,
          itemStyle: { borderRadius: [3, 3, 0, 0] },
          data: series.bars
        },
        {
          name: '累计报到率',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbol: 'circle',
          symbolSize: 5,
          lineStyle: { width: 2 },
          data: series.rates
        }
      ]
    },
    true
  );
  chart.resize();
}

function refreshAll() {
  refreshing.value = true;
  const token = ++seq.value;
  Promise.all([
    loadClasses(),
    loadStat(token),
    loadTrend(token),
    loadCompose(token),
    loadList(token)
  ]).finally(() => {
    refreshing.value = false;
  });
}

function onResize() {
  if (chart) chart.resize();
}

onMounted(async () => {
  await loadUser();
  await loadClasses();
  loadAll(true);
  window.addEventListener('resize', onResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (searchTimer) clearTimeout(searchTimer);
  if (chart) {
    chart.dispose();
    chart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[10] || (_cache[10] = createElementVNode("span", { class: "smc2-top__cap" }, "班级", -1)),
        createVNode(_component_el_select, {
          modelValue: scope.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((scope).value = $event)),
          class: "smc2-scope",
          size: "small",
          filterable: "",
          placeholder: "全部班级",
          onChange: onScopeChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部班级",
              value: ""
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(classOptions.value, (c) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: c.college,
                label: c.label,
                value: c.college
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_4, toDisplayString(scopeLabel.value) + " · 共 " + toDisplayString(classCount.value) + " 个班级", 1)
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, [
          _cache[11] || (_cache[11] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(stat.data_cutoff || '—'), 1)
        ]),
        createElementVNode("button", {
          type: "button",
          class: "smc2-btn smc2-btn--primary",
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
          _cache[12] || (_cache[12] = createElementVNode("span", null, "刷新", -1))
        ], 8, _hoisted_7)
      ])
    ]),
    createElementVNode("section", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
        return (openBlock(), createElementBlock("button", {
          key: k.key,
          type: "button",
          class: normalizeClass(["smc2-kpi", 'smc2-kpi--' + k.tone]),
          onClick: $event => (onKpi(k))
        }, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "smc2-kpi__bar" }, null, -1)),
          createElementVNode("span", _hoisted_10, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(iconMap[k.icon])))
              ]),
              _: 2
            }, 1024)
          ]),
          createElementVNode("span", _hoisted_11, toDisplayString(k.value), 1),
          createElementVNode("span", _hoisted_12, toDisplayString(k.label), 1),
          createElementVNode("span", _hoisted_13, toDisplayString(k.sub), 1)
        ], 10, _hoisted_9))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_14, [
      createElementVNode("article", _hoisted_15, [
        _cache[16] || (_cache[16] = createElementVNode("div", { class: "smc2-panel__head" }, [
          createElementVNode("span", { class: "smc2-panel__title" }, "报到趋势 · 按日已报到"),
          createElementVNode("span", { class: "smc2-panel__tip" }, "柱=当日已报到；线=累计报到率（分母应报到）")
        ], -1)),
        createElementVNode("div", _hoisted_16, [
          createElementVNode("div", _hoisted_17, [
            createElementVNode("div", {
              ref_key: "trendEl",
              ref: trendEl,
              class: "smc2-chart"
            }, null, 512),
            (trendError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  createElementVNode("span", null, toDisplayString(trendError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "smc2-btn smc2-btn--link",
                    onClick: _cache[1] || (_cache[1] = $event => (loadAll()))
                  }, "重试")
                ]))
              : (trendLoading.value && !trendRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_19, [...(_cache[14] || (_cache[14] = [
                    createElementVNode("div", { class: "smc2-skeleton" }, null, -1)
                  ]))]))
                : (trendEmpty.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_20, [
                      _cache[15] || (_cache[15] = createElementVNode("span", null, "本窗口暂无已报到记录", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "smc2-btn smc2-btn--link",
                        onClick: refreshAll
                      }, "刷新")
                    ]))
                  : createCommentVNode("", true)
          ])
        ])
      ]),
      createElementVNode("article", _hoisted_21, [
        _cache[18] || (_cache[18] = createElementVNode("div", { class: "smc2-panel__head" }, [
          createElementVNode("span", { class: "smc2-panel__title" }, "环节完成率"),
          createElementVNode("span", { class: "smc2-panel__tip" }, "占应报到比例，阶段及以上")
        ], -1)),
        createElementVNode("div", _hoisted_22, [
          (statError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                createElementVNode("span", null, toDisplayString(statError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "smc2-btn smc2-btn--link",
                  onClick: _cache[2] || (_cache[2] = $event => (loadStat(seq.value)))
                }, "重试")
              ]))
            : (!stat.should_count)
              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                  _cache[17] || (_cache[17] = createElementVNode("span", null, "暂无报到数据", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "smc2-btn smc2-btn--link",
                    onClick: refreshAll
                  }, "刷新")
                ]))
              : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(stageRows.value, (s) => {
                  return (openBlock(), createElementBlock("div", {
                    key: s.key,
                    class: "smc2-funnel__row"
                  }, [
                    createElementVNode("span", _hoisted_25, toDisplayString(s.label), 1),
                    createElementVNode("span", _hoisted_26, [
                      createElementVNode("i", {
                        style: normalizeStyle({ width: s.pct + '%' })
                      }, null, 4)
                    ]),
                    createElementVNode("span", _hoisted_27, [
                      createTextVNode(toDisplayString(s.n), 1),
                      createElementVNode("small", null, toDisplayString(s.rate), 1)
                    ])
                  ]))
                }), 128))
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_28, [
      createElementVNode("article", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "smc2-panel__title" }, "批次构成（已报到）", -1)),
          createElementVNode("span", _hoisted_31, "合计 = 已报到 " + toDisplayString(stat.reported), 1)
        ]),
        createElementVNode("div", _hoisted_32, [
          (composeError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_33, [
                createElementVNode("span", null, toDisplayString(composeError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "smc2-btn smc2-btn--link",
                  onClick: _cache[3] || (_cache[3] = $event => (loadCompose(seq.value)))
                }, "重试")
              ]))
            : (!batchRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_34, [
                  _cache[20] || (_cache[20] = createElementVNode("span", null, "本班暂无已报到数据", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "smc2-btn smc2-btn--link",
                    onClick: refreshAll
                  }, "刷新")
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_35, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(batchRows.value, (b) => {
                    return (openBlock(), createElementBlock("div", {
                      key: b.name,
                      class: "smc2-bar"
                    }, [
                      createElementVNode("span", _hoisted_36, toDisplayString(b.name), 1),
                      createElementVNode("span", _hoisted_37, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: b.pct + '%' })
                        }, null, 4)
                      ]),
                      createElementVNode("span", _hoisted_38, [
                        createTextVNode(toDisplayString(b.n), 1),
                        createElementVNode("small", null, toDisplayString(b.share), 1)
                      ])
                    ]))
                  }), 128))
                ]))
        ])
      ]),
      createElementVNode("article", _hoisted_39, [
        createElementVNode("div", _hoisted_40, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "smc2-panel__title" }, "专业构成（已报到）", -1)),
          createElementVNode("span", _hoisted_41, "合计 = 已报到 " + toDisplayString(stat.reported), 1)
        ]),
        createElementVNode("div", _hoisted_42, [
          (composeError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_43, [
                createElementVNode("span", null, toDisplayString(composeError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "smc2-btn smc2-btn--link",
                  onClick: _cache[4] || (_cache[4] = $event => (loadCompose(seq.value)))
                }, "重试")
              ]))
            : (!majorRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_44, [
                  _cache[22] || (_cache[22] = createElementVNode("span", null, "本班暂无已报到数据", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "smc2-btn smc2-btn--link",
                    onClick: refreshAll
                  }, "刷新")
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_45, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(majorRows.value, (b) => {
                    return (openBlock(), createElementBlock("div", {
                      key: b.name,
                      class: "smc2-bar"
                    }, [
                      createElementVNode("span", _hoisted_46, toDisplayString(b.name), 1),
                      createElementVNode("span", _hoisted_47, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: b.pct + '%' })
                        }, null, 4)
                      ]),
                      createElementVNode("span", _hoisted_48, [
                        createTextVNode(toDisplayString(b.n), 1),
                        createElementVNode("small", null, toDisplayString(b.share), 1)
                      ])
                    ]))
                  }), 128))
                ]))
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_49, [
      createElementVNode("div", _hoisted_50, [
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((activeTab).value = $event)),
          class: "smc2-tabs"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, { name: "rank" }, {
              label: withCtx(() => [
                createElementVNode("span", _hoisted_51, [
                  _cache[23] || (_cache[23] = createTextVNode("学院排名 ", -1)),
                  createElementVNode("b", _hoisted_52, toDisplayString(classCount.value), 1)
                ])
              ]),
              default: withCtx(() => [
                createElementVNode("div", _hoisted_53, [
                  (classesError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_54, [
                        createElementVNode("span", null, toDisplayString(classesError.value), 1),
                        createElementVNode("button", {
                          type: "button",
                          class: "smc2-btn smc2-btn--link",
                          onClick: loadClasses
                        }, "重试")
                      ]))
                    : (!classOptions.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_55, [
                          _cache[24] || (_cache[24] = createElementVNode("span", null, "暂无学院数据", -1)),
                          createElementVNode("button", {
                            type: "button",
                            class: "smc2-btn smc2-btn--link",
                            onClick: refreshAll
                          }, "刷新")
                        ]))
                      : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(rankRows.value, (c) => {
                          return (openBlock(), createElementBlock("button", {
                            key: c.college,
                            type: "button",
                            class: normalizeClass(["smc2-rank__row", { 'is-on': String(scope.value) === String(c.college) }]),
                            "aria-current": String(scope.value) === String(c.college) ? 'true' : 'false',
                            onClick: $event => (onPickClass(c.college))
                          }, [
                            createElementVNode("span", _hoisted_57, toDisplayString(c.pos), 1),
                            createElementVNode("span", _hoisted_58, toDisplayString(c.label), 1),
                            createElementVNode("span", _hoisted_59, [
                              createElementVNode("i", {
                                style: normalizeStyle({ width: c.width + '%' })
                              }, null, 4)
                            ]),
                            createElementVNode("span", _hoisted_60, [
                              createTextVNode(toDisplayString(c.report_rate) + "%", 1),
                              createElementVNode("small", null, toDisplayString(c.reported) + "/" + toDisplayString(c.should_count), 1)
                            ])
                          ], 10, _hoisted_56))
                        }), 128))
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, { name: "list" }, {
              label: withCtx(() => [
                createElementVNode("span", _hoisted_61, [
                  _cache[25] || (_cache[25] = createTextVNode("未报到名单 ", -1)),
                  createElementVNode("b", _hoisted_62, toDisplayString(listTotal.value), 1)
                ])
              ]),
              default: withCtx(() => [
                createElementVNode("div", _hoisted_63, [
                  createElementVNode("div", _hoisted_64, [
                    createVNode(_component_el_input, {
                      modelValue: kw.value,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((kw).value = $event)),
                      class: "smc2-search",
                      size: "small",
                      clearable: "",
                      placeholder: "姓名 / 报到单号",
                      onInput: onSearch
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
                    _cache[26] || (_cache[26] = createElementVNode("span", { class: "smc2-toolbar__tip" }, "未报到 = 应报到 − 已报到（含缓报，不含退档）", -1))
                  ]),
                  (listError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_65, [
                        createElementVNode("span", null, toDisplayString(listError.value), 1),
                        createElementVNode("button", {
                          type: "button",
                          class: "smc2-btn smc2-btn--link",
                          onClick: _cache[6] || (_cache[6] = $event => (loadList(seq.value)))
                        }, "重试")
                      ]))
                    : withDirectives((openBlock(), createBlock(_component_el_table, {
                        key: 1,
                        data: listRows.value,
                        size: "small",
                        class: "smc2-table",
                        "max-height": "300",
                        onRowClick: openDetail
                      }, {
                        empty: withCtx(() => [
                          createElementVNode("div", { class: "smc2-empty" }, [
                            _cache[27] || (_cache[27] = createElementVNode("span", null, "本班没有未报到学生", -1)),
                            createElementVNode("button", {
                              type: "button",
                              class: "smc2-btn smc2-btn--link",
                              onClick: refreshAll
                            }, "刷新")
                          ])
                        ]),
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            prop: "report_no",
                            label: "报到单号",
                            "min-width": "118"
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "student_name",
                            label: "姓名",
                            width: "104"
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "dept_name",
                            label: "学院",
                            "min-width": "104"
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "major_name",
                            label: "专业",
                            "min-width": "126"
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "batch_name",
                            label: "批次",
                            "min-width": "116"
                          }),
                          createVNode(_component_el_table_column, {
                            label: "状态",
                            width: "108"
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("span", {
                                class: normalizeClass(["smc2-tag", tagClass(row.status_name)])
                              }, toDisplayString(row.status_name || '—'), 3)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "report_time",
                            label: "报到时间",
                            width: "112"
                          }),
                          createVNode(_component_el_table_column, {
                            label: "催办",
                            width: "146"
                          }, {
                            default: withCtx(({ row }) => [
                              (row.reminded_time)
                                ? (openBlock(), createElementBlock("span", _hoisted_66, "已催办 " + toDisplayString(row.reminded_time), 1))
                                : (openBlock(), createElementBlock("button", {
                                    key: 1,
                                    type: "button",
                                    class: "smc2-btn smc2-btn--mini",
                                    disabled: reminding.value === row.id,
                                    onClick: withModifiers($event => (onRemind(row)), ["stop"])
                                  }, toDisplayString(reminding.value === row.id ? '发送中' : '催办'), 9, _hoisted_67))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["data"])), [
                        [_directive_loading, listLoading.value]
                      ]),
                  createElementVNode("div", _hoisted_68, [
                    createVNode(_component_el_pagination, {
                      small: "",
                      background: "",
                      layout: "total, prev, pager, next",
                      total: listTotal.value,
                      "page-size": perPage,
                      "current-page": page.value,
                      onCurrentChange: onPage
                    }, null, 8, ["total", "current-page"])
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detailOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((detailOpen).value = $event)),
      title: "报到单详情（只读）",
      width: "80%",
      top: "5vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "smc2-btn",
          onClick: _cache[8] || (_cache[8] = $event => (detailOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_69, [
          createVNode(_component_el_descriptions, {
            column: 2,
            size: "small",
            border: "",
            class: "smc2-desc"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "报到单号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailRow.value.report_no || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "姓名" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailRow.value.student_name || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "学院" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailRow.value.dept_name || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "状态" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailRow.value.status_name || '—'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          (detailOpen.value)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: reportFormPath.value,
                mode: "view",
                id: detailId.value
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-063372ff"]]);

export { Page, Page as default };
