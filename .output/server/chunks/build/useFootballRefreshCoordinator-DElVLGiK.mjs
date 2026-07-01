import { useSSRContext, defineComponent, unref, ref, computed } from 'vue';
import { ssrRenderTeleport, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrRenderStyle, ssrInterpolate } from 'vue/server-renderer';
import { u as useToast } from './useToast-CBgdzzy6.mjs';
import { a as useI18n } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { s as setInterval } from './interval-B-eoyYIk.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ToastNotification",
  __ssrInlineRender: true,
  setup(__props) {
    const { toasts } = useToast();
    const { isRtl } = useI18n();
    function toastBg(type) {
      const map = {
        success: "bg-green-500/20 border border-green-500/30 text-green-200",
        error: "bg-red-500/20 border border-red-500/30 text-red-200",
        info: "bg-worldcup-500/20 border border-worldcup-500/30 text-worldcup-200"
      };
      return map[type] || map.info;
    }
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderTeleport(_push, (_push2) => {
        _push2(`<div class="fixed top-20 right-4 z-[200] flex flex-col gap-2 pointer-events-none"${ssrRenderAttr("dir", unref(isRtl) ? "rtl" : "ltr")} data-v-8af75d41><!--[-->`);
        ssrRenderList(unref(toasts), (toast) => {
          _push2(`<div class="${ssrRenderClass([toastBg(toast.type), "pointer-events-auto px-4 py-3 rounded-xl text-sm font-medium shadow-2xl backdrop-blur-xl transition-all max-w-sm"])}" style="${ssrRenderStyle({ animation: "slideIn 0.3s ease-out" })}" data-v-8af75d41><div class="flex items-center gap-2" data-v-8af75d41>`);
          if (toast.type === "success") {
            _push2(`<span class="text-green-400" data-v-8af75d41>\u2713</span>`);
          } else if (toast.type === "error") {
            _push2(`<span class="text-red-400" data-v-8af75d41>\u2715</span>`);
          } else {
            _push2(`<span class="text-worldcup-400" data-v-8af75d41>\u24D8</span>`);
          }
          _push2(`<span data-v-8af75d41>${ssrInterpolate(toast.message)}</span></div></div>`);
        });
        _push2(`<!--]--></div>`);
      }, "body", false, _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ToastNotification.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8af75d41"]]);
const state = {
  requests: /* @__PURE__ */ new Map(),
  pollTimers: /* @__PURE__ */ new Map(),
  tabVisible: true,
  manualCooldownUntil: 0,
  rateLimit: null,
  refreshInProgress: /* @__PURE__ */ new Set()
};
function getRequest(key) {
  if (!state.requests.has(key)) {
    state.requests.set(key, { promise: null, abortController: null, lastSuccessAt: null, lastAttemptAt: null, active: false });
  }
  return state.requests.get(key);
}
function useFootballRefreshCoordinator() {
  const cooldownSeconds = ref(0);
  let cooldownTimer = null;
  function canRefresh(key) {
    if (state.manualCooldownUntil > Date.now()) return false;
    const req = getRequest(key);
    if (req.active && req.promise) return false;
    return true;
  }
  async function executeRefresh(key, fetcher) {
    if (state.manualCooldownUntil > Date.now()) return null;
    const req = getRequest(key);
    if (!state.refreshInProgress.has(key)) state.refreshInProgress.add(key);
    if (req.promise) {
      return req.promise;
    }
    const abortController = new AbortController();
    req.abortController = abortController;
    req.active = true;
    req.lastAttemptAt = Date.now();
    const promise = fetcher(abortController.signal).then((result) => {
      req.lastSuccessAt = Date.now();
      req.active = false;
      req.promise = null;
      state.refreshInProgress.delete(key);
      return result;
    }).catch((error) => {
      req.active = false;
      req.promise = null;
      state.refreshInProgress.delete(key);
      if ((error == null ? void 0 : error.name) === "AbortError") return null;
      throw error;
    });
    req.promise = promise;
    return promise;
  }
  function abortRequest(key) {
    const req = getRequest(key);
    if (req.abortController) {
      req.abortController.abort();
      req.abortController = null;
    }
    req.promise = null;
    req.active = false;
    state.refreshInProgress.delete(key);
  }
  function startPolling(key, intervalMs, fetcher) {
    stopPolling(key);
    if (!state.tabVisible) return;
    const timer = setInterval();
    state.pollTimers.set(key, timer);
  }
  function stopPolling(key) {
    const timer = state.pollTimers.get(key);
    if (timer) clearInterval(timer);
    state.pollTimers.delete(key);
  }
  function stopAllPolling() {
    for (const key of state.pollTimers.keys()) stopPolling(key);
  }
  function resumePolling() {
    if (state.tabVisible) return;
    state.tabVisible = true;
  }
  function pausePolling() {
    state.tabVisible = false;
    stopAllPolling();
  }
  function getActiveRequestCount() {
    return state.refreshInProgress.size;
  }
  function setManualCooldown(seconds) {
    state.manualCooldownUntil = Date.now() + seconds * 1e3;
    cooldownSeconds.value = seconds;
    if (cooldownTimer) clearInterval(cooldownTimer);
    cooldownTimer = setInterval();
  }
  function clearCooldown() {
    state.manualCooldownUntil = 0;
    cooldownSeconds.value = 0;
    if (cooldownTimer) clearInterval(cooldownTimer);
    cooldownTimer = null;
  }
  function updateRateLimit(rateLimit) {
    state.rateLimit = rateLimit;
    if ((rateLimit == null ? void 0 : rateLimit.available) != null && rateLimit.available <= 1) {
      setManualCooldown(Math.max(10, rateLimit.retryAfterSeconds || 60));
    }
  }
  const isRateLimited = computed(() => {
    if (!state.rateLimit) return false;
    return state.rateLimit.available != null && state.rateLimit.available <= 1 || state.rateLimit.retryAfterSeconds != null;
  });
  return {
    state,
    canRefresh,
    executeRefresh,
    abortRequest,
    startPolling,
    stopPolling,
    stopAllPolling,
    pausePolling,
    resumePolling,
    getActiveRequestCount,
    setManualCooldown,
    clearCooldown,
    updateRateLimit,
    isRateLimited,
    cooldownSeconds
  };
}

export { __nuxt_component_2 as _, useFootballRefreshCoordinator as u };
//# sourceMappingURL=useFootballRefreshCoordinator-DElVLGiK.mjs.map
