import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
import { a as useI18n } from "../server.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DataFreshness",
  __ssrInlineRender: true,
  props: {
    state: {},
    lastUpdated: {},
    message: {}
  },
  setup(__props) {
    const props = __props;
    const { t, locale } = useI18n();
    const now = ref(Date.now());
    const isLive = computed(() => props.state === "live");
    const label = computed(() => t(`dataState.${props.state}`));
    const stateClass = computed(() => `state-${props.state}`);
    const relativeLastUpdated = computed(() => {
      if (!props.lastUpdated) return "";
      const seconds = Math.max(0, Math.floor((now.value - new Date(props.lastUpdated).getTime()) / 1e3));
      if (seconds < 60) return t("dataState.updatedSecondsAgo", { count: seconds });
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return t("dataState.updatedMinutesAgo", { count: minutes });
      return t("dataState.lastSuccess", { time: new Intl.DateTimeFormat(locale.value, { dateStyle: "medium", timeStyle: "short" }).format(new Date(props.lastUpdated)) });
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["data-freshness", unref(stateClass)],
        role: "status",
        "aria-live": "polite"
      }, _attrs))} data-v-96f06a9d>`);
      if (unref(isLive)) {
        _push(`<span class="live-dot" data-v-96f06a9d></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span data-v-96f06a9d>${ssrInterpolate(unref(label))}</span>`);
      if (__props.lastUpdated) {
        _push(`<span data-v-96f06a9d>${ssrInterpolate(unref(relativeLastUpdated))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/DataFreshness.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const DataFreshness = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-96f06a9d"]]);
export {
  DataFreshness as D
};
//# sourceMappingURL=DataFreshness-BayXYpQb.js.map
