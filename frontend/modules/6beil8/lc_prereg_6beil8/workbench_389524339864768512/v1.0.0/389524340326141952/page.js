const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, createBlock, Fragment, withCtx, createTextVNode, createVNode, renderList, vShow, withKeys, unref  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  key: 0,
  class: "wb-header"
};
const _hoisted_2 = { class: "wb-header-bar" };
const _hoisted_3 = { class: "wb-header-title-text" };
const _hoisted_4 = { class: "wb-header-fields" };
const _hoisted_5 = { class: "wb-info-item" };
const _hoisted_6 = { class: "wb-info-value" };
const _hoisted_7 = { class: "wb-info-item" };
const _hoisted_8 = { class: "wb-info-value" };
const _hoisted_9 = { class: "wb-info-item" };
const _hoisted_10 = { class: "wb-info-value" };
const _hoisted_11 = { class: "wb-body" };
const _hoisted_12 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_13 = { class: "wb-content" };
const _hoisted_14 = { class: "wb-tab-content" };
const _hoisted_15 = { class: "wb-panel-head" };
const _hoisted_16 = { class: "wb-panel-actions" };
const _hoisted_17 = { key: 0 };
const _hoisted_18 = { key: 0 };
const _hoisted_19 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_20 = { key: 0 };
const _hoisted_21 = { key: 0 };
const _hoisted_22 = { key: 0 };
const _hoisted_23 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_24 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_25 = { key: 0 };
const _hoisted_26 = { class: "wb-tab-content" };
const _hoisted_27 = { class: "wb-panel-head" };
const _hoisted_28 = { class: "wb-panel-actions" };
const _hoisted_29 = { key: 0 };
const _hoisted_30 = { key: 0 };
const _hoisted_31 = { key: 0 };
const _hoisted_32 = { key: 0 };
const _hoisted_33 = { key: 0 };
const _hoisted_34 = { key: 0 };
const _hoisted_35 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_36 = { class: "wb-tab-content" };
const _hoisted_37 = { class: "wb-panel-head" };
const _hoisted_38 = { class: "wb-panel-actions" };
const _hoisted_39 = { key: 0 };
const _hoisted_40 = { key: 0 };
const _hoisted_41 = { key: 0 };
const _hoisted_42 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_43 = { key: 0 };
const _hoisted_44 = { key: 0 };
const _hoisted_45 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_46 = { key: 0 };
const _hoisted_47 = { class: "wb-tab-content" };
const _hoisted_48 = { class: "wb-list-toolbar" };
const _hoisted_49 = { class: "wb-query-row" };
const _hoisted_50 = { class: "wb-query-item" };
const _hoisted_51 = { class: "wb-query-item" };
const _hoisted_52 = { class: "wb-btn-row" };
const _hoisted_53 = { key: 1 };
const _hoisted_54 = { class: "wb-tab-content" };
const _hoisted_55 = { class: "wb-list-toolbar" };
const _hoisted_56 = { class: "wb-query-row" };
const _hoisted_57 = { class: "wb-query-item" };
const _hoisted_58 = { class: "wb-query-item" };
const _hoisted_59 = { class: "wb-btn-row" };
const _hoisted_60 = { key: 1 };
const _hoisted_61 = { class: "wb-tab-content" };
const _hoisted_62 = { class: "wb-list-toolbar" };
const _hoisted_63 = { class: "wb-query-row" };
const _hoisted_64 = { class: "wb-query-item" };
const _hoisted_65 = { class: "wb-query-item" };
const _hoisted_66 = { class: "wb-btn-row" };
const _hoisted_67 = { key: 1 };
const _hoisted_68 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_69 = { class: "wb-advanced-item" };
const _hoisted_70 = { class: "wb-advanced-item" };
const _hoisted_71 = { class: "wb-advanced-actions" };
const _hoisted_72 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_73 = { class: "wb-advanced-item" };
const _hoisted_74 = { class: "wb-advanced-item" };
const _hoisted_75 = { class: "wb-advanced-actions" };
const _hoisted_76 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_77 = { class: "wb-advanced-item" };
const _hoisted_78 = { class: "wb-advanced-item" };
const _hoisted_79 = { class: "wb-advanced-actions" };
const workbenchName = '预报到填报单工作台';
const mainTableName = 'lc_prereg_6beil8';
const mainModelId = '389523765823934464';
const leftTableName = "";
const rightTableName = "";

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_green_channel_6beil8_apply_typeOptions = ref([]);
const lc_green_channel_6beil8_approve_statusOptions = ref([]);
const lc_checkin_6beil8_checkin_wayOptions = ref([]);
const lc_checkin_6beil8_checkin_statusOptions = ref([]);
const lc_report_review_6beil8_review_stageOptions = ref([]);
const lc_report_review_6beil8_review_statusOptions = ref([]);

const getUploadAction = (tName) => '/lowCode/file/upload/' + tName;
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref("lc_green_channel_6beil8");

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
reactive({});
const subState = reactive({});
const subSelection = reactive({});
ref([]);
ref(false);
ref(0);
ref(1);
const rightRows = ref([]);
ref(false);
const rightTotal = ref(0);
ref(1);
const leftDetailForm = ref({});
ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
const advancedVisible = ref(false);
const advancedTable = ref('');

const headerTitle = computed(() => {
  const v = cellText("lc_prereg_6beil8", "prereg_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_green_channel_6beil8" || k === "绿色通道申请" || k === "389523766306279424") return { tableName: "lc_green_channel_6beil8", moduleName: "绿色通道申请", id: "389523766306279424", oneToOne: true, listServiceCode: "", linkMode: "relation", relateFieldName: "green_channel", fkColumnName: "" }
  if (k === "lc_material_audit_6beil8" || k === "材料审核记录" || k === "389523766838956032") return { tableName: "lc_material_audit_6beil8", moduleName: "材料审核记录", id: "389523766838956032", oneToOne: false, listServiceCode: "api_wb_389524339864768512_list_lc_material_audit_6beil8", linkMode: "relation", relateFieldName: "audits", fkColumnName: "" }
  if (k === "lc_check_record_6beil8" || k === "报到核验记录" || k === "389523767363244032") return { tableName: "lc_check_record_6beil8", moduleName: "报到核验记录", id: "389523767363244032", oneToOne: false, listServiceCode: "api_wb_389524339864768512_list_lc_check_record_6beil8", linkMode: "relation", relateFieldName: "checks", fkColumnName: "" }
  if (k === "lc_study_record_6beil8" || k === "入学学习记录" || k === "389523767849783296") return { tableName: "lc_study_record_6beil8", moduleName: "入学学习记录", id: "389523767849783296", oneToOne: false, listServiceCode: "api_wb_389524339864768512_list_lc_study_record_6beil8", linkMode: "relation", relateFieldName: "studies", fkColumnName: "" }
  if (k === "lc_checkin_6beil8" || k === "入住登记记录" || k === "389523768357294080") return { tableName: "lc_checkin_6beil8", moduleName: "入住登记记录", id: "389523768357294080", oneToOne: true, listServiceCode: "", linkMode: "relation", relateFieldName: "checkin", fkColumnName: "" }
  if (k === "lc_report_review_6beil8" || k === "报到服务评价" || k === "389523768831250432") return { tableName: "lc_report_review_6beil8", moduleName: "报到服务评价", id: "389523768831250432", oneToOne: true, listServiceCode: "", linkMode: "relation", relateFieldName: "reviews", fkColumnName: "" }
  return null
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return !!subOf(k)
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

function isFormReadOnly(tableName) {
  if (!tableName) return true
  return (formModes[tableName] || 'view') !== 'edit'
}

function startEditForm(tableName) {
  if (!tableName) return
  if (!hasPerm(tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  formModes[tableName] = 'edit';
}

async function cancelEditForm(tableName) {
  formModes[tableName] = 'view';
  const sub = subOf(tableName);
  if (sub?.oneToOne) await loadSubForm(tableName);
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("389523766306279424", "lc_green_channel_6beil8"),
    loadPermForModel("389523766838956032", "lc_material_audit_6beil8"),
    loadPermForModel("389523767363244032", "lc_check_record_6beil8"),
    loadPermForModel("389523767849783296", "lc_study_record_6beil8"),
    loadPermForModel("389523768357294080", "lc_checkin_6beil8"),
    loadPermForModel("389523768831250432", "lc_report_review_6beil8")
  ]);
}

async function loadAllFieldOptions() {
  try {
    const data = await metadataStore.getCategoryTree("lc_prereg_6beil8_prereg_status", appId.value);
    fieldOptions["lc_prereg_6beil8.prereg_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_prereg_6beil8.prereg_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_green_channel_6beil8_apply_type", appId.value);
    fieldOptions["lc_green_channel_6beil8.apply_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_green_channel_6beil8.apply_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_green_channel_6beil8_approve_status", appId.value);
    fieldOptions["lc_green_channel_6beil8.approve_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_green_channel_6beil8.approve_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_material_audit_6beil8_audit_result", appId.value);
    fieldOptions["lc_material_audit_6beil8.audit_result"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_material_audit_6beil8.audit_result"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_check_record_6beil8_check_result", appId.value);
    fieldOptions["lc_check_record_6beil8.check_result"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_check_record_6beil8.check_result"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_study_record_6beil8_study_status", appId.value);
    fieldOptions["lc_study_record_6beil8.study_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_study_record_6beil8.study_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_checkin_6beil8_checkin_status", appId.value);
    fieldOptions["lc_checkin_6beil8.checkin_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_checkin_6beil8.checkin_status"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_report_review_6beil8_review_stage", appId.value);
    fieldOptions["lc_report_review_6beil8.review_stage"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_report_review_6beil8.review_stage"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_report_review_6beil8_review_status", appId.value);
    fieldOptions["lc_report_review_6beil8.review_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_report_review_6beil8.review_status"] = [];
  }
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  metadataStore.getCategoryTree('lc_green_channel_6beil8_apply_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_green_channel_6beil8_apply_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_green_channel_6beil8_apply_typeOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_green_channel_6beil8_approve_status', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_green_channel_6beil8_approve_statusOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_green_channel_6beil8_approve_statusOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_checkin_6beil8_checkin_way', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_checkin_6beil8_checkin_wayOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_checkin_6beil8_checkin_wayOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_checkin_6beil8_checkin_status', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_checkin_6beil8_checkin_statusOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_checkin_6beil8_checkin_statusOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_report_review_6beil8_review_stage', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_report_review_6beil8_review_stageOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_report_review_6beil8_review_stageOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_report_review_6beil8_review_status', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_report_review_6beil8_review_statusOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_report_review_6beil8_review_statusOptions.value = data || [];
    }
  });
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_green_channel_6beil8") {

    {
      const v = form["attachment"];
      if (typeof v === 'string' && v) {
        try { form["attachment"] = JSON.parse(v); } catch (e) { form["attachment"] = []; }
      } else if (!v) {
        form["attachment"] = [];
      }
    }
  } else   if (tableName === "lc_check_record_6beil8") {

    {
      const v = form["attachment"];
      if (typeof v === 'string' && v) {
        try { form["attachment"] = JSON.parse(v); } catch (e) { form["attachment"] = []; }
      } else if (!v) {
        form["attachment"] = [];
      }
    }
  } else   if (tableName === "lc_study_record_6beil8") {
    {
      const v = form["pass_flag"];
      form["pass_flag"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  }
  return form
}

function normalizeSubmitForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_green_channel_6beil8") {
    if (Array.isArray(form["attachment"])) form["attachment"] = JSON.stringify(form["attachment"]);
  } else   if (tableName === "lc_check_record_6beil8") {
    if (Array.isArray(form["attachment"])) form["attachment"] = JSON.stringify(form["attachment"]);
  } else   ;
  return form
}

function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}

subState["lc_green_channel_6beil8"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_green_channel_6beil8"] = [];
subState["lc_material_audit_6beil8"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_material_audit_6beil8"] = [];
subState["lc_check_record_6beil8"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_check_record_6beil8"] = [];
subState["lc_study_record_6beil8"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_study_record_6beil8"] = [];
subState["lc_checkin_6beil8"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_checkin_6beil8"] = [];
subState["lc_report_review_6beil8"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_report_review_6beil8"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  const sub = subOf(key);
  if (sub) return sub.tableName
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return "lc_green_channel_6beil8"
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

function buildRelateQuery(linkMode, fkColumn, relateField, parentId, parentTable) {
  // 无父级或无有效关联条件时，返回不可能命中的条件，禁止查全表
  const empty = { id: -1 };
  if (!parentId) return empty
  if (linkMode === 'fk' && fkColumn) {
    return { [fkColumn]: parentId }
  }
  // relation：走中间表（bind 只写中间表，不能靠父行字段拼 id）
  if (linkMode === 'relation' && relateField && parentTable) {
    return {
      relateMainTable: parentTable,
      relateMainId: parentId,
      relateFieldName: relateField
    }
  }
  return empty
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode) {
    console.warn('缺少 listServiceCode，跳过默认全表查询');
    return { rows: [], total: 0 }
  }
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function fetchList(tableName, params, page, pageSize) {
  const res = await request({
    url: '/lowCode/data/' + tableName + '/list',
    method: 'get',
    params: { ...(params || {}), pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return { rows: res.rows || [], total: res.total || 0 }
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

function asSub(tableName) {
  return subOf(tableName)
}

async function loadSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    // 子模块列表必须按关联主模块过滤，只走专用数据服务，禁止 /lowCode/data/.../list
    const data = await fetchListByService(sub.listServiceCode, buildListServiceParams(currentId.value, state.query), state.page, state.pageSize);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally { state.loading = false; }
}

async function loadSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.form = normalizeLoadedForm(sub.tableName, {});
    return
  }
  state.loading = true;
  try {
    if (sub.linkMode === 'relation' && sub.relateFieldName) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const relateId = (relRes.code === 200 && Array.isArray(relRes.data) && relRes.data[0])
        ? (relRes.data[0].relateId || relRes.data[0].relate_id)
        : null;
      if (!relateId) {
        state.form = normalizeLoadedForm(sub.tableName, {});
        return
      }
      const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + relateId, method: 'get' });
      state.form = normalizeLoadedForm(sub.tableName, (res.code === 200 && res.data) ? res.data : {});
      return
    }
    const params = buildRelateQuery(sub.linkMode, sub.fkColumnName, sub.relateFieldName, currentId.value, mainTableName);
    const data = await fetchList(sub.tableName, params, 1, 1);
    state.form = normalizeLoadedForm(sub.tableName, data.rows[0] || {});
  } catch (e) {
    console.error(e);
    state.form = normalizeLoadedForm(sub.tableName, {});
  } finally { state.loading = false; }
}

async function loadSubPanel(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!subState[sub.tableName]) {
    subState[sub.tableName] = {
      rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false,
      form: {}, query: {}
    };
    subSelection[sub.tableName] = [];
  }
  formModes[sub.tableName] = 'view';
  if (sub.oneToOne) await loadSubForm(sub.tableName);
  else await loadSubList(sub.tableName);
}

async function saveSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  const payload = normalizeSubmitForm(sub.tableName, state.form);
  const isNew = !payload.id;
  if (isNew) {
    if (!hasPerm(sub.tableName, 'canAdd') && !hasPerm(sub.tableName, 'canEdit')) {
      ElMessage.warning('没有新增权限');
      return
    }
  } else if (!hasPerm(sub.tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  state.saving = true;
  try {
    const method = isNew ? 'post' : 'put';
    if (isNew && sub.linkMode === 'fk' && sub.fkColumnName && currentId.value) {
      payload[sub.fkColumnName] = currentId.value;
    }
    const res = await request({ url: '/lowCode/data/' + sub.tableName, method, data: payload });
    if (res.code === 200) {
      const entryId = payload.id || (res.data != null && typeof res.data === 'object' ? res.data.id : res.data);
      // 一对一新增：中间表关联（relation/reverse）需显式 bind，否则刷新后 loadSubForm 查不到
      if (isNew && entryId && currentId.value) {
        if (sub.linkMode === 'relation' && sub.relateFieldName) {
          try {
            await request({
              url: '/lowCode/data/relations/bind',
              method: 'post',
              data: {
                mainTable: mainTableName,
                mainId: currentId.value,
                fieldName: sub.relateFieldName,
                relateTable: sub.tableName,
                relateIds: [entryId]
              }
            });
          } catch (e) {
            console.error('绑定一对一关联失败:', e);
            ElMessage.warning('子模块已保存，但与主模块绑定失败');
          }
        } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
          try {
            await request({
              url: '/lowCode/data/relations/bind',
              method: 'post',
              data: {
                mainTable: sub.tableName,
                mainId: entryId,
                fieldName: sub.relateFieldName,
                relateTable: mainTableName,
                relateIds: [currentId.value]
              }
            });
          } catch (e) {
            console.error('绑定一对一反向关联失败:', e);
            ElMessage.warning('子模块已保存，但与主模块绑定失败');
          }
        }
      }
      ElMessage.success('保存成功');
      formModes[sub.tableName] = 'view';
      await loadSubForm(sub.tableName);
      await loadMainRecord();
    }
  } catch (e) { console.error(e); }
  finally { state.saving = false; }
}

function runSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) state.page = 1;
  loadSubList(sub.tableName);
}

function resetSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) {
    state.query = {};
    state.page = 1;
  }
  loadSubList(sub.tableName);
}

function openAdvancedQuery(tableName) {
  advancedTable.value = tableName;
  advancedVisible.value = true;
}

function onSubSelectionChange(tableName, rows) {
  subSelection[tableName] = rows || [];
}

function hasSingleSelection(tableName) {
  return (subSelection[tableName] || []).length === 1
}

function hasSelection(tableName) {
  return (subSelection[tableName] || []).length > 0
}

async function removeSelected(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  const rows = subSelection[sub.tableName] || [];
  if (!rows.length) {
    ElMessage.warning('请选择要删除的数据');
    return
  }
  const ids = rows.map(r => r.id).filter(Boolean);
  if (!ids.length) return
  try {
    await ElMessageBox.confirm('确认删除选中的 ' + ids.length + ' 条记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + ids.join(','), method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      subSelection[sub.tableName] = [];
      await loadSubList(sub.tableName);
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function editSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'edit');
}

function viewSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'view');
}

function exportSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canExport')) {
    ElMessage.warning('没有导出权限');
    return
  }
  if (!sub.listServiceCode || !currentId.value) {
    ElMessage.warning('暂无可导出的关联数据');
    return
  }
  const state = subState[sub.tableName];
  const params = new URLSearchParams({
    ...buildListServiceParams(currentId.value, state?.query),
    pageNum: 1,
    pageSize: 10000
  });
  window.open('/api/lc/data-service/' + sub.listServiceCode + '?' + params.toString(), '_blank');
}

async function openDetailView(tableName, row) {
  if (!tableName || !row?.id) return
  const sub = subOf(tableName);
  if (sub) {
    openEditor('sub', row, sub.tableName, 'view');
    return
  }
  if (rightTableName === tableName) {
    openEditor('right', row, null, 'view');
    return
  }
  if (leftTableName === tableName) {
    openEditor('left', row, null, 'view');
    return
  }
  ElMessage.warning('没有查看权限');
}

async function loadLeftList() {
  return
}

async function loadRightList() {
  {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
}

async function loadLeftDetail() {
  if (!selectedLeftId.value || !leftTableName) {
    leftDetailForm.value = {};
    return
  }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  const sub = mode === 'sub' ? subOf(tableNameArg) : null;
  if (mode === 'sub' && sub) {
    tableName = sub.tableName;
    title = (row ? '修改' : '新增') + (sub.moduleName || '');
    extra._subTableName = sub.tableName;
    if (!row && currentId.value) {
      if (sub.linkMode === 'fk' && sub.fkColumnName) {
        extra._fkColumn = sub.fkColumnName;
        extra._fkValue = currentId.value;
      } else if (sub.linkMode === 'relation' && sub.relateFieldName) {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = sub.relateFieldName;
      } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
        extra._reverseFieldName = sub.relateFieldName;
        extra._reverseRelateTable = mainTableName;
        extra._reverseRelateId = currentId.value;
      }
    }
  } else if (mode === 'left') {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && currentId.value) ;
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && selectedLeftId.value) ;
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if ((mode === 'sub' || mode === 'left') && !currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  if (mode === 'right' && !selectedLeftId.value) {
    ElMessage.warning('请先选择左侧数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    const sub = subOf(ctx._subTableName);
    if (sub) await loadSubPanel(sub.tableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!tableName || !id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadLeftDetail();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
  const sub = subOf(key);
  if (sub) loadSubPanel(sub.tableName);
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  // no groups
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_file_upload = resolveComponent("file-upload");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_rate = resolveComponent("el-rate");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    (!soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createElementVNode("div", _hoisted_2, [
            createElementVNode("div", _hoisted_3, toDisplayString(headerTitle.value), 1),
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                _cache[104] || (_cache[104] = createElementVNode("span", { class: "wb-info-label" }, "新生姓名：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_prereg_6beil8", "student_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[105] || (_cache[105] = createElementVNode("span", { class: "wb-info-label" }, "预计到校时间：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_prereg_6beil8", "arrive_time", "datetime", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[106] || (_cache[106] = createElementVNode("span", { class: "wb-info-label" }, "填报状态：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_prereg_6beil8", "prereg_status", "select", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_11, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_12, [
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_green_channel_6beil8' }]),
              onClick: _cache[0] || (_cache[0] = $event => (selectNavNode('lc_green_channel_6beil8')))
            }, [...(_cache[107] || (_cache[107] = [
              createElementVNode("span", null, "绿色通道申请", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_material_audit_6beil8' }]),
              onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_material_audit_6beil8')))
            }, [...(_cache[108] || (_cache[108] = [
              createElementVNode("span", null, "材料审核记录", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_check_record_6beil8' }]),
              onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_check_record_6beil8')))
            }, [...(_cache[109] || (_cache[109] = [
              createElementVNode("span", null, "报到核验记录", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_study_record_6beil8' }]),
              onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_study_record_6beil8')))
            }, [...(_cache[110] || (_cache[110] = [
              createElementVNode("span", null, "入学学习记录", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_checkin_6beil8' }]),
              onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_checkin_6beil8')))
            }, [...(_cache[111] || (_cache[111] = [
              createElementVNode("span", null, "入住登记记录", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_report_review_6beil8' }]),
              onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_report_review_6beil8')))
            }, [...(_cache[112] || (_cache[112] = [
              createElementVNode("span", null, "报到服务评价", -1)
            ]))], 2)
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_13, [
        withDirectives(createElementVNode("div", _hoisted_14, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_15, [
                  _cache[116] || (_cache[116] = createElementVNode("span", null, "绿色通道申请", -1)),
                  createElementVNode("div", _hoisted_16, [
                    (modelPerms['lc_green_channel_6beil8']?.canEdit === 1 && isFormReadOnly('lc_green_channel_6beil8'))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[6] || (_cache[6] = $event => (startEditForm('lc_green_channel_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[113] || (_cache[113] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly('lc_green_channel_6beil8'))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[7] || (_cache[7] = $event => (cancelEditForm('lc_green_channel_6beil8')))
                          }, {
                            default: withCtx(() => [...(_cache[114] || (_cache[114] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms['lc_green_channel_6beil8']?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: subState['lc_green_channel_6beil8']?.saving,
                                onClick: _cache[8] || (_cache[8] = $event => (saveSubForm('lc_green_channel_6beil8')))
                              }, {
                                default: withCtx(() => [...(_cache[115] || (_cache[115] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                (subState['lc_green_channel_6beil8']?.loading)
                  ? (openBlock(), createBlock(_component_el_skeleton, {
                      key: 0,
                      rows: 4,
                      animated: ""
                    }))
                  : (openBlock(), createBlock(_component_el_form, {
                      key: 1,
                      model: subState['lc_green_channel_6beil8'].form,
                      "label-width": "160px",
                      class: "lc-table-form",
                      disabled: isFormReadOnly('lc_green_channel_6beil8')
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_row, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "申请编号",
                                  prop: "apply_no"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(subState['lc_green_channel_6beil8'].form.apply_no), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_green_channel_6beil8'].form.apply_no,
                                          "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((subState['lc_green_channel_6beil8'].form.apply_no) = $event)),
                                          placeholder: "请输入申请编号"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "申请新生",
                                  prop: "applicant"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_RelatedField, {
                                      modelValue: subState['lc_green_channel_6beil8'].form.applicant,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((subState['lc_green_channel_6beil8'].form.applicant) = $event)),
                                      "table-name": "lc_green_channel_6beil8",
                                      "column-name": "applicant",
                                      "dialog-type": "select",
                                      "show-type": "title",
                                      placeholder: "请选择申请新生",
                                      disabled: isFormReadOnly('lc_green_channel_6beil8')
                                    }, null, 8, ["modelValue", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "申请类型",
                                  prop: "apply_type"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(getLabel(lc_green_channel_6beil8_apply_typeOptions.value, subState['lc_green_channel_6beil8'].form.apply_type)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_green_channel_6beil8'].form.apply_type,
                                          "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((subState['lc_green_channel_6beil8'].form.apply_type) = $event)),
                                          placeholder: "请选择申请类型",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_green_channel_6beil8_apply_typeOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "申请原因",
                                  prop: "apply_reason"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_19, toDisplayString(subState['lc_green_channel_6beil8'].form.apply_reason), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_green_channel_6beil8'].form.apply_reason,
                                          "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((subState['lc_green_channel_6beil8'].form.apply_reason) = $event)),
                                          rows: 3,
                                          placeholder: "请输入申请原因"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "申请金额",
                                  prop: "apply_amount"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_20, toDisplayString(subState['lc_green_channel_6beil8'].form.apply_amount), 1))
                                      : (openBlock(), createBlock(_component_el_input_number, {
                                          key: 1,
                                          modelValue: subState['lc_green_channel_6beil8'].form.apply_amount,
                                          "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((subState['lc_green_channel_6beil8'].form.apply_amount) = $event)),
                                          placeholder: "请输入申请金额"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "申请时间",
                                  prop: "apply_time"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(subState['lc_green_channel_6beil8'].form.apply_time), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_green_channel_6beil8'].form.apply_time,
                                          "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((subState['lc_green_channel_6beil8'].form.apply_time) = $event)),
                                          type: "datetime",
                                          "value-format": "YYYY-MM-DD HH:mm:ss",
                                          placeholder: "选择日期时间",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "审批状态",
                                  prop: "approve_status"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_22, toDisplayString(getLabel(lc_green_channel_6beil8_approve_statusOptions.value, subState['lc_green_channel_6beil8'].form.approve_status)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_green_channel_6beil8'].form.approve_status,
                                          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((subState['lc_green_channel_6beil8'].form.approve_status) = $event)),
                                          placeholder: "请选择审批状态",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_green_channel_6beil8_approve_statusOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "辅导员初审意见",
                                  prop: "counselor_opinion"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_23, toDisplayString(subState['lc_green_channel_6beil8'].form.counselor_opinion), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_green_channel_6beil8'].form.counselor_opinion,
                                          "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((subState['lc_green_channel_6beil8'].form.counselor_opinion) = $event)),
                                          rows: 3,
                                          placeholder: "请输入辅导员初审意见"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "财务核定意见",
                                  prop: "finance_opinion"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_24, toDisplayString(subState['lc_green_channel_6beil8'].form.finance_opinion), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_green_channel_6beil8'].form.finance_opinion,
                                          "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((subState['lc_green_channel_6beil8'].form.finance_opinion) = $event)),
                                          rows: 3,
                                          placeholder: "请输入财务核定意见"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "核定时间",
                                  prop: "approve_time"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_green_channel_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_25, toDisplayString(subState['lc_green_channel_6beil8'].form.approve_time), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_green_channel_6beil8'].form.approve_time,
                                          "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_green_channel_6beil8'].form.approve_time) = $event)),
                                          type: "datetime",
                                          "value-format": "YYYY-MM-DD HH:mm:ss",
                                          placeholder: "选择日期时间",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "证明材料",
                                  prop: "attachment"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_file_upload, {
                                      modelValue: subState['lc_green_channel_6beil8'].form.attachment,
                                      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((subState['lc_green_channel_6beil8'].form.attachment) = $event)),
                                      action: getUploadAction('lc_green_channel_6beil8'),
                                      disabled: isFormReadOnly('lc_green_channel_6beil8')
                                    }, null, 8, ["modelValue", "action", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model", "disabled"]))
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_green_channel_6beil8']
        ]),
        withDirectives(createElementVNode("div", _hoisted_26, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_27, [
                  _cache[120] || (_cache[120] = createElementVNode("span", null, "入住登记记录", -1)),
                  createElementVNode("div", _hoisted_28, [
                    (modelPerms['lc_checkin_6beil8']?.canEdit === 1 && isFormReadOnly('lc_checkin_6beil8'))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[20] || (_cache[20] = $event => (startEditForm('lc_checkin_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[117] || (_cache[117] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly('lc_checkin_6beil8'))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[21] || (_cache[21] = $event => (cancelEditForm('lc_checkin_6beil8')))
                          }, {
                            default: withCtx(() => [...(_cache[118] || (_cache[118] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms['lc_checkin_6beil8']?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: subState['lc_checkin_6beil8']?.saving,
                                onClick: _cache[22] || (_cache[22] = $event => (saveSubForm('lc_checkin_6beil8')))
                              }, {
                                default: withCtx(() => [...(_cache[119] || (_cache[119] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                (subState['lc_checkin_6beil8']?.loading)
                  ? (openBlock(), createBlock(_component_el_skeleton, {
                      key: 0,
                      rows: 4,
                      animated: ""
                    }))
                  : (openBlock(), createBlock(_component_el_form, {
                      key: 1,
                      model: subState['lc_checkin_6beil8'].form,
                      "label-width": "160px",
                      class: "lc-table-form",
                      disabled: isFormReadOnly('lc_checkin_6beil8')
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_row, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "登记编号",
                                  prop: "checkin_no"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_checkin_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_29, toDisplayString(subState['lc_checkin_6beil8'].form.checkin_no), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_checkin_6beil8'].form.checkin_no,
                                          "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((subState['lc_checkin_6beil8'].form.checkin_no) = $event)),
                                          placeholder: "请输入登记编号"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "房间号",
                                  prop: "room_no"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_checkin_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_30, toDisplayString(subState['lc_checkin_6beil8'].form.room_no), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_checkin_6beil8'].form.room_no,
                                          "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((subState['lc_checkin_6beil8'].form.room_no) = $event)),
                                          placeholder: "请输入房间号"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "入住新生",
                                  prop: "occupant"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_RelatedField, {
                                      modelValue: subState['lc_checkin_6beil8'].form.occupant,
                                      "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((subState['lc_checkin_6beil8'].form.occupant) = $event)),
                                      "table-name": "lc_checkin_6beil8",
                                      "column-name": "occupant",
                                      "dialog-type": "select",
                                      "show-type": "title",
                                      placeholder: "请选择入住新生",
                                      disabled: isFormReadOnly('lc_checkin_6beil8')
                                    }, null, 8, ["modelValue", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "登记方式",
                                  prop: "checkin_way"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_checkin_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_31, toDisplayString(getLabel(lc_checkin_6beil8_checkin_wayOptions.value, subState['lc_checkin_6beil8'].form.checkin_way)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_checkin_6beil8'].form.checkin_way,
                                          "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((subState['lc_checkin_6beil8'].form.checkin_way) = $event)),
                                          placeholder: "请选择登记方式",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_checkin_6beil8_checkin_wayOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "登记时间",
                                  prop: "checkin_time"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_checkin_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_32, toDisplayString(subState['lc_checkin_6beil8'].form.checkin_time), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_checkin_6beil8'].form.checkin_time,
                                          "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((subState['lc_checkin_6beil8'].form.checkin_time) = $event)),
                                          type: "datetime",
                                          "value-format": "YYYY-MM-DD HH:mm:ss",
                                          placeholder: "选择日期时间",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "登记状态",
                                  prop: "checkin_status"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_checkin_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(getLabel(lc_checkin_6beil8_checkin_statusOptions.value, subState['lc_checkin_6beil8'].form.checkin_status)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_checkin_6beil8'].form.checkin_status,
                                          "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((subState['lc_checkin_6beil8'].form.checkin_status) = $event)),
                                          placeholder: "请选择登记状态",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_checkin_6beil8_checkin_statusOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "退宿时间",
                                  prop: "checkout_time"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_checkin_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_34, toDisplayString(subState['lc_checkin_6beil8'].form.checkout_time), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_checkin_6beil8'].form.checkout_time,
                                          "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((subState['lc_checkin_6beil8'].form.checkout_time) = $event)),
                                          type: "datetime",
                                          "value-format": "YYYY-MM-DD HH:mm:ss",
                                          placeholder: "选择日期时间",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "登记备注",
                                  prop: "checkin_remark"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_checkin_6beil8'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_35, toDisplayString(subState['lc_checkin_6beil8'].form.checkin_remark), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_checkin_6beil8'].form.checkin_remark,
                                          "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((subState['lc_checkin_6beil8'].form.checkin_remark) = $event)),
                                          rows: 3,
                                          placeholder: "请输入登记备注"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "入住床位",
                                  prop: "bed_ref"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_RelatedField, {
                                      modelValue: subState['lc_checkin_6beil8'].form.bed_ref,
                                      "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((subState['lc_checkin_6beil8'].form.bed_ref) = $event)),
                                      "table-name": "lc_checkin_6beil8",
                                      "column-name": "bed_ref",
                                      "dialog-type": "select",
                                      "show-type": "title",
                                      placeholder: "请选择入住床位",
                                      disabled: isFormReadOnly('lc_checkin_6beil8')
                                    }, null, 8, ["modelValue", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model", "disabled"]))
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_checkin_6beil8']
        ]),
        withDirectives(createElementVNode("div", _hoisted_36, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_37, [
                  _cache[124] || (_cache[124] = createElementVNode("span", null, "报到服务评价", -1)),
                  createElementVNode("div", _hoisted_38, [
                    (modelPerms['lc_report_review_6beil8']?.canEdit === 1 && isFormReadOnly('lc_report_review_6beil8'))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[32] || (_cache[32] = $event => (startEditForm('lc_report_review_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[121] || (_cache[121] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly('lc_report_review_6beil8'))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: _cache[33] || (_cache[33] = $event => (cancelEditForm('lc_report_review_6beil8')))
                          }, {
                            default: withCtx(() => [...(_cache[122] || (_cache[122] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms['lc_report_review_6beil8']?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: subState['lc_report_review_6beil8']?.saving,
                                onClick: _cache[34] || (_cache[34] = $event => (saveSubForm('lc_report_review_6beil8')))
                              }, {
                                default: withCtx(() => [...(_cache[123] || (_cache[123] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                (subState['lc_report_review_6beil8']?.loading)
                  ? (openBlock(), createBlock(_component_el_skeleton, {
                      key: 0,
                      rows: 4,
                      animated: ""
                    }))
                  : (openBlock(), createBlock(_component_el_form, {
                      key: 1,
                      model: subState['lc_report_review_6beil8'].form,
                      "label-width": "160px",
                      class: "lc-table-form",
                      disabled: isFormReadOnly('lc_report_review_6beil8')
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_row, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "评价编号",
                                  prop: "review_no"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_39, toDisplayString(subState['lc_report_review_6beil8'].form.review_no), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_report_review_6beil8'].form.review_no,
                                          "onUpdate:modelValue": _cache[35] || (_cache[35] = $event => ((subState['lc_report_review_6beil8'].form.review_no) = $event)),
                                          placeholder: "请输入评价编号"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "评价环节",
                                  prop: "review_stage"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_40, toDisplayString(getLabel(lc_report_review_6beil8_review_stageOptions.value, subState['lc_report_review_6beil8'].form.review_stage)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_report_review_6beil8'].form.review_stage,
                                          "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((subState['lc_report_review_6beil8'].form.review_stage) = $event)),
                                          placeholder: "请选择评价环节",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_report_review_6beil8_review_stageOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "报到点",
                                  prop: "check_point"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(subState['lc_report_review_6beil8'].form.check_point), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          modelValue: subState['lc_report_review_6beil8'].form.check_point,
                                          "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((subState['lc_report_review_6beil8'].form.check_point) = $event)),
                                          placeholder: "请输入报到点"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "评分",
                                  prop: "score"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_rate, {
                                      modelValue: subState['lc_report_review_6beil8'].form.score,
                                      "onUpdate:modelValue": _cache[38] || (_cache[38] = $event => ((subState['lc_report_review_6beil8'].form.score) = $event)),
                                      disabled: isFormReadOnly('lc_report_review_6beil8')
                                    }, null, 8, ["modelValue", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "评价内容",
                                  prop: "review_content"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_42, toDisplayString(subState['lc_report_review_6beil8'].form.review_content), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_report_review_6beil8'].form.review_content,
                                          "onUpdate:modelValue": _cache[39] || (_cache[39] = $event => ((subState['lc_report_review_6beil8'].form.review_content) = $event)),
                                          rows: 3,
                                          placeholder: "请输入评价内容"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "评价新生",
                                  prop: "reviewer"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_RelatedField, {
                                      modelValue: subState['lc_report_review_6beil8'].form.reviewer,
                                      "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((subState['lc_report_review_6beil8'].form.reviewer) = $event)),
                                      "table-name": "lc_report_review_6beil8",
                                      "column-name": "reviewer",
                                      "dialog-type": "select",
                                      "show-type": "title",
                                      placeholder: "请选择评价新生",
                                      disabled: isFormReadOnly('lc_report_review_6beil8')
                                    }, null, 8, ["modelValue", "disabled"])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "评价时间",
                                  prop: "review_time"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_43, toDisplayString(subState['lc_report_review_6beil8'].form.review_time), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_report_review_6beil8'].form.review_time,
                                          "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((subState['lc_report_review_6beil8'].form.review_time) = $event)),
                                          type: "datetime",
                                          "value-format": "YYYY-MM-DD HH:mm:ss",
                                          placeholder: "选择日期时间",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "评价状态",
                                  prop: "review_status"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_44, toDisplayString(getLabel(lc_report_review_6beil8_review_statusOptions.value, subState['lc_report_review_6beil8'].form.review_status)), 1))
                                      : (openBlock(), createBlock(_component_el_select, {
                                          key: 1,
                                          modelValue: subState['lc_report_review_6beil8'].form.review_status,
                                          "onUpdate:modelValue": _cache[42] || (_cache[42] = $event => ((subState['lc_report_review_6beil8'].form.review_status) = $event)),
                                          placeholder: "请选择评价状态",
                                          style: {"width":"100%"}
                                        }, {
                                          default: withCtx(() => [
                                            (openBlock(true), createElementBlock(Fragment, null, renderList(lc_report_review_6beil8_review_statusOptions.value, (item) => {
                                              return (openBlock(), createBlock(_component_el_option, {
                                                key: item.id,
                                                label: item.label,
                                                value: item.id
                                              }, null, 8, ["label", "value"]))
                                            }), 128))
                                          ]),
                                          _: 1
                                        }, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 24 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "回访结论",
                                  prop: "revisit_result"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("div", _hoisted_45, toDisplayString(subState['lc_report_review_6beil8'].form.revisit_result), 1))
                                      : (openBlock(), createBlock(_component_el_input, {
                                          key: 1,
                                          type: "textarea",
                                          modelValue: subState['lc_report_review_6beil8'].form.revisit_result,
                                          "onUpdate:modelValue": _cache[43] || (_cache[43] = $event => ((subState['lc_report_review_6beil8'].form.revisit_result) = $event)),
                                          rows: 3,
                                          placeholder: "请输入回访结论"
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_col, { span: 12 }, {
                              default: withCtx(() => [
                                createVNode(_component_el_form_item, {
                                  label: "回访时间",
                                  prop: "revisit_time"
                                }, {
                                  default: withCtx(() => [
                                    (isFormReadOnly('lc_report_review_6beil8'))
                                      ? (openBlock(), createElementBlock("span", _hoisted_46, toDisplayString(subState['lc_report_review_6beil8'].form.revisit_time), 1))
                                      : (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 1,
                                          modelValue: subState['lc_report_review_6beil8'].form.revisit_time,
                                          "onUpdate:modelValue": _cache[44] || (_cache[44] = $event => ((subState['lc_report_review_6beil8'].form.revisit_time) = $event)),
                                          type: "datetime",
                                          "value-format": "YYYY-MM-DD HH:mm:ss",
                                          placeholder: "选择日期时间",
                                          style: {"width":"100%"}
                                        }, null, 8, ["modelValue"]))
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model", "disabled"]))
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_report_review_6beil8']
        ]),
        withDirectives(createElementVNode("div", _hoisted_47, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_48, [
                  createElementVNode("div", _hoisted_49, [
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_material_audit_6beil8'].query['audit_no'],
                        "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((subState['lc_material_audit_6beil8'].query['audit_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入审核编号",
                        onKeyup: _cache[46] || (_cache[46] = withKeys($event => (runSubQuery('lc_material_audit_6beil8')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_51, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_material_audit_6beil8'].query['audit_result'],
                        "onUpdate:modelValue": _cache[47] || (_cache[47] = $event => ((subState['lc_material_audit_6beil8'].query['audit_result']) = $event)),
                        clearable: "",
                        placeholder: "请选择审核结论",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_52, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[48] || (_cache[48] = $event => (runSubQuery('lc_material_audit_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[125] || (_cache[125] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[49] || (_cache[49] = $event => (resetSubQuery('lc_material_audit_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[126] || (_cache[126] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[50] || (_cache[50] = $event => (openAdvancedQuery('lc_material_audit_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[127] || (_cache[127] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_material_audit_6beil8']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[51] || (_cache[51] = $event => (openEditor('sub', null, 'lc_material_audit_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[128] || (_cache[128] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_material_audit_6beil8']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_material_audit_6beil8'),
                          onClick: _cache[52] || (_cache[52] = $event => (editSelected('lc_material_audit_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[129] || (_cache[129] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_material_audit_6beil8']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_material_audit_6beil8'),
                          onClick: _cache[53] || (_cache[53] = $event => (removeSelected('lc_material_audit_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[130] || (_cache[130] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_material_audit_6beil8']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_material_audit_6beil8'),
                          onClick: _cache[54] || (_cache[54] = $event => (viewSelected('lc_material_audit_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[131] || (_cache[131] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_material_audit_6beil8']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[55] || (_cache[55] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[132] || (_cache[132] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_material_audit_6beil8']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[56] || (_cache[56] = $event => (exportSubList('lc_material_audit_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[133] || (_cache[133] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_material_audit_6beil8']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[57] || (_cache[57] = rows => onSubSelectionChange('lc_material_audit_6beil8', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审核编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_material_audit_6beil8']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_material_audit_6beil8', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_material_audit_6beil8", "audit_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_53, toDisplayString(cellText("lc_material_audit_6beil8", "audit_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审核轮次",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_material_audit_6beil8", "audit_round", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "材料名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_material_audit_6beil8", "material_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审核结论",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_material_audit_6beil8", "audit_result", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "审核时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_material_audit_6beil8", "audit_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_material_audit_6beil8']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_material_audit_6beil8', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[134] || (_cache[134] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_material_audit_6beil8']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_material_audit_6beil8', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[135] || (_cache[135] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_material_audit_6beil8']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_material_audit_6beil8', row.id, () => loadSubList('lc_material_audit_6beil8')))
                            }, {
                              default: withCtx(() => [...(_cache[136] || (_cache[136] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_material_audit_6beil8']?.loading]
                ]),
                ((subState['lc_material_audit_6beil8']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_material_audit_6beil8'].total,
                      "current-page": subState['lc_material_audit_6beil8'].page,
                      "onUpdate:currentPage": _cache[58] || (_cache[58] = $event => ((subState['lc_material_audit_6beil8'].page) = $event)),
                      "page-size": subState['lc_material_audit_6beil8'].pageSize,
                      onCurrentChange: _cache[59] || (_cache[59] = () => loadSubList('lc_material_audit_6beil8'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_material_audit_6beil8']
        ]),
        withDirectives(createElementVNode("div", _hoisted_54, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_55, [
                  createElementVNode("div", _hoisted_56, [
                    createElementVNode("div", _hoisted_57, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_check_record_6beil8'].query['check_no'],
                        "onUpdate:modelValue": _cache[60] || (_cache[60] = $event => ((subState['lc_check_record_6beil8'].query['check_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入核验编号",
                        onKeyup: _cache[61] || (_cache[61] = withKeys($event => (runSubQuery('lc_check_record_6beil8')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_58, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_check_record_6beil8'].query['check_result'],
                        "onUpdate:modelValue": _cache[62] || (_cache[62] = $event => ((subState['lc_check_record_6beil8'].query['check_result']) = $event)),
                        clearable: "",
                        placeholder: "请选择核验结论",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_59, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[63] || (_cache[63] = $event => (runSubQuery('lc_check_record_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[137] || (_cache[137] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[64] || (_cache[64] = $event => (resetSubQuery('lc_check_record_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[138] || (_cache[138] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[65] || (_cache[65] = $event => (openAdvancedQuery('lc_check_record_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[139] || (_cache[139] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_check_record_6beil8']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[66] || (_cache[66] = $event => (openEditor('sub', null, 'lc_check_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[140] || (_cache[140] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_check_record_6beil8']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_check_record_6beil8'),
                          onClick: _cache[67] || (_cache[67] = $event => (editSelected('lc_check_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[141] || (_cache[141] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_check_record_6beil8']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_check_record_6beil8'),
                          onClick: _cache[68] || (_cache[68] = $event => (removeSelected('lc_check_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[142] || (_cache[142] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_check_record_6beil8']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_check_record_6beil8'),
                          onClick: _cache[69] || (_cache[69] = $event => (viewSelected('lc_check_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[143] || (_cache[143] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_check_record_6beil8']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[70] || (_cache[70] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[144] || (_cache[144] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_check_record_6beil8']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[71] || (_cache[71] = $event => (exportSubList('lc_check_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[145] || (_cache[145] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_check_record_6beil8']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[72] || (_cache[72] = rows => onSubSelectionChange('lc_check_record_6beil8', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "核验编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_check_record_6beil8']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_check_record_6beil8', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_check_record_6beil8", "check_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_60, toDisplayString(cellText("lc_check_record_6beil8", "check_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "核验点",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_check_record_6beil8", "check_point", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "核验时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_check_record_6beil8", "check_time", "datetime", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "核验结论",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_check_record_6beil8", "check_result", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_check_record_6beil8']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_check_record_6beil8', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[146] || (_cache[146] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_check_record_6beil8']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_check_record_6beil8', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[147] || (_cache[147] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_check_record_6beil8']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_check_record_6beil8', row.id, () => loadSubList('lc_check_record_6beil8')))
                            }, {
                              default: withCtx(() => [...(_cache[148] || (_cache[148] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_check_record_6beil8']?.loading]
                ]),
                ((subState['lc_check_record_6beil8']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_check_record_6beil8'].total,
                      "current-page": subState['lc_check_record_6beil8'].page,
                      "onUpdate:currentPage": _cache[73] || (_cache[73] = $event => ((subState['lc_check_record_6beil8'].page) = $event)),
                      "page-size": subState['lc_check_record_6beil8'].pageSize,
                      onCurrentChange: _cache[74] || (_cache[74] = () => loadSubList('lc_check_record_6beil8'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_check_record_6beil8']
        ]),
        withDirectives(createElementVNode("div", _hoisted_61, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_62, [
                  createElementVNode("div", _hoisted_63, [
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_study_record_6beil8'].query['course_name'],
                        "onUpdate:modelValue": _cache[75] || (_cache[75] = $event => ((subState['lc_study_record_6beil8'].query['course_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入课程名称",
                        onKeyup: _cache[76] || (_cache[76] = withKeys($event => (runSubQuery('lc_study_record_6beil8')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_65, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_study_record_6beil8'].query['study_status'],
                        "onUpdate:modelValue": _cache[77] || (_cache[77] = $event => ((subState['lc_study_record_6beil8'].query['study_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择学习状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_66, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[78] || (_cache[78] = $event => (runSubQuery('lc_study_record_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[149] || (_cache[149] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[79] || (_cache[79] = $event => (resetSubQuery('lc_study_record_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[150] || (_cache[150] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[80] || (_cache[80] = $event => (openAdvancedQuery('lc_study_record_6beil8')))
                    }, {
                      default: withCtx(() => [...(_cache[151] || (_cache[151] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_study_record_6beil8']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[81] || (_cache[81] = $event => (openEditor('sub', null, 'lc_study_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[152] || (_cache[152] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_study_record_6beil8']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_study_record_6beil8'),
                          onClick: _cache[82] || (_cache[82] = $event => (editSelected('lc_study_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[153] || (_cache[153] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_study_record_6beil8']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_study_record_6beil8'),
                          onClick: _cache[83] || (_cache[83] = $event => (removeSelected('lc_study_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[154] || (_cache[154] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_study_record_6beil8']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_study_record_6beil8'),
                          onClick: _cache[84] || (_cache[84] = $event => (viewSelected('lc_study_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[155] || (_cache[155] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_study_record_6beil8']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[85] || (_cache[85] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[156] || (_cache[156] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_study_record_6beil8']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[86] || (_cache[86] = $event => (exportSubList('lc_study_record_6beil8')))
                        }, {
                          default: withCtx(() => [...(_cache[157] || (_cache[157] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_study_record_6beil8']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[87] || (_cache[87] = rows => onSubSelectionChange('lc_study_record_6beil8', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "记录编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_study_record_6beil8']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_study_record_6beil8', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_study_record_6beil8", "record_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_67, toDisplayString(cellText("lc_study_record_6beil8", "record_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "课程名称",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_study_record_6beil8", "course_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "章节标题",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_study_record_6beil8", "chapter_title", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学习状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_study_record_6beil8", "study_status", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "学习进度",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_study_record_6beil8", "study_progress", "slider", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "测验得分",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_study_record_6beil8", "quiz_score", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_study_record_6beil8']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_study_record_6beil8', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[158] || (_cache[158] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_study_record_6beil8']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_study_record_6beil8', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[159] || (_cache[159] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_study_record_6beil8']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_study_record_6beil8', row.id, () => loadSubList('lc_study_record_6beil8')))
                            }, {
                              default: withCtx(() => [...(_cache[160] || (_cache[160] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_study_record_6beil8']?.loading]
                ]),
                ((subState['lc_study_record_6beil8']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_study_record_6beil8'].total,
                      "current-page": subState['lc_study_record_6beil8'].page,
                      "onUpdate:currentPage": _cache[88] || (_cache[88] = $event => ((subState['lc_study_record_6beil8'].page) = $event)),
                      "page-size": subState['lc_study_record_6beil8'].pageSize,
                      onCurrentChange: _cache[89] || (_cache[89] = () => loadSubList('lc_study_record_6beil8'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_study_record_6beil8']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: advancedVisible.value,
      "onUpdate:modelValue": _cache[102] || (_cache[102] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_material_audit_6beil8')
          ? (openBlock(), createElementBlock("div", _hoisted_68, [
              createElementVNode("div", _hoisted_69, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_material_audit_6beil8'].query['audit_no'],
                  "onUpdate:modelValue": _cache[90] || (_cache[90] = $event => ((subState['lc_material_audit_6beil8'].query['audit_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入审核编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_70, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_material_audit_6beil8'].query['audit_result'],
                  "onUpdate:modelValue": _cache[91] || (_cache[91] = $event => ((subState['lc_material_audit_6beil8'].query['audit_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择审核结论",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_71, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[92] || (_cache[92] = $event => {runSubQuery('lc_material_audit_6beil8'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[161] || (_cache[161] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[93] || (_cache[93] = $event => (resetSubQuery('lc_material_audit_6beil8')))
                }, {
                  default: withCtx(() => [...(_cache[162] || (_cache[162] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_check_record_6beil8')
          ? (openBlock(), createElementBlock("div", _hoisted_72, [
              createElementVNode("div", _hoisted_73, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_check_record_6beil8'].query['check_no'],
                  "onUpdate:modelValue": _cache[94] || (_cache[94] = $event => ((subState['lc_check_record_6beil8'].query['check_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入核验编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_74, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_check_record_6beil8'].query['check_result'],
                  "onUpdate:modelValue": _cache[95] || (_cache[95] = $event => ((subState['lc_check_record_6beil8'].query['check_result']) = $event)),
                  clearable: "",
                  placeholder: "请选择核验结论",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_75, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[96] || (_cache[96] = $event => {runSubQuery('lc_check_record_6beil8'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[163] || (_cache[163] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[97] || (_cache[97] = $event => (resetSubQuery('lc_check_record_6beil8')))
                }, {
                  default: withCtx(() => [...(_cache[164] || (_cache[164] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_study_record_6beil8')
          ? (openBlock(), createElementBlock("div", _hoisted_76, [
              createElementVNode("div", _hoisted_77, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_study_record_6beil8'].query['course_name'],
                  "onUpdate:modelValue": _cache[98] || (_cache[98] = $event => ((subState['lc_study_record_6beil8'].query['course_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入课程名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_78, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_study_record_6beil8'].query['study_status'],
                  "onUpdate:modelValue": _cache[99] || (_cache[99] = $event => ((subState['lc_study_record_6beil8'].query['study_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择学习状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_79, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[100] || (_cache[100] = $event => {runSubQuery('lc_study_record_6beil8'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[165] || (_cache[165] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[101] || (_cache[101] = $event => (resetSubQuery('lc_study_record_6beil8')))
                }, {
                  default: withCtx(() => [...(_cache[166] || (_cache[166] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[103] || (_cache[103] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-79e0d764"]]);

export { Page, Page as default };
